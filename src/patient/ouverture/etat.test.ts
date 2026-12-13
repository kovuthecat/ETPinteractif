/**
 * La porte de la présentation (P12/S14/T1, étape 1) : décidée au lancement, après l'amorçage du
 * magasin (`initialiserDonnees`, qui écrit la clé de version avant elle). Stockage simulé.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { CLE_VERSION, exporterDonnees, importerDonnees, initialiserDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import { CLE_OBJECTIF, OBJECTIF_VIDE } from '../objectif/objectif';
import { CLE_PRESENTATION, marquerPresentationVue, presentationAMontrer } from './etat';

/** Un stockage simulé ; `refuser` : chaque écriture lève (mode privé strict, quota). */
function simulerStockage(contenu: Record<string, string> = {}, refuser = false) {
  const m = new Map(Object.entries(contenu));
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (refuser) throw new Error('QuotaExceededError');
      m.set(k, v);
    },
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
  return m;
}

/** Un lancement : l'amorçage, puis la décision, dans l'ordre de `PatientApp`. */
function lancement(): boolean {
  return presentationAMontrer(initialiserDonnees());
}

afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

describe('La présentation à montrer, au lancement', () => {
  it('appareil neuf → à montrer (la clé de version, écrite juste avant, ne compte pas)', () => {
    const m = simulerStockage();
    expect(lancement()).toBe(true);
    expect(m.get(CLE_VERSION)).toBe('1');
    // La décision n'écrit rien : la marque vient à la fin de la présentation.
    expect(m.has(CLE_PRESENTATION)).toBe(false);
  });

  it('marque présente → pas de présentation, quelle que soit sa valeur (lecture tolérante)', () => {
    simulerStockage({ [CLE_PRESENTATION]: '1' });
    expect(lancement()).toBe(false);
    simulerStockage({ [CLE_PRESENTATION]: '{illisible' });
    expect(lancement()).toBe(false);
  });

  it("données existantes sans marque (version d'avant ce plan) → pas de présentation", () => {
    const objectif = { ...OBJECTIF_VIDE, objectif: 'diminue', choisiLe: '2026-12-01' };
    simulerStockage({ [CLE_VERSION]: '1', [CLE_OBJECTIF]: JSON.stringify(objectif) });
    expect(lancement()).toBe(false);
    simulerStockage({ [CLE_CARNET]: JSON.stringify([{ id: 'a', dateHeure: '2026-12-12T18:00', contexte: '', ressenti: '' }]) });
    expect(lancement()).toBe(false);
    // Même sans clé de version (avant L0) : des données, c'est quelqu'un qui utilise déjà l'app.
    simulerStockage({ 'etp.tabac.titrationDose': '"21"' });
    expect(lancement()).toBe(false);
  });

  it('stockage indisponible → à montrer, sans exception ; la marque ne tient pas, sans erreur', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(() => lancement()).not.toThrow();
    expect(lancement()).toBe(true);
    expect(marquerPresentationVue()).toBe(false);
    // Stockage présent mais qui refuse l'écriture : la marque échoue, la présentation reviendra.
    const m = simulerStockage({}, true);
    expect(lancement()).toBe(true);
    expect(marquerPresentationVue()).toBe(false);
    expect(m.has(CLE_PRESENTATION)).toBe(false);
    expect(lancement()).toBe(true);
  });

  it('après « Tout effacer » → à montrer au prochain lancement (la marque part avec le reste)', () => {
    const m = simulerStockage();
    expect(lancement()).toBe(true);
    expect(marquerPresentationVue()).toBe(true);
    m.set(CLE_OBJECTIF, JSON.stringify({ ...OBJECTIF_VIDE, objectif: 'arrete' }));
    expect(lancement()).toBe(false);
    effacerDonneesPatient();
    expect(m.has(CLE_PRESENTATION)).toBe(false);
    expect(lancement()).toBe(true);
  });

  it('la marque part dans la sauvegarde et revient à la restauration : pas de présentation après', () => {
    simulerStockage();
    lancement();
    marquerPresentationVue();
    const sauvegarde = exporterDonnees();
    expect(sauvegarde.donnees[CLE_PRESENTATION]).toBe('1');
    simulerStockage();
    expect(importerDonnees(JSON.parse(JSON.stringify(sauvegarde)))).toEqual({ ok: true });
    expect(lancement()).toBe(false);
  });
});
