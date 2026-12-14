/**
 * Le modèle de « La vague » (P15/S8, T3) : même graine → mêmes éléments ; valeurs bornées ; état
 * final stable ; testé à de nombreux instants, pas seulement à t = 0. La peinture est jouée contre
 * une toile doublée qui enregistre les appels : aucune erreur, et la même image pour la même entrée.
 */
import { describe, expect, it } from 'vitest';
import { etapeFixe, progressionAffichee } from '../types';
import {
  FIXE_VAGUE,
  H,
  MAX_EMBRUNS,
  NUAGES,
  P_REPOS,
  T_REPOS_S,
  W,
  dauphin,
  decalageNuages,
  embruns,
  erf,
  graineDe,
  hauteurEau,
  imageVague,
  intensite,
  reflets,
  tirage,
  type EntreeVague,
} from './modele';
import vague from './index';
import { peindreVague } from './Vague';

const D = 180;
/** Des instants répartis sur toute la séquence, et au-delà. */
const INSTANTS = [0, 0.5, 3, 12, 30, 50.4, 60, 75.6, 90, 120, 150, 158.4, 179.9, 180, 200, 600];
const GRAINE = graineDe(0.37);

describe('intensite : la mer monte, puis redescend', () => {
  it('au plus haut à 0,42, faible au début et à la fin, toujours entre 0 et 1', () => {
    expect(intensite(0.42)).toBe(1);
    expect(intensite(0)).toBeLessThan(0.05);
    expect(intensite(1)).toBeLessThan(0.01);
    for (let p = 0; p <= 1; p += 0.01) {
      expect(intensite(p)).toBeGreaterThanOrEqual(0);
      expect(intensite(p)).toBeLessThanOrEqual(1);
    }
  });

  it('le fond sonore suit la vague : 0,55 au calme, 1 au plus haut', () => {
    const niveau = vague.fonds[0].niveau;
    expect(vague.fonds.map((f) => f.boucle)).toEqual(['vagues']);
    expect(niveau(0.42)).toBeCloseTo(1);
    expect(niveau(1)).toBeCloseTo(0.55, 2);
  });
});

describe('les nuages', () => {
  it('quatre, ceux de la maquette (graine 11), dans le haut du ciel', () => {
    expect(NUAGES).toHaveLength(4);
    for (const n of NUAGES) {
      expect(n.y).toBeGreaterThanOrEqual(H * 0.06);
      expect(n.y).toBeLessThanOrEqual(H * 0.26);
      expect(n.vitesse).toBeGreaterThanOrEqual(3);
      expect(n.vitesse).toBeLessThanOrEqual(7);
    }
  });

  it('erf : valeurs connues', () => {
    expect(erf(0)).toBeCloseTo(0, 6);
    expect(erf(1)).toBeCloseTo(0.8427008, 6);
    expect(erf(-1)).toBeCloseTo(-0.8427008, 6);
    expect(erf(3)).toBeCloseTo(0.9999779, 6);
  });

  it('le décalage, sous forme close, égale la somme pas à pas de la maquette (vx += dt · (1 + 4 I))', () => {
    let vx = 20;
    const dt = 0.01;
    let t = 0;
    for (const cible of [10, 60, 75.6, 120, 180, 240]) {
      while (t < cible - 1e-9) {
        vx += dt * (1 + 4 * intensite(Math.min(1, (t + dt / 2) / D)));
        t += dt;
      }
      expect(decalageNuages(cible, D)).toBeCloseTo(vx, 3);
    }
  });

  it('toujours croissant (les nuages ne reculent jamais), plus vite au sommet', () => {
    let avant = decalageNuages(0, D);
    for (let t = 1; t <= 400; t++) {
      const v = decalageNuages(t, D);
      expect(v).toBeGreaterThan(avant);
      avant = v;
    }
    const vitesse = (t: number) => decalageNuages(t + 1, D) - decalageNuages(t, D);
    expect(vitesse(0.42 * D)).toBeGreaterThan(4.5);
    expect(vitesse(5)).toBeLessThan(1.3);
  });

  it('les nuages restent dans la bande de la scène, à tout instant', () => {
    for (const t of INSTANTS) {
      for (const n of imageVague({ t, p: Math.min(1, t / D), dureeS: D, graine: GRAINE, actif: true }).nuages) {
        expect(n.x).toBeGreaterThanOrEqual(-80);
        expect(n.x).toBeLessThan(W + 80);
      }
    }
  });
});

describe('l\'eau : bornée, à tout instant', () => {
  it('chaque plan reste dans l\'image, sous le ciel', () => {
    for (const t of INSTANTS) {
      for (let p = 0; p <= 1; p += 0.05) {
        const I = intensite(p);
        for (let k = 0; k <= 2; k++) {
          for (let x = 0; x <= W; x += 4) {
            const y = hauteurEau(x, k, t, I);
            expect(y).toBeGreaterThan(H * 0.25);
            expect(y).toBeLessThan(H);
          }
        }
      }
    }
  });

  it('la mer est plus haute (y plus petit) au sommet de la vague qu\'au calme', () => {
    const moyenne = (I: number) => {
      let s = 0;
      for (let x = 0; x <= W; x += 4) s += hauteurEau(x, 0, 30, I);
      return s / (W / 4 + 1);
    };
    expect(moyenne(1)).toBeLessThan(moyenne(0.01) - 40);
  });
});

describe('les éléments qui passent', () => {
  it('le dauphin ne paraît que par mer calmée (p > 0,66), au plus un saut par 5 s', () => {
    for (const t of INSTANTS) expect(dauphin(t, 0.5, intensite(0.5))).toBeNull();
    const sauts = Array.from({ length: 500 }, (_, i) => dauphin(i / 10, 0.9, intensite(0.9))).filter(Boolean);
    expect(sauts.length).toBeGreaterThan(0);
    expect(sauts.length).toBeLessThan(500 * (1.3 / 5) + 10);
  });

  it('les reflets ne scintillent pas : leur lueur varie lentement et reste douce (C19)', () => {
    const I = intensite(0.98);
    for (let t = 0; t < 60; t += 1 / 60) {
      const a = reflets(t, I);
      const b = reflets(t + 1 / 60, I);
      a.forEach((r, i) => {
        expect(r.alpha).toBeLessThanOrEqual(0.3);
        expect(Math.abs(b[i].alpha - r.alpha)).toBeLessThan(0.003);
      });
    }
  });

  it('aucun reflet quand la vague est haute', () => {
    for (const r of reflets(40, 1)) expect(r.alpha).toBe(0);
  });
});

describe('les embruns : déterministes, bornés', () => {
  it('même graine, même instant → mêmes embruns ; autre graine → autres embruns', () => {
    for (const t of [60, 70, 75.6, 80, 95]) {
      expect(embruns(t, D, GRAINE)).toEqual(embruns(t, D, GRAINE));
    }
    expect(embruns(75.6, D, GRAINE)).not.toEqual(embruns(75.6, D, graineDe(0.81)));
  });

  it('seulement quand la vague est haute (I > 0,45)', () => {
    for (const t of [0, 10, 20, 150, 170, 180, 300]) expect(embruns(t, D, GRAINE), String(t)).toEqual([]);
    expect(embruns(75.6, D, GRAINE).length).toBeGreaterThan(10);
  });

  it('jamais plus de 70, chacun s\'efface en moins de 1,1 s', () => {
    for (let t = 40; t < 120; t += 0.37) {
      const liste = embruns(t, D, GRAINE);
      expect(liste.length).toBeLessThanOrEqual(MAX_EMBRUNS);
      for (const e of liste) {
        expect(e.alpha).toBeGreaterThan(0);
        expect(e.alpha).toBeLessThanOrEqual(0.8);
        expect(Number.isFinite(e.x) && Number.isFinite(e.y)).toBe(true);
      }
    }
  });

  it('le tirage est dans [0, 1[ et dépend de chaque entrée', () => {
    const vus = new Set<number>();
    for (let j = 0; j < 200; j++) {
      const v = tirage(GRAINE, j, 0);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
      vus.add(v);
    }
    expect(vus.size).toBeGreaterThan(195);
    expect(tirage(GRAINE, 5, 0)).not.toBe(tirage(GRAINE, 5, 1));
  });

  it('graineDe : un entier, même pour une entrée hors bornes', () => {
    for (const x of [0, 0.5, 0.999999, -1, 2, Number.NaN]) {
      const g = graineDe(x);
      expect(Number.isInteger(g)).toBe(true);
      expect(g).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('l\'image entière', () => {
  const entree = (t: number, actif = true): EntreeVague => ({ t, p: Math.min(1, t / D), dureeS: D, graine: GRAINE, actif });

  it('même entrée → même image, à tout instant', () => {
    for (const t of INSTANTS) expect(imageVague(entree(t))).toEqual(imageVague(entree(t)));
  });

  it('état final stable : au-delà de la durée, la mer reste calme — même intensité, mêmes couleurs, aucun embrun', () => {
    const fin = imageVague(entree(180));
    for (const t of [181, 200, 260, 600, 3600]) {
      const im = imageVague(entree(t));
      expect(im.I).toBe(fin.I);
      expect(im.ciel).toEqual(fin.ciel);
      expect(im.couleurNuage).toBe(fin.couleurNuage);
      expect(im.embruns).toEqual([]);
    }
  });

  it('image fixe (vignette, mouvement réduit) : aucun embrun, nuages au repos', () => {
    const fixe = imageVague({ t: T_REPOS_S, p: 0.42, dureeS: D, graine: GRAINE, actif: false });
    expect(fixe.embruns).toEqual([]);
    expect(fixe.nuages.map((n) => n.x)).toEqual(
      imageVague({ t: 500, p: 0.9, dureeS: D, graine: 1, actif: false }).nuages.map((n) => n.x),
    );
  });

  it('mouvement réduit : quatre images, une par phrase (planche 6)', () => {
    expect(vague.fixe).toBe(FIXE_VAGUE);
    expect(vague.phrases.map((p) => p.a).slice(1)).toEqual(FIXE_VAGUE.bornes);
    const montrees = [0.1, 0.3, 0.6, 0.9].map((p) => progressionAffichee(FIXE_VAGUE, p, true));
    expect(montrees).toEqual([0.14, 0.42, 0.72, 0.95]);
    expect([0.1, 0.3, 0.6, 0.9].map((p) => etapeFixe(FIXE_VAGUE, p))).toEqual([0, 1, 2, 3]);
  });

  it('la vague est disponible, avec sa scène et sa vignette', () => {
    expect(vague.disponible).toBe(true);
    expect(vague.id).toBe('vague');
    expect(P_REPOS).toBe(0.3);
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
        expect(() => peindreVague(ctx, { t, p: Math.min(1, t / D), dureeS: D, graine: GRAINE, actif })).not.toThrow();
        expect(journal.length).toBeGreaterThan(100);
        expect(journal.some((l) => /NaN|undefined/.test(l)), String(t)).toBe(false);
      }
    }
  });

  it('la même entrée donne la même suite d\'appels (rien d\'aléatoire, rien d\'horloger dans la peinture)', () => {
    const a = toileEnregistreuse();
    const b = toileEnregistreuse();
    const e: EntreeVague = { t: 75.6, p: 0.42, dureeS: D, graine: GRAINE, actif: true };
    peindreVague(a.ctx, e);
    peindreVague(b.ctx, e);
    expect(a.journal).toEqual(b.journal);
  });

  it('la scène ne lit que `temps()` : ni horloge, ni tirage propre', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/regarder/vague/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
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
});
