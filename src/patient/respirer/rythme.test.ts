/**
 * Le dernier rythme de Respirer (P16/S6, T2) : `etp.patient.respirer`, 5 s / 5 s par défaut et à la
 * moindre incertitude ; oublié par « Tout effacer » ; toléré par la sauvegarde exportée et restaurée.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { exporterDonnees, importerDonnees, VERSION_COURANTE } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import { CLE_RYTHME, ecrireRythme, lireRythme } from './rythme';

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

describe('lireRythme / ecrireRythme', () => {
  it('la clé est `etp.patient.respirer`', () => {
    expect(CLE_RYTHME).toBe('etp.patient.respirer');
  });

  it('rien d\'écrit : la cohérence cardiaque (5 s / 5 s)', () => {
    expect(lireRythme()).toBe('coherence');
  });

  it('écrit puis relu, dans les deux sens', () => {
    ecrireRythme('478');
    expect(disque.get(CLE_RYTHME)).toBe('"478"');
    expect(lireRythme()).toBe('478');
    ecrireRythme('coherence');
    expect(lireRythme()).toBe('coherence');
  });

  it.each(['{', '478', '"autre"', '4', 'null', '[]', 'true'])(
    'valeur illisible ou inconnue (%s) : la cohérence cardiaque',
    (brut) => {
      disque.set(CLE_RYTHME, brut);
      expect(lireRythme()).toBe('coherence');
    },
  );

  it('stockage absent : la cohérence cardiaque, et écrire ne lève rien', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(lireRythme()).toBe('coherence');
    expect(() => ecrireRythme('478')).not.toThrow();
  });

  it('stockage qui lève (mode privé, quota) : la cohérence cardiaque, et écrire ne lève rien', () => {
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: () => {
        throw new Error('refusé');
      },
      setItem: () => {
        throw new Error('plein');
      },
    };
    expect(lireRythme()).toBe('coherence');
    expect(() => ecrireRythme('478')).not.toThrow();
  });
});

describe('« Tout effacer » et la sauvegarde', () => {
  it('« Tout effacer » (la vraie fonction) oublie le rythme : Respirer repart sur 5 s / 5 s', () => {
    ecrireRythme('478');
    effacerDonneesPatient();
    expect(disque.has(CLE_RYTHME)).toBe(false);
    expect(lireRythme()).toBe('coherence');
  });

  it('l\'export et l\'import prennent la clé sans rien lui devoir ; la version des données ne bouge pas', () => {
    ecrireRythme('478');
    const sauvegarde = exporterDonnees();
    expect(sauvegarde.donnees[CLE_RYTHME]).toBe('"478"');
    disque.clear();
    expect(importerDonnees(JSON.parse(JSON.stringify(sauvegarde)))).toEqual({ ok: true });
    expect(lireRythme()).toBe('478');
    expect(VERSION_COURANTE).toBe(1);
  });
});
