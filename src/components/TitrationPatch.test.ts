import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { controlerTexte, controlerTextes } from '../content/tabac/controleTextes';
import { PHRASE_DOUTE, PHRASE_RAPPEL_SOIGNANT, PROPS_TITRATION_PATIENT } from '../patient/substituts/titrationPatient';
import TitrationPatch, { PatchQuarts } from './TitrationPatch';

/**
 * Garde-fou de la consultation (plans/P4/S3, T1) : le rendu de `TitrationPatch` en variante
 * `consultation` et celui de `PatchQuarts` sont figés par instantané. L'instantané a été pris sur
 * le code AVANT l'extension pour le patient : s'il bouge, c'est le composant qui est à corriger,
 * jamais l'instantané.
 */
describe('TitrationPatch — la consultation ne bouge pas', () => {
  it('variante consultation, valeurs par défaut', () => {
    const html = renderToStaticMarkup(createElement(TitrationPatch, { variant: 'consultation' }));
    expect(html).toMatchSnapshot();
  });

  it('variante consultation, dose jour / nuit séparée', () => {
    const html = renderToStaticMarkup(
      createElement(TitrationPatch, {
        variant: 'consultation',
        value: { quartsJour: 6, quartsNuit: 3, jourNuit: true },
      }),
    );
    expect(html).toMatchSnapshot();
  });

  it('PatchQuarts avec reste (6 quarts) et sans reste (8 quarts), avec quarts vides', () => {
    expect(
      renderToStaticMarkup(createElement(PatchQuarts, { quarts: 6, label: 'Jour' })),
    ).toMatchSnapshot();
    expect(
      renderToStaticMarkup(createElement(PatchQuarts, { quarts: 8, label: 'Jour' })),
    ).toMatchSnapshot();
    expect(
      renderToStaticMarkup(
        createElement(PatchQuarts, { quarts: 5, label: 'Jour', quartsVides: 2 }),
      ),
    ).toMatchSnapshot();
  });
});

/** Texte visible d'un rendu statique : balises retirées, entités décodées. */
function texteVisible(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

describe('TitrationPatch — variante patient, telle que l\'écran « Ajuster mon patch » l\'appelle', () => {
  const rendu = (initialDose?: { quartsJour: number; quartsNuit: number; jourNuit: boolean }) =>
    renderToStaticMarkup(
      createElement(TitrationPatch, { ...PROPS_TITRATION_PATIENT, ...(initialDose ? { initialDose } : {}) }),
    );

  it('le contrôle des interdits est vivant : la consultation, elle, en enfreint (« >3 cig/j »)', () => {
    const consultation = texteVisible(
      renderToStaticMarkup(createElement(TitrationPatch, { variant: 'consultation' })),
    );
    expect(controlerTexte(consultation).length).toBeGreaterThan(0);
  });

  it('aucun interdit dans le rendu (patch entier, puis jour / nuit séparés)', () => {
    for (const html of [
      rendu(),
      rendu({ quartsJour: 6, quartsNuit: 2, jourNuit: true }),
    ]) {
      expect(controlerTexte(texteVisible(html))).toEqual([]);
    }
  });

  it('aucun interdit dans les libellés, y compris ceux que le rendu initial ne montre pas (alerte)', () => {
    expect(PROPS_TITRATION_PATIENT.labels.alerte).not.toBe('');
    expect(controlerTextes([PROPS_TITRATION_PATIENT.labels, PHRASE_DOUTE, PHRASE_RAPPEL_SOIGNANT])).toEqual([]);
  });

  it('un patch entier, sans compteur : quatre quarts pleins, aucun chiffre de dose lisible', () => {
    const html = rendu();
    expect(html.match(/_quartFilled_/g)).toHaveLength(4);
    expect(html).not.toMatch(/_quartEmpty_/);
    const texte = texteVisible(html);
    expect(texte).not.toMatch(/\d/);
    expect(texte).not.toMatch(/patchs?\s*\+|\d\/\d/);
    expect(html).not.toMatch(/_patchLabel_/);
  });

  it('quatre boutons de jour : − ½, − ¼, + ¼, + ½ ; la consultation n\'a que + ¼ et − ¼', () => {
    const texte = texteVisible(rendu());
    expect(texte).toContain('− ½ − ¼ + ¼ + ½');
    const consultation = texteVisible(
      renderToStaticMarkup(createElement(TitrationPatch, { variant: 'consultation' })),
    );
    expect(consultation).not.toContain('½');
  });

  it('les boutons d\'augmentation sont inactifs tant que « l\'envie persiste » n\'est pas cochée', () => {
    const html = rendu();
    const boutons = Array.from(html.matchAll(/<button[^>]*>([^<]*)<\/button>/g), (m) => ({
      texte: m[1],
      inactif: /disabled/.test(m[0]),
    }));
    expect(boutons.find((b) => b.texte === '+ ¼')?.inactif).toBe(true);
    expect(boutons.find((b) => b.texte === '+ ½')?.inactif).toBe(true);
    expect(boutons.find((b) => b.texte === '− ¼')?.inactif).toBe(false);
    expect(boutons.find((b) => b.texte === '− ½')?.inactif).toBe(false);
  });

  it('ni sélecteur de forme ponctuelle ni impression en variante patient', () => {
    const texte = texteVisible(rendu());
    expect(texte).not.toMatch(/Imprimer|prise ponctuelle/);
  });
});
