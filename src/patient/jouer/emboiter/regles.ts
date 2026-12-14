/**
 * Les règles d'« Emboîter » (P13/S9, T1 ; `docs/patient/L3-jouer.md`, Forme arrêtée, planche 5), en
 * fonctions pures. Une grille de 6 × 6 cases ; un bac de trois pièces ; on pose une pièce, les lignes
 * **et** les colonnes pleines s'effacent ensemble, et la place laissée dans le bac est aussitôt
 * remplie par une pièce tirée par le hasard injecté. Ni chute, ni chrono, ni score, ni fin.
 *
 * **La garantie (règle n° 1 de la décision, « aucune défaite »)** : après chaque coup, au moins une
 * pièce du bac a une place. Le tirage est aléatoire, puis corrigé si aucune des trois pièces n'a de
 * place : la pièce neuve est retirée parmi les formes qui rentrent — en dernier recours le point, une
 * seule case. Le point rentre toujours : une grille sans case vide a toutes ses lignes pleines, donc
 * elles s'effacent ; après un coup, il reste toujours une case vide.
 *
 * Les formes sont dessinées pour ce jeu (point, duo, trio, coude, carré, pont), jamais plus longues
 * que trois cases.
 */

/** Côté de la grille (planche 5-B : 6 × 6). */
export const COTE_EMBOITER = 6;

/** Nombre de pièces dans le bac (planche 5 : un bac de trois pièces). */
export const TAILLE_BAC = 3;

/** La teinte d'une pièce posée : 1 ocre, 2 vert, 3 bleu (couleurs de la maquette). 0 : case vide. */
export type Teinte = 1 | 2 | 3;

/** La grille, case par case, ligne après ligne : 0 vide, sinon la teinte de la pièce posée. */
export type Grille = readonly number[];

/** Une case d'une forme : [colonne, ligne], depuis le coin haut-gauche de la forme. */
export type CaseForme = readonly [number, number];

export interface Forme {
  /** Identifiant stable : famille et orientation (« coude-2 »). */
  id: string;
  /** La famille : toutes ses orientations partagent son poids au tirage. */
  famille: Famille;
  cases: readonly CaseForme[];
  /** Largeur et hauteur, en cases. */
  largeur: number;
  hauteur: number;
}

export interface Piece {
  forme: Forme;
  teinte: Teinte;
}

/** Un coin de pose : la case de la grille sous la case [0, 0] de la forme. */
export interface Place {
  ligne: number;
  colonne: number;
}

export type Famille = 'point' | 'duo' | 'trio' | 'coude' | 'carre' | 'pont';

/** Poids de chaque famille au tirage : le point reste rare, il sert surtout de dernier recours. */
export const POIDS: Readonly<Record<Famille, number>> = {
  point: 1,
  duo: 3,
  trio: 3,
  coude: 3,
  carre: 2,
  pont: 1,
};

function forme(famille: Famille, n: number, cases: CaseForme[]): Forme {
  return {
    id: `${famille}-${n}`,
    famille,
    cases,
    largeur: Math.max(...cases.map(([c]) => c)) + 1,
    hauteur: Math.max(...cases.map(([, l]) => l)) + 1,
  };
}

/** Toutes les formes, chaque orientation à part. */
export const FORMES: readonly Forme[] = [
  forme('point', 1, [[0, 0]]),
  forme('duo', 1, [[0, 0], [1, 0]]),
  forme('duo', 2, [[0, 0], [0, 1]]),
  forme('trio', 1, [[0, 0], [1, 0], [2, 0]]),
  forme('trio', 2, [[0, 0], [0, 1], [0, 2]]),
  forme('coude', 1, [[0, 0], [0, 1], [1, 1]]),
  forme('coude', 2, [[0, 0], [1, 0], [0, 1]]),
  forme('coude', 3, [[0, 0], [1, 0], [1, 1]]),
  forme('coude', 4, [[1, 0], [0, 1], [1, 1]]),
  forme('carre', 1, [[0, 0], [1, 0], [0, 1], [1, 1]]),
  // Le pont : trois cases d'un côté, deux piles de l'autre, une arche au milieu.
  forme('pont', 1, [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]]),
  forme('pont', 2, [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]]),
  forme('pont', 3, [[0, 0], [1, 0], [0, 1], [0, 2], [1, 2]]),
  forme('pont', 4, [[0, 0], [1, 0], [1, 1], [0, 2], [1, 2]]),
];

/** Le point : une seule case, le dernier recours du tirage. */
export const POINT: Forme = FORMES[0];

/** Une grille vide de `cote` × `cote`. */
export function grilleVide(cote: number = COTE_EMBOITER): number[] {
  return Array.from({ length: cote * cote }, () => 0);
}

/** La forme a-t-elle sa place avec son coin en `place` : dans la grille, sur des cases vides ? */
export function peutPoser(grille: Grille, cote: number, f: Forme, place: Place): boolean {
  const { ligne, colonne } = place;
  if (!Number.isInteger(ligne) || !Number.isInteger(colonne)) return false;
  return f.cases.every(([c, l]) => {
    const x = colonne + c;
    const y = ligne + l;
    return x >= 0 && y >= 0 && x < cote && y < cote && grille[y * cote + x] === 0;
  });
}

/** La pièce posée en `place` : une grille neuve. Une pose refusée (`peutPoser` faux) rend la grille telle quelle. */
export function poser(grille: Grille, cote: number, piece: Piece, place: Place): Grille {
  if (!peutPoser(grille, cote, piece.forme, place)) return grille;
  const suivante = [...grille];
  for (const [c, l] of piece.forme.cases) suivante[(place.ligne + l) * cote + place.colonne + c] = piece.teinte;
  return suivante;
}

export interface Effacement {
  /** La grille, lignes et colonnes pleines effacées. */
  grille: Grille;
  /** Les lignes pleines (0 en haut). */
  lignes: number[];
  /** Les colonnes pleines (0 à gauche). */
  colonnes: number[];
  /** Les cases effacées, chacune une fois, avec la teinte qu'elles avaient. */
  cases: { i: number; teinte: number }[];
}

/** Efface ensemble les lignes et les colonnes pleines, lues sur la même grille. */
export function effacerLignes(grille: Grille, cote: number): Effacement {
  const indices = Array.from({ length: cote }, (_, k) => k);
  const pleine = (cases: number[]) => cases.every((i) => grille[i] !== 0);
  const lignes = indices.filter((y) => pleine(indices.map((x) => y * cote + x)));
  const colonnes = indices.filter((x) => pleine(indices.map((y) => y * cote + x)));
  if (lignes.length === 0 && colonnes.length === 0) return { grille, lignes, colonnes, cases: [] };
  const effacees = new Set<number>();
  for (const y of lignes) for (const x of indices) effacees.add(y * cote + x);
  for (const x of colonnes) for (const y of indices) effacees.add(y * cote + x);
  const cases = [...effacees].sort((a, b) => a - b).map((i) => ({ i, teinte: grille[i] }));
  return { grille: grille.map((v, i) => (effacees.has(i) ? 0 : v)), lignes, colonnes, cases };
}

/** Les places de la forme dans la grille, ligne après ligne puis colonne après colonne. */
export function placesDe(grille: Grille, cote: number, f: Forme): Place[] {
  const places: Place[] = [];
  for (let ligne = 0; ligne + f.hauteur <= cote; ligne++) {
    for (let colonne = 0; colonne + f.largeur <= cote; colonne++) {
      if (peutPoser(grille, cote, f, { ligne, colonne })) places.push({ ligne, colonne });
    }
  }
  return places;
}

/** La forme a-t-elle au moins une place ? */
export function aUnePlace(grille: Grille, cote: number, f: Forme): boolean {
  for (let ligne = 0; ligne + f.hauteur <= cote; ligne++) {
    for (let colonne = 0; colonne + f.largeur <= cote; colonne++) {
      if (peutPoser(grille, cote, f, { ligne, colonne })) return true;
    }
  }
  return false;
}

/** Au moins une pièce du bac a une place : on n'est pas bloqué. */
export function bacJouable(grille: Grille, cote: number, bac: readonly Piece[]): boolean {
  return bac.some((p) => aUnePlace(grille, cote, p.forme));
}

/** Un entier dans [0, n[ tiré par `hasard` (dans [0, 1[). */
function entier(n: number, hasard: () => number): number {
  return Math.min(n - 1, Math.max(0, Math.floor(hasard() * n)));
}

/** Une forme tirée parmi `formes`, chaque famille au poids de `POIDS`, partagé entre ses orientations. */
function tirerForme(formes: readonly Forme[], hasard: () => number): Forme {
  const parFamille = new Map<Famille, number>();
  for (const f of formes) parFamille.set(f.famille, (parFamille.get(f.famille) ?? 0) + 1);
  const poids = formes.map((f) => POIDS[f.famille] / parFamille.get(f.famille)!);
  const total = poids.reduce((a, b) => a + b, 0);
  let r = hasard() * total;
  for (let k = 0; k < formes.length; k++) {
    r -= poids[k];
    if (r < 0) return formes[k];
  }
  return formes[formes.length - 1];
}

function tirerTeinte(hasard: () => number): Teinte {
  return (entier(3, hasard) + 1) as Teinte;
}

export interface Tirage {
  piece: Piece;
  /** Vrai : la pièce tirée d'abord laissait le bac sans place ; elle a été retirée parmi celles qui rentrent. */
  corrigee: boolean;
}

/**
 * La pièce qui prend la place laissée dans le bac. Tirée par `hasard` ; si ni elle ni les `autres` pièces
 * du bac n'ont de place, retirée parmi les formes qui rentrent (au pire le point). La teinte est tirée
 * à part et ne change pas à la correction.
 */
export function tirerPiece(grille: Grille, cote: number, autres: readonly Piece[], hasard: () => number): Tirage {
  const teinte = tirerTeinte(hasard);
  const premiere: Piece = { forme: tirerForme(FORMES, hasard), teinte };
  if (bacJouable(grille, cote, [...autres, premiere])) return { piece: premiere, corrigee: false };
  const quiRentrent = FORMES.filter((f) => aUnePlace(grille, cote, f));
  // Grille pleine (jamais après un coup : ses lignes se seraient effacées) : le point, faute de mieux.
  const f = quiRentrent.length > 0 ? tirerForme(quiRentrent, hasard) : POINT;
  return { piece: { forme: f, teinte }, corrigee: true };
}

/** Un bac neuf de trois pièces, tirées l'une après l'autre avec la même garantie. */
export function tirerBac(grille: Grille, cote: number, hasard: () => number): Piece[] {
  const bac: Piece[] = [];
  for (let k = 0; k < TAILLE_BAC; k++) bac.push(tirerPiece(grille, cote, bac, hasard).piece);
  return bac;
}

export interface Coup {
  /** La grille après la pose et l'effacement. */
  grille: Grille;
  /** Le bac, la pièce posée remplacée à sa place par une pièce neuve. */
  bac: Piece[];
  /** Ce qui s'est effacé (rien si aucune ligne ni colonne n'était pleine). */
  effacement: Effacement;
  /** La pièce neuve a dû être corrigée pour garder un coup. */
  corrigee: boolean;
}

/**
 * Un coup : la pièce `k` du bac posée en `place`, lignes et colonnes pleines effacées, sa place dans le
 * bac remplie par une pièce neuve. `null` si la pose est refusée : rien ne change.
 */
export function jouerCoup(
  grille: Grille,
  cote: number,
  bac: readonly Piece[],
  k: number,
  place: Place,
  hasard: () => number,
): Coup | null {
  const piece = bac[k];
  if (!piece || !peutPoser(grille, cote, piece.forme, place)) return null;
  const effacement = effacerLignes(poser(grille, cote, piece, place), cote);
  const autres = bac.filter((_, j) => j !== k);
  const tirage = tirerPiece(effacement.grille, cote, autres, hasard);
  const suivant = bac.map((p, j) => (j === k ? tirage.piece : p));
  return { grille: effacement.grille, bac: suivant, effacement, corrigee: tirage.corrigee };
}
