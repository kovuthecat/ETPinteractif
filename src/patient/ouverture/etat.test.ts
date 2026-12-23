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
  cocherPas,
} from './etat';
import { PREMIERS_PAS, prochainPas, type CiblePas } from './premiersPas';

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

describe('« C\'est fait » (P18/S2, P23/S9) : dans la clé des premiers pas, sauvegardé et effacé avec elle', () => {
  const PROTOCOLE: CiblePas = { type: 'comprendre', cible: { liste: 'protocole' } };
  const FAIT_PREPARE = 'fait:prepare:comprendre:liste=protocole';
  const FAIT_DIMINUE = 'fait:diminue:comprendre:liste=protocole';

  it('un pas coché est gardé une fois, sous `etp.patient.` ; proposer et retirer la carte le gardent', () => {
    const m = simulerStockage();
    proposerPremiersPas('prepare');
    expect(JSON.parse(m.get(CLE_PREMIERS_PAS)!)).toEqual({ objectif: 'prepare', range: false });
    cocherPas('prepare', PROTOCOLE);
    cocherPas('prepare', PROTOCOLE);
    expect(CLE_PREMIERS_PAS.startsWith('etp.patient.')).toBe(true);
    expect(JSON.parse(m.get(CLE_PREMIERS_PAS)!)).toEqual({ objectif: 'prepare', range: false, touches: [FAIT_PREPARE] });
    rangerPremiersPas('prepare');
    proposerPremiersPas('diminue');
    expect(lirePremiersPasStockes()).toEqual({ objectif: 'diminue', range: false, touches: [FAIT_PREPARE] });
    // Même page, autre objectif, autre chose à faire : pas encore cochée.
    expect(lireSourcesPas({}).touches).not.toContain(FAIT_DIMINUE);
  });

  it('sans premiers pas proposés : le pas coché s\'écrit, la carte reste retirée', () => {
    simulerStockage();
    cocherPas('diminue', PROTOCOLE);
    expect(lirePremiersPasStockes()).toEqual({ objectif: 'diminue', range: true, touches: [FAIT_DIMINUE] });
  });

  it('une visite d\'avant P23, encore stockée, ne vaut plus rien', () => {
    const touches = ['comprendre:liste=protocole', 'outil:outil-routine'];
    simulerStockage({ [CLE_PREMIERS_PAS]: JSON.stringify({ objectif: 'diminue', range: false, touches }) });
    expect(prochainPas('diminue', lireSourcesPas({}))?.rang).toBe(1);
    cocherPas('diminue', PROTOCOLE);
    expect(lirePremiersPasStockes()?.touches).toEqual([...touches, FAIT_DIMINUE]);
  });

  it('les outils des pas : remplis dès qu\'une ligne y est gardée ; vides, illisibles ou d\'une autre forme → non', () => {
    const outils = Object.values(PREMIERS_PAS).flatMap(({ pas }) => pas.flatMap((p) => (p.cible.type === 'outil' ? [p.cible.id] : [])));
    expect(outils).toEqual(['outil-si-alors', 'outil-routine', 'outil-place-nette', 'outil-faux-pas']);
    for (const id of outils) {
      simulerStockage({ [`etp.tabac.${id}`]: '["une ligne"]' });
      expect(lireSourcesPas({}).outilsRemplis, id).toEqual([id]);
      for (const vide of ['[]', '[""]', '{x', 'null', '"x"', '[1]']) {
        simulerStockage({ [`etp.tabac.${id}`]: vide });
        expect(lireSourcesPas({}).outilsRemplis, `${id} ${vide}`).toEqual([]);
      }
    }
    simulerStockage({ 'etp.tabac.outil-respiration': '["x"]' });
    expect(lireSourcesPas({}).outilsRemplis).toEqual([]);
  });

  it('lecture tolérante : touches illisibles ou d\'une autre forme → ignorées, le reste lu', () => {
    for (const touches of ['x', 3, null, [1, '', null]]) {
      simulerStockage({ [CLE_PREMIERS_PAS]: JSON.stringify({ objectif: 'arrete', range: true, touches }) });
      expect(lirePremiersPasStockes()).toEqual({ objectif: 'arrete', range: true });
    }
    simulerStockage({ [CLE_PREMIERS_PAS]: JSON.stringify({ objectif: 'arrete', touches: ['a', 'a', 7, 'b'] }) });
    expect(lirePremiersPasStockes()).toEqual({ objectif: 'arrete', range: false, touches: ['a', 'b'] });
  });

  it('stockage indisponible : cocher un pas ne lève pas, et il vaut pour la visite', () => {
    simulerStockage({}, true);
    expect(() => cocherPas('prepare', PROTOCOLE)).not.toThrow();
    expect(lireSourcesPas({}).touches).toEqual([FAIT_PREPARE]);
  });

  it('les sources, relues de l\'appareil : outils menés au bout ou remplis, raisons, craintes, dossiers lus, « C\'est fait »', () => {
    simulerStockage({
      [CLE_PROGRESSION]: JSON.stringify({ outils: { 'outil-routine': 1 } }),
      [CLE_MOTIVATIONS]: JSON.stringify({ raisons: ['Pour ma fille'] }),
      [CLE_CRAINTES]: JSON.stringify({ cochees: [], libres: ['Grossir'] }),
      [CLE_DOSSIERS]: JSON.stringify({ lus: { 'pourquoi-si-dur': '2026-12-17' } }),
      [CLE_PREMIERS_PAS]: JSON.stringify({ objectif: 'diminue', range: false, touches: [FAIT_DIMINUE] }),
      'etp.tabac.outil-place-nette': '["Les cendriers"]',
    });
    const s = lireSourcesPas({ datePrevue: '2026-12-28' });
    expect(s).toEqual({
      datePrevue: '2026-12-28',
      outilsTermines: { 'outil-routine': 1 },
      outilsRemplis: ['outil-place-nette'],
      raisons: 1,
      craintes: 1,
      dossiersLus: ['pourquoi-si-dur'],
      touches: [FAIT_DIMINUE],
    });
    // « je diminue » : tout y est.
    expect(prochainPas('diminue', s)).toBeNull();
    // Rien d'illisible ne lève.
    simulerStockage({ [CLE_PROGRESSION]: '{x', [CLE_MOTIVATIONS]: '[', [CLE_CRAINTES]: '1', [CLE_DOSSIERS]: 'null' });
    expect(lireSourcesPas({})).toMatchObject({ outilsTermines: {}, raisons: 0, craintes: 0, dossiersLus: [], touches: [] });
  });

  it('les pas cochés partent dans la sauvegarde, reviennent à la restauration, et partent avec « Tout effacer »', () => {
    simulerStockage();
    cocherPas('prepare', PROTOCOLE);
    const sauvegarde = exporterDonnees();
    expect(JSON.parse(sauvegarde.donnees[CLE_PREMIERS_PAS] as string).touches).toEqual([FAIT_PREPARE]);
    simulerStockage();
    oublierMemoirePremiersPas();
    expect(importerDonnees(JSON.parse(JSON.stringify(sauvegarde)))).toEqual({ ok: true });
    expect(lirePremiersPasStockes()?.touches).toEqual([FAIT_PREPARE]);
    const m = simulerStockage({ [CLE_PREMIERS_PAS]: JSON.stringify({ objectif: 'prepare', range: true, touches: ['x'] }) });
    effacerDonneesPatient();
    expect(m.has(CLE_PREMIERS_PAS)).toBe(false);
  });
});
