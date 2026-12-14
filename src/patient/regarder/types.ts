import type { ComponentType } from 'react';

/**
 * Le contrat d'une animation de « Regarder » (P15/S8 ; `docs/patient/L3-regarder.md`, « Forme
 * arrêtée » et « Ce que le code devra savoir »).
 *
 * Une animation vit dans son dossier (`vague/`, `ciel/`, `jour/`, `ronds/`, `pierres/`) et s'annonce
 * par son `index.ts`, qui exporte par défaut une `DefAnimation`. `animations.ts` les importe toutes
 * les cinq : une animation se branche, ou se retire, par son seul drapeau `disponible` — sans
 * toucher un fichier commun.
 *
 * Écart à la fiche S8, voulu par le doc (« Ce que le code devra savoir », fonds sonores) : la fiche
 * prévoyait `boucle` = un fichier ou `null` ; la planche 3 demande deux fonds pour le ciel et un
 * niveau qui suit l'image. D'où `fonds` : zéro, un ou deux fonds, chacun avec son niveau en fonction
 * de la progression. La nappe (le lever du jour) passe par la poignée `son.nappe(niveau)`.
 *
 * Ce qu'une `Scene` reçoit, **et rien d'autre** : `SceneProps`. Une scène ne lit aucun stockage, ne
 * crée aucun `AudioContext`, n'importe rien de `src/features/` ni de `src/patient/jouer/`, ne
 * connaît ni l'envie ni les points, n'écrit aucun mot (les phrases sont dans sa définition, et c'est
 * le cadre qui les affiche). Elle n'importe que `../types`, `../toile` et son propre dossier.
 */

/** Les cinq boucles enregistrées de `public/patient/sons/` (`<nom>.mp3`). */
export type NomBoucle = 'vagues' | 'pluie' | 'vent' | 'ruisseau' | 'oiseaux';

export const NOMS_BOUCLES: readonly NomBoucle[] = ['vagues', 'pluie', 'vent', 'ruisseau', 'oiseaux'];

/** Un fond enregistré et son niveau (0 à 1) selon la progression de la séquence (0 à 1). */
export interface Fond {
  boucle: NomBoucle;
  niveau: (progression: number) => number;
}

/**
 * Une phrase de la séquence (« une phrase par étape, qui reste », planche 4) : elle paraît quand la
 * progression atteint `a` et reste jusqu'à la suivante. `fixe` : sa variante en mouvement réduit,
 * qui la **remplace** seulement là (doc, « La version mouvement réduit »).
 */
export interface Phrase {
  cle: string;
  texte: string;
  a: number;
  fixe?: { cle: string; texte: string };
}

/**
 * Mouvement réduit, images fixes (planche 6) : l'étape change quand la progression franchit une
 * des `bornes` ; pendant l'étape `e`, l'image montrée est celle de la progression `images[e]`
 * (`images` a une valeur de plus que `bornes`).
 */
export interface ImagesFixes {
  bornes: readonly number[];
  images: readonly number[];
}

/** La poignée du son passée aux scènes : **sans effet quand le son est coupé**. */
export interface PoigneeSon {
  /** Une note brève (carillon, pierre posée) : hauteur en Hz, force 0 à 1, durée en secondes. */
  note: (hauteur: number, force?: number, dureeS?: number) => void;
  /** Le niveau (0 à 1) de la nappe douce fabriquée par le code. */
  nappe: (niveau: number) => void;
}

export interface SceneProps {
  /** Millisecondes écoulées dans la séquence ; figé quand elle est en pause (page cachée). */
  temps: () => number;
  /** Durée de la séquence (ms). Au-delà, le temps continue et la progression reste à 1. */
  duree: number;
  /** « Réduire les animations » : des images fixes, une par étape (planche 6). */
  mouvementReduit: boolean;
  /** Tirage dans [0, 1[ : `Math.random` en production, une suite fixe en test. */
  hasard: () => number;
  son: PoigneeSon;
}

export type IdAnimation = 'vague' | 'ciel' | 'jour' | 'ronds' | 'pierres';

export interface DefAnimation {
  /** Identifiant stable, nom du dossier ; le nom et la ligne de l'écran de choix sont dans `textes.ts`. */
  id: IdAnimation;
  /** Faux : l'animation n'est pas proposée à l'écran de choix (souche, ou animation retirée). */
  disponible: boolean;
  fonds: readonly Fond[];
  phrases: readonly Phrase[];
  fixe: ImagesFixes;
  /** Image fixe de l'écran de choix (état de repos de la planche 1), décorative. */
  Vignette: ComponentType;
  Scene: ComponentType<SceneProps>;
}

/** Ramène `x` entre 0 et 1. */
export function borner(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

/** La progression de la séquence (0 à 1) au temps `t` (ms) ; reste à 1 au-delà de la durée. */
export function progressionA(t: number, duree: number): number {
  return duree > 0 ? borner(t / duree) : 1;
}

/** L'étape (0, 1, …) des images fixes à la progression `p`. */
export function etapeFixe(fixe: ImagesFixes, p: number): number {
  return fixe.bornes.filter((b) => p >= b).length;
}

/**
 * La progression à montrer (planches 3 et 6) : elle-même en mouvement ordinaire ; en mouvement
 * réduit, celle de l'image fixe de l'étape — et c'est aussi elle qui règle le niveau des fonds
 * (« le son garde ses fonds, aux niveaux de l'image montrée »).
 */
export function progressionAffichee(fixe: ImagesFixes, p: number, mouvementReduit: boolean): number {
  if (!mouvementReduit) return p;
  const images = fixe.images;
  return images[Math.min(etapeFixe(fixe, p), images.length - 1)] ?? p;
}
