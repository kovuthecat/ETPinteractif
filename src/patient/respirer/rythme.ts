import type { RythmeId } from '../../components/RespirationGuidee';

/**
 * Le rythme de Respirer dans l'app. P16/S6 retenait le dernier rythme choisi sous cette clé ; depuis
 * P18/S4 (« un seul style d'outil de respiration »,
 * `docs/decisions/2026-12-18-app-patient-corrections-revue.md`), l'app n'a plus qu'un rythme, la
 * cohérence cardiaque 5 s / 5 s, et n'écrit plus la clé. Une valeur déjà mémorisée — y compris
 * `'478'` — est relue comme la cohérence ; elle reste sur l'appareil, sous le préfixe `etp.` :
 * « Tout effacer », la sauvegarde et la restauration la prennent sans rien lui devoir, et
 * `VERSION_COURANTE` ne bouge pas (rien n'est migré).
 */
export const CLE_RYTHME = 'etp.patient.respirer';

/** Le rythme d'ouverture de Respirer : la cohérence cardiaque, quoi que la clé contienne. */
export function lireRythme(): RythmeId {
  return 'coherence';
}
