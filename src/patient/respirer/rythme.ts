import type { RythmeId } from '../../components/RespirationGuidee';
import { readJSON, writeJSON } from '../lib/storage';

/**
 * Le dernier rythme choisi dans Respirer (P16/S6, réponse (c) de
 * `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`) : l'outil s'ouvre dessus,
 * « Cohérence cardiaque — 5 s / 5 s » la première fois. Clé absente, valeur illisible ou autre que
 * `'478'`, stockage indisponible → `'coherence'`. Écrire sans stockage ne lève rien : l'écran continue.
 * Sous le préfixe `etp.` : « Tout effacer », la sauvegarde et la restauration la prennent sans rien
 * ajouter pour elle, et `VERSION_COURANTE` ne bouge pas (une clé neuve n'est pas une migration).
 */
export const CLE_RYTHME = 'etp.patient.respirer';

export function lireRythme(): RythmeId {
  return readJSON<unknown>(CLE_RYTHME, 'coherence') === '478' ? '478' : 'coherence';
}

/** Retient le rythme ; sans effet si le stockage est indisponible. */
export function ecrireRythme(rythme: RythmeId): void {
  writeJSON(CLE_RYTHME, rythme);
}
