import { describe, expect, it } from 'vitest';
import { MOTIVATIONS_VIDES, normaliserMotivations, relances } from './motivations';

describe('relances', () => {
  it('à 0 : seulement la relance vers le haut', () => {
    expect(relances(0)).toEqual({ bas: undefined, haut: "Qu'est-ce qui aiderait à passer à 1 ?" });
  });
  it('à 5 : les deux relances', () => {
    expect(relances(5)).toEqual({
      bas: 'Pourquoi pas 4 plutôt que 5 ?',
      haut: "Qu'est-ce qui aiderait à passer à 6 ?",
    });
  });
  it('à 10 : seulement la relance vers le bas', () => {
    expect(relances(10)).toEqual({ bas: 'Pourquoi pas 9 plutôt que 10 ?', haut: undefined });
  });
});

describe('normaliserMotivations — lecture défensive', () => {
  it.each([null, undefined, 'x', 3, [], { raisons: 'oui' }])('forme inattendue %j → vide', (brut) => {
    expect(normaliserMotivations(brut)).toEqual(MOTIVATIONS_VIDES);
  });

  it('garde les champs valides et écarte les autres', () => {
    expect(
      normaliserMotivations({
        raisons: ['Ma santé', 4, '  ', 'Ma liberté'],
        importance: 7,
        confiance: 11,
        noteImportance: 'parce que',
        noteConfiance: 3,
      }),
    ).toEqual({
      raisons: ['Ma santé', 'Ma liberté'],
      importance: 7,
      confiance: undefined,
      noteImportance: 'parce que',
      noteConfiance: '',
    });
  });

  it('0 est un réglage valide', () => {
    expect(normaliserMotivations({ importance: 0 }).importance).toBe(0);
  });
});
