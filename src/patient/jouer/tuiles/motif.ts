/**
 * Les motifs de « Tuiles à pivoter » et la règle de fin (P13/S8, T1 ; `docs/patient/L3-jouer.md`,
 * « Forme arrêtée », planche 4), en fonctions pures.
 *
 * Une tuile porte des bouts de bande qui partent de son centre vers certains de ses quatre côtés ;
 * on la représente par un **masque** de quatre bits (haut = 1, droite = 2, bas = 4, gauche = 8).
 * Un quart de tour (toujours dans le même sens, celui des aiguilles d'une montre) fait passer chaque
 * ouverture au côté suivant : `pivoter`. Une case se désigne par son indice, `ligne * cote + colonne`.
 *
 * **Le générateur** tire un arbre couvrant aléatoire de la grille (algorithme de Prim : chaque case est
 * reliée, sans boucle) ; la forme de chaque tuile découle de ses liaisons — bout (une ouverture),
 * coude, droite, té, croix ; puis chaque tuile est tournée d'un nombre de quarts de tour tiré. Le motif est faisable **par
 * construction**. Le hasard est injecté : même tirage, même motif.
 *
 * **La fin** est un prédicat sur l'état (`estResolu`), **jamais** une comparaison avec le motif généré :
 * une tuile droite tournée d'un demi-tour, une croix tournée d'un quart de tour, ne se distinguent pas à
 * l'écran. Chaque ouverture doit rencontrer une ouverture de la voisine, aucune ne donne sur le bord,
 * et toutes les tuiles sont reliées entre elles. `solution` ne sert qu'aux tests et à rien d'autre.
 */

/** Côté de la grille jouée (Forme arrêtée, planche 4-B : 5 × 5). */
export const COTE_TUILES = 5;
/** Côtés acceptés par le générateur (le jeu joue `COTE_TUILES`). */
export const COTE_MIN = 4;
export const COTE_MAX = 6;

/** Les quatre côtés, dans l'ordre des quarts de tour : haut, droite, bas, gauche. */
export const HAUT = 1;
export const DROITE = 2;
export const BAS = 4;
export const GAUCHE = 8;
export const COTES: readonly number[] = [HAUT, DROITE, BAS, GAUCHE];

const TOUS_COTES = 15;

/** Le masque d'une tuile : les côtés d'où part une bande. */
export type Masque = number;

export interface Motif {
  /** Nombre de tuiles d'un côté. */
  cote: number;
  /** Les tuiles à l'ouverture de la partie (mélangées, jamais déjà résolues). */
  melange: readonly Masque[];
  /** Les tuiles avant le mélange. Jamais lu pour décider la fin. */
  solution: readonly Masque[];
}

/** Un quart de tour dans le sens des aiguilles d'une montre : chaque ouverture passe au côté suivant. */
export function pivoter(masque: Masque, quarts = 1): Masque {
  const k = ((quarts % 4) + 4) % 4;
  let m = masque & TOUS_COTES;
  for (let i = 0; i < k; i++) m = ((m << 1) | (m >> 3)) & TOUS_COTES;
  return m;
}

/** Le nombre d'ouvertures d'une tuile (0 à 4). */
export function ouvertures(masque: Masque): number {
  let n = 0;
  for (const c of COTES) if (masque & c) n++;
  return n;
}

export type FormeTuile = 'vide' | 'bout' | 'coude' | 'droite' | 'te' | 'croix';

/** Le nom de la forme d'une tuile, quelle que soit son orientation. */
export function formeDe(masque: Masque): FormeTuile {
  switch (ouvertures(masque)) {
    case 0:
      return 'vide';
    case 1:
      return 'bout';
    case 2:
      return masque === (HAUT | BAS) || masque === (DROITE | GAUCHE) ? 'droite' : 'coude';
    case 3:
      return 'te';
    default:
      return 'croix';
  }
}

/** Le côté opposé. */
function oppose(cote: Masque): Masque {
  return pivoter(cote, 2);
}

/** La case voisine par un côté, ou `null` au bord de la grille. */
export function voisine(i: number, cote: Masque, taille: number): number | null {
  const c = i % taille;
  const l = Math.floor(i / taille);
  switch (cote) {
    case HAUT:
      return l > 0 ? i - taille : null;
    case DROITE:
      return c < taille - 1 ? i + 1 : null;
    case BAS:
      return l < taille - 1 ? i + taille : null;
    case GAUCHE:
      return c > 0 ? i - 1 : null;
    default:
      return null;
  }
}

/** Un tirage d'indice dans [0, n[, même si le hasard rendait 1 par erreur. */
function tirer(hasard: () => number, n: number): number {
  return Math.min(n - 1, Math.max(0, Math.floor(hasard() * n)));
}

/**
 * Un arbre couvrant aléatoire de la grille (Prim) : les tuiles du motif résolu. Chaque case est reliée
 * à au moins une voisine, aucune boucle.
 */
export function arbreCouvrant(taille: number, hasard: () => number): Masque[] {
  const n = taille * taille;
  const masques: Masque[] = new Array<Masque>(n).fill(0);
  const vues = new Set<number>();
  /** Les liaisons possibles entre une case reliée et une case qui ne l'est pas encore. */
  const frontiere: { de: number; cote: Masque; vers: number }[] = [];
  const ajouter = (i: number) => {
    vues.add(i);
    for (const cote of COTES) {
      const v = voisine(i, cote, taille);
      if (v !== null && !vues.has(v)) frontiere.push({ de: i, cote, vers: v });
    }
  };
  ajouter(tirer(hasard, n));
  while (frontiere.length > 0) {
    const k = tirer(hasard, frontiere.length);
    const lien = frontiere[k];
    frontiere[k] = frontiere[frontiere.length - 1];
    frontiere.pop();
    if (vues.has(lien.vers)) continue;
    masques[lien.de] |= lien.cote;
    masques[lien.vers] |= oppose(lien.cote);
    ajouter(lien.vers);
  }
  return masques;
}

/**
 * Chaque ouverture rencontre une ouverture de sa voisine, aucune ne donne sur le bord, et toutes les
 * tuiles sont reliées entre elles (une seule pièce, aucune tuile isolée). Ne regarde que l'état.
 */
export function estResolu(masques: readonly Masque[], taille: number): boolean {
  const n = taille * taille;
  if (!Number.isInteger(taille) || taille < 1 || masques.length !== n) return false;
  for (let i = 0; i < n; i++) {
    for (const cote of COTES) {
      if (!(masques[i] & cote)) continue;
      const v = voisine(i, cote, taille);
      if (v === null || !(masques[v] & oppose(cote))) return false;
    }
  }
  // Connexité : depuis la première tuile, en suivant les ouvertures (toutes réciproques ici).
  const vues = new Set<number>([0]);
  const pile = [0];
  while (pile.length > 0) {
    const i = pile.pop()!;
    for (const cote of COTES) {
      if (!(masques[i] & cote)) continue;
      const v = voisine(i, cote, taille)!;
      if (!vues.has(v)) {
        vues.add(v);
        pile.push(v);
      }
    }
  }
  return vues.size === n;
}

/**
 * Tourne chaque tuile d'un nombre de quarts de tour tiré (0 à 3). Si le tirage rend un état déjà résolu, une
 * tuile qui change à l'écran quand on la tourne (bout, coude, té, droite) est tournée d'un quart de
 * tour, jusqu'à ce que l'état ne le soit plus.
 */
export function melanger(masques: readonly Masque[], taille: number, hasard: () => number): Masque[] {
  const m = masques.map((x) => pivoter(x, tirer(hasard, 4)));
  for (let k = 0; k < m.length * 4 && estResolu(m, taille); k++) {
    const i = m.findIndex((x) => pivoter(x) !== x);
    if (i < 0) break;
    m[i] = pivoter(m[i]);
  }
  return m;
}

/** Un motif neuf, toujours faisable : `cote` de `COTE_MIN` à `COTE_MAX`. */
export function genererMotif(cote: number, hasard: () => number): Motif {
  if (!Number.isInteger(cote) || cote < COTE_MIN || cote > COTE_MAX) {
    throw new RangeError(`Tuiles : côté ${cote} hors de ${COTE_MIN} à ${COTE_MAX}`);
  }
  const solution = arbreCouvrant(cote, hasard);
  return { cote, solution, melange: melanger(solution, cote, hasard) };
}
