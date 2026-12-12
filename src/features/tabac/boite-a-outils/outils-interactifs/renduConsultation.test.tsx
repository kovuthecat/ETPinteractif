/**
 * Filet de la consultation (P11/S9, T1) : le rendu HTML de chaque outil interactif, tel que la
 * consultation le monte aujourd'hui, figé en instantané. Les composants d'outils sont partagés
 * avec l'app patient ; ce test échoue dès qu'un changement fait pour l'app change ce que la
 * consultation affiche.
 *
 * Règle : un instantané ne se régénère (`-u`) que pour un changement de texte validé, ou d'un
 * attribut `data-…` posé pour l'app, entrée par entrée, son diff relu et expliqué au bilan. Toute
 * autre différence est un échec à comprendre, pas à écraser.
 *
 * Props : celles de `BoiteAOutilsModule.tsx` (outil actif) — `outil`, le `store` de la
 * consultation (`useConsultationStore`, mémoire de session), `contexte` (situations cochées et
 * raisons de la séance), `onClose` — lues sous un `SelectionProvider`/`SelectionScope` comme
 * dans la consultation, séance vierge. `renderToStaticMarkup` : rendu en chaîne, sans navigateur
 * (structure et classes, pas les couleurs).
 *
 * `RespirationGuidee` se monte en portail (`createPortal(…, document.body)`) : le rendu serveur
 * ne connaît pas les portails. Le test remplace `createPortal` par « rendre l'enfant sur place »
 * et donne un `document.body` factice — le composant, lui, n'est pas touché.
 */
import type { ReactNode } from 'react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { OUTILS, type Outil } from '../../../../content/tabac/outils';
import { SITUATIONS } from '../../../../content/tabac/situations';
import { SelectionProvider, SelectionScope, useSelection } from '../../../../state/SelectionContext';
import { OUTILS_INTERACTIFS } from './registry';
import type { OutilInteractifComponent } from './types';
import { useConsultationStore } from './useConsultationStore';

vi.mock('react-dom', async (importOriginal) => {
  const original = await importOriginal<typeof import('react-dom')>();
  return { ...original, createPortal: (enfant: ReactNode) => enfant };
});

const documentAvant = (globalThis as { document?: unknown }).document;
beforeAll(() => {
  (globalThis as { document?: unknown }).document = { body: {} };
});
afterAll(() => {
  (globalThis as { document?: unknown }).document = documentAvant;
});

/** Montage de l'outil actif, recopié de `BoiteAOutilsModule.tsx` (branche `activeOutil`). */
function OutilEnConsultation({ outil, Composant }: { outil: Outil; Composant: OutilInteractifComponent }) {
  const { state } = useSelection();
  const consultationStore = useConsultationStore();
  return createElement(Composant, {
    outil,
    store: consultationStore,
    contexte: {
      situationsActives: SITUATIONS.filter((s) => state.situations.includes(s.id)),
      raisons: state.raisons,
    },
    onClose: () => {},
  });
}

function rendreEnConsultation(outil: Outil, Composant: OutilInteractifComponent): string {
  return renderToStaticMarkup(
    <SelectionProvider>
      <SelectionScope themeId="tabac">
        <OutilEnConsultation outil={outil} Composant={Composant} />
      </SelectionScope>
    </SelectionProvider>,
  );
}

const ENTREES = Object.entries(OUTILS_INTERACTIFS) as [NonNullable<Outil['interactif']>, OutilInteractifComponent][];

describe('rendu de chaque outil interactif en consultation (filet de P11)', () => {
  it('le registre a treize entrées, chacune portée par un outil de OUTILS', () => {
    expect(ENTREES).toHaveLength(13);
    for (const [cle] of ENTREES) {
      expect(OUTILS.filter((o) => o.interactif === cle), cle).toHaveLength(1);
    }
  });

  // Aucune entrée sautée : une entrée dont le rendu lève fait échouer son propre test.
  it.each(ENTREES.map(([cle, Composant]) => [cle, Composant] as const))('%s', (cle, Composant) => {
    const outil = OUTILS.find((o) => o.interactif === cle)!;
    const html = rendreEnConsultation(outil, Composant);
    // Un rendu vide ou réduit à un conteneur ne fige rien : au moins un bouton et du texte.
    expect(html).toMatch(/<button\b/);
    expect(html.replace(/<[^>]+>/g, '').trim().length).toBeGreaterThan(20);
    expect(html).toMatchSnapshot();
  });
});
