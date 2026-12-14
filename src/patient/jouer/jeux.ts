import emboiter from './emboiter';
import miroir from './miroir';
import relier from './relier';
import tuiles from './tuiles';
import type { DefJeu } from './types';

/**
 * Les quatre jeux de « Jouer », dans l'ordre de « Forme arrêtée » (planche 1) : Dessin en miroir,
 * Relier d'un trait, Tuiles à pivoter, Emboîter. Chaque jeu s'annonce par son `index.ts` ; ce
 * fichier ne change pas quand un jeu arrive ou se retire (son drapeau `disponible` suffit).
 */
export const JEUX: readonly DefJeu[] = [miroir, relier, tuiles, emboiter];

/** Les jeux proposés à l'écran de choix : ceux dont le drapeau est vrai, dans leur ordre. */
export function jeuxDisponibles(jeux: readonly DefJeu[] = JEUX): DefJeu[] {
  return jeux.filter((j) => j.disponible);
}

/** Le jeu d'identifiant `id`, s'il est proposé ; sinon `null` (on reste sur l'écran de choix). */
export function jeuOuvert(id: string | null, jeux: readonly DefJeu[] = JEUX): DefJeu | null {
  return id === null ? null : (jeuxDisponibles(jeux).find((j) => j.id === id) ?? null);
}
