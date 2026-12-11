/**
 * Texte du bloc « À propos » de Mon parcours (plans/P4/S4 ; autorité : `docs/patient/L2-agir.md`
 * §F point 4 et §I « Présentation de l'app »).
 *
 * Trois phrases : ce que l'app est, ce qu'elle ne démontre pas, où vont les données ; puis les
 * numéros d'aide (P7/S14, `NUMEROS_A_PROPOS`). L'app se dit
 * d'information et d'éducation, honnêtement, y compris sur ses limites : jamais « traitement »,
 * jamais « supprime l'envie de fumer », jamais une promesse de résultat. Contrôlé par
 * `controleTextes.ts` dans `regles.test.ts`.
 */

import { lignesAide, type SegmentAide } from '../pointDuJour/etatPointDuJour';

export const TITRE_A_PROPOS = 'À propos';

// à revalider (Thibault)
export const A_PROPOS: readonly string[] = [
  "Cette application réunit des informations et des outils pour qui veut arrêter de fumer ou fumer moins, sans remplacer un professionnel de santé.",
  "Elle n'a pas fait l'objet d'un essai : les applications utilisées seules n'ont pas d'efficacité démontrée sur l'arrêt du tabac, alors que les substituts nicotiniques et l'accompagnement par un professionnel en ont une.",
  "Rien ne quitte votre téléphone : ce que vous notez et ce que vous répondez restent sur l'appareil, sans envoi.",
];

/**
 * Les numéros d'aide, en permanence dans « À propos » (`L3-tenir-ajouts.md` §O point 3, réponse G1
 * n° 7, P7/S14) : les mêmes phrases et les mêmes numéros que devant « Très mal » sur le point du
 * jour, repris des constantes de `etatPointDuJour.ts` (vérifiés en P7/S5 ; un numéro non vérifié est
 * omis). Chaque numéro est un lien d'appel (`tel:`).
 */
export const NUMEROS_A_PROPOS: readonly SegmentAide[][] = lignesAide();
