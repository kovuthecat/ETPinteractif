/**
 * « Mon premier jour » (P23/S9) : textes, règle d'affichage, gestes cochés du jour. Le rendu et les
 * gestes à l'écran sont dans `espaces/renduAujourdhui.test.tsx`.
 */
import { afterEach, describe, expect, it } from 'vitest';
import doc from '../../../docs/patient/textes-p23.md?raw';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import {
  basculerEtGarder,
  basculerGeste,
  CLE_JOUR_J,
  ENCOURAGEMENT,
  GESTES_PREMIER_JOUR,
  lireJourJ,
  normaliserJourJ,
  premierJour,
  TITRE_PREMIER_JOUR,
} from './etatJourJ';

const JOUR = '2026-12-23';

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

afterEach(() => {
  // Oublie aussi la mémoire de séance.
  effacerDonneesPatient();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

describe('Les textes du premier jour', () => {
  it('ceux du doc validé, point 3, mot pour mot et dans l\'ordre', () => {
    const point3 = doc.slice(doc.indexOf('## 3. Mon premier jour'), doc.indexOf('## 4.'));
    const cites = [...point3.replace(/\r/g, '').matchAll(/^ {2}> (.+)$/gm)].map((m) => m[1]);
    expect([TITRE_PREMIER_JOUR, ENCOURAGEMENT, ...GESTES_PREMIER_JOUR]).toEqual(cites);
    for (const t of cites) expect(controlerTexte(t), t).toEqual([]);
  });
});

describe('Est-ce le premier jour ?', () => {
  it('« J\'ai arrêté » et la date d\'arrêt est aujourd\'hui ; ni la veille, ni le lendemain, ni un autre objectif', () => {
    expect(premierJour({ objectif: 'arrete', dateArret: JOUR }, JOUR)).toBe(true);
    expect(premierJour({ objectif: 'arrete', dateArret: JOUR }, '2026-12-24')).toBe(false);
    expect(premierJour({ objectif: 'arrete', dateArret: '2026-12-22' }, JOUR)).toBe(false);
    expect(premierJour({ objectif: 'arrete' }, JOUR)).toBe(false);
    // La date d'arrêt est gardée quand l'objectif change : elle seule ne suffit pas.
    expect(premierJour({ objectif: 'diminue', dateArret: JOUR }, JOUR)).toBe(false);
  });
});

describe('Les gestes cochés', () => {
  it('cocher, décocher : triés, sans doublon ; un rang inconnu est ignoré', () => {
    const a = basculerGeste({ jour: JOUR, gestes: [3] }, 1);
    expect(a).toEqual({ jour: JOUR, gestes: [1, 3] });
    expect(basculerGeste(a, 3)).toEqual({ jour: JOUR, gestes: [1] });
    expect(basculerGeste(a, 9)).toEqual(a);
  });

  it('gardés après rechargement ; un autre jour, relus vides, et le premier geste coché remplace la veille', () => {
    const m = simulerStockage();
    basculerEtGarder(0, JOUR);
    basculerEtGarder(2, JOUR);
    expect(JSON.parse(m.get(CLE_JOUR_J)!)).toEqual({ jour: JOUR, gestes: [0, 2] });
    expect(lireJourJ(JOUR).gestes).toEqual([0, 2]);
    expect(lireJourJ('2026-12-24')).toEqual({ jour: '2026-12-24', gestes: [] });
    basculerEtGarder(1, '2026-12-24');
    expect(JSON.parse(m.get(CLE_JOUR_J)!)).toEqual({ jour: '2026-12-24', gestes: [1] });
  });

  it('lecture tolérante : illisible ou d\'une autre forme → aucun geste, jamais d\'exception', () => {
    for (const brut of [null, 3, 'x', [], {}, { jour: JOUR }, { jour: JOUR, gestes: 'x' }, { gestes: [1] }]) {
      expect(normaliserJourJ(brut, JOUR)).toEqual({ jour: JOUR, gestes: [] });
    }
    expect(normaliserJourJ({ jour: JOUR, gestes: [2, 2, '1', -1, 7, 0] }, JOUR).gestes).toEqual([0, 2]);
    simulerStockage({ [CLE_JOUR_J]: '{illisible' });
    expect(lireJourJ(JOUR).gestes).toEqual([]);
  });

  it('stockage qui refuse : les gestes valent pour la séance ; « Tout effacer » les oublie', () => {
    const m = simulerStockage({}, true);
    basculerEtGarder(1, JOUR);
    basculerEtGarder(3, JOUR);
    expect(m.has(CLE_JOUR_J)).toBe(false);
    expect(lireJourJ(JOUR).gestes).toEqual([1, 3]);
    effacerDonneesPatient();
    expect(lireJourJ(JOUR).gestes).toEqual([]);
  });

  it('présents dans la sauvegarde, rendus par la restauration, partis avec « Tout effacer »', () => {
    simulerStockage();
    basculerEtGarder(3, JOUR);
    const sauvegarde = exporterDonnees();
    const m = simulerStockage();
    expect(importerDonnees(JSON.parse(JSON.stringify(sauvegarde)))).toEqual({ ok: true });
    expect(lireJourJ(JOUR).gestes).toEqual([3]);
    effacerDonneesPatient();
    expect(m.has(CLE_JOUR_J)).toBe(false);
  });
});
