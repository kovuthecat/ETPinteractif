/**
 * Le rythme de Respirer (P16/S6, T2 ; un seul rythme depuis P18/S4) : `etp.patient.respirer` n'est plus
 * écrite ; ce qu'elle contient — `'478'` mémorisé avant P18 compris — est relu comme la cohérence
 * cardiaque. La clé reste oubliée par « Tout effacer » et tolérée par la sauvegarde.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { exporterDonnees, importerDonnees, VERSION_COURANTE } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import { CLE_RYTHME, lireRythme } from './rythme';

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

describe('lireRythme', () => {
  it('la clé est `etp.patient.respirer`', () => {
    expect(CLE_RYTHME).toBe('etp.patient.respirer');
  });

  it('rien d\'écrit : la cohérence cardiaque (5 s / 5 s)', () => {
    expect(lireRythme()).toBe('coherence');
  });

  it('`\'478\'` déjà mémorisé (avant P18) : relu comme la cohérence, et la clé n\'est pas réécrite', () => {
    disque.set(CLE_RYTHME, '"478"');
    expect(lireRythme()).toBe('coherence');
    expect(disque.get(CLE_RYTHME)).toBe('"478"');
  });

  it.each(['{', '478', '"autre"', '"coherence"', '4', 'null', '[]', 'true'])(
    'toute autre valeur (%s) : la cohérence cardiaque',
    (brut) => {
      disque.set(CLE_RYTHME, brut);
      expect(lireRythme()).toBe('coherence');
    },
  );

  it('stockage absent ou qui lève : la cohérence cardiaque', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(lireRythme()).toBe('coherence');
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: () => {
        throw new Error('refusé');
      },
    };
    expect(lireRythme()).toBe('coherence');
  });
});

describe('« Tout effacer » et la sauvegarde', () => {
  it('« Tout effacer » (la vraie fonction) oublie une valeur ancienne de la clé', () => {
    disque.set(CLE_RYTHME, '"478"');
    effacerDonneesPatient();
    expect(disque.has(CLE_RYTHME)).toBe(false);
    expect(lireRythme()).toBe('coherence');
  });

  it('l\'export et l\'import prennent la clé sans rien lui devoir ; la version des données ne bouge pas', () => {
    disque.set(CLE_RYTHME, '"478"');
    const sauvegarde = exporterDonnees();
    expect(sauvegarde.donnees[CLE_RYTHME]).toBe('"478"');
    disque.clear();
    expect(importerDonnees(JSON.parse(JSON.stringify(sauvegarde)))).toEqual({ ok: true });
    expect(lireRythme()).toBe('coherence');
    expect(VERSION_COURANTE).toBe(1);
  });
});
