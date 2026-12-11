/**
 * Textes du parcours d'une envie (app patient, P7/S11). Recopiés mot pour mot de
 * `docs/patient/L3-tenir-ajouts.md` (validé à la G1 du 2026-12-11) : §J (curseur, envie
 * traversée), §K (raison, phrase après l'épisode). Une phrase qui n'est pas dans le doc porte
 * « à revalider (Thibault) ».
 *
 * Interdits (testés, `textes.test.ts`) : aucune durée d'envie (« 2 à 3 minutes »), aucune
 * promesse qu'elle s'affaiblit, aucun « bravo », aucun constat sur le sens du curseur
 * (« a baissé »), aucun jugement (« craqué »).
 */

// --- §K point 1 : une raison au moment de l'envie -------------------------------------------

/** Libellé devant la raison, recopiée telle quelle entre guillemets. */
export const VOUS_AVEZ_NOTE = 'Vous avez noté :';
/** Lien vers la raison suivante, dans l'ordre de la liste. */
export const UNE_AUTRE_RAISON = 'Une autre de mes raisons';
/** Aucune raison notée : ligne discrète en bas de l'écran, vers Mes motivations. */
export const NOTER_MES_RAISONS = 'Noter mes raisons';

// --- §J point 1 : le curseur avant ----------------------------------------------------------

export const QUESTION_AVANT = 'Votre envie, en ce moment ?';
export const BORNE_MIN = "0 · pas d'envie";
export const BORNE_MAX = '10 · très forte';
export const PASSER = 'Passer';

/**
 * Exports qui ne viennent pas du doc d'autorité : à revalider (Thibault). Le test vérifie que
 * tous les autres textes figurent mot pour mot dans `L3-tenir-ajouts.md`.
 */
export const TEXTES_A_REVALIDER: readonly string[] = [];
