/**
 * Le modèle de « Les ronds dans l'eau » (P15/S11) : même graine → mêmes éléments, quelle que soit la
 * cadence ; valeurs bornées sur toute la séquence et au-delà ; des ronds naissent seuls, sans aucun
 * toucher ; une note par rond (la libellule exceptée) ; pause = rien ne change. La peinture est jouée
 * contre une toile doublée qui enregistre les appels.
 */
import { describe, expect, it } from 'vitest';
import { progressionAffichee } from '../types';
import {
  DUREE_NOTE_S,
  FIXE_RONDS,
  FORCE_NOTE,
  GAMME,
  H,
  MAX_RONDS,
  NENUPHARS,
  PAS_S,
  P_REPOS,
  SAUT_MAX_S,
  T_REPOS_S,
  VIE_ROND_S,
  W,
  anneauxDe,
  avancer,
  creerEtat,
  graineDe,
  imageRonds,
  prendreNotes,
  toucher,
  type EtatRonds,
} from './modele';
import ronds from './index';
import { peindreRonds } from './Ronds';

const D = 180;
const GRAINE = graineDe(0.37);

/** Fait avancer un état jusqu'à `fin` (s) par pas de `pas` (s), en relevant les notes au passage. */
function jouer(e: EtatRonds, fin: number, pas: number, lever?: (e: EtatRonds, t: number) => void): number[] {
  const notes: number[] = [];
  for (let t = pas; ; t += pas) {
    const tt = Math.min(t, fin);
    avancer(e, tt);
    lever?.(e, tt);
    notes.push(...prendreNotes(e));
    if (tt >= fin) break;
  }
  return notes;
}

describe('la graine', () => {
  it('graineDe : un entier valide pour le tirage, même hors bornes', () => {
    for (const x of [0, 0.5, 0.999999, 1, -1, 2, Number.NaN, Number.POSITIVE_INFINITY]) {
      const g = graineDe(x);
      expect(Number.isInteger(g)).toBe(true);
      expect(g).toBeGreaterThanOrEqual(1);
      expect(g).toBeLessThan(2147483647);
    }
  });

  it('même graine → mêmes ronds, mêmes poissons, mêmes notes ; autre graine → autre scène', () => {
    const a = creerEtat(GRAINE, false);
    const b = creerEtat(GRAINE, false);
    const c = creerEtat(graineDe(0.81), false);
    const na = jouer(a, 60, 0.05);
    const nb = jouer(b, 60, 0.05);
    const nc = jouer(c, 60, 0.05);
    expect(a).toEqual(b);
    expect(na).toEqual(nb);
    expect(imageRonds(a)).toEqual(imageRonds(b));
    expect(nc).not.toEqual(na);
    expect(imageRonds(c)).not.toEqual(imageRonds(a));
  });

  it('la cadence d\'affichage ne change rien : mêmes images à 60, 30 images par seconde ou par grands bonds', () => {
    const etats = [0.016, 0.033, 1, 7.3].map((pas) => {
      const e = creerEtat(GRAINE, false);
      jouer(e, 60, pas);
      return e;
    });
    for (const e of etats.slice(1)) {
      expect(e).toEqual(etats[0]);
      expect(imageRonds(e)).toEqual(imageRonds(etats[0]));
    }
  });
});

describe('des ronds naissent seuls, sans aucun toucher', () => {
  it('le premier à 0,3 s, puis un toutes les 1,8 à 3,6 s ; chacun sonne une note de la gamme', () => {
    const e = creerEtat(GRAINE, false);
    expect(jouer(e, 0.25, PAS_S)).toEqual([]);
    expect(e.ronds).toEqual([]);
    const notes = jouer(e, 60, PAS_S);
    expect(e.compteurs.doigt).toBe(0);
    expect(e.compteurs.seuls).toBeGreaterThanOrEqual(17);
    expect(e.compteurs.seuls).toBeLessThanOrEqual(34);
    expect(notes).toHaveLength(e.compteurs.seuls);
    for (const n of notes) expect(GAMME).toContain(n);
  });

  it('le premier rond est là peu après 0,3 s', () => {
    const e = creerEtat(GRAINE, false);
    avancer(e, 0.5);
    expect(e.ronds).toHaveLength(1);
    expect(e.ronds[0].t).toBeCloseTo(0.3, 1);
    expect(prendreNotes(e)).toHaveLength(1);
    expect(prendreNotes(e)).toEqual([]);
  });

  it('une séquence entière : toujours des ronds à l\'image, et ils continuent bien au-delà de la durée', () => {
    const e = creerEtat(GRAINE, false);
    let vides = 0;
    for (let t = 5; t <= 600; t += 0.5) {
      avancer(e, t);
      if (imageRonds(e).anneaux.length === 0) vides += 1;
    }
    // Un rond dure 4,5 s et il en naît un toutes les 3,6 s au plus : l'eau n'est jamais longtemps vide.
    expect(vides).toBe(0);
    expect(e.t).toBeGreaterThan(D);
    expect(e.compteurs.seuls).toBeGreaterThan(150);
  });

  it('les ronds nés seuls tombent dans l\'eau visible, loin des bords', () => {
    const e = creerEtat(GRAINE, false);
    const vus: number[][] = [];
    for (let t = PAS_S; t < 300; t += PAS_S) {
      const avant = e.compteurs.seuls;
      avancer(e, t);
      // Le rond né seul est posé le premier du pas ; celui de la libellule, s'il y en a un, vient après.
      const ne = e.compteurs.seuls > avant ? e.ronds.find((r) => r.t === e.t) : undefined;
      if (ne) vus.push([ne.x, ne.y]);
    }
    expect(vus.length).toBeGreaterThan(50);
    for (const [x, y] of vus) {
      expect(x).toBeGreaterThanOrEqual(40);
      expect(x).toBeLessThanOrEqual(W - 40);
      expect(y).toBeGreaterThanOrEqual(60);
      expect(y).toBeLessThanOrEqual(H - 50);
    }
  });
});

describe('la libellule ne sonne pas', () => {
  it('elle laisse des ronds, mais aucune note : une note par rond né seul ou sous le doigt', () => {
    const e = creerEtat(GRAINE, false);
    const notes = jouer(e, 600, 0.25);
    expect(e.compteurs.libellule).toBeGreaterThan(5);
    expect(notes).toHaveLength(e.compteurs.seuls + e.compteurs.doigt);
  });
});

describe('le toucher', () => {
  it('fait naître un rond sous le doigt, avec sa note ; les poissons proches s\'écartent, les autres non', () => {
    const e = creerEtat(GRAINE, false);
    avancer(e, 0.2);
    expect(e.ronds).toEqual([]);
    const [proche, , loin] = e.poissons;
    const avant = { dir: proche.dir, dirLoin: loin.dir };
    // Le poisson 0 nage à droite, vers x = 78 : on touche à sa droite → il part à gauche.
    toucher(e, 120, 210);
    expect(e.ronds).toHaveLength(1);
    expect(e.ronds[0]).toMatchObject({ x: 120, y: 210 });
    expect(e.compteurs.doigt).toBe(1);
    expect(prendreNotes(e)).toHaveLength(1);
    expect(proche.fuite).toBe(1);
    expect(proche.dir).toBe(-1);
    expect(avant.dir).toBe(1);
    expect(loin.fuite).toBe(0);
    expect(loin.dir).toBe(avant.dirLoin);
  });

  it('un poisson qui a peur nage plus vite, puis se calme', () => {
    const e = creerEtat(GRAINE, false);
    avancer(e, 0.2);
    const f = e.poissons[0];
    toucher(e, 120, 210);
    const x0 = f.x;
    avancer(e, e.t + 0.5);
    const fuite = Math.abs(f.x - x0);
    expect(fuite).toBeGreaterThan(16 * 0.5 * 2);
    avancer(e, e.t + 5);
    expect(f.fuite).toBeLessThan(0.001);
  });

  it('un toucher hors de l\'image est ramené dans l\'image ; un toucher sans coordonnée est ignoré', () => {
    const e = creerEtat(GRAINE, false);
    toucher(e, -50, 9999);
    expect(e.ronds[0]).toMatchObject({ x: 0, y: H });
    toucher(e, Number.NaN, 10);
    expect(e.ronds).toHaveLength(1);
    expect(e.compteurs.doigt).toBe(1);
  });

  it('un rond sous le doigt s\'élargit et s\'efface : ses trois anneaux partent à 0,45 s d\'écart', () => {
    const r = { x: 100, y: 100, t: 10 };
    expect(anneauxDe(r, 10)).toEqual([]);
    expect(anneauxDe(r, 10.5)).toHaveLength(2);
    expect(anneauxDe(r, 11.5)).toHaveLength(3);
    const a = anneauxDe(r, 12);
    expect(a[0].ray).toBeCloseTo(72);
    expect(a[1].ray).toBeCloseTo((2 - 0.45) * 36);
    expect(a[0].alpha).toBeCloseTo(0.6 - 2 * 0.14);
    // Il s'efface avant sa disparition : à faible contraste (C19), jamais plus que 0,6.
    expect(anneauxDe(r, 10 + VIE_ROND_S - 0.01).every((x) => x.alpha < 0.12)).toBe(true);
    for (let age = 0; age < VIE_ROND_S; age += 0.05) {
      for (const x of anneauxDe(r, 10 + age)) {
        expect(x.alpha).toBeGreaterThanOrEqual(0);
        expect(x.alpha).toBeLessThanOrEqual(0.6);
      }
    }
  });

  it('en rafale, jamais plus de MAX_RONDS ronds à l\'écran', () => {
    const e = creerEtat(GRAINE, false);
    for (let i = 0; i < 300; i++) toucher(e, (i * 37) % W, (i * 53) % H);
    expect(e.ronds.length).toBeLessThanOrEqual(MAX_RONDS);
    expect(e.notes).toHaveLength(300);
  });
});

describe('valeurs bornées, sur toute la séquence et au-delà', () => {
  it('rien n\'est NaN ; poissons, libellule et feuille restent dans leurs bornes', () => {
    const e = creerEtat(GRAINE, false);
    const instants = [...Array.from({ length: 400 }, (_, i) => (i + 1) * 0.5), 600, 1800, 3600];
    for (const t of instants) {
      avancer(e, t);
      const im = imageRonds(e);
      expect(JSON.stringify(im)).not.toMatch(/null|NaN/);
      for (const f of im.poissons) {
        expect(f.x).toBeGreaterThan(-80);
        expect(f.x).toBeLessThan(W + 80);
        expect(f.y).toBeGreaterThan(30);
        expect(f.y).toBeLessThan(H - 20);
        expect(f.queue).toBeGreaterThanOrEqual(-1);
        expect(f.queue).toBeLessThanOrEqual(1);
      }
      expect(im.libellule.x).toBeGreaterThanOrEqual(0);
      expect(im.libellule.x).toBeLessThanOrEqual(W);
      expect(im.libellule.y).toBeGreaterThanOrEqual(0);
      expect(im.libellule.y).toBeLessThanOrEqual(H);
      expect(im.libellule.vol).toBeGreaterThanOrEqual(0.45);
      expect(im.libellule.vol).toBeLessThanOrEqual(1);
      expect(im.feuille.x).toBeGreaterThanOrEqual(-30);
      expect(im.feuille.x).toBeLessThanOrEqual(W + 31);
      expect(im.feuille.y).toBeGreaterThan(100);
      expect(im.feuille.y).toBeLessThan(H);
      expect(im.reflets).toHaveLength(3);
      expect(im.nenuphars).toHaveLength(NENUPHARS.length);
      for (const r of e.ronds) {
        expect(e.t - r.t).toBeLessThan(VIE_ROND_S);
        expect(e.t - r.t).toBeGreaterThanOrEqual(0);
      }
      expect(e.ronds.length).toBeLessThanOrEqual(MAX_RONDS);
      for (const a of im.anneaux) {
        expect(a.ray).toBeGreaterThan(0);
        expect(a.alpha).toBeGreaterThanOrEqual(0);
        expect(a.alpha).toBeLessThanOrEqual(0.6);
      }
    }
  });

  it('la feuille traverse l\'image et revient par la gauche', () => {
    const e = creerEtat(GRAINE, false);
    let reparti = false;
    let avant = e.feuille.x;
    for (let t = 1; t <= 120; t++) {
      avancer(e, t);
      if (e.feuille.x < avant) reparti = true;
      avant = e.feuille.x;
    }
    expect(reparti).toBe(true);
  });

  it('un gros retard est sauté, sans boucler pendant des minutes', () => {
    const e = creerEtat(GRAINE, false);
    avancer(e, 100000);
    expect(e.t).toBeGreaterThanOrEqual(100000 - PAS_S);
    expect(e.t).toBeLessThanOrEqual(100000);
    expect(SAUT_MAX_S).toBe(20);
    expect(e.ronds.length).toBeLessThanOrEqual(MAX_RONDS);
  });
});

describe('la pause', () => {
  it('même temps, ou temps qui recule : rien ne change', () => {
    const e = creerEtat(GRAINE, false);
    avancer(e, 30);
    toucher(e, 100, 100);
    const copie = structuredClone(e);
    const image = imageRonds(e);
    avancer(e, 30);
    avancer(e, 30.005);
    avancer(e, 12);
    avancer(e, Number.NaN);
    expect(e).toEqual(copie);
    expect(imageRonds(e)).toEqual(image);
  });
});

describe('état de repos (vignette, mouvement réduit)', () => {
  it('trois ronds déjà posés sur l\'eau, trois poissons dessous, aucune note', () => {
    const e = creerEtat(1, true);
    expect(e.t).toBe(T_REPOS_S);
    expect(e.ronds).toHaveLength(3);
    expect(e.poissons).toHaveLength(3);
    expect(e.notes).toEqual([]);
    const im = imageRonds(e);
    expect(im.poissons).toHaveLength(3);
    // Les trois ronds ont des âges de 2,0, 0,6 et 3,0 s : 3 + 2 + 3 anneaux.
    expect(im.anneaux).toHaveLength(8);
  });

  it('indépendant de la graine : la même image pour tout le monde', () => {
    expect(imageRonds(creerEtat(1, true))).toEqual(imageRonds(creerEtat(GRAINE, true)));
  });

  it('une image pour toute la séquence : celle de la progression 0,30', () => {
    expect(ronds.fixe).toBe(FIXE_RONDS);
    expect(P_REPOS).toBe(0.3);
    for (const p of [0, 0.4, 1]) expect(progressionAffichee(FIXE_RONDS, p, true)).toBe(0.3);
  });
});

describe('la définition', () => {
  it('disponible, avec sa scène, sa vignette, son ruisseau constant à 0,8 et sa phrase unique', () => {
    expect(ronds.disponible).toBe(true);
    expect(ronds.id).toBe('ronds');
    expect(ronds.fonds.map((f) => f.boucle)).toEqual(['ruisseau']);
    for (const p of [0, 0.3, 1]) expect(ronds.fonds[0].niveau(p)).toBe(0.8);
    expect(ronds.phrases.map((p) => [p.cle, p.a, p.fixe?.cle])).toEqual([['ronds-1', 0, 'ronds-1-fixe']]);
  });

  it('la note de carillon : force et durée de la maquette', () => {
    expect(FORCE_NOTE).toBe(0.12);
    expect(DUREE_NOTE_S).toBe(2.4);
    expect(GAMME).toEqual([392, 440, 523.25, 587.33, 659.25, 783.99]);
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
  it('peint sans erreur à tout instant, au repos comme en route', () => {
    for (const t of [0, 0.5, 3, 12, 60, 179.9, 180, 600]) {
      const e = creerEtat(GRAINE, false);
      avancer(e, t);
      toucher(e, 140, 160);
      for (const etat of [e, creerEtat(GRAINE, true)]) {
        const { ctx, journal } = toileEnregistreuse();
        expect(() => peindreRonds(ctx, etat)).not.toThrow();
        expect(journal.length).toBeGreaterThan(60);
        expect(journal.some((l) => /NaN|undefined/.test(l)), String(t)).toBe(false);
      }
    }
  });

  it('le même état donne la même suite d\'appels (rien d\'aléatoire, rien d\'horloger dans la peinture)', () => {
    const a = toileEnregistreuse();
    const b = toileEnregistreuse();
    const e = creerEtat(GRAINE, false);
    avancer(e, 75.6);
    peindreRonds(a.ctx, e);
    peindreRonds(b.ctx, e);
    expect(a.journal).toEqual(b.journal);
  });

  it('les ronds sont peints en ellipses blanches à faible contraste, aplaties à 45 %', () => {
    const e = creerEtat(1, true);
    const { ctx, journal } = toileEnregistreuse();
    peindreRonds(ctx, e);
    const traits = journal.filter((l) => l.startsWith('strokeStyle=rgba(255,255,255,'));
    expect(traits).toHaveLength(8);
    for (const l of traits) expect(Number(l.split(',')[3].replace(')', ''))).toBeLessThanOrEqual(0.6);
  });

  it('la scène ne lit que `temps()` : ni horloge, ni tirage propre', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/regarder/ronds/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([chemin]) => !chemin.endsWith('.test.ts'));
    expect(sources.length).toBe(4);
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/performance\.now|Date\.now|new Date|Math\.random|requestAnimationFrame/);
      // Rien d'importé hors de ../types, ../toile, React et son dossier.
      for (const [, de] of source.matchAll(/from '([^']+)'/g)) {
        expect(['react', '../types', '../toile'].includes(de) || de.startsWith('./'), `${chemin} : ${de}`).toBe(true);
      }
    }
  });

  it('aucun stockage, aucun contexte audio, rien de la consultation ni de « Jouer »', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/regarder/ronds/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([chemin]) => !chemin.endsWith('.test.ts'));
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/localStorage|sessionStorage|AudioContext|src\/features|patient\/jouer/);
    }
  });
});
