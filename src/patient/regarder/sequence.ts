import { progressionA, type Phrase } from './types';

/**
 * La séquence de « Regarder » en fonctions pures (P15/S8 ; `docs/patient/L3-regarder.md`, « Forme
 * arrêtée », planches 4 et 5). Le temps vient d'une horloge à pause (`horloge.ts`) ; ici, rien ne lit
 * d'horloge.
 */

/** Durée d'une séquence : trois minutes (`choix-duree`), une constante. */
export const DUREE_SEQUENCE_MS = 180_000;

export interface EtatSequence {
  /** 0 à 1 ; reste à 1 au-delà de la durée (le temps, lui, continue). */
  progression: number;
  /** La phrase de l'étape : la dernière dont `a` est atteint ; `null` s'il n'y en a aucune. */
  phrase: Phrase | null;
  finie: boolean;
}

/** L'état de la séquence au temps `t` (ms) : « une phrase par étape, qui reste » (planche 4). */
export function etatSequence(t: number, duree: number, phrases: readonly Phrase[]): EtatSequence {
  const progression = progressionA(t, duree);
  let phrase: Phrase | null = null;
  for (const p of phrases) if (progression >= p.a && (phrase === null || p.a >= phrase.a)) phrase = p;
  return { progression, phrase, finie: t >= duree };
}

/** Le texte d'une phrase : sa variante `…-fixe` en mouvement réduit, s'il y en a une, sinon elle-même. */
export function texteDePhrase(phrase: Phrase, mouvementReduit: boolean): string {
  return mouvementReduit && phrase.fixe ? phrase.fixe.texte : phrase.texte;
}

/**
 * Ce que fait la fin de la séquence (planche 5) :
 *  - `en-cours` : rien, la séquence n'est pas finie ;
 *  - `terminer` : pendant une envie, la séquence vue en entier vaut « J'ai terminé » — le son
 *    s'arrête et le curseur « après » prend la suite, sans aucun mot ;
 *  - `phrase-de-fin` : hors envie, la phrase de fin remplace la dernière phrase ; l'animation
 *    continue et **rien ne se ferme seul** (c'est le pied « J'ai terminé » qui sort).
 */
export type FinSequence = 'en-cours' | 'terminer' | 'phrase-de-fin';

export function finDeSequence(enEnvie: boolean, finie: boolean): FinSequence {
  if (!finie) return 'en-cours';
  return enEnvie ? 'terminer' : 'phrase-de-fin';
}

/**
 * Garde « une seule fois » : rend une fonction qui vaut vrai au premier appel où `fin` est
 * `terminer`, puis faux pour toujours. Le cadre ne peut donc appeler `surTermine()` qu'une fois.
 */
export function creerGardeFin(): (fin: FinSequence) => boolean {
  let signalee = false;
  return (fin) => {
    if (signalee || fin !== 'terminer') return false;
    signalee = true;
    return true;
  };
}

/** Où mène « ‹ Retour » de la barre : à l'écran de choix si une animation est ouverte, sinon hors de l'outil. */
export function destinationRetour(animation: string | null): 'choix' | 'sortir' {
  return animation === null ? 'sortir' : 'choix';
}
