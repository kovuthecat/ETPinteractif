/**
 * Le lecteur de son de « Regarder » (P15/S8, T2), joué contre un contexte audio **doublé** qui compte
 * ce qu'on lui demande : aucun contexte avant `allumer` ; `couper` fait taire sans fermer ;
 * `suspendre`/`reprendre` ; `fermer` arrête toutes les sources et ferme, une seule fois ; un
 * chargement qui échoue ne lève rien ; la poignée des scènes est sans effet quand le son est coupé ;
 * jamais `loop` sur un fichier. Les rappels différés sont tenus à la main (aucune horloge réelle).
 */
import { describe, expect, it } from 'vitest';
import {
  creerLecteur,
  type ContexteAudio,
  type NoeudAudio,
  type ParamAudio,
  type TamponAudio,
} from './lecteurSon';
import type { Fond, NomBoucle } from './types';

/* ---------- Le contexte doublé ---------- */

class ParamDouble implements ParamAudio {
  value: number;
  appels: string[] = [];
  constructor(v = 0) {
    this.value = v;
  }
  setValueAtTime(v: number) {
    this.appels.push(`set:${v}`);
  }
  linearRampToValueAtTime(v: number) {
    this.appels.push(`rampe:${v}`);
    this.value = v;
  }
  exponentialRampToValueAtTime(v: number) {
    this.appels.push(`expo:${v}`);
  }
  setTargetAtTime(v: number) {
    this.appels.push(`cible:${v}`);
    this.value = v;
  }
  setValueCurveAtTime() {
    this.appels.push('courbe');
  }
  cancelScheduledValues() {
    this.appels.push('annule');
  }
}

class NoeudDouble implements NoeudAudio {
  sorties: unknown[] = [];
  deconnecte = 0;
  connect(d: unknown) {
    this.sorties.push(d);
    return d;
  }
  disconnect() {
    this.deconnecte++;
  }
}

class SourceDouble extends NoeudDouble {
  buffer: TamponAudio | null = null;
  loop = false;
  frequency = new ParamDouble();
  detune = new ParamDouble();
  demarree: number[] = [];
  arretee: (number | undefined)[] = [];
  readonly sorte: 'tampon' | 'oscillateur';
  constructor(sorte: 'tampon' | 'oscillateur') {
    super();
    this.sorte = sorte;
  }
  start(quand?: number) {
    this.demarree.push(quand ?? 0);
  }
  stop(quand?: number) {
    this.arretee.push(quand);
  }
}

class ContexteDouble implements ContexteAudio {
  currentTime = 10;
  state = 'running';
  destination = new NoeudDouble();
  gains: { gain: ParamDouble }[] = [];
  sources: SourceDouble[] = [];
  close_ = 0;
  suspend_ = 0;
  resume_ = 0;
  decodes = 0;
  createGain() {
    const n = Object.assign(new NoeudDouble(), { gain: new ParamDouble(1) });
    this.gains.push(n);
    return n;
  }
  createBufferSource() {
    const s = new SourceDouble('tampon');
    this.sources.push(s);
    return s;
  }
  createOscillator() {
    const s = new SourceDouble('oscillateur');
    this.sources.push(s);
    return s;
  }
  createBiquadFilter() {
    return Object.assign(new NoeudDouble(), { type: 'lowpass', frequency: new ParamDouble(), Q: new ParamDouble() });
  }
  createDynamicsCompressor() {
    return new NoeudDouble();
  }
  createDelay() {
    return Object.assign(new NoeudDouble(), { delayTime: new ParamDouble() });
  }
  decodeAudioData(): Promise<TamponAudio> {
    this.decodes++;
    return Promise.resolve({ duration: 50 });
  }
  resume() {
    this.resume_++;
    this.state = 'running';
    return Promise.resolve();
  }
  suspend() {
    this.suspend_++;
    this.state = 'suspended';
    return Promise.resolve();
  }
  close() {
    this.close_++;
    this.state = 'closed';
    return Promise.resolve();
  }
}

/* ---------- Le banc ---------- */

const FONDS: Fond[] = [
  { boucle: 'pluie', niveau: (p) => 1 - p },
  { boucle: 'oiseaux', niveau: (p) => p },
];

function banc(options: { charger?: (b: NomBoucle) => Promise<ArrayBuffer>; sansContexte?: boolean } = {}) {
  const contextes: ContexteDouble[] = [];
  const charges: NomBoucle[] = [];
  const differes: { rappel: () => void; ms: number; annule: boolean }[] = [];
  const lecteur = creerLecteur({
    creerContexte: () => {
      if (options.sansContexte) return null;
      const c = new ContexteDouble();
      contextes.push(c);
      return c;
    },
    charger:
      options.charger ??
      ((b) => {
        charges.push(b);
        return Promise.resolve(new ArrayBuffer(8));
      }),
    differer: (rappel, ms) => {
      const d = { rappel, ms, annule: false };
      differes.push(d);
      return () => {
        d.annule = true;
      };
    },
  });
  /** Joue les rappels différés en attente (non annulés), une passe. */
  const jouerDifferes = () => {
    const enAttente = differes.splice(0);
    for (const d of enAttente) if (!d.annule) d.rappel();
  };
  return { lecteur, contextes, charges, differes, jouerDifferes };
}

/** Laisse passer les promesses (chargement, décodage). */
const attendre = () => new Promise((r) => setTimeout(r, 0));

/* ---------- Les tests ---------- */

describe('le contexte audio naît au premier `allumer`, jamais avant', () => {
  it('créer le lecteur, régler les niveaux, couper, suspendre, la poignée : aucun contexte', () => {
    const { lecteur, contextes } = banc();
    lecteur.niveaux(0.5);
    lecteur.couper();
    lecteur.suspendre();
    lecteur.reprendre();
    lecteur.son.note(440);
    lecteur.son.nappe(0.5);
    lecteur.fermer();
    expect(contextes).toHaveLength(0);
    expect(lecteur.allume()).toBe(false);
  });

  it('`allumer` crée un seul contexte, même rallumé après `couper`', () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer(FONDS);
    expect(contextes).toHaveLength(1);
    expect(lecteur.allume()).toBe(true);
    lecteur.couper();
    lecteur.allumer(FONDS);
    expect(contextes).toHaveLength(1);
    expect(lecteur.allume()).toBe(true);
  });

  it('sans contexte possible (navigateur sans Web Audio) : rien ne joue, rien ne lève', () => {
    const { lecteur } = banc({ sansContexte: true });
    expect(() => lecteur.allumer(FONDS)).not.toThrow();
    expect(lecteur.allume()).toBe(false);
  });
});

describe('les fonds', () => {
  it('chaque boucle est chargée, décodée, puis lue en deux lectures qui se chevauchent — jamais `loop`', async () => {
    const { lecteur, contextes, charges, differes, jouerDifferes } = banc();
    lecteur.allumer(FONDS, 0.8, 0);
    await attendre();
    const c = contextes[0];
    expect(charges).toEqual(['pluie', 'oiseaux']);
    expect(c.decodes).toBe(2);
    let tampons = c.sources.filter((s) => s.sorte === 'tampon');
    expect(tampons).toHaveLength(2);
    expect(tampons.every((s) => s.loop === false && s.demarree.length === 1)).toBe(true);
    // La lecture suivante est programmée avant la fin de la première : un fondu croisé, pas un raccord.
    const suivantes = differes.filter((d) => !d.annule);
    expect(suivantes.length).toBeGreaterThanOrEqual(2);
    jouerDifferes();
    tampons = c.sources.filter((s) => s.sorte === 'tampon');
    expect(tampons).toHaveLength(4);
    expect(tampons.every((s) => s.loop === false)).toBe(true);
    // Chaque lecture monte et descend par une courbe (le fondu).
    const courbes = c.gains.filter((g) => g.gain.appels.filter((a) => a === 'courbe').length === 2);
    expect(courbes.length).toBe(4);
  });

  it('le volume monte depuis 0 sur la durée demandée', () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer(FONDS, 2);
    const sortie = contextes[0].gains.find((g) => g.gain.appels.includes('set:0') && g.gain.appels.includes('rampe:1'));
    expect(sortie).toBeDefined();
  });

  it('les niveaux suivent la progression ; sans effet une fois coupé', () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer(FONDS, 0.8, 0);
    const c = contextes[0];
    const avant = c.gains.map((g) => g.gain.appels.length);
    lecteur.niveaux(0.25);
    const cibles = c.gains.flatMap((g) => g.gain.appels.filter((a) => a.startsWith('cible:')));
    expect(cibles).toEqual(['cible:0.75', 'cible:0.25']);
    lecteur.couper();
    const apresCoupe = c.gains.map((g) => g.gain.appels.length);
    lecteur.niveaux(0.9);
    expect(c.gains.map((g) => g.gain.appels.length)).toEqual(apresCoupe);
    expect(apresCoupe.length).toBeGreaterThanOrEqual(avant.length);
  });

  it('un chargement qui échoue ne lève rien : l\'animation continue, muette', async () => {
    const { lecteur, contextes } = banc({ charger: () => Promise.reject(new Error('hors ligne')) });
    expect(() => lecteur.allumer(FONDS)).not.toThrow();
    await attendre();
    expect(contextes[0].sources.filter((s) => s.sorte === 'tampon')).toHaveLength(0);
    expect(() => lecteur.fermer()).not.toThrow();
  });

  it('un décodage qui échoue ne lève rien non plus', async () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer([]);
    contextes[0].decodeAudioData = () => Promise.reject(new Error('illisible'));
    lecteur.couper();
    lecteur.allumer(FONDS);
    await attendre();
    expect(contextes[0].sources.filter((s) => s.sorte === 'tampon')).toHaveLength(0);
  });
});

describe('couper, suspendre, reprendre', () => {
  it('`couper` fait taire (descente, sources arrêtées) sans fermer le contexte', async () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer(FONDS);
    await attendre();
    const c = contextes[0];
    lecteur.couper(0.5);
    expect(lecteur.allume()).toBe(false);
    expect(c.close_).toBe(0);
    for (const s of c.sources) expect(s.arretee.length, s.sorte).toBeGreaterThan(0);
    const sortie = c.gains.find((g) => g.gain.appels.includes('rampe:1'))!;
    expect(sortie.gain.appels.slice(-1)[0]).toBe('rampe:0');
  });

  it('une lecture programmée avant `couper` ne repart pas après', async () => {
    const { lecteur, contextes, jouerDifferes } = banc();
    lecteur.allumer(FONDS);
    await attendre();
    const c = contextes[0];
    const avant = c.sources.length;
    lecteur.couper();
    jouerDifferes();
    expect(c.sources.length).toBe(avant);
  });

  it('`suspendre` suspend le contexte ; `reprendre` ne le relance que si le son était allumé', () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer(FONDS);
    const c = contextes[0];
    const relances = c.resume_;
    lecteur.suspendre();
    expect(c.suspend_).toBe(1);
    lecteur.reprendre();
    expect(c.resume_).toBe(relances + 1);
    lecteur.couper();
    lecteur.suspendre();
    lecteur.reprendre();
    expect(c.resume_).toBe(relances + 1);
  });

  it('un contexte suspendu à l\'allumage est relancé (geste de la personne)', () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer([]);
    const c = contextes[0];
    lecteur.couper();
    c.state = 'suspended';
    lecteur.allumer(FONDS);
    expect(c.resume_).toBe(1);
  });
});

describe('fermer', () => {
  it('arrête toutes les sources et ferme le contexte — même appelé deux fois, une seule fermeture', async () => {
    const { lecteur, contextes, jouerDifferes } = banc();
    lecteur.allumer(FONDS);
    await attendre();
    lecteur.son.nappe(0.5);
    lecteur.son.note(440);
    const c = contextes[0];
    expect(c.sources.length).toBeGreaterThan(4);
    lecteur.fermer();
    lecteur.fermer();
    for (const s of c.sources) expect(s.arretee.length, s.sorte).toBeGreaterThan(0);
    jouerDifferes();
    jouerDifferes();
    expect(c.close_).toBe(1);
    expect(lecteur.allume()).toBe(false);
  });

  it('fermé, il ne se rallume plus et ne recrée aucun contexte', () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer(FONDS);
    lecteur.fermer();
    lecteur.allumer(FONDS);
    expect(contextes).toHaveLength(1);
    expect(lecteur.allume()).toBe(false);
  });

  it('une boucle chargée après la fermeture ne démarre pas', async () => {
    let livrer: (b: ArrayBuffer) => void = () => {};
    const { lecteur, contextes } = banc({ charger: () => new Promise<ArrayBuffer>((ok) => (livrer = ok)) });
    lecteur.allumer([FONDS[0]]);
    lecteur.fermer();
    livrer(new ArrayBuffer(8));
    await attendre();
    expect(contextes[0].sources.filter((s) => s.sorte === 'tampon')).toHaveLength(0);
  });
});

describe('la poignée des scènes', () => {
  it('sans effet quand le son est coupé (avant tout allumage, après `couper`, après `fermer`)', () => {
    const { lecteur, contextes } = banc();
    lecteur.son.note(440);
    lecteur.son.nappe(1);
    expect(contextes).toHaveLength(0);
    lecteur.allumer([]);
    const c = contextes[0];
    lecteur.couper();
    const n = c.sources.length;
    lecteur.son.note(440);
    lecteur.son.nappe(1);
    expect(c.sources.length).toBe(n);
    lecteur.fermer();
    lecteur.son.note(440);
    expect(c.sources.length).toBe(n);
  });

  it('allumé : une note crée deux oscillateurs brefs, arrêtés après leur durée', () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer([]);
    const c = contextes[0];
    lecteur.son.note(392, 0.12, 2.4);
    const oscs = c.sources.filter((s) => s.sorte === 'oscillateur');
    expect(oscs).toHaveLength(2);
    expect(oscs.map((o) => o.frequency.value)).toEqual([392, 784]);
    for (const o of oscs) expect(o.arretee[0]).toBeCloseTo(c.currentTime + 0.01 + 2.4 + 0.1);
  });

  it('allumé : la nappe se crée une fois, puis glisse vers le niveau demandé', () => {
    const { lecteur, contextes } = banc();
    lecteur.allumer([]);
    const c = contextes[0];
    lecteur.son.nappe(0.25);
    const n = c.sources.length;
    expect(n).toBe(15); // cinq notes × deux voix désaccordées, plus un battement lent par note
    lecteur.son.nappe(0.8);
    expect(c.sources.length).toBe(n);
    expect(c.gains.some((g) => g.gain.appels.includes('cible:0.8'))).toBe(true);
  });
});
