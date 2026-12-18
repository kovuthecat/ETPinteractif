import type { RythmeId } from '../../components/RespirationGuidee';

/**
 * La bulle d'info de Respirer (P16/S6), recopiée mot pour mot de `docs/patient/L3-respirer.md`,
 * « Textes retenus » (relecture G1 faite le 2026-12-15). Elle décrit le rythme ; elle n'affirme aucun
 * intérêt propre (le dépôt n'en établit aucun). Ne rien changer ici sans repasser par ce document.
 *
 * Depuis P18/S4, l'app n'a plus qu'un rythme (la cohérence cardiaque) : la bulle du 4-7-8 n'y est plus.
 */
export const BULLES_RESPIRER: Partial<Record<RythmeId, string>> = {
  coherence:
    'Inspirez 5 secondes, expirez 5 secondes, sans pause entre les deux. Choisissez le rythme qui vous convient.',
};
