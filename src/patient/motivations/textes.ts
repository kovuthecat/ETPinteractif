/**
 * Textes du parcours guidé de « Mes motivations » et de la carte « Mes raisons » (P17/S5).
 * Recopiés mot pour mot de `docs/patient/motivations-guidees.md` (§A1, §B, §C, §D, §E), validé en
 * G1 le 2026-12-15, avec les choix de Thibault sur maquette (vague 3 : aucune ligne sous le titre
 * de la carte, trois raisons en tête au plus, l'entrée par la carte pour qui a déjà des raisons).
 * Un mot qui n'est pas dans le doc porte « à revalider (Thibault) ».
 *
 * Contrôlés par `controlerTextes` et le crible R9 (`rendu.test.tsx`) : aucune promesse, aucun
 * « ce que le tabac m'apporte », aucun chiffre.
 */

/** Titre du module (écran 1 et carte), celui de l'écran d'aujourd'hui. */
export const TITRE_MODULE = 'Mes motivations';

// --- §E : présenter le module ----------------------------------------------------------------

/** En tête du premier écran, sous le titre. */
export const E_INTRO =
  'Un moment pour mettre en mots ce qui compte pour vous, et le garder sous la main. Chaque écran peut se passer.';
/** Sous la carte, au premier affichage après le parcours (arbitrage 8, (a)). P3, texte validé. */
export const E_AIDES =
  "Ce qui a fait ses preuves pour arrêter, ce sont les substituts nicotiniques et l'accompagnement par un professionnel.";

// --- §A1 : premier temps, explorer -----------------------------------------------------------

export const A_TITRE = 'Ce qui compte pour vous';
export const A_QUESTION = "Pourquoi fumer moins ou arrêter, pour vous ? Il n'y a pas de bonne ou de mauvaise raison.";
/** Pour « J'ai arrêté » (arbitrage 3, (a)) : seule la question change. */
export const A_QUESTION_ARRETE =
  "Pourquoi avoir arrêté, et qu'y gagnez-vous depuis ? Il n'y a pas de bonne ou de mauvaise raison.";
/** Indication dans le champ libre. */
export const A_CHAMP = 'Avec mes mots…';
export const A_PISTES = 'Ou partez d\'une piste : certaines personnes pensent à…';
export const A_UNE_SEULE = 'Une seule raison suffit.';

// --- §B : deuxième temps, préciser -----------------------------------------------------------

export const B_TITRE = 'Avec vos mots';
export const B_QUESTION = "Qu'est-ce que ça changerait pour vous, concrètement ?";
export const B_AIDES = [
  'Dans quelle situation y pensez-vous : où, avec qui, à quel moment ?',
  "Qu'est-ce que vous verriez, sentiriez ou feriez ?",
] as const;
export const B_EXEMPLE = 'Par exemple, « Le budget » peut devenir « Partir une semaine en vacances l\'été prochain ».';
export const B_CHAMP = 'Avec mes mots…';
export const B_FACULTATIF = 'Si vous le souhaitez. Vous pouvez aussi garder la raison telle quelle.';

// --- §C : troisième temps, garder l'essentiel ------------------------------------------------

export const C_TITRE = 'Le plus important';
export const C_CONSIGNE =
  "Lesquelles comptent le plus pour vous aujourd'hui ? Elles viendront en tête de la carte. Les autres restent dessous.";
/** Arbitrage 5, tranché sur maquette : trois au plus. */
export const C_NOMBRE = 'Une, deux ou trois.';
/** Accusé, quand on en touche une quatrième. */
export const C_AU_PLUS = 'Trois au plus : retirez-en une pour en choisir une autre.';
export const C_FIN = 'Voir ma carte';

// --- §D : la carte « Mes raisons » -----------------------------------------------------------

export const D_TITRE = 'Mes raisons';
export const D_MODIFIER = 'Modifier';
/** Lien sous la carte, pour qui a déjà des raisons (arbitrage 1, (a), confirmé sur maquette). */
export const REPASSER = 'Repasser par les trois temps';

// --- Mots d'interface ------------------------------------------------------------------------

export const SUIVANT = 'Suivant';
export const PASSER = 'Passer';
// à revalider (Thibault) : lien de sortie, déjà dans l'app ailleurs (maquette P17/S4, planche 1).
export const RETOUR = 'Retour';
// à revalider (Thibault) : bouton du champ libre, repris de l'écran actuel (maquette, planche 1).
export const AJOUTER = 'Ajouter';
// à revalider (Thibault) : nom du champ libre et d'une suggestion retouchée, pour un lecteur d'écran.
export const NOM_CHAMP_LIBRE = 'Une raison, avec mes mots';
export const NOM_SUGGESTION = 'Ma raison, à retoucher si je veux';
