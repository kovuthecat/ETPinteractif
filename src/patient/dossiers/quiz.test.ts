import { describe, expect, it } from 'vitest';
import type { QuestionQuiz } from '../../content/tabac/dossiers/types';
import {
  debutQuiz,
  estDerniereQuestion,
  etatChoix,
  peutPasser,
  positionQuiz,
  questionCourante,
  repondre,
  retoursAffiches,
  suivant,
  termine,
  type EtatQuiz,
} from './quiz';

const QUIZ: QuestionQuiz[] = [
  {
    id: 'q1',
    enonce: 'Première question ?',
    choix: [
      { id: 'a', texte: 'A', juste: false, retour: 'Pas tout à fait : A.' },
      { id: 'b', texte: 'B', juste: true, retour: 'Oui : B.' },
      { id: 'c', texte: 'C', juste: false, retour: 'Pas tout à fait : C.' },
    ],
  },
  {
    id: 'q2',
    enonce: 'Seconde question ?',
    choix: [
      { id: 'a', texte: 'A', juste: true, retour: 'Oui : A.' },
      { id: 'b', texte: 'B', juste: false, retour: 'Pas tout à fait : B.' },
    ],
  },
];

/** Rejoue une suite de touchers ; `>` = « Question suivante ». */
function jouer(touches: string[], depart: EtatQuiz = debutQuiz()): EtatQuiz {
  return touches.reduce((e, t) => (t === '>' ? suivant(QUIZ, e) : repondre(QUIZ, e, t)), depart);
}

describe('le bon choix', () => {
  it('est retenu, montre son retour et ouvre la suite', () => {
    const e = repondre(QUIZ, debutQuiz(), 'b');
    expect(e.juste).toBe('b');
    expect(peutPasser(e)).toBe(true);
    expect(retoursAffiches(QUIZ, e).map((c) => c.retour)).toEqual(['Oui : B.']);
  });

  it('ferme les autres choix, qui ne se touchent plus', () => {
    const e = repondre(QUIZ, debutQuiz(), 'b');
    expect(etatChoix(e, 'b')).toBe('juste');
    expect(etatChoix(e, 'a')).toBe('ferme');
    expect(repondre(QUIZ, e, 'a')).toBe(e);
    expect(repondre(QUIZ, e, 'c')).toBe(e);
  });
});

describe('un mauvais choix', () => {
  it('est écarté et montre son retour ; la suite reste fermée ; les autres restent ouverts', () => {
    const e = repondre(QUIZ, debutQuiz(), 'a');
    expect(e.ecartes).toEqual(['a']);
    expect(e.juste).toBeNull();
    expect(peutPasser(e)).toBe(false);
    expect(etatChoix(e, 'a')).toBe('ecarte');
    expect(etatChoix(e, 'b')).toBe('ouvert');
    expect(etatChoix(e, 'c')).toBe('ouvert');
    expect(retoursAffiches(QUIZ, e).map((c) => c.retour)).toEqual(['Pas tout à fait : A.']);
  });

  it('on peut choisir à nouveau : les retours s’empilent dans l’ordre du toucher, jusqu’au bon', () => {
    const e = jouer(['c', 'a', 'b']);
    expect(e.ecartes).toEqual(['c', 'a']);
    expect(e.juste).toBe('b');
    expect(retoursAffiches(QUIZ, e).map((c) => c.retour)).toEqual([
      'Pas tout à fait : C.',
      'Pas tout à fait : A.',
      'Oui : B.',
    ]);
  });

  it('un choix déjà écarté ne se retouche pas (état rendu à l’identique)', () => {
    const e = jouer(['a']);
    expect(repondre(QUIZ, e, 'a')).toBe(e);
  });

  it('un choix inconnu ne change rien', () => {
    const e = debutQuiz();
    expect(repondre(QUIZ, e, 'zzz')).toBe(e);
  });
});

describe('passer à la suite', () => {
  it('« Question suivante » n’agit qu’une fois le bon choix touché', () => {
    const e = debutQuiz();
    expect(suivant(QUIZ, e)).toBe(e);
    const mauvais = jouer(['a']);
    expect(suivant(QUIZ, mauvais)).toBe(mauvais);
  });

  it('passe à la question suivante avec des choix tout neufs', () => {
    const e = jouer(['a', 'b', '>']);
    expect(e).toEqual({ question: 1, ecartes: [], juste: null });
    expect(questionCourante(QUIZ, e)?.id).toBe('q2');
    expect(etatChoix(e, 'a')).toBe('ouvert');
    expect(retoursAffiches(QUIZ, e)).toEqual([]);
  });

  it('à la dernière question, la suite termine le quiz', () => {
    const e = jouer(['b', '>', 'a']);
    expect(estDerniereQuestion(QUIZ, e)).toBe(true);
    expect(termine(QUIZ, e)).toBe(false);
    const fin = suivant(QUIZ, e);
    expect(termine(QUIZ, fin)).toBe(true);
    expect(questionCourante(QUIZ, fin)).toBeUndefined();
    expect(retoursAffiches(QUIZ, fin)).toEqual([]);
  });

  it('un quiz terminé ne bouge plus', () => {
    const fin = jouer(['b', '>', 'a', '>']);
    expect(suivant(QUIZ, fin)).toBe(fin);
    expect(repondre(QUIZ, fin, 'a')).toBe(fin);
  });

  it('la première question n’est pas la dernière', () => {
    expect(estDerniereQuestion(QUIZ, debutQuiz())).toBe(false);
  });
});

describe('aucune note', () => {
  it('l’état final ne dépend pas des erreurs faites en chemin', () => {
    const sansFaute = jouer(['b', '>', 'a', '>']);
    const beaucoupDeFautes = jouer(['a', 'c', 'b', '>', 'b', 'a', '>']);
    expect(beaucoupDeFautes).toEqual(sansFaute);
    expect(Object.keys(sansFaute).sort()).toEqual(['ecartes', 'juste', 'question']);
  });

  it('en cours de route, l’état ne garde que les choix de la question courante', () => {
    const e = jouer(['a', 'c', 'b', '>']);
    expect(e).toEqual({ question: 1, ecartes: [], juste: null });
  });
});

describe('refaire le quiz', () => {
  it('remet tout à zéro, même une fois terminé', () => {
    const fin = jouer(['a', 'b', '>', 'a', '>']);
    expect(termine(QUIZ, fin)).toBe(true);
    const refait = debutQuiz();
    expect(refait).toEqual({ question: 0, ecartes: [], juste: null });
    expect(termine(QUIZ, refait)).toBe(false);
    expect(jouer(['b'], refait).juste).toBe('b');
  });
});

describe('la position', () => {
  it('« Question 1 sur 2 », puis « 2 sur 2 », borné une fois terminé', () => {
    expect(positionQuiz(QUIZ, debutQuiz())).toEqual({ numero: 1, sur: 2 });
    expect(positionQuiz(QUIZ, jouer(['b', '>']))).toEqual({ numero: 2, sur: 2 });
    expect(positionQuiz(QUIZ, jouer(['b', '>', 'a', '>']))).toEqual({ numero: 2, sur: 2 });
  });
});

describe('un quiz vide', () => {
  it('est terminé d’emblée et n’a rien à répondre', () => {
    const e = debutQuiz();
    expect(termine([], e)).toBe(true);
    expect(repondre([], e, 'a')).toBe(e);
    expect(suivant([], e)).toBe(e);
    expect(positionQuiz([], e)).toEqual({ numero: 0, sur: 0 });
  });
});
