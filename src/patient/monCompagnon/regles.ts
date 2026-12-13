/**
 * Règles du compagnon : stade, détails dus et proposés, couleur affichée, ce que dit l'annonce.
 * Fonctions pures de `(état, niveau)` : aucune ne lit l'heure ni le hasard, et aucune ne lit le
 * réglage « Afficher mes points et niveaux » (masqués, le compagnon grandit pareil — l'écran
 * décide seulement où se fait le choix des détails).
 *
 * Le niveau vient de `progression/points.ts` (`niveauPour`), jamais d'ici ni du registre du
 * compagnon : il ne se stocke pas.
 *
 * Décisions : `docs/decisions/2026-12-12-app-patient-compagnon-qui-evolue.md` et, pour le
 * rattrapage, la couleur et l'épuisement, les précisions de
 * `…-compagnon-choix-de-la-maquette.md`. Rien n'est tiré au hasard : un détail se choisit.
 */
import {
  NOMBRE_DETAILS,
  SORTES,
  compagnonPour,
  descriptionImage,
  sorteDuDetail,
  type Compagnon,
  type Famille,
  type Variante,
} from './catalogue';
import type { EtatCompagnon } from './etat';

/** Au plus cinq dessins par compagnon : le stade s'arrête là, les niveaux suivants donnent des détails. */
export const STADE_MAX = 5;

/** Au plus trois détails proposés à la fois. */
export const MAX_PROPOSES = 3;

export type AnnonceCompagnon = 'choixDetail' | 'epuisement' | 'aucun';

function niveauEntier(niveau: number): number {
  return Number.isFinite(niveau) ? Math.max(1, Math.floor(niveau)) : 1;
}

/** Stade dessiné : `min(niveau, 5)`. */
export function stadePour(niveau: number): number {
  return Math.min(niveauEntier(niveau), STADE_MAX);
}

/** Détails auxquels un compagnon a droit au niveau donné : un par niveau au-delà de 5, huit au plus. */
export function emplacements(niveau: number): number {
  return Math.min(NOMBRE_DETAILS, Math.max(0, niveauEntier(niveau) - STADE_MAX));
}

/** Détails encore à choisir pour CE compagnon (`choisis` = sa propre liste), jamais négatif. */
export function detailsDus(niveau: number, choisis: readonly number[]): number {
  return Math.max(0, emplacements(niveau) - choisis.length);
}

/**
 * Détails proposés (rien n'est tiré au hasard) : s'il en reste à choisir, le premier non choisi de
 * chaque sorte (couleur, accessoire, décor) ; s'il y en a moins de trois, complétés par les
 * suivants non choisis dans l'ordre du catalogue, jusqu'à `min(3, restants)`.
 */
export function detailsProposes(niveau: number, choisis: readonly number[]): number[] {
  if (detailsDus(niveau, choisis) <= 0) return [];
  const restants: number[] = [];
  for (let numero = 1; numero <= NOMBRE_DETAILS; numero++) {
    if (!choisis.includes(numero)) restants.push(numero);
  }
  const proposes: number[] = [];
  for (const sorte of SORTES) {
    const premier = restants.find((numero) => sorteDuDetail(numero) === sorte);
    if (premier !== undefined) proposes.push(premier);
  }
  const cible = Math.min(MAX_PROPOSES, restants.length);
  for (const numero of restants) {
    if (proposes.length >= cible) break;
    if (!proposes.includes(numero)) proposes.push(numero);
  }
  return proposes;
}

/** Dernière couleur choisie, sinon aucune. */
export function couleurAffichee(choisis: readonly number[]): number | null {
  let couleur: number | null = null;
  for (const numero of choisis) if (sorteDuDetail(numero) === 'couleur') couleur = numero;
  return couleur;
}

/** Accessoires et décors choisis, dans l'ordre de choix (les couleurs ne s'ajoutent pas, elles se remplacent). */
export function detailsAffiches(choisis: readonly number[]): number[] {
  return choisis.filter((numero) => {
    const sorte = sorteDuDetail(numero);
    return sorte === 'accessoire' || sorte === 'decor';
  });
}

/** Les huit détails sont choisis. */
export function estEpuise(choisis: readonly number[]): boolean {
  return choisis.length >= NOMBRE_DETAILS;
}

/**
 * Ce que dit l'annonce de niveau :
 *  - `'choixDetail'` : un compagnon est choisi et il lui reste des détails à choisir ;
 *  - `'epuisement'` : ses huit détails sont choisis, le niveau est au moins 14 (`niveau − 5 > 8`) et
 *    le message n'a pas encore été dit pour lui (il se dit une seule fois par compagnon) ;
 *  - `'aucun'` sinon. Au niveau 13, le 8ᵉ détail choisi ne bascule pas la carte ouverte sur
 *    l'épuisement : le message attend le niveau 14.
 */
export function annonceCompagnon(etat: EtatCompagnon, niveau: number): AnnonceCompagnon {
  if (etat.choisi === null) return 'aucun';
  const choisis = etat.details[etat.choisi] ?? [];
  if (detailsDus(niveau, choisis) > 0) return 'choixDetail';
  if (estEpuise(choisis) && niveauEntier(niveau) - STADE_MAX > NOMBRE_DETAILS && !etat.epuisementDit.includes(etat.choisi)) {
    return 'epuisement';
  }
  return 'aucun';
}

/** Tout ce qu'un écran lit du compagnon, déjà calculé. */
export interface VueCompagnon {
  /** Le compagnon choisi, ou `null`. */
  compagnon: Compagnon | null;
  famille: Famille | null;
  variante: Variante | null;
  /** Stade du dessin, de 1 à 5 (calculé même sans compagnon choisi). */
  stade: number;
  /** Numéro du détail de couleur à appliquer, `null` = couleur d'origine. */
  couleur: number | null;
  /** Numéros des accessoires et décors à dessiner, dans l'ordre de choix. */
  details: number[];
  /** Détails encore à choisir pour ce compagnon. */
  dus: number;
  /** Détails proposés maintenant (vide si aucun n'est dû). */
  proposes: number[];
  /** Les huit détails sont choisis. */
  epuise: boolean;
  /** La carte « Choisir un compagnon » doit se proposer : rien de choisi et pas de « Plus tard ». */
  choixAProposer: boolean;
  annonce: AnnonceCompagnon;
  /** Texte lu pour l'image, sans chiffre de niveau ; `null` sans compagnon. */
  description: string | null;
}

export function vueCompagnon(etat: EtatCompagnon, niveau: number): VueCompagnon {
  const stade = stadePour(niveau);
  const choixAProposer = etat.choisi === null && !etat.plusTard;
  if (etat.choisi === null) {
    return {
      compagnon: null,
      famille: null,
      variante: null,
      stade,
      couleur: null,
      details: [],
      dus: 0,
      proposes: [],
      epuise: false,
      choixAProposer,
      annonce: 'aucun',
      description: null,
    };
  }
  const compagnon = compagnonPour(etat.choisi);
  const choisis = etat.details[etat.choisi] ?? [];
  const couleur = couleurAffichee(choisis);
  const details = detailsAffiches(choisis);
  return {
    compagnon,
    famille: compagnon.famille,
    variante: compagnon.variante,
    stade,
    couleur,
    details,
    dus: detailsDus(niveau, choisis),
    proposes: detailsProposes(niveau, choisis),
    epuise: estEpuise(choisis),
    choixAProposer,
    annonce: annonceCompagnon(etat, niveau),
    description: descriptionImage(compagnon.id, couleur === null ? details : [couleur, ...details]),
  };
}
