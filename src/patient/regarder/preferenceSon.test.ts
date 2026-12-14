/**
 * Le choix « son allumé » (P15/S8, T2) : `etp.patient.son`, coupé par défaut et à la moindre
 * incertitude ; oublié par « Tout effacer » ; toléré par la sauvegarde exportée et restaurée.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import { CLE_SON, ecrireSon, lireSon } from './preferenceSon';

const disque = new Map<string, string>();
function stockage() {
  return {
    getItem: (k: string) => disque.get(k) ?? null,
    setItem: (k: string, v: string) => void disque.set(k, v),
    removeItem: (k: string) => void disque.delete(k),
    key: (i: number) => [...disque.keys()][i] ?? null,
    get length() {
      return disque.size;
    },
  };
}

beforeEach(() => {
  disque.clear();
  (globalThis as { localStorage?: unknown }).localStorage = stockage();
});
afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

describe('lireSon / ecrireSon', () => {
  it('la clé est `etp.patient.son`', () => {
    expect(CLE_SON).toBe('etp.patient.son');
  });

  it('rien d\'écrit : coupé', () => {
    expect(lireSon()).toBe(false);
  });

  it.each(['{', 'oui', '"true"', '1', 'null', '[]'])('valeur illisible ou autre que `true` (%s) : coupé', (brut) => {
    disque.set(CLE_SON, brut);
    expect(lireSon()).toBe(false);
  });

  it('écrit puis relu : allumé, puis coupé', () => {
    ecrireSon(true);
    expect(disque.get(CLE_SON)).toBe('true');
    expect(lireSon()).toBe(true);
    ecrireSon(false);
    expect(lireSon()).toBe(false);
  });

  it('stockage absent : coupé, et écrire ne lève rien', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(lireSon()).toBe(false);
    expect(() => ecrireSon(true)).not.toThrow();
  });

  it('stockage qui lève (mode privé, quota) : coupé, et écrire ne lève rien', () => {
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: () => {
        throw new Error('refusé');
      },
      setItem: () => {
        throw new Error('plein');
      },
    };
    expect(lireSon()).toBe(false);
    expect(() => ecrireSon(true)).not.toThrow();
  });
});

describe('« Tout effacer » et la sauvegarde', () => {
  it('« Tout effacer » oublie le choix : le son repart coupé', () => {
    ecrireSon(true);
    effacerDonneesPatient();
    expect(disque.has(CLE_SON)).toBe(false);
    expect(lireSon()).toBe(false);
  });

  it('l\'export et l\'import tolèrent la clé (rien n\'est ajouté pour elle : elle suit les autres clés `etp.`)', () => {
    ecrireSon(true);
    const sauvegarde = exporterDonnees();
    expect(sauvegarde.donnees[CLE_SON]).toBe('true');
    disque.clear();
    expect(importerDonnees(JSON.parse(JSON.stringify(sauvegarde)))).toEqual({ ok: true });
    expect(lireSon()).toBe(true);
  });
});
