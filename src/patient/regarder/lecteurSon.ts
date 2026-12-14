import { borner, type Fond, type NomBoucle, type PoigneeSon } from './types';

/**
 * Le son de « Regarder » (P15/S8 ; `docs/patient/L3-regarder.md`, « Forme arrêtée », planches 2 et
 * 3) : des boucles enregistrées en fond, une nappe douce et des notes fabriquées par le code.
 *
 * *Web Audio API* (l'interface du navigateur pour produire et mixer du son), parce que les sons
 * fabriqués en ont besoin et que la lecture passe par `fetch` + `decodeAudioData` — l'élément
 * `<audio>` demande des morceaux de fichier que le mode hors-ligne sert mal.
 *
 * Règles tenues ici :
 *  - le contexte audio n'est créé qu'au **premier `allumer`**, que l'appelant fait dans le geste de
 *    la personne (un navigateur refuse le son sans geste) ;
 *  - une boucle ne tourne jamais par `loop` sur le fichier (un mp3 porte un silence d'encodage) :
 *    deux lectures du même tampon s'enchaînent en fondu croisé d'environ 1,5 s ;
 *  - `fermer()` arrête toutes les sources puis ferme le contexte ; le cadre l'appelle à son
 *    démontage, ce qui couvre toutes les sorties ;
 *  - un fichier qui ne se charge pas laisse l'animation muette, sans erreur levée ;
 *  - rien ne contourne le mode silencieux du téléphone (voulu, planche 2).
 *
 * `creerContexte`, `charger` et `differer` sont injectés : vrais en production
 * (`creerLecteurNavigateur`), doublés en test (`lecteurSon.test.ts`).
 */

/* ---------- Ce que le lecteur utilise de Web Audio (forme minimale, doublable en test) ---------- */

export interface ParamAudio {
  value: number;
  setValueAtTime(valeur: number, quand: number): unknown;
  linearRampToValueAtTime(valeur: number, quand: number): unknown;
  exponentialRampToValueAtTime(valeur: number, quand: number): unknown;
  setTargetAtTime(valeur: number, quand: number, constante: number): unknown;
  setValueCurveAtTime(courbe: Float32Array, quand: number, duree: number): unknown;
  cancelScheduledValues(quand: number): unknown;
}

export interface NoeudAudio {
  connect(destination: NoeudAudio | ParamAudio): unknown;
  disconnect(): void;
}

export interface NoeudGain extends NoeudAudio {
  gain: ParamAudio;
}

export interface TamponAudio {
  duration: number;
}

export interface SourceAudio extends NoeudAudio {
  start(quand?: number): void;
  stop(quand?: number): void;
}

export interface SourceTampon extends SourceAudio {
  buffer: TamponAudio | null;
}

export interface Oscillateur extends SourceAudio {
  frequency: ParamAudio;
  detune: ParamAudio;
}

export interface FiltreAudio extends NoeudAudio {
  type: string;
  frequency: ParamAudio;
  Q: ParamAudio;
}

export interface RetardAudio extends NoeudAudio {
  delayTime: ParamAudio;
}

export interface ContexteAudio {
  readonly currentTime: number;
  readonly state: string;
  readonly destination: NoeudAudio;
  createGain(): NoeudGain;
  createBufferSource(): SourceTampon;
  createOscillator(): Oscillateur;
  createBiquadFilter(): FiltreAudio;
  createDynamicsCompressor(): NoeudAudio;
  createDelay(maxSecondes: number): RetardAudio;
  decodeAudioData(donnees: ArrayBuffer): Promise<TamponAudio>;
  resume(): Promise<void>;
  suspend(): Promise<void>;
  close(): Promise<void>;
}

export interface OptionsLecteur {
  /** Crée le contexte audio ; `null` si le navigateur n'en a pas. Appelé au premier `allumer` seulement. */
  creerContexte: () => ContexteAudio | null;
  /** Les octets d'une boucle (`public/patient/sons/<boucle>.mp3`). */
  charger: (boucle: NomBoucle) => Promise<ArrayBuffer>;
  /** Programme un rappel ; rend la fonction qui l'annule. Par défaut `setTimeout`. */
  differer?: (rappel: () => void, ms: number) => () => void;
}

export interface LecteurSon {
  /** Allume les fonds (niveaux à la progression `p`), le volume montant en `monteeS` secondes. */
  allumer: (fonds: readonly Fond[], monteeS?: number, p?: number) => void;
  /** Règle chaque fond sur son niveau à la progression `p` (glisse en douceur). Sans effet coupé. */
  niveaux: (p: number) => void;
  /** Fait taire (descente en `descenteS` secondes) sans fermer le contexte : on peut rallumer. */
  couper: (descenteS?: number) => void;
  /** Page cachée : suspend le contexte. */
  suspendre: () => void;
  /** Page de nouveau visible : reprend le contexte, seulement si le son était allumé. */
  reprendre: () => void;
  /** Arrête toutes les sources et ferme le contexte ; définitif, sans effet la deuxième fois. */
  fermer: () => void;
  /** Le son joue (allumé, contexte créé). */
  allume: () => boolean;
  /** La poignée passée aux scènes : sans effet quand le son est coupé. */
  son: PoigneeSon;
}

/** Volume général (maquette). */
const VOLUME = 0.8;
/** Durée maximale du fondu croisé entre deux lectures d'une boucle (s). */
const FONDU_BOUCLE_S = 1.5;
/** Constante de temps du glissement des niveaux (s, maquette). */
const GLISSEMENT_S = 0.4;
/** Montée et descente par défaut (planche 2). */
export const MONTEE_BOUTON_S = 0.8;
export const MONTEE_RETENU_S = 2;
export const DESCENTE_S = 0.5;
/** La nappe douce : cinq notes tenues, désaccordées deux à deux, filtrées (maquette). */
const NAPPE_HZ = [110, 164.81, 220, 277.18, 329.63];

/** Fondu à puissance constante : la montée d'une lecture et la descente de la précédente. */
const MONTEE = new Float32Array(64);
const DESCENTE = new Float32Array(64);
for (let n = 0; n < 64; n++) {
  MONTEE[n] = Math.sin(((n / 63) * Math.PI) / 2);
  DESCENTE[n] = Math.cos(((n / 63) * Math.PI) / 2);
}

function differerParDefaut(rappel: () => void, ms: number): () => void {
  const id = globalThis.setTimeout(rappel, ms);
  return () => globalThis.clearTimeout(id);
}

function rien(): void {}

/** Une voix : ce qui joue entre un `allumer` et le `couper` (ou le `fermer`) qui suit. */
interface Voix {
  arretee: boolean;
  sortie: NoeudGain;
  echo: RetardAudio;
  sources: SourceAudio[];
  annulations: (() => void)[];
  couches: { fond: Fond; gain: NoeudGain }[];
  nappe: NoeudGain | null;
}

export function creerLecteur({ creerContexte, charger, differer = differerParDefaut }: OptionsLecteur): LecteurSon {
  let ctx: ContexteAudio | null = null;
  let maitre: NoeudGain | null = null;
  let voix: Voix | null = null;
  let ferme = false;
  const tampons = new Map<NomBoucle, Promise<TamponAudio>>();

  function contexte(): ContexteAudio | null {
    if (ctx) return ctx;
    try {
      const c = creerContexte();
      if (!c) return null;
      const m = c.createGain();
      m.gain.value = VOLUME;
      const compresseur = c.createDynamicsCompressor();
      m.connect(compresseur);
      compresseur.connect(c.destination);
      ctx = c;
      maitre = m;
      return c;
    } catch {
      return null;
    }
  }

  function gain(c: ContexteAudio, valeur: number): NoeudGain {
    const g = c.createGain();
    g.gain.value = valeur;
    return g;
  }

  function tampon(c: ContexteAudio, boucle: NomBoucle): Promise<TamponAudio> {
    let p = tampons.get(boucle);
    if (!p) {
      p = charger(boucle).then((octets) => c.decodeAudioData(octets));
      tampons.set(boucle, p);
      p.catch(() => tampons.delete(boucle));
    }
    return p;
  }

  /** Deux lectures du même tampon qui se chevauchent en fondu : aucun raccord ne s'entend. */
  function boucler(c: ContexteAudio, buf: TamponAudio, dest: NoeudAudio, v: Voix): void {
    const x = Math.min(FONDU_BOUCLE_S, buf.duration / 4);
    const lire = (debut: number) => {
      if (v.arretee) return;
      const s = c.createBufferSource();
      const g = gain(c, 0);
      const fin = debut + buf.duration;
      s.buffer = buf;
      g.gain.setValueCurveAtTime(MONTEE, debut, x);
      g.gain.setValueCurveAtTime(DESCENTE, fin - x, x);
      s.connect(g);
      g.connect(dest);
      s.start(debut);
      v.sources.push(s);
      v.annulations.push(differer(() => lire(fin - x), Math.max(0, (fin - x - c.currentTime - 1) * 1000)));
    };
    lire(c.currentTime + 0.05);
  }

  function arreter(c: ContexteAudio, v: Voix, descenteS: number): void {
    if (v.arretee) return;
    v.arretee = true;
    v.annulations.forEach((annuler) => annuler());
    v.annulations = [];
    const t = c.currentTime;
    const g = v.sortie.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(0, t + descenteS);
    for (const s of v.sources) {
      try {
        s.stop(t + descenteS + 0.05);
      } catch {
        // déjà arrêtée
      }
    }
    differer(() => {
      try {
        v.sortie.disconnect();
      } catch {
        // déjà déconnectée
      }
    }, (descenteS + 0.2) * 1000);
  }

  const son: PoigneeSon = {
    note: (hauteur, force = 0.12, dureeS = 2.4) => {
      const c = ctx;
      const v = voix;
      if (!c || !v || v.arretee || ferme) return;
      try {
        const t = c.currentTime + 0.01;
        const o = c.createOscillator();
        const o2 = c.createOscillator();
        const g = gain(c, 0);
        const g2 = gain(c, 0.2);
        o.frequency.value = hauteur;
        o2.frequency.value = hauteur * 2;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, force), t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dureeS);
        o.connect(g);
        o2.connect(g2);
        g2.connect(g);
        g.connect(v.sortie);
        g.connect(v.echo);
        o.start(t);
        o2.start(t);
        o.stop(t + dureeS + 0.1);
        o2.stop(t + dureeS + 0.1);
        v.sources.push(o, o2);
      } catch {
        // un son raté ne casse pas l'image
      }
    },
    nappe: (niveau) => {
      const c = ctx;
      const v = voix;
      if (!c || !v || v.arretee || ferme) return;
      try {
        if (v.nappe) {
          v.nappe.gain.setTargetAtTime(borner(niveau), c.currentTime, GLISSEMENT_S);
          return;
        }
        const couche = gain(c, borner(niveau));
        couche.connect(v.sortie);
        const passeBas = c.createBiquadFilter();
        passeBas.type = 'lowpass';
        passeBas.frequency.value = 1200;
        passeBas.Q.value = 0.5;
        passeBas.connect(couche);
        NAPPE_HZ.forEach((f, i) => {
          const g = gain(c, 0.07);
          for (const desaccord of [-4, 4]) {
            const o = c.createOscillator();
            o.frequency.value = f;
            o.detune.value = desaccord;
            o.connect(g);
            o.start();
            v.sources.push(o);
          }
          g.connect(passeBas);
          // Un lent battement de chaque note (maquette).
          const lent = c.createOscillator();
          const ampleur = gain(c, 0.045);
          lent.frequency.value = 0.05 + i * 0.021;
          lent.connect(ampleur);
          ampleur.connect(g.gain);
          lent.start();
          v.sources.push(lent);
        });
        v.nappe = couche;
      } catch {
        // un son raté ne casse pas l'image
      }
    },
  };

  return {
    allumer: (fonds, monteeS = MONTEE_BOUTON_S, p = 0) => {
      if (ferme || (voix && !voix.arretee)) return;
      const c = contexte();
      if (!c || !maitre) return;
      try {
        if (c.state === 'suspended') c.resume().catch(rien);
        const t = c.currentTime;
        const sortie = gain(c, 0);
        sortie.connect(maitre);
        sortie.gain.setValueAtTime(0, t);
        sortie.gain.linearRampToValueAtTime(1, t + monteeS);
        // L'écho des notes (maquette) : un retard de 0,38 s qui se reboucle à 30 %.
        const echo = c.createDelay(1);
        echo.delayTime.value = 0.38;
        const retour = gain(c, 0.3);
        echo.connect(retour);
        retour.connect(echo);
        echo.connect(sortie);
        const v: Voix = { arretee: false, sortie, echo, sources: [], annulations: [], couches: [], nappe: null };
        voix = v;
        for (const fond of fonds) {
          const g = gain(c, borner(fond.niveau(p)));
          g.connect(sortie);
          v.couches.push({ fond, gain: g });
          tampon(c, fond.boucle).then(
            (buf) => boucler(c, buf, g, v),
            rien, // fichier absent ou illisible : l'animation continue, muette
          );
        }
      } catch {
        // pas de son : l'image continue
      }
    },
    niveaux: (p) => {
      const c = ctx;
      const v = voix;
      if (!c || !v || v.arretee) return;
      for (const { fond, gain: g } of v.couches) g.gain.setTargetAtTime(borner(fond.niveau(p)), c.currentTime, GLISSEMENT_S);
    },
    couper: (descenteS = DESCENTE_S) => {
      if (!ctx || !voix) return;
      arreter(ctx, voix, descenteS);
      voix = null;
    },
    suspendre: () => {
      if (ctx && !ferme) ctx.suspend().catch(rien);
    },
    reprendre: () => {
      if (ctx && !ferme && voix && !voix.arretee) ctx.resume().catch(rien);
    },
    fermer: () => {
      if (ferme) return;
      ferme = true;
      const c = ctx;
      if (!c) return;
      if (voix) arreter(c, voix, DESCENTE_S);
      voix = null;
      differer(() => {
        c.close().catch(rien);
      }, (DESCENTE_S + 0.1) * 1000);
    },
    allume: () => Boolean(voix && !voix.arretee),
    son,
  };
}

/** Le lecteur de l'app : le vrai contexte audio du navigateur, et les boucles servies par l'app. */
export function creerLecteurNavigateur(): LecteurSon {
  return creerLecteur({
    creerContexte: () => {
      const g = globalThis as { AudioContext?: new () => unknown; webkitAudioContext?: new () => unknown };
      const Contexte = g.AudioContext ?? g.webkitAudioContext;
      if (!Contexte) return null;
      // iPhone : catégorie « ambiante », que le bouton silencieux coupe — voulu (planche 2) : rien ici
      // ne contourne le mode silencieux.
      try {
        const session = (globalThis.navigator as { audioSession?: { type: string } } | undefined)?.audioSession;
        if (session) session.type = 'ambient';
      } catch {
        // ailleurs, sans effet
      }
      return new Contexte() as ContexteAudio;
    },
    charger: (boucle) =>
      fetch(`${import.meta.env.BASE_URL}patient/sons/${boucle}.mp3`).then((reponse) => {
        if (!reponse.ok) throw new Error(`son ${boucle} indisponible`);
        return reponse.arrayBuffer();
      }),
  });
}
