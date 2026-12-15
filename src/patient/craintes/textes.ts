/**
 * Textes d'écran de « Je dépasse mes craintes » (app patient) : titre, introduction, choix, crainte
 * ouverte, crainte écrite. Ceux de `docs/patient/craintes.md` (§ « Les textes des écrans », relu en
 * G1 le 2026-12-15) sont recopiés mot pour mot. Les mots nouveaux de la maquette
 * (`design/maquettes/motivations-craintes.html`, planche 5) portent `// à revalider (Thibault)`.
 *
 * Voix : « vous » pour l'app, « je » pour les libellés et les lignes de la personne.
 * Pas de balance décisionnelle (R9), aucune promesse : `rendu.test.tsx` contrôle ces textes.
 */

export const TITRE_MODULE = 'Je dépasse mes craintes';

/** Introduction : trois paragraphes, le dernier en retrait (« aide à la réflexion », jamais une promesse). */
export const INTRODUCTION = [
  'Arrêter de fumer fait souvent naître des craintes, et beaucoup de personnes se posent les mêmes questions.',
  'Choisissez une crainte : vous verrez ce qu\'on en sait, ce qui aide, et vous pourrez noter ce que vous ferez.',
] as const;
export const INTRODUCTION_DOUCE = 'C\'est une aide pour y réfléchir. Chaque écran peut être passé.';
export const COMMENCER = 'Commencer';
export const PLUS_TARD = 'Plus tard';

/** Écran de choix. */
export const CHOIX_CONSIGNE = 'Laquelle compte le plus pour vous aujourd\'hui ?';
export const CHOIX_SOUS_CONSIGNE = 'Vous pourrez en choisir d\'autres.';
export const ECRIRE_LA_MIENNE = 'Écrire la mienne';
export const AUCUNE_CRAINTE = 'Aucune de ces craintes';
export const PREFERE_PASSER = 'Je préfère passer';
export const CONTINUER = 'Continuer'; // à revalider (Thibault)

/** « Mes craintes » : celles que la personne a cochées ou écrites, où elle revient. */
export const TITRE_MES_CRAINTES = 'Mes craintes'; // à revalider (Thibault)
export const CHOISIR_D_AUTRES = 'Choisir d\'autres craintes'; // à revalider (Thibault)
export const AUCUNE_CHOISIE = 'Vous n\'avez pas encore choisi de crainte.'; // à revalider (Thibault)

/** Une crainte ouverte : les trois temps (le quatrième, « Quand en parler », seulement où le doc le prévoit). */
export const TEMPS_SAIT = 'Ce qu\'on sait';
export const TEMPS_AIDE = 'Ce qui aide';
export const TEMPS_EN_PARLER = 'Quand en parler';
export const TEMPS_JE_FERAI = 'Ce que je ferai';
export const SOUS_JE_FERAI = 'Facultatif. Écrire un plan précis aide : « si…, alors je… ».';
export const GARDER = 'Garder';
export const REVENIR = 'Revenir à mes craintes';
export const RETIRER_CRAINTE = 'Retirer cette crainte'; // à revalider (Thibault)

/** Écrire sa crainte. */
export const TITRE_MA_CRAINTE = 'Ma crainte';
export const AMORCE_CRAINTE = 'J\'ai peur de…';
export const ANNULER = 'Annuler';
export const LIBELLE_CHAMP_CRAINTE = 'Ma crainte, écrite avec mes mots';
export const LIBELLE_CHAMP_LIGNE = 'Ce que je ferai';

export const RETOUR = 'Retour';
