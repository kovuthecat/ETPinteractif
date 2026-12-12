/**
 * Phrases des détails du compagnon (P10/S4) : le choix d'un détail après le niveau 5, la ligne qui
 * le confirme, et le message quand il n'y a plus rien à choisir. Mot pour mot de
 * `design/maquettes/compagnon.html`, planches 7 (l. 1320-1343) et 9 (l. 1513) ; ce qui n'y est pas
 * écrit est marqué « à revalider (Thibault) ». Aucun chiffre de niveau : ces phrases se disent aussi
 * dans Mon parcours, points et niveaux masqués.
 */
import { sorteDuDetail, type SorteDetail } from './catalogue';

/** Au-dessus des options (planche 7). */
export const CHOISISSEZ_UN_DETAIL = 'Choisissez un détail';

/** Sous-titre de chaque option : sa sorte (planche 7). */
export const NOMS_SORTES: Record<SorteDetail, string> = {
  couleur: 'Couleur',
  accessoire: 'Accessoire',
  decor: 'Décor',
};

/**
 * La sorte dans la ligne de confirmation : la planche 7 écrit « un accessoire » ; « une couleur » et
 * « un décor » sont déclinés sur ce modèle. // à revalider (Thibault)
 */
const SORTES_DANS_LA_PHRASE: Record<SorteDetail, string> = {
  couleur: 'une couleur',
  accessoire: 'un accessoire',
  decor: 'un décor',
};

/** « Détail choisi : un accessoire, ajouté à votre compagnon. » (planche 7) ; numéro inconnu → phrase sans sorte. */
export function detailChoisi(numero: number): string {
  const sorte = sorteDuDetail(numero);
  return sorte === null
    ? 'Détail choisi, ajouté à votre compagnon.'
    : `Détail choisi : ${SORTES_DANS_LA_PHRASE[sorte]}, ajouté à votre compagnon.`;
}

/** Les huit détails sont choisis (planche 9) : dit une fois, dans l'annonce ou dans Mon parcours. */
export const PLUS_DE_DETAIL = "Il n'y a plus de détail à choisir pour ce compagnon : il reste tel qu'il est.";

/** À la place de « OK » dans l'annonce, tant que le détail n'est pas choisi (planche 7). */
export const PLUS_TARD_DETAIL = 'Plus tard';
