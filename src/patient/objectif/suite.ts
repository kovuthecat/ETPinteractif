/**
 * Règles des questions de suite de la carte « Où en êtes-vous ? » et de l'écran « Mon objectif »
 * (P7/S8) : ce qui est accepté, ce qui est proposé par défaut. Fonctions pures, date du jour en
 * paramètre ; l'écran (`ChoixObjectif.tsx`) ne décide rien d'autre.
 */
import { estJour, joursEntre, type EtatObjectif, type Jour, type Objectif } from './objectif';
import { dateArretParDefaut } from './regles';

/** Cigarettes par jour : un entier, 1 au moins, borne haute large (une faute de frappe, pas un jugement). */
export const CIGARETTES_MIN = 1;
export const CIGARETTES_MAX = 200;

/** Lit la saisie « combien de cigarettes par jour » ; hors bornes ou non entier → `undefined`. */
export function lireCigarettes(saisie: string): number | undefined {
  const t = saisie.trim();
  if (!/^\d+$/.test(t)) return undefined;
  const n = Number(t);
  return n >= CIGARETTES_MIN && n <= CIGARETTES_MAX ? n : undefined;
}

/**
 * Chiffre proposé à « En ce moment, combien de cigarettes par jour ? » : le dernier donné (celui de
 * la semaine, sinon le départ). Rien de donné → champ vide.
 */
export function cigarettesProposees(etat: EtatObjectif): number | undefined {
  return etat.semaine?.valeur ?? etat.depart?.valeur;
}

/** « Je prépare » : une date prévue est le jour même ou à venir. */
export function datePrevueAcceptee(j: string, jour: Jour): boolean {
  return estJour(j) && joursEntre(jour, j) >= 0;
}

/** « J'ai arrêté » : une date d'arrêt est le jour même ou passée. */
export function dateArretAcceptee(j: string, jour: Jour): boolean {
  return estJour(j) && joursEntre(j, jour) >= 0;
}

/** « J'ai repris », « Depuis quand ? » : entre la date d'arrêt et le jour même. */
export function dateRepriseAcceptee(j: string, etat: EtatObjectif, jour: Jour): boolean {
  return dateArretAcceptee(j, jour) && (etat.dateArret === undefined || joursEntre(etat.dateArret, j) >= 0);
}

/** Date prévue proposée : celle déjà donnée si elle est à venir, sinon rien (champ vide). */
export function datePrevueProposee(etat: EtatObjectif, jour: Jour): Jour | undefined {
  return etat.datePrevue !== undefined && datePrevueAcceptee(etat.datePrevue, jour) ? etat.datePrevue : undefined;
}

/**
 * Date proposée à « Depuis quand ? ».
 * - Depuis « je prépare » : la date prévue si elle est passée, sinon aujourd'hui (L3 §E).
 * - Sinon : la date d'arrêt déjà donnée, si elle existe — changer d'objectif n'efface rien, et un
 *   aller-retour arrêté → diminue → arrêté repropose la date d'origine (plan P7/S8, N1) — ;
 *   à défaut, aujourd'hui (L3 §A point 5).
 * - La date d'un arrêt déjà gardé comme « précédent » (« J'ai repris », P23/S11) n'est pas reproposée :
 *   aujourd'hui. Corriger la date de l'arrêt en cours montre toujours celle qui est enregistrée.
 */
export function dateArretProposee(etat: EtatObjectif, de: Objectif | null, jour: Jour): Jour {
  const enregistree = etat.dateArret !== undefined && dateArretAcceptee(etat.dateArret, jour) ? etat.dateArret : jour;
  if (de === 'arrete') return enregistree;
  const proposee = de === 'prepare' ? dateArretParDefaut(etat, jour) : enregistree;
  return proposee === etat.arretPrecedent?.debut ? jour : proposee;
}
