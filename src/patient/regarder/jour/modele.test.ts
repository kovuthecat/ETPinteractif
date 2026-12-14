/**
 * Le modèle du « Lever du jour » (P15/S10) : même graine → mêmes éléments ; valeurs bornées sur toute
 * la séquence ; état final stable (il fait jour, et la scène y reste) ; en pause, la même image ;
 * testé à de nombreux instants, pas seulement à t = 0. La peinture est jouée contre une toile
 * doublée qui enregistre les appels : aucune erreur, et la même image pour la même entrée.
 */
import { describe, expect, it } from 'vitest';
import { etapeFixe, progressionAffichee } from '../types';
import {
  ELEMENTS,
  FIXE_JOUR,
  H,
  HORIZON,
  P_REPOS,
  T_REPOS_S,
  W,
  brume,
  ciel,
  couleurNuages,
  elementsDe,
  etoiles,
  imageJour,
  lucioles,
  niveauNappe,
  niveauNappeA,
  niveauOiseaux,
  soleil,
  type EntreeJour,
} from './modele';
import jour from './index';
import { peindreJour } from './Jour';

const D = 180;
const D_MS = D * 1000;
/** Des instants répartis sur toute la séquence, et au-delà (secondes). */
const INSTANTS = [0, 0.5, 3, 20, 30, 45, 63, 90, 108, 120, 153, 170, 179.9, 180, 200, 600];
const P_GRILLE = Array.from({ length: 41 }, (_, i) => i / 40);

/** `rgba(r,g,b,a)` ou `#rrggbb` → [r, g, b, a]. */
function couleur(s: string): [number, number, number, number] | null {
  const m = /^rgba\(([^,]+),([^,]+),([^,]+),([^)]+)\)$/.exec(s);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
  const h = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(s);
  if (h) return [parseInt(h[1], 16), parseInt(h[2], 16), parseInt(h[3], 16), 1];
  return null;
}

describe('les éléments : même graine, mêmes éléments', () => {
  it('ceux de la scène sont ceux de la maquette (graine 7) : 46 étoiles, 10 lucioles, 4 nuages', () => {
    expect(ELEMENTS).toEqual(elementsDe(7));
    expect(ELEMENTS.etoiles).toHaveLength(46);
    expect(ELEMENTS.lucioles).toHaveLength(10);
    expect(ELEMENTS.nuages).toHaveLength(4);
  });

  it('même graine → mêmes éléments ; autre graine → autres éléments', () => {
    expect(elementsDe(7)).toEqual(elementsDe(7));
    expect(elementsDe(11)).toEqual(elementsDe(11));
    expect(elementsDe(11)).not.toEqual(elementsDe(7));
  });

  it('chacun à sa place : étoiles dans le haut du ciel, lucioles au-dessus du lac, nuages en altitude', () => {
    for (const e of ELEMENTS.etoiles) {
      expect(e.x).toBeGreaterThanOrEqual(0);
      expect(e.x).toBeLessThan(W);
      expect(e.y).toBeLessThan(H * 0.55);
      expect(e.rayon).toBeGreaterThanOrEqual(0.6);
      expect(e.rayon).toBeLessThanOrEqual(1.7);
    }
    for (const l of ELEMENTS.lucioles) {
      expect(l.y).toBeGreaterThanOrEqual(H * 0.56);
      expect(l.y).toBeLessThanOrEqual(H * 0.86);
    }
    for (const n of ELEMENTS.nuages) {
      expect(n.y).toBeGreaterThanOrEqual(H * 0.1);
      expect(n.y).toBeLessThanOrEqual(H * 0.4);
      expect(n.vitesse).toBeGreaterThanOrEqual(4);
      expect(n.vitesse).toBeLessThanOrEqual(9);
    }
  });
});

describe('la lumière suit la progression', () => {
  it('la nuit au début : étoiles, lune et lucioles visibles, soleil sous l\'horizon, aucun oiseau', () => {
    const im = imageJour({ t: 0.5, p: 0 });
    expect(im.ciel.haut).toBe('rgba(22,28,58,1)');
    expect(Math.max(...im.etoiles.map((e) => e.alpha))).toBeGreaterThan(0.5);
    expect(im.lune.alpha).toBe(1);
    expect(Math.max(...im.lucioles.map((l) => l.alpha))).toBeGreaterThan(0.3);
    expect(im.soleil.y).toBeGreaterThan(HORIZON);
    expect(im.oiseaux.alpha).toBe(0);
    expect(im.soleil.rayons).toBe(0);
  });

  it('le jour à la fin : ciel clair, soleil haut, oiseaux là, ni étoile, ni lune, ni luciole', () => {
    const im = imageJour({ t: D, p: 1 });
    expect(im.ciel.haut).toBe('rgba(140,190,226,1)');
    expect(im.soleil.y).toBeCloseTo(H * 0.3);
    expect(im.oiseaux.alpha).toBeCloseTo(0.8);
    expect(im.etoiles.every((e) => e.alpha === 0)).toBe(true);
    expect(im.lune.alpha).toBe(0);
    expect(im.lucioles.every((l) => l.alpha === 0)).toBe(true);
    expect(im.couleurNuages).toBe('rgba(255,255,255,0.8)');
  });

  it('le ciel s\'éclaire sans jamais s\'assombrir ni sauter (C20 : sans saut de lumière)', () => {
    let avant = { haut: couleur(ciel(0).haut)!, bas: couleur(ciel(0).bas)! };
    for (let i = 1; i <= 1000; i++) {
      const c = ciel(i / 1000);
      const ici = { haut: couleur(c.haut)!, bas: couleur(c.bas)! };
      for (const k of ['haut', 'bas'] as const) {
        for (let j = 0; j < 3; j++) {
          expect(ici[k][j]).toBeGreaterThanOrEqual(avant[k][j]);
          expect(ici[k][j] - avant[k][j]).toBeLessThanOrEqual(1);
        }
      }
      avant = ici;
    }
  });

  it('le soleil monte toujours, sans à-coup', () => {
    let y = soleil(0, 0).y;
    for (let i = 1; i <= 1000; i++) {
      const s = soleil(0, i / 1000);
      expect(s.y).toBeLessThanOrEqual(y);
      expect(y - s.y).toBeLessThan(0.5);
      y = s.y;
    }
  });

  it('les nuages passent du sombre au rose puis au blanc, sans saut d\'opacité à mi-chemin', () => {
    const avant = couleur(couleurNuages(0.4999))!;
    const apres = couleur(couleurNuages(0.5))!;
    for (let j = 0; j < 4; j++) expect(Math.abs(avant[j] - apres[j])).toBeLessThanOrEqual(1);
    for (let i = 0; i < 1000; i++) {
      const a = couleur(couleurNuages(i / 1000))!;
      const b = couleur(couleurNuages((i + 1) / 1000))!;
      expect(Math.abs(b[3] - a[3])).toBeLessThan(0.01);
    }
  });

  it('aucun rouge saturé, à aucun moment : quand le rouge domine, le vert le suit (C20)', () => {
    for (const p of P_GRILLE) {
      const { ctx, journal } = toileEnregistreuse();
      peindreJour(ctx, { t: 40, p });
      const couleurs = journal
        .map((l) => /(?:fillStyle=|strokeStyle=|stop \S+ )(.+)$/.exec(l)?.[1])
        .filter((s): s is string => !!s)
        .map(couleur)
        .filter((c): c is [number, number, number, number] => c !== null);
      expect(couleurs.length).toBeGreaterThan(20);
      for (const [r, g, b] of couleurs) {
        if (r >= g && r >= b && r > 60) expect(g, `p=${p} : ${r},${g},${b}`).toBeGreaterThanOrEqual(0.6 * r);
      }
    }
  });

  it('rien ne clignote : étoiles et lucioles varient lentement (au plus trois éclairs par seconde)', () => {
    for (let t = 0; t < 30; t += 1 / 60) {
      const a = etoiles(t, 0);
      const b = etoiles(t + 1 / 60, 0);
      a.forEach((e, i) => expect(Math.abs(b[i].alpha - e.alpha)).toBeLessThan(0.02));
      const la = lucioles(t, 0);
      const lb = lucioles(t + 1 / 60, 0);
      la.forEach((l, i) => expect(Math.abs(lb[i].alpha - l.alpha)).toBeLessThan(0.03));
    }
  });
});

describe('valeurs bornées sur toute la séquence', () => {
  it('chaque élément reste dans la scène, chaque opacité entre 0 et 1, à tout instant et à toute progression', () => {
    const dans01 = (x: number) => x >= 0 && x <= 1;
    for (const t of INSTANTS) {
      for (const p of P_GRILLE) {
        const im = imageJour({ t, p });
        for (const e of im.etoiles) expect(dans01(e.alpha), `étoile t=${t} p=${p}`).toBe(true);
        expect(dans01(im.lune.alpha)).toBe(true);
        expect(im.lune.y).toBeGreaterThanOrEqual(H * 0.14);
        expect(im.lune.y).toBeLessThanOrEqual(H * 0.44 + 1e-9);
        expect(im.soleil.y).toBeGreaterThanOrEqual(H * 0.3 - 1e-9);
        expect(im.soleil.y).toBeLessThanOrEqual(HORIZON + 30);
        expect(dans01(im.soleil.halo) && dans01(im.soleil.rayons)).toBe(true);
        for (const n of im.nuages) {
          expect(n.x).toBeGreaterThanOrEqual(-80);
          expect(n.x).toBeLessThan(W + 80);
        }
        expect(dans01(im.oiseaux.alpha)).toBe(true);
        for (const o of im.oiseaux.liste) {
          expect(o.x).toBeGreaterThanOrEqual(-80);
          expect(o.x).toBeLessThan(W + 80);
          expect(o.y).toBeGreaterThan(0);
          expect(o.y).toBeLessThan(HORIZON);
        }
        expect(im.brume.alpha).toBeGreaterThanOrEqual(0);
        expect(im.brume.alpha).toBeLessThanOrEqual(0.2);
        for (const b of im.brume.bancs) {
          expect(b.x).toBeGreaterThanOrEqual(-100);
          expect(b.x).toBeLessThan(W + 100);
        }
        for (const r of im.reflets) {
          expect(dans01(r.alpha)).toBe(true);
          expect(r.largeur).toBeGreaterThan(0);
          expect(r.y).toBeGreaterThan(HORIZON);
          expect(r.y).toBeLessThan(H);
        }
        for (const r of im.roseaux.tiges) expect(Math.abs(r.pointe)).toBeLessThanOrEqual(5);
        for (const l of im.lucioles) {
          expect(dans01(l.alpha)).toBe(true);
          expect(l.y).toBeGreaterThan(H * 0.56 - 10);
          expect(l.y).toBeLessThan(H * 0.86 + 10);
        }
      }
    }
  });

  it('une progression hors bornes est ramenée entre 0 et 1', () => {
    expect(imageJour({ t: 10, p: -0.5 })).toEqual(imageJour({ t: 10, p: 0 }));
    expect(imageJour({ t: 10, p: 1.7 })).toEqual(imageJour({ t: 10, p: 1 }));
  });
});

describe('état final stable, et pause', () => {
  const entree = (t: number): EntreeJour => ({ t, p: Math.min(1, t / D) });

  it('au-delà de la durée, il fait jour et la scène y reste : mêmes couleurs, même soleil, rien de la nuit', () => {
    const fin = imageJour(entree(D));
    for (const t of [181, 200, 260, 600, 3600]) {
      const im = imageJour(entree(t));
      expect(im.ciel).toEqual(fin.ciel);
      expect(im.lac).toEqual(fin.lac);
      expect(im.collines).toEqual(fin.collines);
      expect(im.couleurNuages).toBe(fin.couleurNuages);
      expect(im.lune).toEqual(fin.lune);
      expect(im.soleil.y).toBe(fin.soleil.y);
      expect(im.soleil.halo).toBe(fin.soleil.halo);
      expect(im.soleil.rayons).toBe(fin.soleil.rayons);
      expect(im.oiseaux.alpha).toBe(fin.oiseaux.alpha);
      expect(im.etoiles.every((e) => e.alpha === 0)).toBe(true);
      expect(im.lucioles.every((l) => l.alpha === 0)).toBe(true);
      expect(brume(t, 1).alpha).toBeLessThan(1e-9);
    }
  });

  it('en pause (même temps), la même image, à tout instant', () => {
    for (const t of INSTANTS) expect(imageJour(entree(t))).toEqual(imageJour(entree(t)));
  });

  it('le temps qui passe fait bouger la scène (nuages, oiseaux, roseaux), même une fois le jour levé', () => {
    const a = imageJour(entree(200));
    const b = imageJour(entree(201));
    expect(b.nuages).not.toEqual(a.nuages);
    expect(b.oiseaux.liste).not.toEqual(a.oiseaux.liste);
    expect(b.roseaux.tiges).not.toEqual(a.roseaux.tiges);
  });
});

describe('le son', () => {
  it('le fond : les oiseaux, qui arrivent avec le jour (planche 3)', () => {
    expect(jour.fonds.map((f) => f.boucle)).toEqual(['oiseaux']);
    const niveau = jour.fonds[0].niveau;
    expect(niveau).toBe(niveauOiseaux);
    expect(niveau(0)).toBe(0);
    expect(niveau(0.35)).toBe(0);
    expect(niveau(1)).toBeCloseTo(0.9);
    for (const p of P_GRILLE) {
      expect(niveau(p)).toBeGreaterThanOrEqual(0);
      expect(niveau(p)).toBeLessThanOrEqual(0.9);
      expect(niveau(p)).toBeCloseTo(0.9 * Math.min(1, Math.max(0, (p - 0.35) * 2.2)));
    }
  });

  it('la nappe douce s\'éclaire avec la lumière : 0,25 la nuit, 1 au jour', () => {
    expect(niveauNappe(0)).toBe(0.25);
    expect(niveauNappe(1)).toBe(1);
    expect(niveauNappe(-1)).toBe(0.25);
    expect(niveauNappe(3)).toBe(1);
    for (const p of P_GRILLE) expect(niveauNappe(p)).toBeCloseTo(0.25 + 0.75 * p);
  });

  it('la nappe suit le temps de la séquence, et reste au niveau du jour au-delà', () => {
    expect(niveauNappeA(0, D_MS, false)).toBe(0.25);
    expect(niveauNappeA(D_MS / 2, D_MS, false)).toBeCloseTo(0.625);
    expect(niveauNappeA(D_MS, D_MS, false)).toBe(1);
    expect(niveauNappeA(10 * D_MS, D_MS, false)).toBe(1);
  });

  it('mouvement réduit : la nappe suit l\'image montrée, comme les fonds', () => {
    expect(niveauNappeA(0.1 * D_MS, D_MS, true)).toBeCloseTo(niveauNappe(0.17));
    expect(niveauNappeA(0.5 * D_MS, D_MS, true)).toBeCloseTo(niveauNappe(0.6));
    expect(niveauNappeA(0.9 * D_MS, D_MS, true)).toBeCloseTo(niveauNappe(0.94));
    expect(niveauNappeA(2 * D_MS, D_MS, true)).toBeCloseTo(niveauNappe(0.94));
  });
});

describe('la définition', () => {
  it('mouvement réduit : trois images, une par phrase (planche 6)', () => {
    expect(jour.fixe).toBe(FIXE_JOUR);
    expect(jour.phrases.map((p) => p.a).slice(1)).toEqual(FIXE_JOUR.bornes);
    const montrees = [0.1, 0.5, 0.9].map((p) => progressionAffichee(FIXE_JOUR, p, true));
    expect(montrees).toEqual([0.17, 0.6, 0.94]);
    expect([0.1, 0.5, 0.9].map((p) => etapeFixe(FIXE_JOUR, p))).toEqual([0, 1, 2]);
  });

  it('le lever du jour est disponible, avec sa scène et sa vignette ; repos de la maquette (0,55 à 20 s)', () => {
    expect(jour.disponible).toBe(true);
    expect(jour.id).toBe('jour');
    expect(P_REPOS).toBe(0.55);
    expect(T_REPOS_S).toBe(20);
    expect(typeof jour.Scene).toBe('function');
    expect(typeof jour.Vignette).toBe('function');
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
    const entrees: EntreeJour[] = [
      ...INSTANTS.map((t) => ({ t, p: Math.min(1, t / D) })),
      ...FIXE_JOUR.images.map((p) => ({ t: T_REPOS_S, p })),
      { t: T_REPOS_S, p: P_REPOS },
    ];
    for (const e of entrees) {
      const { ctx, journal } = toileEnregistreuse();
      expect(() => peindreJour(ctx, e)).not.toThrow();
      expect(journal.length).toBeGreaterThan(100);
      expect(journal.some((l) => /NaN|undefined|Infinity/.test(l)), JSON.stringify(e)).toBe(false);
    }
  });

  it('la même entrée donne la même suite d\'appels (rien d\'aléatoire, rien d\'horloger dans la peinture)', () => {
    const a = toileEnregistreuse();
    const b = toileEnregistreuse();
    const e: EntreeJour = { t: 108, p: 0.6 };
    peindreJour(a.ctx, e);
    peindreJour(b.ctx, e);
    expect(a.journal).toEqual(b.journal);
  });

  it('les rayons du soleil ne paraissent qu\'avec le jour (p > 0,35)', () => {
    const rayons = (p: number) => {
      const { ctx, journal } = toileEnregistreuse();
      peindreJour(ctx, { t: 40, p });
      return journal.filter((l) => l.startsWith('lineTo(170.00')).length;
    };
    expect(rayons(0.2)).toBe(0);
    expect(rayons(0.6)).toBe(24);
  });

  it('la scène ne lit que `temps()` : ni horloge, ni tirage propre, ni contexte audio, ni stockage', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/regarder/jour/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([chemin]) => !chemin.endsWith('.test.ts'));
    expect(sources.length).toBe(4);
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/performance\.now|Date\.now|new Date|Math\.random|requestAnimationFrame|setInterval/);
      expect(source, chemin).not.toMatch(/AudioContext|createOscillator|localStorage|sessionStorage/);
      expect(source, chemin).not.toMatch(/cigar|fumée|braise/i);
      // Rien d'importé hors de ../types, ../toile, React et son dossier.
      for (const [, de] of source.matchAll(/from '([^']+)'/g)) {
        expect(['react', '../types', '../toile'].includes(de) || de.startsWith('./'), `${chemin} : ${de}`).toBe(true);
      }
    }
  });
});
