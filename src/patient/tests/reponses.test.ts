import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import { itemsDuTest, type Valeurs } from './banque';
import {
  CLE_PASSATIONS,
  CLE_QUESTIONS_PASSEES,
  CLE_REPONSES,
  enregistrerPassation,
  enregistrerReponse,
  lireEtat,
  passerQuestion,
  valeursDe,
} from './reponses';

/** Faux `localStorage` minimal (même forme que dans `donnees.test.ts`). */
class FakeStorage {
  store = new Map<string, string>();
  setCalls = 0;
  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  setItem(key: string, value: string): void {
    this.setCalls++;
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

function qmatComplet(): Valeurs {
  return { 'qmat-1': 0, 'qmat-2': 1, 'qmat-3': 2, 'qmat-4': 3 };
}

describe('enregistrerReponse', () => {
  it('écrit la valeur brute et sa date', () => {
    expect(enregistrerReponse('cds-2', 12).ok).toBe(true);
    const { reponses } = lireEtat();
    expect(reponses['cds-2'].valeur).toBe(12);
    expect(typeof reponses['cds-2'].date).toBe('string');
  });

  it('une seconde réponse au même item remplace la première', () => {
    enregistrerReponse('qmat-2', 0);
    enregistrerReponse('qmat-2', 3);
    const etat = lireEtat();
    expect(Object.keys(etat.reponses)).toEqual(['qmat-2']);
    expect(etat.reponses['qmat-2'].valeur).toBe(3);
  });

  it('refuse un item inconnu et une valeur inadmissible, sans rien écrire', () => {
    expect(enregistrerReponse('nimporte-quoi', 1)).toEqual({ ok: false, motif: 'item-inconnu' });
    expect(enregistrerReponse('qmat-2', 4)).toEqual({ ok: false, motif: 'valeur-invalide' });
    expect(enregistrerReponse('cds-1', 101)).toEqual({ ok: false, motif: 'valeur-invalide' });
    expect(fake.setCalls).toBe(0);
  });

  it('passer une question puis y répondre la retire des questions passées', () => {
    passerQuestion('qmat-3');
    expect(Object.keys(lireEtat().questionsPassees)).toEqual(['qmat-3']);
    enregistrerReponse('qmat-3', 1);
    expect(lireEtat().questionsPassees).toEqual({});
    expect(lireEtat().reponses['qmat-3'].valeur).toBe(1);
  });
});

describe('enregistrerPassation', () => {
  it('une passation complète écrit la passation ET les réponses', () => {
    const r = enregistrerPassation('qmat', qmatComplet());
    expect(r.ok).toBe(true);
    const etat = lireEtat();
    expect(etat.passations.qmat?.valeurs).toEqual(qmatComplet());
    expect(valeursDe(etat)).toEqual(qmatComplet());
  });

  it('CDS : garde la réponse aux conditions ; ignorée pour les autres tests', () => {
    const cds: Valeurs = Object.fromEntries(itemsDuTest('cds').map((i) => [i.id, 1]));
    enregistrerPassation('cds', cds, true);
    expect(lireEtat().passations.cds?.conditions).toBe(true);
    enregistrerPassation('qmat', qmatComplet(), true);
    expect(lireEtat().passations.qmat?.conditions).toBeUndefined();
  });

  it('une passation incomplète n\'écrit RIEN (ni passation, ni réponse)', () => {
    const v = qmatComplet();
    delete v['qmat-4'];
    expect(enregistrerPassation('qmat', v)).toEqual({ ok: false, motif: 'incomplet', manquants: ['qmat-4'] });
    expect(fake.setCalls).toBe(0);
    expect(lireEtat()).toEqual({ reponses: {}, passations: {}, questionsPassees: {} });
  });

  it('une réponse inadmissible compte comme manquante', () => {
    expect(enregistrerPassation('qmat', { ...qmatComplet(), 'qmat-1': 9 }).ok).toBe(false);
    expect(fake.setCalls).toBe(0);
  });

  it('une nouvelle passation remplace l\'ancienne et les réponses recopiées', () => {
    enregistrerPassation('qmat', qmatComplet());
    enregistrerPassation('qmat', { 'qmat-1': 3, 'qmat-2': 3, 'qmat-3': 3, 'qmat-4': 3 });
    const etat = lireEtat();
    expect(Object.keys(etat.passations)).toEqual(['qmat']);
    expect(etat.reponses['qmat-1'].valeur).toBe(3);
  });

  it('une réponse isolée ultérieure change la réponse, pas la passation d\'origine', () => {
    enregistrerPassation('qmat', qmatComplet());
    enregistrerReponse('qmat-1', 2);
    const etat = lireEtat();
    expect(etat.reponses['qmat-1'].valeur).toBe(2);
    expect(etat.passations.qmat?.valeurs['qmat-1']).toBe(0);
  });

  it('retire de questions passées les items de la passation', () => {
    passerQuestion('qmat-1');
    passerQuestion('cds-1');
    enregistrerPassation('qmat', qmatComplet());
    expect(Object.keys(lireEtat().questionsPassees)).toEqual(['cds-1']);
  });
});

describe('lecture défensive', () => {
  it('forme inattendue → vide', () => {
    fake.setItem(CLE_REPONSES, '[1,2]');
    fake.setItem(CLE_PASSATIONS, '"texte"');
    fake.setItem(CLE_QUESTIONS_PASSEES, '42');
    expect(lireEtat()).toEqual({ reponses: {}, passations: {}, questionsPassees: {} });
    fake.setItem(CLE_REPONSES, 'pas du json');
    expect(lireEtat().reponses).toEqual({});
  });

  it('écarte les entrées inconnues ou invalides, garde les bonnes', () => {
    fake.setItem(
      CLE_REPONSES,
      JSON.stringify({
        'qmat-1': { valeur: 2, date: '2026-12-09T10:00:00.000Z' },
        'qmat-2': { valeur: 9, date: '2026-12-09T10:00:00.000Z' },
        'inconnu-1': { valeur: 1, date: '2026-12-09T10:00:00.000Z' },
        'qmat-3': { valeur: 1 },
      }),
    );
    expect(Object.keys(lireEtat().reponses)).toEqual(['qmat-1']);
  });

  it('une passation à laquelle il manque un item est ignorée (jamais de score partiel)', () => {
    fake.setItem(
      CLE_PASSATIONS,
      JSON.stringify({ qmat: { date: '2026-12-09T10:00:00.000Z', valeurs: { 'qmat-1': 0 } } }),
    );
    expect(lireEtat().passations).toEqual({});
  });

  it('stockage indisponible : lectures vides, écritures sans exception, état en mémoire du repli', () => {
    delete g.localStorage;
    expect(lireEtat()).toEqual({ reponses: {}, passations: {}, questionsPassees: {} });
    const a = enregistrerReponse('qmat-1', 1);
    expect(a.ok).toBe(true);
    if (!a.ok) return;
    const b = enregistrerReponse('qmat-2', 2, a.etat);
    expect(b.ok && valeursDe(b.etat)).toEqual({ 'qmat-1': 1, 'qmat-2': 2 });
    expect(() => passerQuestion('qmat-3')).not.toThrow();
    expect(() => enregistrerPassation('qmat', qmatComplet())).not.toThrow();
  });
});

describe('effacement, export et import', () => {
  it('après effacerDonneesPatient, tout est vide', () => {
    enregistrerReponse('cds-2', 10);
    enregistrerPassation('qmat', qmatComplet());
    passerQuestion('cds-1');
    effacerDonneesPatient();
    expect(lireEtat()).toEqual({ reponses: {}, passations: {}, questionsPassees: {} });
    expect(fake.store.size).toBe(0);
  });

  it('un export puis un import restituent les trois clés', () => {
    enregistrerReponse('cds-2', 10);
    enregistrerPassation('qmat', qmatComplet());
    passerQuestion('cds-1');
    const avant = lireEtat();
    const sauvegarde = JSON.parse(JSON.stringify(exporterDonnees()));
    expect(Object.keys(sauvegarde.donnees).sort()).toEqual(
      [CLE_PASSATIONS, CLE_QUESTIONS_PASSEES, CLE_REPONSES].sort(),
    );
    effacerDonneesPatient();
    expect(lireEtat().reponses).toEqual({});
    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lireEtat()).toEqual(avant);
  });
});
