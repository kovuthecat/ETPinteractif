/**
 * Les grilles de « Relier d'un trait » et la règle du tracé (P13/S7, T1 ; `docs/patient/L3-jouer.md`,
 * « Forme arrêtée », planche 3), en fonctions pures.
 *
 * Une case se désigne par son indice, `ligne * cote + colonne`.
 *
 * **Le générateur** (« backbite ») part d'un chemin en serpentin qui passe par toutes les cases, puis
 * répète un grand nombre de fois un retournement d'extrémité : le bout du chemin « mord » une case
 * voisine du chemin, et le morceau situé après cette case est retourné — le chemin passe toujours par
 * toutes les cases, une fois chacune. Les cases fermées (grises, à contourner) sont prises au bout du
 * chemin, l'une après l'autre, et le mélange reprend entre deux : le chemin restant passe toujours par
 * toutes les cases ouvertes. Temps linéaire, pas de recherche par retour arrière : la grille est
 * faisable **par construction**. Le départ montré au joueur est une extrémité du chemin obtenu,
 * relevée à la fin ; aucun départ ni aucune arrivée n'est choisi d'avance. L'arrivée est libre (non
 * marquée). Le hasard est injecté : même tirage, même grille.
 *
 * **La fin** se décide par un prédicat sur le tracé du joueur (`estComplet`) — toutes les cases
 * ouvertes visitées une fois, pas consécutifs adjacents, départ respecté —, **jamais** par comparaison
 * au chemin généré : une grille admet plusieurs chemins, et un joueur qui en trouve un autre a fini.
 * `solution` ne sert qu'aux tests et à rien d'autre.
 */

/** Côté de la grille jouée (Forme arrêtée, planche 3-B : 6 × 6). */
export const COTE_RELIER = 6;
/** Côtés acceptés par le générateur. */
export const COTE_MIN = 5;
export const COTE_MAX = 7;
/** « Quelques cases fermées » : le nombre par côté (la maquette en dessine deux sur 6 × 6, une sur 5 × 5). */
export const FERMEES_PAR_COTE: Readonly<Record<number, number>> = { 5: 1, 6: 2, 7: 3 };

/** Retournements d'extrémité pour mélanger le serpentin de départ, par case de la grille. */
export const MORSURES_PAR_CASE = 20;
/** Retournements après chaque case fermée, par case : la suivante ne tombe pas à côté. */
export const MORSURES_APRES_FERMETURE = 4;

export interface GrilleRelier {
  /** Nombre de cases d'un côté. */
  cote: number;
  /** Les cases fermées, à contourner (indices croissants). */
  fermees: readonly number[];
  /** La case de départ, marquée d'un rond plein. */
  depart: number;
}

export interface GrilleGeneree extends GrilleRelier {
  /** Un chemin qui relie toutes les cases ouvertes depuis le départ. Jamais lu pour décider la fin. */
  solution: readonly number[];
}

/** Un tracé : la suite des cases reliées, en commençant par le départ. */
export type Trace = readonly number[];

export function indiceCase(colonne: number, ligne: number, cote: number): number {
  return ligne * cote + colonne;
}

export function colonneDe(i: number, cote: number): number {
  return i % cote;
}

export function ligneDe(i: number, cote: number): number {
  return Math.floor(i / cote);
}

function dansGrille(i: number, cote: number): boolean {
  return Number.isInteger(i) && i >= 0 && i < cote * cote;
}

/** Deux cases qui se touchent par un côté (jamais par un coin). */
export function adjacentes(a: number, b: number, cote: number): boolean {
  if (!dansGrille(a, cote) || !dansGrille(b, cote)) return false;
  const dc = Math.abs(colonneDe(a, cote) - colonneDe(b, cote));
  const dl = Math.abs(ligneDe(a, cote) - ligneDe(b, cote));
  return dc + dl === 1;
}

/** Les voisines d'une case par un côté, dans la grille. */
export function voisines(i: number, cote: number): number[] {
  const c = colonneDe(i, cote);
  const l = ligneDe(i, cote);
  const v: number[] = [];
  if (l > 0) v.push(i - cote);
  if (c < cote - 1) v.push(i + 1);
  if (l < cote - 1) v.push(i + cote);
  if (c > 0) v.push(i - 1);
  return v;
}

/** Une case de la grille, non fermée. */
export function estOuverte(grille: GrilleRelier, i: number): boolean {
  return dansGrille(i, grille.cote) && !grille.fermees.includes(i);
}

/** Le chemin en serpentin : la première ligne de gauche à droite, la suivante de droite à gauche… */
export function serpentin(cote: number): number[] {
  const chemin: number[] = [];
  for (let l = 0; l < cote; l++) {
    for (let k = 0; k < cote; k++) chemin.push(indiceCase(l % 2 === 0 ? k : cote - 1 - k, l, cote));
  }
  return chemin;
}

/** Un tirage d'indice dans [0, n[, même si le hasard rendait 1 par erreur. */
function tirer(hasard: () => number, n: number): number {
  return Math.min(n - 1, Math.max(0, Math.floor(hasard() * n)));
}

/**
 * Un retournement d'extrémité (« backbite ») au **bout** du chemin (son dernier élément) : le bout
 * choisit une voisine ouverte ; si c'est la case qui le précède, rien ne change ; sinon le morceau
 * qui suit cette voisine est retourné, et le bout devient la case qui la suivait. Le début du chemin
 * ne bouge pas. Le chemin rendu passe par les mêmes cases, une fois chacune, pas à pas adjacents.
 */
export function mordre(
  chemin: readonly number[],
  cote: number,
  ouverte: (i: number) => boolean,
  hasard: () => number,
): number[] {
  const n = chemin.length;
  if (n < 2) return [...chemin];
  const candidates = voisines(chemin[n - 1], cote).filter(ouverte);
  const voisine = candidates[tirer(hasard, candidates.length)];
  const j = chemin.indexOf(voisine);
  if (j < 0 || j === n - 2) return [...chemin];
  return [...chemin.slice(0, j + 1), ...chemin.slice(j + 1).reverse()];
}

/**
 * Une grille neuve, toujours faisable : `cote` de 5 à 7, `fermees` cases fermées (par défaut
 * `FERMEES_PAR_COTE`). Nombre de tirages borné : `(MORSURES_PAR_CASE + fermees ×
 * MORSURES_APRES_FERMETURE) × cote²` retournements, chacun linéaire.
 */
export function genererGrille(
  cote: number,
  hasard: () => number,
  fermees: number = FERMEES_PAR_COTE[cote] ?? 0,
): GrilleGeneree {
  if (!Number.isInteger(cote) || cote < COTE_MIN || cote > COTE_MAX) {
    throw new RangeError(`Relier : côté ${cote} hors de ${COTE_MIN} à ${COTE_MAX}`);
  }
  if (!Number.isInteger(fermees) || fermees < 0 || fermees > cote) {
    throw new RangeError(`Relier : ${fermees} cases fermées pour un côté de ${cote}`);
  }
  const fermes = new Set<number>();
  const ouverte = (i: number) => !fermes.has(i);
  let chemin = serpentin(cote);
  const melanger = (fois: number) => {
    for (let k = 0; k < fois; k++) {
      // L'un ou l'autre bout, à parts égales.
      if (hasard() < 0.5) chemin.reverse();
      chemin = mordre(chemin, cote, ouverte, hasard);
    }
  };
  melanger(MORSURES_PAR_CASE * cote * cote);
  for (let k = 0; k < fermees; k++) {
    fermes.add(chemin.pop()!);
    melanger(MORSURES_APRES_FERMETURE * cote * cote);
  }
  // Le départ : une extrémité du chemin obtenu, relevée maintenant.
  if (hasard() < 0.5) chemin.reverse();
  return {
    cote,
    fermees: [...fermes].sort((a, b) => a - b),
    depart: chemin[0],
    solution: chemin,
  };
}

// ------------------------------------------------------------------------------------------------
// La règle du tracé. Chaque fonction rend le tracé tel quel (même référence) quand le geste est refusé.
// ------------------------------------------------------------------------------------------------

/** Le tracé d'une grille neuve : le départ seul. */
export function traceInitiale(grille: GrilleRelier): Trace {
  return [grille.depart];
}

/** On n'entre que dans une case ouverte, adjacente au bout du tracé, et pas encore reliée. */
export function avancer(trace: Trace, i: number, grille: GrilleRelier): Trace {
  const bout = trace[trace.length - 1];
  if (bout === undefined || !estOuverte(grille, i) || trace.includes(i) || !adjacentes(bout, i, grille.cote)) return trace;
  return [...trace, i];
}

/** Un pas en arrière : la dernière case quitte le tracé ; le départ reste. */
export function reculer(trace: Trace): Trace {
  return trace.length > 1 ? trace.slice(0, -1) : trace;
}

/** Reprendre d'une case déjà reliée : le tracé s'y raccourcit (Forme arrêtée, planche 3). */
export function raccourcir(trace: Trace, i: number): Trace {
  const k = trace.indexOf(i);
  return k < 0 || k === trace.length - 1 ? trace : trace.slice(0, k + 1);
}

/**
 * Le doigt passe d'une case à une case voisine : repasser sur l'avant-dernière case recule d'un pas
 * (on revient en arrière en repassant sur son trait) ; sinon, on avance si c'est permis.
 */
export function pas(trace: Trace, i: number, grille: GrilleRelier): Trace {
  if (trace.length > 1 && trace[trace.length - 2] === i) return reculer(trace);
  return avancer(trace, i, grille);
}

/**
 * Le doigt arrive sur une case pendant le glissé. Voisine du bout : un pas. Plus loin (glissé rapide
 * qui saute des cases) : si elle est sur la même ligne ou la même colonne que le bout, les cases
 * entre les deux sont jouées pas à pas, et le saut entier n'est gardé que si chaque pas est permis ;
 * sinon le saut est ignoré, sans rien signaler.
 */
export function glisser(trace: Trace, i: number, grille: GrilleRelier): Trace {
  const { cote } = grille;
  const bout = trace[trace.length - 1];
  if (bout === undefined || i === bout || !dansGrille(i, cote)) return trace;
  if (adjacentes(bout, i, cote)) return pas(trace, i, grille);
  const dc = colonneDe(i, cote) - colonneDe(bout, cote);
  const dl = ligneDe(i, cote) - ligneDe(bout, cote);
  if (dc !== 0 && dl !== 0) return trace;
  const etape = Math.sign(dc) + Math.sign(dl) * cote;
  let suite = trace;
  for (let k = bout + etape; ; k += etape) {
    const apres = pas(suite, k, grille);
    if (apres === suite) return trace;
    suite = apres;
    if (k === i) return suite;
  }
}

/**
 * Le doigt se pose sur une case : sur le tracé, il le reprend là (le tracé s'y raccourcit) ; sur une
 * case voisine du bout, il avance. Rend `null` si le doigt n'accroche pas le tracé (ailleurs).
 */
export function poser(trace: Trace, i: number, grille: GrilleRelier): Trace | null {
  if (trace.includes(i)) return raccourcir(trace, i);
  const apres = avancer(trace, i, grille);
  return apres === trace ? null : apres;
}

/** Toutes les cases ouvertes reliées une fois, pas à pas adjacents, depuis le départ. */
export function estComplet(trace: Trace, grille: GrilleRelier): boolean {
  const { cote } = grille;
  const fermees = new Set(grille.fermees.filter((i) => dansGrille(i, cote)));
  if (trace.length !== cote * cote - fermees.size || trace[0] !== grille.depart) return false;
  const vues = new Set<number>();
  for (let k = 0; k < trace.length; k++) {
    const i = trace[k];
    if (!dansGrille(i, cote) || fermees.has(i) || vues.has(i)) return false;
    if (k > 0 && !adjacentes(trace[k - 1], i, cote)) return false;
    vues.add(i);
  }
  return true;
}
