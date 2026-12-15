import type { RythmeId } from '../../components/RespirationGuidee';

/**
 * Les deux bulles d'info de Respirer (P16/S6), recopiées mot pour mot de
 * `docs/patient/L3-respirer.md`, « Textes retenus » (relecture G1 faite le 2026-12-15). Elles décrivent
 * le rythme et invitent à choisir celui qui convient ; aucune n'affirme d'intérêt propre à un rythme
 * (le dépôt n'en établit aucun). Ne rien changer ici sans repasser par ce document.
 */
export const BULLES_RESPIRER: Record<RythmeId, string> = {
  coherence:
    'Inspirez 5 secondes, expirez 5 secondes, sans pause entre les deux. Choisissez le rythme qui vous convient.',
  '478':
    "Inspirez 4 secondes, retenez 7 secondes, soufflez lentement 8 secondes. Si retenir son souffle est inconfortable, l'autre rythme ne demande pas de retenue. Choisissez le rythme qui vous convient.",
};
