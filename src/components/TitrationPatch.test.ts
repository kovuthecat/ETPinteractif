import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { controlerTexte, controlerTextes } from '../content/tabac/controleTextes';
import {
  PHRASE_COCHER,
  PHRASE_DESSIN,
  PHRASE_DOUTE,
  PHRASE_PLAFOND,
  PHRASE_RAPPEL_SOIGNANT,
  PROPS_TITRATION_PATIENT,
} from '../patient/substituts/titrationPatient';
import TitrationPatch, { PatchQuarts, type TitrationDose, type TitrationPatchProps } from './TitrationPatch';

// Banc d'essai des clics, sans navigateur (même principe que `patient/substituts/Protocole.test.ts`) : tant
// que `etatDuBanc` est nul, `useState` est celui de React.
let etatDuBanc: ((initial: unknown) => [unknown, (valeur: unknown) => void]) | null = null;
vi.mock('react', async (importOriginal) => {
  const reel = await importOriginal<typeof import('react')>();
  return {
    ...reel,
    useState: (initial: unknown) =>
      etatDuBanc ? etatDuBanc(initial) : (reel.useState as (i: unknown) => unknown)(initial),
  };
});

/** Monte un composant hors de React : `rendre(props)` rend l'arbre, état gardé d'un appel à l'autre. */
function monter<P>(Composant: (props: P) => unknown): (props: P) => unknown {
  const casiers: unknown[] = [];
  return (props) => {
    let rang = 0;
    etatDuBanc = (initial) => {
      const k = rang++;
      if (!(k in casiers)) casiers[k] = initial;
      return [
        casiers[k],
        (valeur) => {
          casiers[k] = typeof valeur === 'function' ? (valeur as (v: unknown) => unknown)(casiers[k]) : valeur;
        },
      ];
    };
    try {
      return Composant(props);
    } finally {
      etatDuBanc = null;
    }
  };
}

interface Element {
  type: unknown;
  props: Record<string, unknown> & { children?: unknown };
}

/** Tous les éléments d'un arbre, sans entrer dans les composants. */
function elements(noeud: unknown): Element[] {
  if (Array.isArray(noeud)) return noeud.flatMap(elements);
  if (noeud === null || typeof noeud !== 'object' || !('props' in noeud)) return [];
  const element = noeud as Element;
  return [element, ...elements(element.props.children)];
}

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
    expect(
      controlerTextes([
        PROPS_TITRATION_PATIENT.labels,
        PHRASE_COCHER,
        PHRASE_DESSIN,
        PHRASE_DOUTE,
        PHRASE_PLAFOND,
        PHRASE_RAPPEL_SOIGNANT,
      ]),
    ).toEqual([]);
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

describe('TitrationPatch — le plafond des hausses (P23/S1)', () => {
  /** Le patch monté, départ d'un patch entier ; « l'envie persiste » est cochée d'emblée. */
  function patch(props: Partial<TitrationPatchProps> = {}) {
    const rendre = monter(TitrationPatch);
    const doses: TitrationDose[] = [];
    const arbre = () =>
      elements(rendre({ variant: 'patient', pasDemi: true, onChange: (d) => doses.push(d), ...props } as TitrationPatchProps));
    const cocher = (rang: number, coche: boolean) =>
      (arbre().filter((e) => e.type === 'input')[rang].props.onChange as (e: unknown) => void)({ target: { checked: coche } });
    const boutons = () => arbre().filter((e) => e.type === 'button').map((e) => e.props);
    const bouton = (nom: RegExp) => boutons().find((b) => nom.test(String(b.children)))!;
    cocher(0, true);
    return {
      cocher,
      boutons,
      eteint: (nom: RegExp) => bouton(nom).disabled as boolean,
      /** Le geste lui-même, que le bouton soit éteint ou non : c'est lui qui doit tenir le plafond. */
      appeler: (nom: RegExp) => (bouton(nom).onClick as () => void)(),
      /** Les quarts dessinés, lus sur la grille du jour. */
      quarts: () => arbre().find((e) => e.type === PatchQuarts)!.props.quarts as number,
      textes: () => arbre().filter((e) => e.type === 'p').map((e) => e.props.children),
      doses,
    };
  }
  const QUART = /^\+ ¼/;
  const DEMI = /^\+ ½$/;

  it('plafond 8, départ 4 : quatre quarts de plus, puis « + » s\'éteint et le geste ne fait plus rien', () => {
    const p = patch({ plafondQuarts: 8 });
    for (const attendu of [5, 6, 7, 8]) {
      expect(p.eteint(QUART)).toBe(false);
      p.appeler(QUART);
      expect(p.quarts()).toBe(attendu);
    }
    expect(p.eteint(QUART)).toBe(true);
    expect(p.eteint(DEMI)).toBe(true);
    p.appeler(QUART);
    p.appeler(DEMI);
    expect(p.quarts()).toBe(8);
    expect(p.doses).toHaveLength(4);
  });

  it('à 7 : « + ½ » est éteint et sans effet, « + ¼ » reste actif', () => {
    const p = patch({ plafondQuarts: 8 });
    p.appeler(DEMI);
    p.appeler(QUART);
    expect(p.quarts()).toBe(7);
    expect(p.eteint(DEMI)).toBe(true);
    expect(p.eteint(QUART)).toBe(false);
    p.appeler(DEMI);
    expect(p.quarts()).toBe(7);
  });

  it('une baisse au plafond rallume « + ¼ »', () => {
    const p = patch({ plafondQuarts: 8 });
    p.appeler(DEMI);
    p.appeler(DEMI);
    expect(p.eteint(QUART)).toBe(true);
    p.appeler(/^− ¼$/);
    expect(p.quarts()).toBe(7);
    expect(p.eteint(QUART)).toBe(false);
  });

  it('la nuit reste bornée par le jour, donc par le plafond', () => {
    const p = patch({ plafondQuarts: 8, initialDose: { quartsJour: 8, quartsNuit: 8, jourNuit: true } });
    const plus = p.boutons().filter((b) => /^\+/.test(String(b.children)));
    expect(plus).toHaveLength(4);
    for (const bouton of plus) {
      expect(bouton.disabled).toBe(true);
      (bouton.onClick as () => void)();
    }
    for (const dose of p.doses) expect([dose.quartsJour, dose.quartsNuit]).toEqual([8, 8]);
  });

  it('sans la propriété, aucune limite : la consultation monte toujours', () => {
    const p = patch({ variant: 'consultation', pasDemi: false });
    for (let i = 0; i < 12; i++) p.appeler(QUART);
    expect(p.quarts()).toBe(16);
    expect(p.eteint(QUART)).toBe(false);
  });

  it('« Cochez d\'abord… » : seulement si la case non cochée est la cause', () => {
    const p = patch({ plafondQuarts: 8, labels: { cocherEnvie: PHRASE_COCHER } });
    expect(p.textes()).not.toContain(PHRASE_COCHER);
    p.cocher(0, false);
    expect(p.textes()).toContain(PHRASE_COCHER);
    p.cocher(1, true);
    expect(p.textes()).not.toContain(PHRASE_COCHER);
    p.cocher(1, false);
    p.cocher(0, true);
    p.appeler(DEMI);
    p.appeler(DEMI);
    p.cocher(0, false);
    expect(p.textes()).not.toContain(PHRASE_COCHER);
    // Vide par défaut : la consultation n'en dit rien.
    const consultation = patch({ variant: 'consultation' });
    consultation.cocher(0, false);
    expect(consultation.textes()).not.toContain(PHRASE_COCHER);
  });

  it('la case des signes d\'excès prévient le parent', () => {
    const recus: boolean[] = [];
    const p = patch({ onExcesChange: (coche) => recus.push(coche) });
    p.cocher(1, true);
    p.cocher(1, false);
    expect(recus).toEqual([true, false]);
  });
});
