import { describe, it, expect } from 'vitest';
import { DOSSIERS } from '../../content/tabac/dossiers';
import { OUTILS } from '../../content/tabac/outils';
import { FICHES } from '../compagnon/fiches';
import { BANQUE, DIMENSIONS_HORN, itemsDuTest, trouverItem } from './banque';
import { REGLES } from './moteur';

describe('banque : structure', () => {
  it('compte 12 + 18 + 4 items', () => {
    expect(itemsDuTest('cds')).toHaveLength(12);
    expect(itemsDuTest('horn')).toHaveLength(18);
    expect(itemsDuTest('qmat')).toHaveLength(4);
    expect(BANQUE).toHaveLength(34);
  });

  it('identifiants uniques et stables', () => {
    const ids = BANQUE.map((i) => i.id);
    expect(new Set(ids).size).toBe(34);
    expect(ids.slice(0, 12)).toEqual(Array.from({ length: 12 }, (_, i) => `cds-${i + 1}`));
    expect(ids.slice(12, 30)).toEqual('abcdefghijklmnopqr'.split('').map((l) => `horn-${l}`));
    expect(ids.slice(30)).toEqual(['qmat-1', 'qmat-2', 'qmat-3', 'qmat-4']);
    for (const item of BANQUE) expect(trouverItem(item.id)).toBe(item);
  });

  it('chaque dimension du Horn a exactement trois items', () => {
    for (const dimension of DIMENSIONS_HORN) {
      expect(itemsDuTest('horn').filter((i) => i.dimension === dimension)).toHaveLength(3);
    }
    for (const item of itemsDuTest('horn')) expect(item.dimension).toBeDefined();
  });

  it('cds-1 est le seul curseur ; cds-2 et cds-3 sont des nombres ; le reste des choix', () => {
    expect(BANQUE.filter((i) => i.mode === 'curseur').map((i) => i.id)).toEqual(['cds-1']);
    expect(BANQUE.filter((i) => i.mode === 'nombre').map((i) => i.id)).toEqual(['cds-2', 'cds-3']);
    for (const item of BANQUE.filter((i) => i.mode === 'choix')) {
      expect(item.choix!.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('cds-1 : libellé du 2026-12-22, mot pour mot, avec le sens des deux bornes', () => {
    const item = trouverItem('cds-1')!;
    expect(item.texte).toBe('À quel point vous sentez-vous dépendant(e) de la cigarette ?');
    expect(item.bornes).toEqual(['0 : pas du tout', '100 : extrêmement']);
    expect(BANQUE.filter((i) => i.bornes !== undefined).map((i) => i.id)).toEqual(['cds-1']);
  });

  it('seule la question du délai porte un repère, sans chiffre', () => {
    expect(BANQUE.filter((i) => i.repere !== undefined).map((i) => i.id)).toEqual(['cds-3']);
    expect(trouverItem('cds-3')!.repere).not.toMatch(/\d/);
  });

  it('points alignés sur les choix pour le CDS et le Horn', () => {
    for (const item of BANQUE.filter((i) => i.mode === 'choix' && i.test !== 'qmat')) {
      expect(item.points).toHaveLength(item.choix!.length);
    }
  });

  it('aucun item du Q-MAT ne porte de points', () => {
    for (const item of itemsDuTest('qmat')) {
      expect(item.points).toBeUndefined();
      expect(item.dimension).toBeUndefined();
    }
  });

  it('consignes : items 5 à 12 du CDS et tout le Horn, ni les autres', () => {
    const avecConsigne = BANQUE.filter((i) => i.consigne !== undefined).map((i) => i.id);
    expect(avecConsigne).toEqual([
      ...Array.from({ length: 8 }, (_, i) => `cds-${i + 5}`),
      ...'abcdefghijklmnopqr'.split('').map((l) => `horn-${l}`),
    ]);
  });

  it('chaque outil cité par REGLES existe dans OUTILS', () => {
    const ids = new Set(OUTILS.map((o) => o.id));
    const cites = REGLES.flatMap((r) => r.outils);
    expect(cites.length).toBeGreaterThan(0);
    for (const id of cites) expect(ids.has(id)).toBe(true);
  });

  it('chaque dossier cité par REGLES existe dans DOSSIERS', () => {
    const ids = new Set(DOSSIERS.map((d) => d.id));
    const cites = REGLES.flatMap((r) => r.dossiers);
    expect(cites.length).toBeGreaterThan(0);
    for (const id of cites) expect(ids.has(id), id).toBe(true);
  });

  it('chaque fiche citée par REGLES existe dans FICHES', () => {
    // La table validée (L4-apprendre.md §I) n'en cite aucune aujourd'hui : le test tient pour la suivante.
    const ids = new Set(FICHES.map((f) => f.id));
    for (const id of REGLES.flatMap((r) => r.fiches)) expect(ids.has(id), id).toBe(true);
  });

  it('chaque règle consulte des items qui existent', () => {
    for (const regle of REGLES) {
      for (const id of regle.itemIds) expect(trouverItem(id)).toBeDefined();
    }
  });
});
