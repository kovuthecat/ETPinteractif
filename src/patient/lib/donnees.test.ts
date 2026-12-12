import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import {
  CLE_PROFIL,
  CLE_VERSION,
  exporterDonnees,
  importerDonnees,
  initialiserDonnees,
  lireProfil,
  VERSION_COURANTE,
  type Migration,
} from './donnees';
import { CLE_DOSSIERS, ecrireDossiers, lireDossiers } from '../dossiers/etat';
import { effacerDonneesPatient, surChangementDonnees, surEffacementDonnees } from './storage';

/** Faux `localStorage` ; `setItem` peut lever à partir du N-ième appel (échec d'écriture). */
class FakeStorage {
  store = new Map<string, string>();
  setCalls = 0;
  /** Numéro (1-based) de l'appel `setItem` qui lève, une seule fois. */
  echecAuAppel: number | null = null;
  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  setItem(key: string, value: string): void {
    this.setCalls++;
    if (this.echecAuAppel === this.setCalls) throw new Error('QuotaExceededError');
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
  contenu(): Record<string, string> {
    return Object.fromEntries(this.store);
  }
}

const g = globalThis as unknown as { localStorage?: unknown };
const original = g.localStorage;

function installer(): FakeStorage {
  const fake = new FakeStorage();
  g.localStorage = fake;
  return fake;
}

afterEach(() => {
  if (original === undefined) delete g.localStorage;
  else g.localStorage = original;
});

describe('initialiserDonnees', () => {
  let fake: FakeStorage;
  beforeEach(() => {
    fake = installer();
  });

  it('traite la clé absente comme la version 1, puis l\'écrit', () => {
    fake.setItem('etp.patient.carnetConso', '[1]');
    expect(initialiserDonnees()).toEqual({ etat: 'ok', version: 1 });
    expect(fake.getItem(CLE_VERSION)).toBe('1');
    expect(fake.getItem('etp.patient.carnetConso')).toBe('[1]'); // aucune réécriture
  });

  it('est idempotente : un second appel n\'écrit rien', () => {
    initialiserDonnees();
    const appels = fake.setCalls;
    expect(initialiserDonnees()).toEqual({ etat: 'ok', version: 1 });
    expect(fake.setCalls).toBe(appels);
  });

  it('applique une migration factice v1→v2 une seule fois, dans l\'ordre', () => {
    const journal: string[] = [];
    const migrations: Migration[] = [
      (lire, ecrire, supprimer) => {
        journal.push('1→2');
        ecrire('etp.patient.nouveau', `vu:${lire('etp.patient.ancien')}`);
        supprimer('etp.patient.ancien');
      },
      () => {
        journal.push('2→3');
      },
    ];
    fake.setItem('etp.patient.ancien', 'x');
    expect(initialiserDonnees({ migrations, versionCourante: 3 })).toEqual({ etat: 'ok', version: 3 });
    expect(journal).toEqual(['1→2', '2→3']);
    expect(fake.contenu()).toEqual({ 'etp.patient.nouveau': 'vu:x', [CLE_VERSION]: '3' });
    initialiserDonnees({ migrations, versionCourante: 3 });
    expect(journal).toEqual(['1→2', '2→3']); // pas rejouée
  });

  it('ne rejoue que les migrations manquantes (version stockée 2 sur 3)', () => {
    const journal: string[] = [];
    const migrations: Migration[] = [() => journal.push('1→2'), () => journal.push('2→3')];
    fake.setItem(CLE_VERSION, '2');
    initialiserDonnees({ migrations, versionCourante: 3 });
    expect(journal).toEqual(['2→3']);
  });

  it('version stockée supérieure : aucune écriture, état donnees-plus-recentes', () => {
    fake.setItem(CLE_VERSION, '7');
    fake.setItem('etp.patient.carnetConso', '[1]');
    const avant = fake.contenu();
    const appels = fake.setCalls;
    expect(initialiserDonnees()).toEqual({ etat: 'donnees-plus-recentes' });
    expect(fake.setCalls).toBe(appels);
    expect(fake.contenu()).toEqual(avant);
  });

  it('localStorage qui lève ou absent : état indisponible, aucune exception', () => {
    g.localStorage = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('SecurityError');
      },
    };
    expect(() => initialiserDonnees()).not.toThrow();
    expect(initialiserDonnees()).toEqual({ etat: 'indisponible' });
    delete g.localStorage;
    expect(initialiserDonnees()).toEqual({ etat: 'indisponible' });
  });

  it('après effacerDonneesPatient puis initialiserDonnees, la version est réécrite', () => {
    initialiserDonnees();
    effacerDonneesPatient();
    expect(fake.getItem(CLE_VERSION)).toBeNull();
    initialiserDonnees();
    expect(fake.getItem(CLE_VERSION)).toBe('1');
  });
});

describe('lireProfil', () => {
  it('rend { tests: {} } par défaut, puis le profil stocké', () => {
    const fake = installer();
    expect(lireProfil()).toEqual({ tests: {} });
    fake.setItem(CLE_PROFIL, JSON.stringify({ tests: {} }));
    expect(lireProfil()).toEqual({ tests: {} });
  });
});

describe('exporterDonnees / importerDonnees', () => {
  let fake: FakeStorage;
  beforeEach(() => {
    fake = installer();
    fake.setItem('etp.patient.carnetConso', '[{"a":1}]');
    fake.setItem('etp.tabac.outil-recompense.params', '["6.5"]');
    fake.setItem(CLE_VERSION, '1');
    fake.setItem('autre.cle', 'garde');
  });

  it('exporte toutes les clés etp.* sauf la version, valeurs brutes', () => {
    const s = exporterDonnees();
    expect(s.app).toBe('etp-patient');
    expect(s.version).toBe(1);
    expect(typeof s.exporteLe).toBe('string');
    expect(s.donnees).toEqual({
      'etp.patient.carnetConso': '[{"a":1}]',
      'etp.tabac.outil-recompense.params': '["6.5"]',
    });
  });

  it('aller-retour export → effacement → import rend exactement les mêmes clés et valeurs', () => {
    const avant = fake.contenu();
    const s = JSON.parse(JSON.stringify(exporterDonnees()));
    effacerDonneesPatient();
    expect(fake.contenu()).toEqual({ 'autre.cle': 'garde' });
    expect(importerDonnees(s)).toEqual({ ok: true });
    expect(fake.contenu()).toEqual(avant);
  });

  it('remplacement : une clé locale absente du fichier est supprimée ; hors etp. intact', () => {
    const s = exporterDonnees();
    fake.setItem('etp.patient.locale', 'à supprimer');
    expect(importerDonnees(s)).toEqual({ ok: true });
    expect(fake.getItem('etp.patient.locale')).toBeNull();
    expect(fake.getItem('autre.cle')).toBe('garde');
  });

  it('dossiers lus (P11/S10) : la clé écrite part dans la sauvegarde, est effacée avec le reste, puis restaurée ; sans migration', () => {
    const lus = { lus: { 'dossier-1': '2026-12-12' } };
    expect(ecrireDossiers(lus)).toEqual({ ok: true });
    expect(fake.getItem(CLE_DOSSIERS)).toBe(JSON.stringify(lus));

    const s = JSON.parse(JSON.stringify(exporterDonnees()));
    expect(s.donnees[CLE_DOSSIERS]).toBe(JSON.stringify(lus));

    effacerDonneesPatient();
    expect(fake.getItem(CLE_DOSSIERS)).toBeNull();
    expect(lireDossiers(['dossier-1'])).toEqual({ lus: {} });

    expect(importerDonnees(s)).toEqual({ ok: true });
    expect(lireDossiers(['dossier-1'])).toEqual(lus);
    // Clé neuve : absente = aucun dossier lu, la version des données ne bouge pas.
    expect(fake.getItem(CLE_VERSION)).toBe(String(VERSION_COURANTE));
    expect(VERSION_COURANTE).toBe(1);
  });

  it('fichier malformé (5 cas) → format, disque inchangé', () => {
    const base = exporterDonnees();
    const cas: unknown[] = [
      'pas un objet',
      { ...base, app: 'autre-app' },
      { ...base, version: 1.5 },
      { ...base, donnees: { 'hors.prefixe': 'x' } },
      { ...base, donnees: { 'etp.patient.x': 42 } },
    ];
    for (const c of cas) {
      const avant = fake.contenu();
      expect(importerDonnees(c)).toEqual({ ok: false, motif: 'format' });
      expect(fake.contenu()).toEqual(avant);
    }
  });

  it('version trop récente → version-trop-recente, disque inchangé', () => {
    const avant = fake.contenu();
    const r = importerDonnees({ ...exporterDonnees(), version: 99, donnees: { 'etp.patient.x': '1' } });
    expect(r).toEqual({ ok: false, motif: 'version-trop-recente' });
    expect(fake.contenu()).toEqual(avant);
  });

  it('setItem qui lève à la 2e clé → stockage, disque identique à l\'instantané d\'avant', () => {
    const avant = fake.contenu();
    const sauvegarde = {
      app: 'etp-patient',
      version: 1,
      exporteLe: '2026-12-09T00:00:00.000Z',
      donnees: { 'etp.a': '1', 'etp.b': '2', 'etp.c': '3' },
    };
    fake.echecAuAppel = fake.setCalls + 2;
    expect(importerDonnees(sauvegarde)).toEqual({ ok: false, motif: 'stockage' });
    expect(fake.contenu()).toEqual(avant);
  });

  it('prévient les abonnés après un succès, pas après un échec ; ancien nom = alias', () => {
    let appels = 0;
    let appelsAlias = 0;
    const off = surChangementDonnees(() => appels++);
    const offAlias = surEffacementDonnees(() => appelsAlias++);
    const s = exporterDonnees();

    importerDonnees({ ...s, app: 'x' });
    importerDonnees({ ...s, version: 99 });
    fake.echecAuAppel = fake.setCalls + 1;
    importerDonnees(s);
    expect(appels).toBe(0);

    expect(importerDonnees(s)).toEqual({ ok: true });
    expect(appels).toBe(1);
    expect(appelsAlias).toBe(1);
    off();
    offAlias();
  });

  it('un fichier plus ancien est migré à l\'import (version posée puis initialiserDonnees)', () => {
    expect(importerDonnees({ ...exporterDonnees(), version: 1 })).toEqual({ ok: true });
    expect(fake.getItem(CLE_VERSION)).toBe('1');
  });
});
