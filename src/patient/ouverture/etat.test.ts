/**
 * La porte de la présentation (P12/S14/T1, étape 1) : décidée au lancement, après l'amorçage du
 * magasin (`initialiserDonnees`, qui écrit la clé de version avant elle). Stockage simulé.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { CLE_VERSION, exporterDonnees, importerDonnees, initialiserDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import { CLE_OBJECTIF, OBJECTIF_VIDE } from '../objectif/objectif';
import { CLE_CRAINTES } from '../craintes/craintes';
import { CLE_DOSSIERS } from '../dossiers/etat';
import { CLE_MOTIVATIONS } from '../motivations/motivations';
import { CLE_PROGRESSION } from '../progression/gestes';
import {
  CLE_BULLES,
  CLE_PREMIERS_PAS,
  CLE_PRESENTATION,
  lireBullesVues,
  lirePremiersPasStockes,
  lireSourcesPas,
  marquerPresentationVue,
  oublierMemoirePremiersPas,
  presentationAMontrer,
  proposerPremiersPas,
  rangerPremiersPas,
  toucherPas,
} from './etat';
import { prochainPas } from './premiersPas';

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
  oublierMemoirePremiersPas();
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

describe('Les bulles vues (P22/S10) : une clé facultative à côté de la marque', () => {
  it("état d'avant les bulles, ouverture faite → lu sans erreur, tout vu, rien d'écrit", () => {
    const m = simulerStockage({ [CLE_VERSION]: '1', [CLE_PRESENTATION]: '1' });
    expect(lancement()).toBe(false);
    expect(lireBullesVues()).toEqual(['aujourdhui', 'comprendre', 'parcours']);
    expect(m.has(CLE_BULLES)).toBe(false);
  });

  it('fin de la présentation → aucune vue, sans changer la version du magasin ; une bulle déjà fermée le reste', () => {
    const m = simulerStockage();
    lancement();
    marquerPresentationVue();
    expect(m.get(CLE_BULLES)).toBe('[]');
    expect(m.get(CLE_VERSION)).toBe('1');
    expect(lireBullesVues()).toEqual([]);
    m.set(CLE_BULLES, '["comprendre"]');
    marquerPresentationVue();
    expect(lireBullesVues()).toEqual(['comprendre']);
  });

  it("la clé seule n'est pas la trace d'une personne qui utilise déjà l'app", () => {
    simulerStockage({ [CLE_BULLES]: '["aujourdhui"]' });
    expect(lancement()).toBe(true);
  });
});

describe('Les pas touchés (P18/S2) : dans la clé des premiers pas, sauvegardés et effacés avec elle', () => {
  it('un pas touché est gardé une fois, sous `etp.patient.` ; proposer et retirer la carte le gardent', () => {
    const m = simulerStockage();
    proposerPremiersPas('prepare');
    expect(JSON.parse(m.get(CLE_PREMIERS_PAS)!)).toEqual({ objectif: 'prepare', range: false });
    toucherPas('comprendre:liste=protocole', 'prepare');
    toucherPas('comprendre:liste=protocole', 'prepare');
    expect(CLE_PREMIERS_PAS.startsWith('etp.patient.')).toBe(true);
    expect(JSON.parse(m.get(CLE_PREMIERS_PAS)!)).toEqual({ objectif: 'prepare', range: false, touches: ['comprendre:liste=protocole'] });
    rangerPremiersPas('prepare');
    proposerPremiersPas('diminue');
    expect(lirePremiersPasStockes()).toEqual({ objectif: 'diminue', range: false, touches: ['comprendre:liste=protocole'] });
  });

  it('sans premiers pas proposés : le pas touché s\'écrit, la carte reste retirée', () => {
    simulerStockage();
    toucherPas('outil:outil-routine', 'diminue');
    expect(lirePremiersPasStockes()).toEqual({ objectif: 'diminue', range: true, touches: ['outil:outil-routine'] });
  });

  it('lecture tolérante : touches illisibles ou d\'une autre forme → ignorées, le reste lu', () => {
    for (const touches of ['x', 3, null, [1, '', null]]) {
      simulerStockage({ [CLE_PREMIERS_PAS]: JSON.stringify({ objectif: 'arrete', range: true, touches }) });
      expect(lirePremiersPasStockes()).toEqual({ objectif: 'arrete', range: true });
    }
    simulerStockage({ [CLE_PREMIERS_PAS]: JSON.stringify({ objectif: 'arrete', touches: ['a', 'a', 7, 'b'] }) });
    expect(lirePremiersPasStockes()).toEqual({ objectif: 'arrete', range: false, touches: ['a', 'b'] });
  });

  it('stockage indisponible : toucher un pas ne lève pas, et il vaut pour la visite', () => {
    simulerStockage({}, true);
    expect(() => toucherPas('motivations', 'prepare')).not.toThrow();
    expect(lireSourcesPas({}).touches).toEqual(['motivations']);
  });

  it('les sources, relues de l\'appareil : outils menés au bout, raisons, craintes, dossiers lus, pas touchés', () => {
    simulerStockage({
      [CLE_PROGRESSION]: JSON.stringify({ outils: { 'outil-routine': 1 } }),
      [CLE_MOTIVATIONS]: JSON.stringify({ raisons: ['Pour ma fille'] }),
      [CLE_CRAINTES]: JSON.stringify({ cochees: [], libres: ['Grossir'] }),
      [CLE_DOSSIERS]: JSON.stringify({ lus: { 'pourquoi-si-dur': '2026-12-17' } }),
      [CLE_PREMIERS_PAS]: JSON.stringify({ objectif: 'diminue', range: false, touches: ['comprendre:liste=protocole'] }),
    });
    const s = lireSourcesPas({ datePrevue: '2026-12-28' });
    expect(s).toEqual({
      datePrevue: '2026-12-28',
      outilsTermines: { 'outil-routine': 1 },
      raisons: 1,
      craintes: 1,
      dossiersLus: ['pourquoi-si-dur'],
      touches: ['comprendre:liste=protocole'],
    });
    // « je diminue » : outil, Comprendre — le 3e pas est le prochain.
    expect(prochainPas('diminue', s)?.rang).toBe(3);
    // Rien d'illisible ne lève.
    simulerStockage({ [CLE_PROGRESSION]: '{x', [CLE_MOTIVATIONS]: '[', [CLE_CRAINTES]: '1', [CLE_DOSSIERS]: 'null' });
    expect(lireSourcesPas({})).toMatchObject({ outilsTermines: {}, raisons: 0, craintes: 0, dossiersLus: [], touches: [] });
  });

  it('les pas touchés partent dans la sauvegarde, reviennent à la restauration, et partent avec « Tout effacer »', () => {
    simulerStockage();
    toucherPas('outil:outil-si-alors', 'prepare');
    const sauvegarde = exporterDonnees();
    expect(JSON.parse(sauvegarde.donnees[CLE_PREMIERS_PAS] as string).touches).toEqual(['outil:outil-si-alors']);
    simulerStockage();
    oublierMemoirePremiersPas();
    expect(importerDonnees(JSON.parse(JSON.stringify(sauvegarde)))).toEqual({ ok: true });
    expect(lirePremiersPasStockes()?.touches).toEqual(['outil:outil-si-alors']);
    const m = simulerStockage({ [CLE_PREMIERS_PAS]: JSON.stringify({ objectif: 'prepare', range: true, touches: ['x'] }) });
    effacerDonneesPatient();
    expect(m.has(CLE_PREMIERS_PAS)).toBe(false);
  });
});
