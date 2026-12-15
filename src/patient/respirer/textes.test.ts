/**
 * Les deux bulles de Respirer (P16/S6) : mot pour mot le texte validé à la gate G1, et conformes au
 * contrôle des textes patient (`controleTextes.ts`).
 */
import { describe, expect, it } from 'vitest';
import { controlerTextes } from '../../content/tabac/controleTextes';
import { BULLES_RESPIRER } from './textes';

function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8');
}

describe('BULLES_RESPIRER', () => {
  it('une phrase par rythme, pas une de plus', () => {
    expect(Object.keys(BULLES_RESPIRER).sort()).toEqual(['478', 'coherence']);
  });

  it('les deux phrases passent le contrôle des motifs refusés', () => {
    expect(controlerTextes(BULLES_RESPIRER)).toEqual([]);
  });

  it('chaque phrase figure mot pour mot dans « Textes retenus » du document d\'autorité', () => {
    const doc = lireFichier('../../../docs/patient/L3-respirer.md').replace(/\s+/g, ' ');
    const retenus = doc.slice(doc.indexOf('## Textes retenus'));
    expect(retenus.length).toBeGreaterThan(0);
    for (const phrase of Object.values(BULLES_RESPIRER)) {
      expect(retenus, phrase).toContain(`« ${phrase} »`);
    }
  });

  it('chacune se termine par l\'invitation à choisir le rythme qui convient ; aucune n\'affirme d\'intérêt', () => {
    for (const phrase of Object.values(BULLES_RESPIRER)) {
      expect(phrase.endsWith('Choisissez le rythme qui vous convient.')).toBe(true);
      expect(phrase).not.toMatch(/calme|apaise|plus (?:vite|simple|efficace)|meilleur|efficace|réduit|baisse|régule/i);
    }
  });
});
