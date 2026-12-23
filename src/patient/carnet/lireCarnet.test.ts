import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { CLE_CARNET, lireCarnet } from './lireCarnet';

/** Faux `localStorage` minimal (même forme que dans `reponses.test.ts`). */
class FakeStorage {
  store = new Map<string, string>();
  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  setItem(key: string, value: string): void {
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

describe('CLE_CARNET', () => {
  it("vaut, au caractère près, la chaîne que PatientCarnet lisait avant le déplacement", () => {
    // Recopiée en dur depuis `PatientCarnet.tsx` AVANT de déplacer la constante : une clé changée
    // viderait le carnet de tous les téléphones déjà installés.
    expect(CLE_CARNET).toBe('etp.patient.carnetConso');
  });
});

describe('lireCarnet', () => {
  it('stockage absent : tableau vide', () => {
    expect(lireCarnet()).toEqual([]);
  });

  it("stockage indisponible (pas de localStorage) : tableau vide, sans erreur", () => {
    delete g.localStorage;
    expect(lireCarnet()).toEqual([]);
  });

  it('JSON illisible : tableau vide', () => {
    fake.setItem(CLE_CARNET, '{pas du json');
    expect(lireCarnet()).toEqual([]);
  });

  it("'42' : tableau vide", () => {
    fake.setItem(CLE_CARNET, '42');
    expect(lireCarnet()).toEqual([]);
  });

  it("'[1,2]' : tableau vide", () => {
    fake.setItem(CLE_CARNET, '[1,2]');
    expect(lireCarnet()).toEqual([]);
  });

  it("'[{}]' : tableau vide (pas de dateHeure)", () => {
    fake.setItem(CLE_CARNET, '[{}]');
    expect(lireCarnet()).toEqual([]);
  });

  it('une entrée valide parmi des invalides : seule la valide sort', () => {
    fake.setItem(
      CLE_CARNET,
      JSON.stringify([
        null,
        7,
        'texte',
        [],
        { id: 'a', dateHeure: 12 },
        { id: 'b', dateHeure: '2026-12-01T08:30', contexte: 'café', ressenti: 'envie forte' },
        {},
      ]),
    );
    expect(lireCarnet()).toEqual([
      { id: 'b', dateHeure: '2026-12-01T08:30', contexte: 'café', ressenti: 'envie forte' },
    ]);
  });

  it('contexte et ressenti absents : chaînes vides', () => {
    fake.setItem(CLE_CARNET, JSON.stringify([{ id: 'c', dateHeure: '2026-12-01T08:30' }]));
    expect(lireCarnet()).toEqual([{ id: 'c', dateHeure: '2026-12-01T08:30', contexte: '', ressenti: '' }]);
  });

  it('lit ce que PatientCarnet écrit, dans l’ordre du disque', () => {
    const ecrit = [
      { id: '1', dateHeure: '2026-12-02T18:00', contexte: '', ressenti: '' },
      { id: '2', dateHeure: '2026-12-01T07:45', contexte: 'réveil', ressenti: '' },
    ];
    fake.setItem(CLE_CARNET, JSON.stringify(ecrit));
    expect(lireCarnet()).toEqual(ecrit);
  });
});

describe('lireCarnet — le moment (P18/S5)', () => {
  it("une entrée d'avant (sans moment) est relue telle quelle, sans champ en plus", () => {
    const ancienne = { id: 'a', dateHeure: '2026-12-13T08:00', contexte: 'Café', ressenti: 'Envie' };
    fake.setItem(CLE_CARNET, JSON.stringify([ancienne]));
    const lu = lireCarnet();
    expect(lu).toEqual([ancienne]);
    expect('moment' in lu[0]).toBe(false);
  });

  it('un moment connu est lu, avec le reste de l\'entrée', () => {
    const avec = { id: 'a', dateHeure: '2026-12-13T08:00', contexte: '', ressenti: '', moment: 'stress' };
    fake.setItem(CLE_CARNET, JSON.stringify([avec]));
    expect(lireCarnet()).toEqual([avec]);
  });

  it('un moment inconnu ou mal typé est ignoré, l\'entrée reste', () => {
    for (const moment of ['inconnu', 42, null, '', ['stress']]) {
      fake.setItem(CLE_CARNET, JSON.stringify([{ id: 'a', dateHeure: '2026-12-13T08:00', contexte: '', ressenti: '', moment }]));
      const lu = lireCarnet();
      expect(lu, JSON.stringify(moment)).toHaveLength(1);
      expect('moment' in lu[0], JSON.stringify(moment)).toBe(false);
    }
  });
});

describe('lireCarnet — « autre chose » et son texte (P23/S6)', () => {
  const BASE = { id: 'a', dateHeure: '2026-12-13T08:00', contexte: '', ressenti: '' };

  it('les deux moments neufs sont lus, avec le texte libre', () => {
    const ecrit = [{ ...BASE, moment: 'alcool' }, { ...BASE, id: 'b', moment: 'autre', momentLibre: 'les courses' }];
    fake.setItem(CLE_CARNET, JSON.stringify(ecrit));
    expect(lireCarnet()).toEqual(ecrit);
  });

  it("un texte sous un autre moment, vide ou mal typé est ignoré, l'entrée reste", () => {
    for (const cas of [
      { moment: 'stress', momentLibre: 'les courses' },
      { momentLibre: 'les courses' },
      { moment: 'autre', momentLibre: '   ' },
      { moment: 'autre', momentLibre: 42 },
    ]) {
      fake.setItem(CLE_CARNET, JSON.stringify([{ ...BASE, ...cas }]));
      const lu = lireCarnet();
      expect(lu, JSON.stringify(cas)).toHaveLength(1);
      expect('momentLibre' in lu[0], JSON.stringify(cas)).toBe(false);
    }
  });
});

describe('lireCarnet — la pensée (P21/S3)', () => {
  it("une entrée d'avant (sans pensée) est relue telle quelle, sans champ en plus", () => {
    const ancienne = { id: 'a', dateHeure: '2026-12-13T08:00', contexte: 'Café', ressenti: 'Envie' };
    fake.setItem(CLE_CARNET, JSON.stringify([ancienne]));
    const lu = lireCarnet();
    expect(lu).toEqual([ancienne]);
    expect('pensee' in lu[0]).toBe(false);
  });

  it("une pensée (chaîne non vide) est lue, avec le reste de l'entrée", () => {
    const avec = { id: 'a', dateHeure: '2026-12-13T08:00', contexte: '', ressenti: '', pensee: "Juste une, ça ne compte pas." };
    fake.setItem(CLE_CARNET, JSON.stringify([avec]));
    expect(lireCarnet()).toEqual([avec]);
  });

  it("une pensée vide ou mal typée est ignorée, l'entrée reste", () => {
    for (const pensee of ['', '   ', 42, null, ['x'], { a: 1 }]) {
      fake.setItem(CLE_CARNET, JSON.stringify([{ id: 'a', dateHeure: '2026-12-13T08:00', contexte: '', ressenti: '', pensee }]));
      const lu = lireCarnet();
      expect(lu, JSON.stringify(pensee)).toHaveLength(1);
      expect('pensee' in lu[0], JSON.stringify(pensee)).toBe(false);
    }
  });
});
