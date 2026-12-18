/**
 * La bulle de Respirer (P16/S6 ; une seule depuis P18/S4, un seul rythme dans l'app) : mot pour mot le
 * texte validé à la gate G1, et conforme au contrôle des textes patient (`controleTextes.ts`).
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
  it('une seule phrase, celle de la cohérence cardiaque : plus de bulle du 4-7-8 dans l\'app (P18/S4)', () => {
    expect(Object.keys(BULLES_RESPIRER)).toEqual(['coherence']);
    for (const phrase of Object.values(BULLES_RESPIRER)) expect(phrase).not.toMatch(/4-7-8|retenez|7 secondes/i);
  });

  it('la phrase passe le contrôle des motifs refusés', () => {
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
