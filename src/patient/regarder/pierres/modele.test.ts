/**
 * Le modèle de « Les pierres » (P15/S12) : même entrée → même image (rien n'est tiré au hasard) ;
 * valeurs bornées sur toute la séquence ; aucune chute, quel que soit le nombre de touchers ; les
 * pierres se posent seules ; état final stable ; pause ; une note par pierre posée, jamais au
 * toucher. Testé à de nombreux instants, pas seulement à t = 0. La peinture est jouée contre une
 * toile doublée qui enregistre les appels.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { etapeFixe, progressionA, progressionAffichee } from '../types';
import {
  ARRIVEE_S,
  DUREE_NOTE_S,
  FIXE_PIERRES,
  FORCE_NOTE,
  H,
  INCLINAISON_MAX,
  N,
  P_REPOS,
  PIERRES,
  SOL,
  T_REPOS_S,
  VENT,
  W,
  chocDePose,
  chocDeToucher,
  dernierChoc,
  hauteurNote,
  herbes,
  imagePierres,
  inclinaison,
  instantPose,
  notesEntre,
  nuages,
  pile,
  type Choc,
  type EntreePierres,
  type ImagePierres,
} from './modele';
import pierres from './index';
import Pierres, { peindrePierres } from './Pierres';

const D = 180;
/** Des instants répartis sur toute la séquence, et au-delà. */
const INSTANTS = [0, 0.5, 1.4, 1.5, 3, 12, 25.7, 27.2, 30, 51.4, 60, 77.2, 90, 102.9, 120, 128.6, 154.3, 155.8, 167.4, 175, 179.9, 180, 200, 600];

const entree = (t: number, touchers: readonly Choc[] = [], actif = true): EntreePierres => ({
  t,
  p: progressionA(t * 1000, D * 1000),
  dureeS: D,
  actif,
  touchers,
});

/** Des touchers serrés, alternés à gauche et à droite, sur toute la séquence et au-delà. */
const RAFALE: Choc[] = Array.from({ length: 900 }, (_, j) => chocDeToucher(j * 0.23, j % 2 ? 40 : 240));

/** Le dernier toucher passé à `t` dans une liste (ce que la scène garde). */
const touchersA = (liste: readonly Choc[], t: number) => liste.filter((c) => c.t <= t);

describe('les sept pierres, celles de la maquette', () => {
  it('sept pierres inégales, dont une posée debout', () => {
    expect(N).toBe(7);
    expect(PIERRES.map((s) => [s.largeur, s.hauteur, s.decalage, s.teinte])).toEqual([
      [122, 30, -6, 0],
      [98, 24, 9, 1],
      [110, 27, -10, 2],
      [76, 21, 8, 0],
      [88, 23, -7, 1],
      [32, 44, 3, 2],
      [58, 15, -2, 0],
    ]);
    expect(PIERRES.filter((s) => s.hauteur > s.largeur)).toHaveLength(1);
  });

  it('la pierre i paraît à la progression i / 7 et se pose 1,5 s plus tard', () => {
    for (let i = 0; i < N; i++) {
      expect(instantPose(i, D)).toBeCloseTo((i / 7) * D + ARRIVEE_S);
      if (i > 0) expect(imagePierres(entree((i / 7) * D - 0.01)).pierres).toHaveLength(i);
      expect(imagePierres(entree((i / 7) * D + 0.01)).pierres).toHaveLength(i + 1);
    }
  });
});

describe('les pierres se posent seules : aucun toucher n\'est nécessaire', () => {
  it('sans aucun toucher, le nombre de pierres posées monte de 0 à 7, sans jamais redescendre', () => {
    let avant = 0;
    for (let t = 0; t <= 400; t += 0.25) {
      const { posees } = imagePierres(entree(t));
      expect(posees).toBeGreaterThanOrEqual(avant);
      avant = posees;
    }
    expect(imagePierres(entree(1.4)).posees).toBe(0);
    expect(imagePierres(entree(1.6)).posees).toBe(1);
    expect(imagePierres(entree(D)).posees).toBe(7);
  });

  it('un toucher ne pose ni n\'avance aucune pierre', () => {
    for (const t of INSTANTS) {
      const sans = imagePierres(entree(t));
      const avec = imagePierres(entree(t, touchersA(RAFALE, t)));
      expect(avec.posees).toBe(sans.posees);
      expect(avec.pierres.length).toBe(sans.pierres.length);
    }
  });
});

describe('aucune chute, quel que soit le nombre de touchers', () => {
  it('le dernier choc remplace le précédent : jamais de somme', () => {
    const touchers = [chocDeToucher(10, 40), chocDeToucher(10.2, 240), chocDeToucher(50, 40)];
    expect(dernierChoc(10.3, D, touchers, true)).toEqual(touchers[1]);
    expect(dernierChoc(9.9, D, touchers, true)).toEqual(chocDePose(0, D));
    // Un toucher à venir est ignoré.
    expect(dernierChoc(20, D, touchers, true)).toEqual(touchers[1]);
    // Image fixe : aucune pose ne fait balancer la pile.
    expect(dernierChoc(20, D, [], false)).toBeNull();
  });

  it(`l'inclinaison reste sous ${INCLINAISON_MAX} rad, à tout instant, sous une rafale de touchers`, () => {
    expect(INCLINAISON_MAX).toBeCloseTo(0.08);
    for (let t = 0; t <= 220; t += 0.05) {
      const th = imagePierres(entree(t, touchersA(RAFALE, t))).inclinaison;
      expect(Math.abs(th)).toBeLessThanOrEqual(INCLINAISON_MAX);
    }
    // Même un choc démesuré reste borné.
    for (let dc = 0; dc < 8; dc += 0.01) {
      expect(Math.abs(inclinaison(50 + dc, { t: 50, sens: 1, force: 5 }))).toBeLessThanOrEqual(INCLINAISON_MAX);
    }
  });

  it('chaque pierre posée reste au-dessus de celle qui la porte, à la plus forte inclinaison', () => {
    const ok = (im: Pick<ImagePierres, 'pierres'>, etiquette: string) => {
      const posees = im.pierres.filter((s) => s.posee);
      posees.forEach((s, k) => {
        expect(Math.abs(s.angle), etiquette).toBeLessThan(0.35);
        expect(s.x, etiquette).toBeGreaterThan(0);
        expect(s.x, etiquette).toBeLessThan(W);
        expect(s.y, etiquette).toBeGreaterThan(0);
        expect(s.y, etiquette).toBeLessThan(SOL);
        if (k === 0) return;
        const dessous = posees[k - 1];
        expect(s.y, etiquette).toBeLessThan(dessous.y);
        expect(Math.abs(s.x - dessous.x), etiquette).toBeLessThan(dessous.demiLargeur);
      });
    };
    // La pile entière, à l'inclinaison extrême (des deux côtés) et partout entre les deux.
    for (let t = 0; t <= 400; t += 0.5) {
      ok(imagePierres(entree(t, touchersA(RAFALE, t))), `t=${t}`);
    }
    // La borne elle-même, des deux côtés, la pile complète : plus que ce qu'aucun toucher n'atteint.
    for (const th of [INCLINAISON_MAX, -INCLINAISON_MAX]) {
      for (let t = D; t < D + 10; t += 0.1) {
        const extreme = pile(t, 1, D, th, true);
        expect(extreme.posees).toBe(7);
        ok(extreme, `borne ${th} à ${t}`);
      }
    }
  });

  it('le balancement s\'amortit : 7 s après le dernier choc, il ne reste que le souffle du vent', () => {
    for (let t = 300; t < 330; t += 0.1) {
      const th = imagePierres(entree(t, [chocDeToucher(290, 40)])).inclinaison;
      expect(Math.abs(th)).toBeLessThanOrEqual(VENT + 1e-12);
    }
  });

  it('un toucher fait balancer la pile, de l\'autre côté du doigt', () => {
    const t0 = 200;
    const dc = 0.25;
    const sans = imagePierres(entree(t0 + dc)).inclinaison;
    const gauche = imagePierres(entree(t0 + dc, [chocDeToucher(t0, 40)])).inclinaison;
    const droite = imagePierres(entree(t0 + dc, [chocDeToucher(t0, 240)])).inclinaison;
    expect(gauche - sans).toBeGreaterThan(0.03);
    expect(droite - sans).toBeLessThan(-0.03);
  });
});

describe('valeurs bornées sur toute la séquence', () => {
  it('nuages, herbes, papillon : dans la scène, à tout instant', () => {
    for (let t = 0; t <= 600; t += 0.7) {
      for (const n of nuages(t)) {
        expect(n.x).toBeGreaterThanOrEqual(-80);
        expect(n.x).toBeLessThan(W + 80);
      }
      for (const b of herbes(t)) {
        expect(Math.abs(b.vent)).toBeLessThanOrEqual(5);
        expect(b.hauteur).toBeGreaterThanOrEqual(16);
        expect(b.hauteur).toBeLessThan(32);
      }
      const { papillon } = imagePierres(entree(t));
      expect(papillon.x).toBeGreaterThan(0);
      expect(papillon.x).toBeLessThan(W);
      expect(papillon.y).toBeGreaterThan(0);
      expect(papillon.y).toBeLessThan(SOL);
      expect(papillon.aile).toBeGreaterThanOrEqual(0);
      expect(papillon.aile).toBeLessThanOrEqual(1);
    }
  });

  it('une pierre en chemin arrive du côté, puis se pose à sa place', () => {
    const i = 3;
    const t0 = (i / 7) * D;
    const debut = imagePierres(entree(t0 + 0.01)).pierres[i];
    const fin = imagePierres(entree(t0 + ARRIVEE_S + 0.01)).pierres[i];
    expect(debut.posee).toBe(false);
    expect(Math.abs(debut.x - W / 2)).toBeGreaterThan(150);
    expect(fin.posee).toBe(true);
    expect(Math.abs(fin.x - W / 2)).toBeLessThan(30);
  });
});

describe('état final stable, et pause', () => {
  it('à temps() = durée et au-delà : les sept pierres posées, le papillon sur la pile', () => {
    for (const t of [D, 181, 200, 260, 600, 3600]) {
      const im = imagePierres(entree(t));
      expect(im.posees).toBe(7);
      expect(im.pierres.every((s) => s.posee)).toBe(true);
      expect(im.papillon.x).toBeCloseTo(im.sommet.x, 6);
      expect(im.papillon.y).toBeCloseTo(im.sommet.y - 6, 6);
      expect(Math.abs(im.inclinaison)).toBeLessThanOrEqual(VENT + 1e-12);
    }
  });

  it('même entrée → même image, à tout instant (rien n\'est tiré au hasard)', () => {
    for (const t of INSTANTS) {
      expect(imagePierres(entree(t))).toEqual(imagePierres(entree(t)));
      expect(imagePierres(entree(t, touchersA(RAFALE, t)))).toEqual(imagePierres(entree(t, touchersA(RAFALE, t))));
    }
  });

  it('pause : un temps figé rend la même image, image après image', () => {
    const fige = 77.2;
    const premiere = imagePierres(entree(fige, touchersA(RAFALE, fige)));
    for (let k = 0; k < 30; k++) expect(imagePierres(entree(fige, touchersA(RAFALE, fige)))).toEqual(premiere);
    // Et aucune note de plus tant que le temps ne bouge pas.
    expect(notesEntre(fige, fige, D)).toEqual([]);
  });
});

describe('images fixes : vignette et mouvement réduit', () => {
  it('la vignette : cinq pierres posées, à 0,62 et 30 s', () => {
    expect(P_REPOS).toBe(0.62);
    expect(T_REPOS_S).toBe(30);
    const im = imagePierres({ t: T_REPOS_S, p: P_REPOS, dureeS: D, actif: false, touchers: [] });
    expect(im.posees).toBe(5);
    expect(im.pierres.every((s) => s.posee)).toBe(true);
  });

  it('mouvement réduit : sept images, une pierre de plus à chaque étape, déjà posée', () => {
    expect(pierres.fixe).toBe(FIXE_PIERRES);
    expect(FIXE_PIERRES.bornes).toHaveLength(6);
    expect(FIXE_PIERRES.images).toHaveLength(7);
    for (let e = 0; e < 7; e++) {
      const p = e === 0 ? 0.01 : FIXE_PIERRES.bornes[e - 1] + 0.01;
      expect(etapeFixe(FIXE_PIERRES, p)).toBe(e);
      const montree = progressionAffichee(FIXE_PIERRES, p, true);
      const im = imagePierres({ t: T_REPOS_S, p: montree, dureeS: D, actif: false, touchers: [] });
      expect(im.posees).toBe(e + 1);
      expect(im.pierres.every((s) => s.posee)).toBe(true);
    }
  });

  it('image fixe : un toucher ne fait rien balancer', () => {
    const fixe = { t: T_REPOS_S, p: 1, dureeS: D, actif: false };
    expect(imagePierres({ ...fixe, touchers: [chocDeToucher(T_REPOS_S - 0.2, 40)] })).toEqual(
      imagePierres({ ...fixe, touchers: [] }),
    );
  });
});

describe('le son : une note par pierre posée, jamais au toucher', () => {
  it('le fond : le vent, constant à 0,7', () => {
    expect(pierres.fonds.map((f) => f.boucle)).toEqual(['vent']);
    for (let p = 0; p <= 1; p += 0.1) expect(pierres.fonds[0].niveau(p)).toBe(0.7);
  });

  it('les sept notes montent : 196 × 2^(k/12) Hz, k = 0, 2, 4, 7, 9, 12, 14', () => {
    const k = [0, 2, 4, 7, 9, 12, 14];
    for (let i = 0; i < N; i++) expect(hauteurNote(i)).toBeCloseTo(196 * 2 ** (k[i] / 12), 6);
    expect(hauteurNote(0)).toBeCloseTo(196);
    expect(hauteurNote(6)).toBeCloseTo(440, 0);
  });

  it('une séquence jouée image par image (60 par seconde, avec une pause) : sept notes, une par pose, dans l\'ordre', () => {
    const notes: { t: number; i: number }[] = [];
    let avant = Number.NEGATIVE_INFINITY;
    const jouer = (t: number) => {
      for (const n of notesEntre(avant, t, D)) {
        expect(n.force).toBe(FORCE_NOTE);
        expect(n.dureeS).toBe(DUREE_NOTE_S);
        expect(n.hauteur).toBe(hauteurNote(n.i));
        notes.push({ t, i: n.i });
      }
      avant = Math.max(avant, t);
    };
    for (let f = 0; f <= 70 * 60; f++) jouer(f / 60);
    for (let k = 0; k < 120; k++) jouer(70); // pause : le temps reste figé
    for (let f = 70 * 60; f <= 240 * 60; f++) jouer(f / 60);
    expect(notes.map((n) => n.i)).toEqual([0, 1, 2, 3, 4, 5, 6]);
    notes.forEach((n) => expect(n.t - instantPose(n.i, D)).toBeLessThan(1 / 60 + 1e-9));
  });

  it('pas de rafale après un saut : seule une pose récente sonne', () => {
    expect(notesEntre(0, 100, D).map((n) => n.i)).toEqual([]);
    expect(notesEntre(0, instantPose(3, D) + 1, D).map((n) => n.i)).toEqual([3]);
  });

  it('rien ne sonne après la séquence', () => {
    expect(notesEntre(D, 10 * D, D)).toEqual([]);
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
        expect(() => peindrePierres(ctx, entree(t, touchersA(RAFALE, t), actif))).not.toThrow();
        expect(journal.length).toBeGreaterThan(100);
        expect(journal.some((l) => /NaN|undefined|Infinity/.test(l)), String(t)).toBe(false);
      }
    }
  });

  it('la même entrée donne la même suite d\'appels', () => {
    const a = toileEnregistreuse();
    const b = toileEnregistreuse();
    const e = entree(77.9, [chocDeToucher(77.2, 40)]);
    peindrePierres(a.ctx, e);
    peindrePierres(b.ctx, e);
    expect(a.journal).toEqual(b.journal);
  });

  it('la scène rendue hors navigateur : sa toile, à l\'écoute du doigt hors mouvement réduit', () => {
    const props = { temps: () => 0, duree: D * 1000, hasard: () => 0, son: { note() {}, nappe() {} } };
    const html = renderToStaticMarkup(createElement(Pierres, { ...props, mouvementReduit: false }));
    expect(html).toContain('data-scene="pierres"');
    expect(html).toContain('touch-action:manipulation');
    const reduit = renderToStaticMarkup(createElement(Pierres, { ...props, mouvementReduit: true }));
    expect(reduit).toContain('data-scene="pierres"');
    expect(reduit).not.toContain('touch-action');
  });

  it('la scène ne lit que `temps()` : ni horloge, ni tirage propre', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/regarder/pierres/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([chemin]) => !/\.test\.tsx?$/.test(chemin));
    expect(sources.length).toBe(4);
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/performance\.now|Date\.now|new Date|Math\.random|requestAnimationFrame|AudioContext/);
      for (const [, de] of source.matchAll(/from '([^']+)'/g)) {
        expect(['react', '../types', '../toile'].includes(de) || de.startsWith('./'), `${chemin} : ${de}`).toBe(true);
      }
    }
  });

  it('« Les pierres » est disponible, avec sa scène et sa vignette', () => {
    expect(pierres.disponible).toBe(true);
    expect(pierres.id).toBe('pierres');
    expect(pierres.Scene).toBe(Pierres);
    expect(H).toBe(330);
  });
});
