/**
 * Option « sortie en comptant » de `RespirationGuidee` (D24) : le bouton de fin n'apparaît qu'à la
 * fin de l'exercice, jamais à l'ouverture. Rendu en chaîne : `createPortal` est remplacé par « rendre
 * l'enfant sur place » (le rendu serveur ne connaît pas les portails), comme dans
 * `renduConsultation.test.tsx`, qui garde par ailleurs le rendu de la consultation à l'identique.
 */
import type { ReactNode } from 'react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import RespirationGuidee from './RespirationGuidee';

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

describe('RespirationGuidee — bouton de fin (D24)', () => {
  it('à l\'ouverture, même avec l\'option, ni « J\'ai terminé » ni libellé fourni : on démarre d\'abord', () => {
    const html = renderToStaticMarkup(
      createElement(RespirationGuidee, { onClose: () => {}, onTerminer: () => {}, libelleTerminer: 'Fini' }),
    );
    expect(html).toContain('Démarrer l&#x27;exercice');
    expect(html).not.toContain('Fini');
    expect(html).not.toContain('J&#x27;ai terminé');
  });

  it('sans l\'option, le même rendu qu\'avec à l\'ouverture (la consultation ne voit rien)', () => {
    const sans = renderToStaticMarkup(createElement(RespirationGuidee, { onClose: () => {} }));
    const avec = renderToStaticMarkup(createElement(RespirationGuidee, { onClose: () => {}, onTerminer: () => {} }));
    expect(avec).toBe(sans);
  });
});
