/**
 * Points et niveaux, CALCULÉS depuis les compteurs de `gestes.ts` (jamais gardés à côté) :
 * comme aucun compteur cumulatif ne baisse, ni le total ni le niveau ne peuvent baisser. Les
 * journées sans tabac viennent de l'objectif, un autre magasin : leur nombre est borné par le bas
 * par le plus grand déjà compté (`journeesSansTabacComptees`), pour tenir la même promesse.
 *
 * Barème : maquette `design/maquettes/L3-tenir-ajouts.html`, planche 4, variante A (G1 du
 * 2026-12-11, réponse n° 1), et compléments du 2026-12-11 en fin de
 * `docs/patient/L3-tenir-ajouts.md` (plafond de 3 envies par jour, 1 point par dépôt, un niveau
 * tous les 250 points après le cinquième). Les poids et les seuils sont des choix, sans source.
 */
import type { EtatProgression } from './gestes';

/** Une envie traversée (l'outil utilisé compris), dans la limite de 3 par jour. */
export const POINTS_ENVIE = 5;
/** Une journée sans tabac déclarée (nombre fourni par l'objectif, S6). */
export const POINTS_JOURNEE_SANS_TABAC = 5;
/** Un défi fait. */
export const POINTS_DEFI = 5;
/** Un outil mené au bout hors du parcours d'une envie. */
export const POINTS_OUTIL_HORS_ENVIE = 2;
/** Un point du jour répondu. */
export const POINTS_POINT_DU_JOUR = 1;
/** Une phrase « ce que j'ai remarqué » écrite (même effacée ensuite). */
export const POINTS_PHRASE = 1;
/** Une somme mise de côté, par dépôt. */
export const POINTS_DEPOT = 1;
/** Une cigarette notée : ni gagnée, ni retirée. Aucun compteur ne la suit ici. */
export const POINTS_CIGARETTE = 0;

/** Seuils des niveaux 1 à 5 (niveau n à partir de `SEUILS_NIVEAUX[n - 1]` points). */
export const SEUILS_NIVEAUX = [0, 25, 75, 175, 350] as const;
/** Après le cinquième niveau : un niveau de plus tous les 250 points, sans limite. */
export const POINTS_PAR_NIVEAU_APRES_LE_CINQUIEME = 250;

function entierPositif(n: number): number {
  return Number.isInteger(n) && n > 0 ? n : 0;
}

/**
 * Total des points. `journeesSansTabac` : nombre de journées déclarées (S6) ; s'il est plus petit
 * que le plus grand déjà compté (magasin de l'objectif abîmé), c'est ce dernier qui vaut.
 */
export function totalPoints(etat: EtatProgression, journeesSansTabac: number): number {
  const journees = Math.max(entierPositif(journeesSansTabac), etat.journeesSansTabacComptees);
  return (
    etat.enviesAyantRapporte * POINTS_ENVIE +
    journees * POINTS_JOURNEE_SANS_TABAC +
    etat.defisFaits * POINTS_DEFI +
    etat.outilsHorsEnvie * POINTS_OUTIL_HORS_ENVIE +
    etat.pointsDuJour * POINTS_POINT_DU_JOUR +
    etat.phrasesEcrites * POINTS_PHRASE +
    etat.depots * POINTS_DEPOT
  );
}

/** Points à partir desquels on atteint le niveau `niveau` (≥ 1). */
export function seuilDuNiveau(niveau: number): number {
  const n = Math.max(1, Math.floor(niveau));
  const dernier = SEUILS_NIVEAUX.length;
  if (n <= dernier) return SEUILS_NIVEAUX[n - 1];
  return SEUILS_NIVEAUX[dernier - 1] + (n - dernier) * POINTS_PAR_NIVEAU_APRES_LE_CINQUIEME;
}

/** Niveau atteint avec `points` (1 à 0 point, sans limite haute). */
export function niveauPour(points: number): number {
  const p = Number.isFinite(points) && points > 0 ? points : 0;
  const dernier = SEUILS_NIVEAUX.length;
  const plafondTable = SEUILS_NIVEAUX[dernier - 1];
  if (p >= plafondTable) {
    return dernier + Math.floor((p - plafondTable) / POINTS_PAR_NIVEAU_APRES_LE_CINQUIEME);
  }
  let niveau = 1;
  for (let i = 0; i < dernier; i++) if (p >= SEUILS_NIVEAUX[i]) niveau = i + 1;
  return niveau;
}

export interface Progression {
  points: number;
  niveau: number;
  /** Points où commence le niveau courant. */
  seuilNiveau: number;
  /** Points où commence le niveau suivant (il y en a toujours un). */
  seuilSuivant: number;
}

/** Tout ce que montre la carte du niveau : points, niveau, et les deux bornes de la jauge. */
export function progression(etat: EtatProgression, journeesSansTabac: number): Progression {
  const points = totalPoints(etat, journeesSansTabac);
  const niveau = niveauPour(points);
  return { points, niveau, seuilNiveau: seuilDuNiveau(niveau), seuilSuivant: seuilDuNiveau(niveau + 1) };
}
