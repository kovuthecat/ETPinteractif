/**
 * Les règles d'« Emboîter » (P13/S9, T1) : pose, lignes et colonnes effacées, tirage au hasard
 * injecté — et la garantie qu'après chaque coup une pièce du bac a une place, éprouvée sur 200 graines
 * × 300 coups par deux joueurs simulés : celui qui pose la première pièce possible au premier endroit
 * possible (le pire joueur raisonnable, qui remplit le haut de la grille sans viser), et celui qui pose
 * au hasard.
 */
import { describe, expect, it } from 'vitest';
import {
  COTE_EMBOITER,
  FORMES,
  POINT,
  TAILLE_BAC,
  aUnePlace,
  bacJouable,
  effacerLignes,
  grilleVide,
  jouerCoup,
  peutPoser,
  placesDe,
  poser,
  tirerBac,
  tirerPiece,
  type Forme,
  type Grille,
  type Piece,
  type Place,
} from './regles';

const N = COTE_EMBOITER;

/** Un tirage reproductible (mulberry32). */
function graine(n: number): () => number {
  let a = n >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Une grille écrite à la main : « # » pleine (teinte 1), « . » vide. */
function grille(...lignes: string[]): Grille {
  return lignes.join('').split('').map((c) => (c === '#' ? 1 : 0));
}

function formeId(id: string): Forme {
  return FORMES.find((f) => f.id === id)!;
}

const piece = (id: string, teinte: 1 | 2 | 3 = 2): Piece => ({ forme: formeId(id), teinte });

describe('les formes', () => {
  it('dessinées pour ce jeu : jamais plus longues que trois cases, toutes d\'un seul tenant, toutes différentes', () => {
    for (const f of FORMES) {
      expect(f.largeur, f.id).toBeLessThanOrEqual(3);
      expect(f.hauteur, f.id).toBeLessThanOrEqual(3);
      // D'un seul tenant : chaque case touche une autre par un côté (sauf le point).
      if (f.cases.length > 1) {
        for (const [c, l] of f.cases) {
          const voisine = f.cases.some(([c2, l2]) => Math.abs(c - c2) + Math.abs(l - l2) === 1);
          expect(voisine, f.id).toBe(true);
        }
      }
      // Calée dans son coin : une case touche le bord haut, une le bord gauche.
      expect(Math.min(...f.cases.map(([c]) => c)), f.id).toBe(0);
      expect(Math.min(...f.cases.map(([, l]) => l)), f.id).toBe(0);
    }
    const cles = FORMES.map((f) => [...f.cases].map((c) => c.join(',')).sort().join(' '));
    expect(new Set(cles).size).toBe(FORMES.length);
    expect(new Set(FORMES.map((f) => f.id)).size).toBe(FORMES.length);
    expect(POINT.cases).toEqual([[0, 0]]);
  });
});

describe('poser une pièce', () => {
  it('pose valide : les cases de la forme prennent sa teinte, le reste ne bouge pas', () => {
    const g = grilleVide();
    const p = piece('coude-1', 3);
    expect(peutPoser(g, N, p.forme, { ligne: 2, colonne: 4 })).toBe(true);
    const apres = poser(g, N, p, { ligne: 2, colonne: 4 });
    const pleines = apres.flatMap((v, i) => (v ? [[i, v]] : []));
    expect(pleines).toEqual([
      [2 * N + 4, 3],
      [3 * N + 4, 3],
      [3 * N + 5, 3],
    ]);
    expect(g.every((v) => v === 0)).toBe(true);
  });

  it('pose refusée au bord : la forme dépasserait', () => {
    const g = grilleVide();
    expect(peutPoser(g, N, formeId('trio-1'), { ligne: 0, colonne: 4 })).toBe(false);
    expect(peutPoser(g, N, formeId('trio-2'), { ligne: 4, colonne: 0 })).toBe(false);
    expect(peutPoser(g, N, formeId('point-1'), { ligne: -1, colonne: 0 })).toBe(false);
    expect(peutPoser(g, N, formeId('point-1'), { ligne: 0, colonne: 6 })).toBe(false);
    expect(peutPoser(g, N, formeId('point-1'), { ligne: 0.5, colonne: 0 })).toBe(false);
    expect(peutPoser(g, N, formeId('trio-1'), { ligne: 5, colonne: 3 })).toBe(true);
    const refusee = poser(g, N, piece('trio-1'), { ligne: 0, colonne: 4 });
    expect(refusee).toBe(g);
  });

  it('pose refusée sur une case pleine, même une seule', () => {
    const g = grille('......', '.#....', '......', '......', '......', '......');
    expect(peutPoser(g, N, formeId('carre-1'), { ligne: 0, colonne: 0 })).toBe(false);
    expect(peutPoser(g, N, formeId('carre-1'), { ligne: 0, colonne: 2 })).toBe(true);
    // Le pont enjambe la case pleine : son arche est vide.
    expect(peutPoser(g, N, formeId('pont-1'), { ligne: 0, colonne: 0 })).toBe(true);
    expect(peutPoser(g, N, formeId('pont-2'), { ligne: 0, colonne: 0 })).toBe(false);
    expect(poser(g, N, piece('carre-1'), { ligne: 0, colonne: 0 })).toBe(g);
  });
});

describe('effacer les lignes et les colonnes pleines', () => {
  it('une ligne pleine s\'efface ; rien d\'autre ne bouge', () => {
    const g = grille('......', '......', '######', '#.....', '......', '......');
    const e = effacerLignes(g, N);
    expect(e.lignes).toEqual([2]);
    expect(e.colonnes).toEqual([]);
    expect(e.grille).toEqual(grille('......', '......', '......', '#.....', '......', '......'));
    expect(e.cases.map((c) => c.i)).toEqual([12, 13, 14, 15, 16, 17]);
  });

  it('une colonne pleine s\'efface', () => {
    const g = grille('...#..', '...#..', '...#..', '...##.', '...#..', '...#..');
    const e = effacerLignes(g, N);
    expect(e.lignes).toEqual([]);
    expect(e.colonnes).toEqual([3]);
    expect(e.grille).toEqual(grille('......', '......', '......', '....#.', '......', '......'));
  });

  it('une ligne et une colonne pleines s\'effacent ensemble, la case commune une seule fois', () => {
    const g = grille('#.....', '#.....', '######', '#.....', '#....#', '#.....');
    const e = effacerLignes(g, N);
    expect(e.lignes).toEqual([2]);
    expect(e.colonnes).toEqual([0]);
    expect(e.grille).toEqual(grille('......', '......', '......', '......', '.....#', '......'));
    expect(e.cases).toHaveLength(11);
    expect(new Set(e.cases.map((c) => c.i)).size).toBe(11);
  });

  it('deux lignes et deux colonnes à la fois ; les teintes effacées sont rendues', () => {
    const g = grille('##....', '######', '##....', '######', '##....', '##....').map((v, i) => (v ? (i % 3) + 1 : 0));
    const e = effacerLignes(g, N);
    expect(e.lignes).toEqual([1, 3]);
    expect(e.colonnes).toEqual([0, 1]);
    expect(e.grille.every((v) => v === 0)).toBe(true);
    for (const c of e.cases) expect(c.teinte).toBe(g[c.i]);
  });

  it('rien de plein : la grille est rendue telle quelle', () => {
    const g = grille('#####.', '......', '......', '......', '......', '.....#');
    const e = effacerLignes(g, N);
    expect(e.grille).toBe(g);
    expect(e.cases).toEqual([]);
  });

  it('une grille toute pleine s\'efface toute : il reste toujours une case vide après un coup', () => {
    const pleine = grilleVide().map(() => 1);
    expect(effacerLignes(pleine, N).grille.every((v) => v === 0)).toBe(true);
  });
});

describe('le tirage', () => {
  it('même graine, même bac et mêmes coups', () => {
    const jouer = (n: number) => {
      const h = graine(n);
      let g: Grille = grilleVide();
      let bac = tirerBac(g, N, h);
      const vus: string[] = [bac.map((p) => `${p.forme.id}/${p.teinte}`).join(' ')];
      for (let coup = 0; coup < 40; coup++) {
        const k = bac.findIndex((p) => aUnePlace(g, N, p.forme));
        const c = jouerCoup(g, N, bac, k, placesDe(g, N, bac[k].forme)[0], h)!;
        g = c.grille;
        bac = c.bac;
        vus.push(bac.map((p) => `${p.forme.id}/${p.teinte}`).join(' '));
      }
      return vus.join(' | ');
    };
    expect(jouer(7)).toBe(jouer(7));
    expect(jouer(7)).not.toBe(jouer(8));
  });

  it('un bac neuf : trois pièces, de toutes sortes d\'une graine à l\'autre', () => {
    const vues = new Set<string>();
    for (let n = 0; n < 200; n++) {
      const bac = tirerBac(grilleVide(), N, graine(n));
      expect(bac).toHaveLength(TAILLE_BAC);
      for (const p of bac) vues.add(p.forme.id);
    }
    expect([...vues].sort()).toEqual(FORMES.map((f) => f.id).sort());
  });

  it('le hasard est celui qu\'on donne : une suite fixe donne la pièce attendue', () => {
    // Teinte : 0,99 → 3 ; forme : 0 → la première du tirage (le point).
    const suite = [0.99, 0];
    const t = tirerPiece(grilleVide(), N, [], () => suite.shift()!);
    expect(t).toEqual({ piece: { forme: POINT, teinte: 3 }, corrigee: false });
  });

  it('bac bloqué : la pièce neuve est retirée parmi celles qui rentrent', () => {
    // Deux trous isolés, dans des lignes et des colonnes différentes : seul le point rentre.
    const g = grille('######', '#.####', '######', '######', '####.#', '######');
    const autres = [piece('carre-1'), piece('trio-1')];
    for (let n = 0; n < 50; n++) {
      const t = tirerPiece(g, N, autres, graine(n));
      expect(aUnePlace(g, N, t.piece.forme)).toBe(true);
      expect(t.piece.forme).toBe(POINT);
    }
    // Un trou de deux cases côte à côte : le point ou le duo couché.
    const g2 = grille('######', '#..###', '######', '######', '######', '######');
    const formes = new Set<string>();
    for (let n = 0; n < 200; n++) {
      const t = tirerPiece(g2, N, autres, graine(n));
      expect(aUnePlace(g2, N, t.piece.forme)).toBe(true);
      formes.add(t.piece.forme.id);
    }
    expect([...formes].sort()).toEqual(['duo-1', 'point-1']);
  });

  it('bac déjà jouable : la pièce tirée est gardée telle quelle, même si elle ne rentre pas', () => {
    const g = grille('######', '#.####', '######', '######', '####.#', '######');
    let gardeesSansPlace = 0;
    for (let n = 0; n < 100; n++) {
      const t = tirerPiece(g, N, [piece('point-1')], graine(n));
      expect(t.corrigee).toBe(false);
      if (!aUnePlace(g, N, t.piece.forme)) gardeesSansPlace++;
    }
    expect(gardeesSansPlace).toBeGreaterThan(0);
  });

  it('un coup refusé ne change rien', () => {
    const g = grilleVide();
    const bac = [piece('trio-1'), piece('duo-1'), piece('point-1')];
    expect(jouerCoup(g, N, bac, 0, { ligne: 0, colonne: 4 }, graine(1))).toBeNull();
    expect(jouerCoup(g, N, bac, 5, { ligne: 0, colonne: 0 }, graine(1))).toBeNull();
  });

  it('un coup : la pièce posée, la ligne effacée, sa place dans le bac remplie, les deux autres gardées', () => {
    const g = grille('......', '......', '......', '......', '......', '###...');
    const bac = [piece('duo-1'), piece('trio-1', 1), piece('carre-1')];
    const c = jouerCoup(g, N, bac, 1, { ligne: 5, colonne: 3 }, graine(4))!;
    expect(c.effacement.lignes).toEqual([5]);
    expect(c.grille.every((v) => v === 0)).toBe(true);
    expect(c.bac[0]).toBe(bac[0]);
    expect(c.bac[2]).toBe(bac[2]);
    expect(c.bac).toHaveLength(3);
  });
});

/** Un joueur simulé : choisit, dans le bac, une pièce et une place parmi celles qui existent. */
type Joueur = (g: Grille, bac: readonly Piece[], h: () => number) => { k: number; place: Place } | null;

/** Le pire joueur raisonnable : la première pièce qui rentre, au premier endroit possible. */
const premierVenu: Joueur = (g, bac) => {
  for (let k = 0; k < bac.length; k++) {
    const places = placesDe(g, N, bac[k].forme);
    if (places.length > 0) return { k, place: places[0] };
  }
  return null;
};

/** Le joueur au hasard : une pièce au hasard parmi celles qui rentrent, à une place au hasard. */
const auHasard: Joueur = (g, bac, h) => {
  const jouables = bac.map((p, k) => ({ k, places: placesDe(g, N, p.forme) })).filter((x) => x.places.length > 0);
  if (jouables.length === 0) return null;
  const { k, places } = jouables[Math.floor(h() * jouables.length)];
  return { k, place: places[Math.floor(h() * places.length)] };
};

const GRAINES = 200;
const COUPS = 300;

function eprouver(nom: string, joueur: Joueur) {
  const echecs: string[] = [];
  let corrections = 0;
  let pointSeul = 0;
  let presquePleine = 0;
  for (let n = 1; n <= GRAINES && echecs.length === 0; n++) {
    const h = graine(n);
    // Le joueur a son propre hasard : le tirage du jeu ne dépend pas de ses choix.
    const hj = graine(10_000 + n);
    let g: Grille = grilleVide();
    let bac = tirerBac(g, N, h);
    if (!bacJouable(g, N, bac)) echecs.push(`${nom} : graine ${n}, bac de départ sans place`);
    for (let coup = 1; coup <= COUPS && echecs.length === 0; coup++) {
      const choix = joueur(g, bac, hj);
      if (choix === null) {
        echecs.push(`${nom} : graine ${n}, coup ${coup} — aucune pièce du bac n'a de place`);
        break;
      }
      const c = jouerCoup(g, N, bac, choix.k, choix.place, h);
      if (c === null) {
        echecs.push(`${nom} : graine ${n}, coup ${coup} — pose refusée`);
        break;
      }
      g = c.grille;
      bac = c.bac;
      if (c.corrigee) corrections++;
      if (c.corrigee && FORMES.filter((f) => aUnePlace(g, N, f)).length === 1) pointSeul++;
      if (g.filter((v) => v !== 0).length >= 24) presquePleine++;
      if (bac.length !== TAILLE_BAC) echecs.push(`${nom} : graine ${n}, coup ${coup} — bac de ${bac.length} pièces`);
      if (!bacJouable(g, N, bac)) echecs.push(`${nom} : graine ${n}, coup ${coup} — aucune pièce du bac n'a de place`);
    }
  }
  return { echecs, corrections, pointSeul, presquePleine };
}

describe('jamais bloqué : après chaque coup, une pièce du bac a une place', () => {
  it(`le pire joueur raisonnable, ${GRAINES} graines × ${COUPS} coups`, () => {
    const r = eprouver('premier venu', premierVenu);
    expect(r.echecs).toEqual([]);
    // Il approche du blocage : la grille se remplit, le tirage doit corriger la pièce neuve, et il
    // arrive que seul le point rentre (le dernier recours sert vraiment).
    expect(r.presquePleine).toBeGreaterThan(0);
    expect(r.corrections).toBeGreaterThan(0);
    expect(r.pointSeul).toBeGreaterThan(0);
  });

  it(`le joueur au hasard, ${GRAINES} graines × ${COUPS} coups`, () => {
    const r = eprouver('au hasard', auHasard);
    expect(r.echecs).toEqual([]);
    expect(r.presquePleine).toBeGreaterThan(0);
    expect(r.corrections).toBeGreaterThan(0);
    expect(r.pointSeul).toBeGreaterThan(0);
  });

  it('contre-épreuve : sans la correction, ces mêmes joueurs se bloquent', () => {
    // Le même jeu, mais la pièce neuve tirée sans correction (première forme tirée, gardée).
    let blocages = 0;
    for (let n = 1; n <= GRAINES; n++) {
      const h = graine(n);
      const hj = graine(10_000 + n);
      let g: Grille = grilleVide();
      let bac = tirerBac(g, N, h);
      for (let coup = 1; coup <= COUPS; coup++) {
        const choix = auHasard(g, bac, hj);
        if (choix === null) {
          blocages++;
          break;
        }
        const e = effacerLignes(poser(g, N, bac[choix.k], choix.place), N);
        g = e.grille;
        const teinte = ((Math.floor(h() * 3) + 1) as 1 | 2 | 3);
        bac = bac.map((p, j) => (j === choix.k ? { forme: FORMES[Math.floor(h() * FORMES.length)], teinte } : p));
      }
    }
    expect(blocages).toBeGreaterThan(0);
  });
});
