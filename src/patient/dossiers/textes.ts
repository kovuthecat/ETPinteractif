/**
 * Mots d'interface du lecteur de dossiers (plan P11, S12), repris de `docs/patient/L4-apprendre.md`,
 * « Forme arrêtée » §1, §3, §4 et §6 — choisis sur la maquette sans remarque. Ceux que la forme
 * arrêtée marque « ajusté » se jugent à l'écran (S16, N2). Aucun contenu médical ici : les textes
 * des dossiers et de leurs quiz vivent dans `src/content/tabac/dossiers/`.
 */

// à revalider (Thibault) : mots d'interface de la maquette des dossiers (« Forme arrêtée »)

/** Intertitre des tuiles dans le sommaire de Comprendre (§6). */
export const TITRE_LISTE = 'Pour comprendre';
/** Étiquette discrète d'un dossier lu, sous le titre de sa tuile (§5). Jamais de compteur. */
export const ETIQUETTE_LU = 'Lu';

/** Retour du lecteur et de la fin vers Comprendre (§1, ajusté : « ‹ Dossiers » sur la planche). */
export const RETOUR_COMPRENDRE = 'Comprendre';
export const PRECEDENT = 'Précédent';
export const SUIVANT = 'Suivant';
/** « Suivant » au dernier écran (§1). */
export const TERMINER = 'Terminer';

/** « 6 sur 8 » : écran courant sur écrans montrés (§1). */
export function compteurEcran(numero: number, sur: number): string {
  return `${numero} sur ${sur}`;
}

/** Proposition du quiz (§3). */
export const TITRE_PROPOSITION = 'Un quiz, si vous voulez';
const NOMBRES = ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'];
/**
 * « Quatre questions sur ce que dit le dossier. … » : le nombre suit le quiz du dossier (la
 * planche écrivait « Quatre », la règle du doc ; un quiz d'une autre longueur ne ment pas).
 */
export function texteProposition(nombre: number): string {
  const n = NOMBRES[nombre] ?? String(nombre);
  const questions = nombre > 1 ? 'questions' : 'question';
  return `${n} ${questions} sur ce que dit le dossier. Pas de note : chaque réponse a son explication, et vous pouvez choisir à nouveau.`;
}
export const COMMENCER = 'Commencer';
/** Destination ajustée : mène à la fin du dossier (§3). */
export const PLUS_TARD = 'Plus tard';

/** « Question 3 sur 4 » (§3). */
export function compteurQuestion(numero: number, sur: number): string {
  return `Question ${numero} sur ${sur}`;
}
/** Sous le retour d'un choix qui n'est pas le bon (§3). */
export const CHOISIR_A_NOUVEAU = 'Vous pouvez choisir une autre réponse.';
export const QUESTION_SUIVANTE = 'Question suivante';
/** À la dernière question, « Question suivante » devient « Terminer » (§3, ajusté). */
export const TERMINER_QUIZ = 'Terminer';

/** Écran de fin (§4). */
export const TITRE_FIN = 'Fin du dossier';
/** Le dossier est marqué « Lu » (branche retenue, §5). */
export function texteFinLu(titre: string): string {
  return `« ${titre} » est marqué « Lu » dans les dossiers : vous pouvez y revenir quand vous voulez.`;
}
/**
 * Stockage indisponible : rien n'a pu être retenu, la phrase ne prétend pas le contraire. Phrase de
 * la variante A de la même planche (non retenue pour la marque, montrée à Thibault).
 */
export function texteFinNonRetenu(titre: string): string {
  return `« ${titre} » reste dans les dossiers : vous pouvez y revenir quand vous voulez.`;
}
/** Ramène à Comprendre (§4, ajusté : pas d'écran « Dossiers » à part). */
export const RETOUR_AUX_DOSSIERS = 'Retour aux dossiers';
/** Le quiz n'a pas été mené jusqu'au bout pendant cette séance (`quizFaits.ts`). */
export const FAIRE_LE_QUIZ = 'Faire le quiz';
export const REFAIRE_LE_QUIZ = 'Refaire le quiz';
export const AUTRES_DOSSIERS = 'Les autres dossiers';
