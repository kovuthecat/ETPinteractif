/**
 * Textes du parcours d'une envie (app patient, P7/S11). Recopiés mot pour mot de
 * `docs/patient/L3-tenir-ajouts.md` (validé à la G1 du 2026-12-11) : §J (curseur, envie
 * traversée), §K (raison, phrase après l'épisode). Une phrase qui n'est pas dans le doc porte
 * « à revalider (Thibault) ».
 *
 * Interdits (testés, `textes.test.ts`) : aucune durée d'envie (« 2 à 3 minutes »), aucune
 * promesse qu'elle s'affaiblit, aucun « bravo », aucun constat sur le sens du curseur
 * (« a baissé »), aucun jugement (« craqué »).
 */

// --- §K point 1 : une raison au moment de l'envie -------------------------------------------

/** Libellé devant la raison, recopiée telle quelle entre guillemets. */
export const VOUS_AVEZ_NOTE = 'Vous avez noté :';
/** Lien vers la raison suivante, dans l'ordre de la liste. */
export const UNE_AUTRE_RAISON = 'Une autre de mes raisons';
/** Aucune raison notée : ligne discrète en bas de l'écran, vers Mes motivations. */
export const NOTER_MES_RAISONS = 'Noter mes raisons';

// --- §J point 1 : le curseur avant (amendé le 2026-12-20, G1 le même jour) -------------------

/**
 * La question de l'échelle sur l'exercice, en pleine envie. Elle remplace les deux libellés d'avant
 * (« Votre envie, en ce moment ? », affiché nulle part, et « Votre envie, là ? (si vous voulez) »).
 * « (facultatif) » se dessine plus doux que la question (`EchelleEnvie`), sans couper la constante.
 */
export const QUESTION_ECHELLE = 'Votre envie de fumer, en ce moment ? (facultatif)';
/** Sous la case 0 et sous la case 10, au début comme à la fin de l'envie (le chiffre est dans la case). */
export const REPERE_MIN = 'aucune';
export const REPERE_MAX = 'très forte';

// --- Compléments du 2026-12-11 : la sortie d'un outil ----------------------------------------

/** Seule sortie qui compte l'outil comme mené au bout ; le retour ne compte pas. */
export const J_AI_TERMINE = "J'ai terminé";

// --- §J point 2 : le curseur après ----------------------------------------------------------

export const QUESTION_APRES = 'Et maintenant ?';
/** Une seule phrase, la même quel que soit le résultat (G1 n° 6) ; seulement avec la flèche. */
export const PHRASE_ENVIE = "Le but n'est pas que l'envie disparaisse : c'est de la laisser être là sans lui obéir.";

// --- §J point 3 : l'envie traversée ---------------------------------------------------------

/** Toujours visible, au-dessus de la question (ajout du 2026-12-18, G1 le même jour). */
export const PHRASE_PENSEES =
  'Penser à la cigarette est normal, même souvent : inutile de chercher à ne plus y penser, remarquez simplement la pensée, puis revenez à ce que vous faisiez.';
export const QUESTION_TRAVERSEE ="Cette envie, vous l'avez laissée passer sans fumer ?";
export const OUI = 'Oui';
export const PAS_CETTE_FOIS = 'Pas cette fois';
export const PHRASE_OUI = "C'est noté. Chaque fois, vous vous entraînez à laisser passer une envie sans y obéir.";
export const PHRASE_PAS_CETTE_FOIS =
  "C'est noté. Ce que vous venez d'essayer compte aussi : vous pourrez le refaire à la prochaine envie.";

// --- §K point 2 : la phrase après l'épisode -------------------------------------------------

export const REMARQUE_TITRE = "Ce que j'ai remarqué";
export const REMARQUE_SOUS_TITRE = "Une phrase, si vous voulez. Personne d'autre ne la lira.";
/** Trois débuts de phrase ; un appui en place un dans le champ. */
export const DEBUTS_DE_PHRASE: readonly string[] = [
  "Dans mon corps, j'ai senti…",
  "Ce qui m'a aidé(e)…",
  'La prochaine fois, je…',
];
export const GARDER = 'Garder';
export const PAS_MAINTENANT = 'Pas maintenant';

// --- §P et planche 6-A : « Surfer sur l'envie », nommer d'abord ------------------------------

/** Mots de l'invite validée (§P), proposés à l'appui ; la personne peut aussi écrire le sien. */
export const NOMMER_QUESTION = "Qu'est-ce qui vient avec elle ?";
export const NOMMER_CONSIGNE = 'Nommez-le, simplement.';
export const MOTS_A_NOMMER: readonly string[] = ['tension', 'ennui', 'colère', 'fatigue'];
/** à revalider (Thibault) : invite du champ libre, boutons (mots de la maquette, planche 6-A). */
export const NOMMER_CHAMP = 'Ou avec vos mots…';
export const COMMENCER = 'Commencer';
export const JE_NE_SAIS_PAS = 'Je ne sais pas';
/** à revalider (Thibault) : rappel du mot au-dessus du minuteur (le mot n'est pas enregistré). */
export const RAPPEL_MOT = "Ce qui vient avec l'envie :";

// --- P16/S7 : l'envie en un toucher (mots de la maquette, planche 3) -------------------------

// à revalider (Thibault) : titre du bloc des autres exercices, sous l'exercice en cours.
export const AUTRE_CHOSE = 'Autre chose ?';
// à revalider (Thibault) : lien vers les sept phrases (le « › » est dessiné à côté).
export const DIRE_CE_QUI_SE_PASSE = 'Dire ce qui se passe';
// à revalider (Thibault) : ce que le lecteur d'écran entend après le nom d'un exercice en favori (★).
export const EN_FAVORI = 'en favori';

// --- P18/S5 : après « Pas cette fois » (mots de la maquette, planche 6) -----------------------

// à revalider (Thibault) : le bouton qui ouvre « Noter une cigarette », carnet pré-rempli (le « + » est dessiné).
export const NOTER_CETTE_CIGARETTE = 'Noter cette cigarette dans mon carnet';
// à revalider (Thibault) : le lien vers le plan de secours, pour « J'ai arrêté » seulement (le « › » est dessiné).
export const MON_PLAN_DE_SECOURS = 'Mon plan de secours';

/**
 * Exports qui ne viennent pas du doc d'autorité : à revalider (Thibault). Le test vérifie que
 * tous les autres textes figurent mot pour mot dans `L3-tenir-ajouts.md`.
 */
export const TEXTES_A_REVALIDER: readonly string[] = [
  'NOMMER_CHAMP',
  'COMMENCER',
  'JE_NE_SAIS_PAS',
  'RAPPEL_MOT',
  'AUTRE_CHOSE',
  'DIRE_CE_QUI_SE_PASSE',
  'EN_FAVORI',
  'NOTER_CETTE_CIGARETTE',
  'MON_PLAN_DE_SECOURS',
];
