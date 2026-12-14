/**
 * Le modèle du « Ciel qui se dégage » (P15/S9) : même graine → mêmes éléments ; valeurs bornées sur
 * toute la séquence ; état final stable ; pause (la scène ne dépend que du temps) ; testé à de
 * nombreux instants, pas seulement à t = 0. La peinture est jouée contre une toile doublée qui
 * enregistre les appels : aucune erreur, et la même image pour la même entrée.
 */
import { describe, expect, it } from 'vitest';
import { etapeFixe, progressionAffichee } from '../types';
import {
  BRINS,
  FEUILLES,
  FIXE_CIEL,
  GOUTTES,
  GRAINE_CIEL,
  H,
  NUAGES,
  P_REPOS,
  SOL,
  T_REPOS_S,
  W,
  agitation,
  elementsCiel,
  imageCiel,
  integraleAgitation,
  suiteGraine,
  vent,
  type EntreeCiel,
  type ImageCiel,
} from './modele';
import ciel from './index';
import { peindreCiel } from './Ciel';

const D = 180;
/** Des instants répartis sur toute la séquence, et au-delà. */
const INSTANTS = [0, 0.5, 3, 14, 27, 40, 54, 60, 83.7, 90, 111.6, 135, 162, 172.8, 179.9, 180, 200, 600];
const entree = (t: number, actif = true): EntreeCiel => ({ t, p: Math.min(1, t / D), dureeS: D, actif });
/** Une couleur `rgba(r,g,b,a)` aux composantes valides. */
const RGBA = /^rgba\((\d{1,3}),(\d{1,3}),(\d{1,3}),(0|1|0?\.\d+|\d\.\d+e-\d+)\)$/;

function couleurValide(c: string): boolean {
  const m = RGBA.exec(c);
  if (!m) return false;
  const [r, g, b] = [m[1], m[2], m[3]].map(Number);
  const a = Number(m[4]);
  return [r, g, b].every((v) => v >= 0 && v <= 255) && a >= 0 && a <= 1;
}

describe('l\'agitation : averse au début, ciel clair à 0,9', () => {
  it('de 1 à 0, décroissante, nulle dès 0,9', () => {
    expect(agitation(0)).toBe(1);
    expect(agitation(0.9)).toBeCloseTo(0, 12);
    expect(agitation(1)).toBeCloseTo(0, 12);
    let avant = agitation(0);
    for (let p = 0.01; p <= 1.0001; p += 0.01) {
      const a = agitation(p);
      expect(a).toBeGreaterThanOrEqual(-1e-12);
      expect(a).toBeLessThanOrEqual(1);
      expect(a).toBeLessThanOrEqual(avant + 1e-12);
      avant = a;
    }
  });

  it('l\'intégrale, sous forme close, égale la somme pas à pas', () => {
    let s = 0;
    const dp = 1e-4;
    let p = 0;
    for (const cible of [0.1, 0.35, 0.5, 0.9, 1]) {
      while (p < cible - 1e-12) {
        s += dp * agitation(p + dp / 2);
        p += dp;
      }
      expect(integraleAgitation(cible)).toBeCloseTo(s, 6);
    }
    expect(integraleAgitation(-1)).toBe(0);
    expect(integraleAgitation(2)).toBeCloseTo(0.45, 12);
  });

  it('les fonds suivent le ciel : la pluie s\'efface, puis les oiseaux arrivent (planche 3)', () => {
    expect(ciel.fonds.map((f) => f.boucle)).toEqual(['pluie', 'oiseaux']);
    const [pluie, oiseaux] = ciel.fonds.map((f) => f.niveau);
    expect(pluie(0)).toBe(1);
    expect(oiseaux(0)).toBe(0);
    expect(pluie(1)).toBe(0);
    expect(oiseaux(1)).toBe(1);
    let avant = { pluie: 1, oiseaux: 0 };
    for (let p = 0; p <= 1.0001; p += 0.01) {
      for (const n of [pluie(p), oiseaux(p)]) {
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThanOrEqual(1);
      }
      // La pluie ne fait que baisser, les oiseaux que monter ; ils ne se croisent qu'en sourdine.
      expect(pluie(p)).toBeLessThanOrEqual(avant.pluie + 1e-12);
      expect(oiseaux(p)).toBeGreaterThanOrEqual(avant.oiseaux - 1e-12);
      expect(Math.min(pluie(p), oiseaux(p))).toBeLessThan(0.3);
      avant = { pluie: pluie(p), oiseaux: oiseaux(p) };
    }
  });
});

describe('le vent (nuages, feuilles, moulinet)', () => {
  it('sous forme close, il égale la somme pas à pas de la maquette (vx += dt · (0,5 + 3,2 A), rot += dt · (0,8 + 14 A))', () => {
    let vx = 30;
    let rot = 0;
    const dt = 0.01;
    let t = 0;
    for (const cible of [5, 40, 90, 162, 180, 240]) {
      while (t < cible - 1e-9) {
        const A = agitation(Math.min(1, (t + dt / 2) / D));
        vx += dt * (0.5 + A * 3.2);
        rot += dt * (0.8 + A * 14);
        t += dt;
      }
      const v = vent(cible, D);
      expect(v.vx).toBeCloseTo(vx, 3);
      expect(v.rot).toBeCloseTo(rot, 3);
    }
  });

  it('toujours croissant (rien ne recule), fort pendant l\'averse, faible quand le ciel est clair', () => {
    let avant = vent(0, D);
    expect(avant).toEqual({ vx: 30, rot: 0 });
    for (let t = 1; t <= 400; t++) {
      const v = vent(t, D);
      expect(v.vx).toBeGreaterThan(avant.vx);
      expect(v.rot).toBeGreaterThan(avant.rot);
      avant = v;
    }
    const vitesse = (t: number) => vent(t + 1, D).vx - vent(t, D).vx;
    expect(vitesse(1)).toBeGreaterThan(3.5);
    expect(vitesse(170)).toBeCloseTo(0.5, 6);
    expect(vitesse(300)).toBeCloseTo(0.5, 6);
  });

  it('une durée nulle ne lève rien : l\'air est calme', () => {
    expect(vent(10, 0)).toEqual({ vx: 35, rot: 8 });
    expect(vent(-5, D)).toEqual({ vx: 30, rot: 0 });
  });
});

describe('même graine → mêmes éléments', () => {
  it('la suite de la maquette : reproductible, dans ]0, 1[', () => {
    const a = suiteGraine(23);
    const b = suiteGraine(23);
    for (let i = 0; i < 200; i++) {
      const v = a();
      expect(v).toBe(b());
      expect(v).toBeGreaterThan(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('dix-sept nuages et huit feuilles, ceux de la maquette (graine 23) ; une autre graine en donne d\'autres', () => {
    expect(elementsCiel(GRAINE_CIEL)).toEqual(elementsCiel(GRAINE_CIEL));
    expect(NUAGES).toEqual(elementsCiel(23).nuages);
    expect(FEUILLES).toEqual(elementsCiel(23).feuilles);
    expect(NUAGES).toHaveLength(17);
    expect(FEUILLES).toHaveLength(8);
    expect(elementsCiel(24)).not.toEqual(elementsCiel(23));
  });

  it('les nuages : rangés du plus petit au plus grand, dans la moitié haute, chacun son seuil', () => {
    for (let i = 1; i < NUAGES.length; i++) expect(NUAGES[i].s).toBeGreaterThanOrEqual(NUAGES[i - 1].s);
    for (const n of NUAGES) {
      expect(n.y).toBeGreaterThanOrEqual(H * 0.03);
      expect(n.y).toBeLessThanOrEqual(H * 0.53);
      expect(n.s).toBeGreaterThanOrEqual(0.75);
      expect(n.s).toBeLessThanOrEqual(1.65);
      expect(n.seuil).toBeGreaterThanOrEqual(0.14);
      expect(n.seuil).toBeLessThan(0.95);
    }
    expect(new Set(NUAGES.map((n) => n.seuil)).size).toBe(17);
  });
});

describe('bornées sur toute la séquence', () => {
  /** Chaque nombre de l'image, à plat. */
  function nombres(im: ImageCiel): number[] {
    return [
      im.A,
      im.C,
      im.halo,
      im.soleil,
      im.rais.alpha,
      ...im.rais.x,
      im.arcEnCiel,
      ...im.nuages.flatMap((n) => [n.x, n.y, n.s, n.alpha, ...n.gonfle]),
      im.pluie.alpha,
      ...im.pluie.gouttes.flatMap((g) => [g.x, g.y]),
      im.oiseaux.alpha,
      ...im.oiseaux.liste.flatMap((o) => [o.x, o.y, o.battement]),
      im.arbre.penche,
      im.arbre.branche,
      im.moulinet,
      ...im.herbes.brins.flatMap((b) => [b.x, b.h, b.pli]),
      im.feuilles.alpha,
      ...im.feuilles.liste.flatMap((f) => [f.x, f.y, f.angle]),
    ];
  }

  /** Les instants balayés : toute la séquence, et au-delà (un pas irrégulier, pour ne rien aligner). */
  const BALAYAGE = Array.from({ length: 548 }, (_, i) => i * 0.73);
  /** Une règle par élément ; les écarts sont collectés, puis comparés à la liste vide (un seul `expect`). */
  const dans = (v: number, min: number, max: number) => v >= min && v < max;

  it('aucun nombre non fini, aucune couleur invalide, à tout instant, en mouvement et en image fixe', () => {
    const ecarts: string[] = [];
    for (const t of BALAYAGE) {
      for (const actif of [true, false]) {
        const im = imageCiel(entree(t, actif));
        if (!nombres(im).every(Number.isFinite)) ecarts.push(`${t} ${actif} : nombre non fini`);
        const couleurs = [im.ciel.haut, im.ciel.bas, im.prairie, im.bois, im.arbre.feuillage, im.herbes.couleur];
        for (const n of im.nuages) couleurs.push(n.dessous, n.dessus);
        for (const c of couleurs) if (!couleurValide(c)) ecarts.push(`${t} ${actif} : ${c}`);
      }
    }
    expect(ecarts).toEqual([]);
  });

  it('les opacités restent entre 0 et 1, l\'arc-en-ciel discret (au plus 0,5)', () => {
    const ecarts: string[] = [];
    for (const t of BALAYAGE) {
      const im = imageCiel(entree(t));
      const opacites = { halo: im.halo, soleil: im.soleil, rais: im.rais.alpha, pluie: im.pluie.alpha, oiseaux: im.oiseaux.alpha, feuilles: im.feuilles.alpha };
      for (const [nom, a] of Object.entries(opacites)) if (!(a >= 0 && a <= 1)) ecarts.push(`${t} ${nom} ${a}`);
      if (!(im.arcEnCiel >= 0 && im.arcEnCiel <= 0.5)) ecarts.push(`${t} arc ${im.arcEnCiel}`);
      for (const n of im.nuages) if (!(n.alpha > 0 && n.alpha <= 0.92)) ecarts.push(`${t} nuage ${n.alpha}`);
    }
    expect(ecarts).toEqual([]);
  });

  it('chaque élément reste dans sa bande de la scène', () => {
    const ecarts: string[] = [];
    for (const t of BALAYAGE) {
      const im = imageCiel(entree(t));
      for (const n of im.nuages) if (!dans(n.x, -120, W + 120) || !dans(n.y, 0, SOL)) ecarts.push(`${t} nuage ${n.x},${n.y}`);
      for (const g of im.pluie.gouttes) if (!dans(g.x, -30, W + 30) || !dans(g.y, 0, SOL)) ecarts.push(`${t} goutte ${g.x},${g.y}`);
      for (const o of im.oiseaux.liste) if (!dans(o.x, -80, W + 80) || !dans(o.y, H * 0.2, H * 0.45)) ecarts.push(`${t} oiseau ${o.x},${o.y}`);
      for (const f of im.feuilles.liste) if (!dans(f.x, -20, W + 20) || !dans(f.y, 0, H)) ecarts.push(`${t} feuille ${f.x},${f.y}`);
      if (im.herbes.brins.length !== BRINS) ecarts.push(`${t} brins ${im.herbes.brins.length}`);
      for (const b of im.herbes.brins) if (!dans(b.h, 20, 42) || Math.abs(b.pli) > 15 + 10.5) ecarts.push(`${t} brin ${b.h},${b.pli}`);
      if (Math.abs(im.arbre.penche) > 0.2 + 0.17) ecarts.push(`${t} arbre ${im.arbre.penche}`);
    }
    expect(ecarts).toEqual([]);
  });
});

describe('ce qu\'on voit, étape par étape', () => {
  it('au début : averse, nuages sombres et nombreux, feuilles dans le vent, ni arc-en-ciel ni oiseaux', () => {
    const im = imageCiel(entree(3));
    expect(im.pluie.gouttes).toHaveLength(GOUTTES);
    expect(im.pluie.alpha).toBeGreaterThan(0.4);
    expect(im.nuages.length).toBe(17);
    expect(im.feuilles.liste).toHaveLength(8);
    expect(im.arcEnCiel).toBe(0);
    expect(im.oiseaux.liste).toEqual([]);
  });

  it('les nuages se défont un à un : leur nombre ne fait que baisser', () => {
    let avant = 17;
    for (let t = 0; t <= D; t += 1) {
      const n = imageCiel(entree(t)).nuages.length;
      expect(n).toBeLessThanOrEqual(avant);
      avant = n;
    }
    expect(avant).toBe(0);
  });

  it('la pluie a cessé avant l\'arc-en-ciel ; les oiseaux viennent avec le bleu', () => {
    for (let t = 0; t <= D; t += 0.5) {
      const im = imageCiel(entree(t));
      if (im.arcEnCiel > 0) expect(im.pluie.alpha).toBe(0);
      if (im.oiseaux.alpha > 0) expect(im.C).toBeGreaterThan(0.7);
    }
    const fin = imageCiel(entree(170));
    expect(fin.arcEnCiel).toBeGreaterThan(0);
    expect(fin.oiseaux.liste).toHaveLength(4);
  });

  it('en fin d\'averse, les nuages qui restent sont blancs (C17 : pas de gris qui traîne quand le ciel s\'ouvre)', () => {
    for (let t = 0; t <= D; t += 0.5) {
      const im = imageCiel(entree(t));
      if (im.C < 0.7) continue;
      for (const n of im.nuages) {
        const [r, g, b] = RGBA.exec(n.dessus)!.slice(1, 4).map(Number);
        expect(Math.min(r, g, b), `${t}`).toBeGreaterThan(200);
      }
    }
  });
});

describe('état final stable, pause', () => {
  it('au-delà de la durée : le ciel clair, sans nuage ni pluie ni feuille, l\'arc-en-ciel et les oiseaux', () => {
    const fin = imageCiel(entree(D));
    expect(fin.A).toBeCloseTo(0, 12);
    for (const t of [181, 200, 260, 600, 3600]) {
      const im = imageCiel(entree(t));
      expect(im.A).toBe(fin.A);
      expect(im.ciel).toEqual(fin.ciel);
      expect(im.prairie).toBe(fin.prairie);
      expect(im.herbes.couleur).toBe(fin.herbes.couleur);
      expect(im.halo).toBe(fin.halo);
      expect(im.soleil).toBe(1);
      expect(im.arcEnCiel).toBe(fin.arcEnCiel);
      expect(im.nuages).toEqual([]);
      expect(im.pluie).toEqual({ alpha: 0, gouttes: [] });
      expect(im.feuilles).toEqual({ alpha: 0, liste: [] });
      expect(im.oiseaux.liste).toHaveLength(4);
    }
  });

  it('pause : la scène ne dépend que du temps — même instant → même image, à tout instant', () => {
    for (const t of INSTANTS) {
      expect(imageCiel(entree(t))).toEqual(imageCiel(entree(t)));
      expect(imageCiel(entree(t, false))).toEqual(imageCiel(entree(t, false)));
    }
  });

  it('image fixe (vignette, mouvement réduit) : le vent au repos de la maquette', () => {
    const a = imageCiel({ t: T_REPOS_S, p: 0.15, dureeS: D, actif: false });
    const b = imageCiel({ t: T_REPOS_S, p: 0.15, dureeS: 1, actif: false });
    expect(a).toEqual(b);
    expect(a.moulinet).toBe(0);
  });

  it('mouvement réduit : quatre images, une par phrase (planche 6)', () => {
    expect(ciel.fixe).toBe(FIXE_CIEL);
    expect(ciel.phrases.map((p) => p.a).slice(1)).toEqual(FIXE_CIEL.bornes);
    const montrees = [0.1, 0.4, 0.7, 0.95].map((p) => progressionAffichee(FIXE_CIEL, p, true));
    expect(montrees).toEqual([0.15, 0.46, 0.76, 0.96]);
    expect([0.1, 0.4, 0.7, 0.95].map((p) => etapeFixe(FIXE_CIEL, p))).toEqual([0, 1, 2, 3]);
    // La première image montre l'averse, la dernière le ciel clair.
    const premiere = imageCiel({ t: T_REPOS_S, p: FIXE_CIEL.images[0], dureeS: D, actif: false });
    const derniere = imageCiel({ t: T_REPOS_S, p: FIXE_CIEL.images[3], dureeS: D, actif: false });
    expect(premiere.pluie.alpha).toBeGreaterThan(0);
    expect(derniere.pluie.alpha).toBe(0);
    expect(derniere.oiseaux.alpha).toBeGreaterThan(0);
  });

  it('le ciel est disponible, avec sa scène et sa vignette', () => {
    expect(ciel.disponible).toBe(true);
    expect(ciel.id).toBe('ciel');
    expect(P_REPOS).toBe(0.35);
    expect(ciel.Scene.name).toBe('Ciel');
    expect(ciel.Vignette.name).toBe('Vignette');
  });
});

/** Une toile doublée : chaque appel est enregistré, chaque propriété réglée aussi. */
function toileEnregistreuse() {
  const journal: string[] = [];
  const degrade = { addColorStop: (o: number, c: string) => journal.push(`stop ${o} ${c}`) };
  const ctx = new Proxy({} as Record<string, unknown>, {
    get(_cible, nom: string) {
      if (nom === 'createLinearGradient' || nom === 'createRadialGradient') return () => degrade;
      return (...args: unknown[]) => journal.push(`${nom}(${args.map((a) => (typeof a === 'number' ? a.toFixed(2) : String(a))).join(',')})`);
    },
    set(_cible, nom: string, valeur: unknown) {
      journal.push(`${nom}=${String(valeur)}`);
      return true;
    },
  });
  return { ctx: ctx as unknown as CanvasRenderingContext2D, journal };
}

describe('la peinture', () => {
  it('peint sans erreur à tout instant, en mouvement et en image fixe', () => {
    for (const t of INSTANTS) {
      for (const actif of [true, false]) {
        const { ctx, journal } = toileEnregistreuse();
        expect(() => peindreCiel(ctx, entree(t, actif))).not.toThrow();
        expect(journal.length).toBeGreaterThan(100);
        expect(journal.some((l) => /NaN|undefined|Infinity/.test(l)), String(t)).toBe(false);
      }
    }
  });

  it('la même entrée donne la même suite d\'appels (rien d\'aléatoire, rien d\'horloger dans la peinture)', () => {
    const a = toileEnregistreuse();
    const b = toileEnregistreuse();
    const e = entree(54);
    peindreCiel(a.ctx, e);
    peindreCiel(b.ctx, e);
    expect(a.journal).toEqual(b.journal);
  });

  it('l\'opacité globale revient toujours à 1 après les nuages', () => {
    const { ctx, journal } = toileEnregistreuse();
    peindreCiel(ctx, entree(40));
    const opacites = journal.filter((l) => l.startsWith('globalAlpha='));
    expect(opacites.length).toBeGreaterThan(0);
    expect(opacites[opacites.length - 1]).toBe('globalAlpha=1');
  });

  it('la scène ne lit que `temps()` : ni horloge, ni tirage propre', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/regarder/ciel/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([chemin]) => !chemin.endsWith('.test.ts'));
    expect(sources.length).toBe(4);
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/performance\.now|Date\.now|new Date|Math\.random|requestAnimationFrame|AudioContext|localStorage/);
      // Rien d'importé hors de ../types, ../toile, React et son dossier.
      for (const [, de] of source.matchAll(/from '([^']+)'/g)) {
        expect(['react', '../types', '../toile'].includes(de) || de.startsWith('./'), `${chemin} : ${de}`).toBe(true);
      }
    }
  });
});
