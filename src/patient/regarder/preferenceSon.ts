import { readJSON, writeJSON } from '../lib/storage';

/**
 * Le choix « son allumé » de « Regarder » (P15/S8) : le seul ajout gardé sur le téléphone
 * (`docs/patient/L3-regarder.md`, « Déjà tranché »). Clé absente, valeur illisible ou stockage
 * indisponible → **coupé** (son coupé à la première ouverture). « Tout effacer »
 * (`effacerDonneesPatient`) l'oublie avec les autres clés `etp.` ; rien n'est ajouté pour cela.
 */
export const CLE_SON = 'etp.patient.son';

/** Vrai seulement si `true` a été écrit. */
export function lireSon(): boolean {
  return readJSON<unknown>(CLE_SON, false) === true;
}

/** Retient le choix ; sans effet si le stockage est indisponible (le son suit quand même le bouton). */
export function ecrireSon(allume: boolean): void {
  writeJSON(CLE_SON, allume);
}
