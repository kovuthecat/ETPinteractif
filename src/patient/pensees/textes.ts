/**
 * Textes d'écran de « Mes pensées-pièges » (app patient) : titre, introduction, consignes, réponse écrite,
 * récapitulatif, lecture. Ceux de `docs/patient/pensees-pieges.md` (validé en G1 le 2026-12-19) sont
 * recopiés mot pour mot ; `textes.test.ts` le vérifie contre le doc. Les mots d'écran que le doc ne donne
 * pas (dessinés sur la maquette `design/maquettes/pensees-pieges.html`, sans commentaire) portent
 * `// à revalider (Thibault)` et sont listés dans `A_REVALIDER`.
 *
 * Voix : « vous » pour l'app, « je » pour les pensées et les réponses (c'est la personne qui parle).
 * Défusion, jamais contestation ; pas de balance décisionnelle (R9) ; aucun chiffre, aucune promesse.
 */

export const TITRE_MODULE = 'Mes pensées-pièges';

/** Introduction : le doc la donne d'un seul tenant ; sa dernière phrase change pour « Je n'y suis pas encore ». */
const INTRO_DEBUT =
  'Voici des pensées que des personnes qui fument remarquent juste avant une cigarette. Cochez celles que vous reconnaissez, deux ou trois au plus. Ces pensées sont normales.';
const INTRO_FIN =
  "Le but n'est pas de les faire disparaître, mais de préparer une réponse à vous dire la prochaine fois qu'elles arrivent.";
export const INTRODUCTION = `${INTRO_DEBUT} ${INTRO_FIN}`;
/** La dernière phrase de l'introduction pour l'objectif « Je n'y suis pas encore » (doc, Q1 l. 86). */
export const INTRO_FIN_REFLEXION =
  "Le but n'est pas de les faire disparaître : vous pouvez simplement les remarquer, même si vous fumez ensuite.";
export const INTRODUCTION_REFLEXION = `${INTRO_DEBUT} ${INTRO_FIN_REFLEXION}`;

/** Écrire sa propre pensée : le doc la rend comme une ligne de la liste, qui ouvre un champ sur l'écran. */
export const AUTRE_PENSEE = "Une autre pensée : je l'écris avec mes mots.";

/** Écran de réponse : « Quand je me dis : », la pensée, « je peux me répondre : ». */
export const QUAND_JE_ME_DIS = 'Quand je me dis :';
export const JE_PEUX_ME_REPONDRE = 'je peux me répondre :';
/** Invite du champ libre, et le rappel qui le suit (sans soignant pour relire). */
export const INVITE_REPONSE = 'Avec vos mots : quand je me dis… je peux me répondre…';
export const RAPPEL_REPONSE = 'Une réponse courte et bienveillante, que vous pourriez vous dire sur le moment.';
export const GARDER = 'Garder';

/** Récapitulatif, et lecture en mode envie. */
export const MODIFIER = 'Modifier';
export const TITRE_MES_REPONSES = 'Mes réponses';

// Les mots que le doc ne donne pas : dessinés sur la maquette, à revalider.
export const SUIVANT = 'Suivant'; // à revalider (Thibault)
export const PENSEE_SUR_TOTAL = 'Pensée {rang} sur {total}'; // à revalider (Thibault)
export const AJOUTER_UNE_PENSEE = 'Ajouter une pensée'; // à revalider (Thibault)
export const TITRE_GROUPE_AUTRE = 'Et'; // à revalider (Thibault)
export const AUCUNE_REPONSE_GARDEE =
  "Aucune réponse n'est encore gardée. Vous pouvez en préparer depuis Outils, dans « Mes pensées-pièges »."; // à revalider (Thibault)

/** « ‹ Retour » : seulement si l'appelant donne `onBack` (dans un cadre d'outil, la barre porte le « ‹ »). */
export const RETOUR = 'Retour'; // à revalider (Thibault)

/** Les mots d'écran que le doc ne donne pas : `textes.test.ts` vérifie que cette liste est exacte. */
export const A_REVALIDER: readonly string[] = [
  SUIVANT,
  PENSEE_SUR_TOTAL,
  AJOUTER_UNE_PENSEE,
  TITRE_GROUPE_AUTRE,
  AUCUNE_REPONSE_GARDEE,
  RETOUR,
];

/** « Pensée 2 sur 2 » : où la personne en est dans ses réponses. */
export function penseeSurTotal(rang: number, total: number): string {
  return PENSEE_SUR_TOTAL.replace('{rang}', String(rang)).replace('{total}', String(total));
}
