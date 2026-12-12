/**
 * Le quiz d'un dossier, en fonctions pures `(quiz, état, …) → état` (plan P11, S10 ;
 * `docs/patient/L4-apprendre.md`, « Forme arrêtée » §3). Même modèle que `envie/parcours.ts`.
 *
 * Règles :
 *  - une question à la fois ;
 *  - un choix qui n'est pas le bon est **écarté** et montre son retour ; les autres restent à
 *    toucher, on peut choisir à nouveau ;
 *  - le bon choix montre son retour, ferme les autres, et ouvre la suite (« Question suivante »,
 *    ou « Terminer » à la dernière) ;
 *  - **aucune note** : l'état ne compte ni réponses justes ni erreurs. Deux personnes qui finissent
 *    le quiz par des chemins différents finissent dans le même état ;
 *  - rien de l'état n'est écrit sur l'appareil (§5) : il vit en mémoire, le temps de l'écran.
 */
import type { ChoixQuiz, QuestionQuiz } from '../../content/tabac/dossiers/types';

export interface EtatQuiz {
  /** Index de la question courante ; égal au nombre de questions quand le quiz est terminé. */
  question: number;
  /** Choix écartés de la question courante (mauvais choix déjà touchés), dans l'ordre du toucher. */
  ecartes: string[];
  /** Le bon choix, une fois touché, pour la question courante. */
  juste: string | null;
}

/** Ce que l'écran fait d'un choix : le toucher est possible (`ouvert`) ou non, et ce qu'il montre. */
export type EtatChoix = 'ouvert' | 'ecarte' | 'juste' | 'ferme';

/** Début du quiz (aussi « Refaire le quiz ») : première question, rien de touché. */
export function debutQuiz(): EtatQuiz {
  return { question: 0, ecartes: [], juste: null };
}

/** La question courante, ou `undefined` quand le quiz est terminé (ou vide). */
export function questionCourante(quiz: readonly QuestionQuiz[], etat: EtatQuiz): QuestionQuiz | undefined {
  return quiz[etat.question];
}

/** Le quiz est terminé : toutes les questions sont passées (un quiz vide l'est d'emblée). */
export function termine(quiz: readonly QuestionQuiz[], etat: EtatQuiz): boolean {
  return etat.question >= quiz.length;
}

/**
 * La personne touche un choix de la question courante. Sans effet (état rendu à l'identique, même
 * référence) si le quiz est terminé, si le choix n'existe pas, s'il est déjà écarté, ou si le bon
 * choix a déjà été touché.
 */
export function repondre(quiz: readonly QuestionQuiz[], etat: EtatQuiz, idChoix: string): EtatQuiz {
  const question = questionCourante(quiz, etat);
  if (question === undefined || etat.juste !== null) return etat;
  const choix = question.choix.find((c) => c.id === idChoix);
  if (choix === undefined || etat.ecartes.includes(choix.id)) return etat;
  return choix.juste ? { ...etat, juste: choix.id } : { ...etat, ecartes: [...etat.ecartes, choix.id] };
}

/** On peut passer à la suite : le bon choix de la question courante a été touché. */
export function peutPasser(etat: EtatQuiz): boolean {
  return etat.juste !== null;
}

/** La question courante est la dernière : le bouton de suite s'appelle alors « Terminer ». */
export function estDerniereQuestion(quiz: readonly QuestionQuiz[], etat: EtatQuiz): boolean {
  return etat.question === quiz.length - 1;
}

/**
 * « Question suivante » (ou « Terminer ») : n'agit qu'une fois le bon choix touché. Après la
 * dernière question, le quiz est terminé (`termine`). Les choix touchés ne passent pas à la suivante.
 */
export function suivant(quiz: readonly QuestionQuiz[], etat: EtatQuiz): EtatQuiz {
  if (termine(quiz, etat) || etat.juste === null) return etat;
  return { question: etat.question + 1, ecartes: [], juste: null };
}

/** Ce que l'écran montre d'un choix de la question courante. */
export function etatChoix(etat: EtatQuiz, idChoix: string): EtatChoix {
  if (etat.juste === idChoix) return 'juste';
  if (etat.ecartes.includes(idChoix)) return 'ecarte';
  return etat.juste !== null ? 'ferme' : 'ouvert';
}

/**
 * Les choix dont le retour est affiché, dans l'ordre où ils ont été touchés : les écartés, puis le
 * bon choix s'il a été touché. Chaque retour s'affiche juste sous son choix.
 */
export function retoursAffiches(quiz: readonly QuestionQuiz[], etat: EtatQuiz): ChoixQuiz[] {
  const question = questionCourante(quiz, etat);
  if (question === undefined) return [];
  const touches = etat.juste === null ? etat.ecartes : [...etat.ecartes, etat.juste];
  return touches.flatMap((id) => question.choix.filter((c) => c.id === id));
}

/** « Question 3 sur 4 » : `numero` à partir de 1 (borné au nombre de questions), `sur` = leur nombre. */
export function positionQuiz(quiz: readonly QuestionQuiz[], etat: EtatQuiz): { numero: number; sur: number } {
  return { numero: Math.min(etat.question + 1, quiz.length), sur: quiz.length };
}
