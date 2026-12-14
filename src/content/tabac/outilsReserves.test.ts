/**
 * Outils réservés à l'app patient (P13/S3) : `outilsDeConsultation` rend la liste sans les outils
 * marqués `reserveApp`. Que les consommateurs de la consultation l'appellent vraiment est prouvé
 * ailleurs (`exclusionConsultation.test.tsx`, côté boîte à outils et livret).
 */
import { describe, expect, it } from 'vitest';
import { OUTILS, outilsDeConsultation, selectionnerOutilsPertinents, type Outil } from './outils';
import { SITUATIONS } from './situations';

function outilFactice(id: string, extra: Partial<Outil> = {}): Outil {
  return {
    id,
    titre: `Titre ${id}`,
    accroche: 'accroche',
    situations: [],
    transverse: true,
    principe: 'principe',
    proposition: 'proposition',
    preuve: 'experts',
    consigneFiche: 'consigne',
    ...extra,
  };
}

describe('outilsDeConsultation', () => {
  it('rend telle quelle, même ordre, une liste sans outil réservé', () => {
    const liste = [outilFactice('a'), outilFactice('b'), outilFactice('c')];
    expect(outilsDeConsultation(liste).map((o) => o.id)).toEqual(['a', 'b', 'c']);
  });

  it('retire les outils réservés à l\'app et garde les autres dans leur ordre', () => {
    const liste = [outilFactice('a'), outilFactice('b', { reserveApp: true }), outilFactice('c'), outilFactice('d', { reserveApp: true })];
    expect(outilsDeConsultation(liste).map((o) => o.id)).toEqual(['a', 'c']);
  });

  it('ne modifie pas la liste reçue', () => {
    const liste = [outilFactice('a'), outilFactice('b', { reserveApp: true })];
    outilsDeConsultation(liste);
    expect(liste.map((o) => o.id)).toEqual(['a', 'b']);
  });

  it('un outil `reserveApp: false` reste partagé', () => {
    expect(outilsDeConsultation([outilFactice('a', { reserveApp: false })])).toHaveLength(1);
  });
});

describe('état des données réelles', () => {
  it('aucun outil de OUTILS n\'est réservé à l\'app tant que « Jouer » n\'est pas ajouté (S6)', () => {
    expect(OUTILS.filter((o) => o.reserveApp)).toEqual([]);
    expect(outilsDeConsultation(OUTILS).map((o) => o.id)).toEqual(OUTILS.map((o) => o.id));
  });
});

describe('selectionnerOutilsPertinents ne filtre pas les outils réservés', () => {
  // L'app patient appelle cette fonction : y retirer l'outil réservé le ferait disparaître de l'app.
  const liste = [outilFactice('a'), outilFactice('reserve', { reserveApp: true })];

  it('sans situation active', () => {
    expect(selectionnerOutilsPertinents(liste, []).map((o) => o.id)).toContain('reserve');
  });

  it('avec une situation active (outil transverse)', () => {
    expect(selectionnerOutilsPertinents(liste, [SITUATIONS[0]]).map((o) => o.id)).toContain('reserve');
  });
});
