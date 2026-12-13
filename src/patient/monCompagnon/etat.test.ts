import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import {
  CLE_COMPAGNON,
  choisirCompagnon,
  choisirDetail,
  ecrireCompagnon,
  etatCompagnonVide,
  lireCompagnon,
  marquerEpuisementDit,
  normaliserCompagnon,
  reporterChoix,
  surEcritureCompagnon,
  type EtatCompagnon,
} from './etat';

/** Faux `localStorage` minimal (même forme que dans `progression/gestes.test.ts`) ; `plein` fait lever `setItem`. */
class FakeStorage {
  store = new Map<string, string>();
  plein = false;
  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  setItem(key: string, value: string): void {
    if (this.plein) throw new Error('QuotaExceededError');
    this.store.set(key, value);
  }
  removeItem(key: string): void {
    this.store.delete(key);
  }
  get length(): number {
    return this.store.size;
  }
  key(i: number): string | null {
    return [...this.store.keys()][i] ?? null;
  }
}

const g = globalThis as unknown as { localStorage?: unknown };
const original = g.localStorage;
let fake: FakeStorage;

beforeEach(() => {
  fake = new FakeStorage();
  g.localStorage = fake;
});

afterEach(() => {
  if (original === undefined) delete g.localStorage;
  else g.localStorage = original;
});

describe('normalisation', () => {
  it('forme inattendue → état vide', () => {
    for (const brut of [null, undefined, 42, 'abc', true, [], [1, 2]]) {
      expect(normaliserCompagnon(brut)).toEqual(etatCompagnonVide());
    }
  });

  it('id inconnu, numéros 0 ou 9, doublons, details non-objet → état sain', () => {
    const e = normaliserCompagnon({
      choisi: 'dragon-1',
      plusTard: 'oui',
      details: { 'vivant-1': [0, 9, 3, 3, 'x', 2.5, 1], 'inconnu-1': [1], 'plante-1': 'abc', 'abstrait-1': [] },
      epuisementDit: ['vivant-1', 'vivant-1', 'zzz', 4],
    });
    expect(e).toEqual({
      choisi: null,
      plusTard: false,
      details: { 'vivant-1': [3, 1] },
      epuisementDit: ['vivant-1'],
    });
    expect(normaliserCompagnon({ choisi: 'plante-2', details: [1, 2, 3] })).toEqual({
      ...etatCompagnonVide(),
      choisi: 'plante-2',
    });
    expect(normaliserCompagnon({ details: 'oups', epuisementDit: 'oups' })).toEqual(etatCompagnonVide());
  });

  it('un champ valide survit à un champ abîmé', () => {
    const e = normaliserCompagnon({ choisi: 'abstrait-2', plusTard: true, details: 7, epuisementDit: ['plante-1'] });
    expect(e).toEqual({ choisi: 'abstrait-2', plusTard: true, details: {}, epuisementDit: ['plante-1'] });
  });

  it('un état écrit avec l\'ancien catalogue (six compagnons) se relit identique, sans migration', () => {
    // Tel que l'app d'avant P14 l'écrivait : la rosace s'appelait « des pétales », mêmes id et numéros.
    const ancien: EtatCompagnon = {
      choisi: 'abstrait-1',
      plusTard: false,
      details: { 'abstrait-1': [3, 1, 4], 'vivant-2': [2, 5], 'plante-2': [1, 2, 3, 4, 5, 6, 7, 8] },
      epuisementDit: ['plante-2'],
    };
    fake.store.set(CLE_COMPAGNON, JSON.stringify(ancien));
    expect(normaliserCompagnon(JSON.parse(JSON.stringify(ancien)))).toEqual(ancien);
    expect(lireCompagnon()).toEqual(ancien);
  });

  it('un id des nouvelles familles est accepté (lieu-3), un rang hors de 1-6 refusé (lieu-7)', () => {
    const e = normaliserCompagnon({
      choisi: 'lieu-3',
      details: { 'lieu-3': [2, 4], 'lieu-7': [1], 'vivant-6': [5] },
      epuisementDit: ['lieu-7', 'lieu-3'],
    });
    expect(e).toEqual({ choisi: 'lieu-3', plusTard: false, details: { 'lieu-3': [2, 4], 'vivant-6': [5] }, epuisementDit: ['lieu-3'] });
    expect(normaliserCompagnon({ choisi: 'lieu-7' }).choisi).toBeNull();
    expect(normaliserCompagnon({ choisi: 'abstrait-0' }).choisi).toBeNull();
  });

  it('chaîne JSON invalide sur le disque → état vide, sans exception', () => {
    fake.store.set(CLE_COMPAGNON, '{pas du json');
    expect(lireCompagnon()).toEqual(etatCompagnonVide());
    fake.store.set(CLE_COMPAGNON, 'null');
    expect(lireCompagnon()).toEqual(etatCompagnonVide());
  });

  it('clé absente → état vide', () => {
    expect(lireCompagnon()).toEqual(etatCompagnonVide());
  });
});

describe('gestes purs', () => {
  it('choisirCompagnon : choisit, efface « Plus tard », ne touche pas aux détails des autres', () => {
    const avant: EtatCompagnon = { ...etatCompagnonVide(), plusTard: true, details: { 'vivant-1': [1] } };
    const apres = choisirCompagnon(avant, 'plante-1');
    expect(apres).toEqual({ choisi: 'plante-1', plusTard: false, details: { 'vivant-1': [1] }, epuisementDit: [] });
    expect(avant.plusTard).toBe(true); // l'entrée n'est pas modifiée
    expect(choisirCompagnon(apres, 'plante-1')).toBe(apres);
    expect(choisirCompagnon(apres, 'inconnu' as never)).toBe(apres);
  });

  it('reporterChoix : « Plus tard » une fois', () => {
    const e = reporterChoix(etatCompagnonVide());
    expect(e.plusTard).toBe(true);
    expect(reporterChoix(e)).toBe(e);
  });

  it('choisirDetail : accepte un numéro proposé, dans l\'ordre de choix', () => {
    let e = choisirCompagnon(etatCompagnonVide(), 'vivant-2');
    e = choisirDetail(e, 'vivant-2', 4, 10);
    e = choisirDetail(e, 'vivant-2', 1, 10);
    expect(e.details['vivant-2']).toEqual([4, 1]);
  });

  it('choisirDetail refuse un numéro non proposé : état rendu inchangé', () => {
    const e = choisirCompagnon(etatCompagnonVide(), 'vivant-2');
    // Niveau 5 : rien n'est dû.
    expect(choisirDetail(e, 'vivant-2', 1, 5)).toBe(e);
    // Niveau 10 : proposés [1, 2, 4] ; 3, 5, 8 ne le sont pas.
    expect(choisirDetail(e, 'vivant-2', 3, 10)).toBe(e);
    expect(choisirDetail(e, 'vivant-2', 5, 10)).toBe(e);
    expect(choisirDetail(e, 'vivant-2', 8, 10)).toBe(e);
    // Numéros hors catalogue.
    expect(choisirDetail(e, 'vivant-2', 0, 10)).toBe(e);
    expect(choisirDetail(e, 'vivant-2', 9, 10)).toBe(e);
    expect(choisirDetail(e, 'vivant-2', 1.5, 10)).toBe(e);
    // Déjà choisi : plus proposé.
    const un = choisirDetail(e, 'vivant-2', 1, 10);
    expect(choisirDetail(un, 'vivant-2', 1, 10)).toBe(un);
  });

  it('choisirDetail refuse quand tous les détails dus sont choisis (niveau 6 : un seul)', () => {
    let e = choisirCompagnon(etatCompagnonVide(), 'plante-1');
    e = choisirDetail(e, 'plante-1', 2, 6);
    expect(e.details['plante-1']).toEqual([2]);
    expect(choisirDetail(e, 'plante-1', 1, 6)).toBe(e);
  });

  it('marquerEpuisementDit : une seule fois par compagnon', () => {
    const e = marquerEpuisementDit(etatCompagnonVide(), 'abstrait-1');
    expect(e.epuisementDit).toEqual(['abstrait-1']);
    expect(marquerEpuisementDit(e, 'abstrait-1')).toBe(e);
    expect(marquerEpuisementDit(e, 'vivant-1').epuisementDit).toEqual(['abstrait-1', 'vivant-1']);
  });
});

describe('écriture, export, restauration, effacement', () => {
  const rempli = (): EtatCompagnon => {
    let e = choisirCompagnon(etatCompagnonVide(), 'plante-2');
    e = choisirDetail(e, 'plante-2', 1, 8);
    e = choisirDetail(e, 'plante-2', 2, 8);
    return marquerEpuisementDit(reporterChoix(e), 'vivant-1');
  };

  it('écrire puis relire rend le même état', () => {
    const e = rempli();
    expect(ecrireCompagnon(e)).toEqual({ ok: true });
    expect(lireCompagnon()).toEqual(e);
  });

  it('un abonné est prévenu de chaque écriture, réussie ou non', () => {
    const vus: boolean[] = [];
    const desabonner = surEcritureCompagnon((_etat, resultat) => vus.push(resultat.ok));
    ecrireCompagnon(rempli());
    fake.plein = true;
    ecrireCompagnon(choisirCompagnon(rempli(), 'vivant-1'));
    desabonner();
    ecrireCompagnon(rempli());
    expect(vus).toEqual([true, false]);
  });

  it('le vrai exporterDonnees() emporte la clé ; effacerDonneesPatient() la supprime ; importerDonnees() la restaure', () => {
    const e = rempli();
    ecrireCompagnon(e);
    const sauvegarde = JSON.parse(JSON.stringify(exporterDonnees()));
    expect(Object.keys(sauvegarde.donnees)).toContain(CLE_COMPAGNON);

    effacerDonneesPatient();
    expect(fake.store.has(CLE_COMPAGNON)).toBe(false);
    expect(lireCompagnon()).toEqual(etatCompagnonVide());

    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lireCompagnon()).toEqual(e);
  });

  it('stockage qui lève → { ok: false }, rien n\'est changé sur le disque', () => {
    expect(ecrireCompagnon(rempli())).toEqual({ ok: true });
    fake.plein = true;
    expect(ecrireCompagnon(choisirCompagnon(rempli(), 'vivant-1'))).toEqual({ ok: false, motif: 'stockage' });
    expect(lireCompagnon().choisi).toBe('plante-2');
  });

  it('stockage absent → { ok: false } sans exception, et lecture → état vide', () => {
    delete g.localStorage;
    expect(ecrireCompagnon(rempli())).toEqual({ ok: false, motif: 'stockage' });
    expect(lireCompagnon()).toEqual(etatCompagnonVide());
  });
});
