import ciel from './ciel';
import jour from './jour';
import pierres from './pierres';
import ronds from './ronds';
import type { DefAnimation } from './types';
import vague from './vague';

/**
 * Les cinq animations de « Regarder », dans l'ordre de « Forme arrêtée » (planche 1, toujours le
 * même) : la vague, le ciel qui se dégage, le lever du jour, les ronds dans l'eau, les pierres.
 * Chacune s'annonce par son `index.ts` ; ce fichier ne change pas quand une animation arrive ou se
 * retire (son drapeau `disponible` suffit).
 */
export const ANIMATIONS: readonly DefAnimation[] = [vague, ciel, jour, ronds, pierres];

/** Les animations proposées à l'écran de choix : celles dont le drapeau est vrai, dans leur ordre. */
export function animationsDisponibles(animations: readonly DefAnimation[] = ANIMATIONS): DefAnimation[] {
  return animations.filter((a) => a.disponible);
}

/** L'animation d'identifiant `id`, si elle est proposée ; sinon `null` (on reste sur l'écran de choix). */
export function animationOuverte(id: string | null, animations: readonly DefAnimation[] = ANIMATIONS): DefAnimation | null {
  return id === null ? null : (animationsDisponibles(animations).find((a) => a.id === id) ?? null);
}
