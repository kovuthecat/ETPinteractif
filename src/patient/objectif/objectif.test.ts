import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  CLE_OBJECTIF,
  OBJECTIF_VIDE,
  activerSuiviHebdo,
  ajouterJourneeSansTabac,
  changerApresReprise,
  changerObjectif,
  ecrireObjectif,
  enregistrerChiffreSemaine,
  enregistrerPrix,
  estJour,
  fixerDatePrevue,
  jourLocal,
  joursEntre,
  lireObjectif,
  normaliserObjectif,
  noterRevueMontree,
  noterSilence,
  OBJECTIFS,
  reperesTirelire,
  type EtatObjectif,
  type Objectif,
} from './objectif';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';

/** Faux `localStorage` ; `setItem` lève si `plein` (quota, mode privé). */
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

function installer(): FakeStorage {
  const fake = new FakeStorage();
  g.localStorage = fake;
  return fake;
}

afterEach(() => {
  if (original === undefined) delete g.localStorage;
  else g.localStorage = original;
});

/** État plein : date d'arrêt, arrêt précédent, date prévue, chiffres, journées, prix, suivi, silences. */
const PLEIN: EtatObjectif = {
  objectif: 'diminue',
  choisiLe: '2026-11-18',
  dateArret: '2026-10-01',
  arretPrecedent: { debut: '2026-06-01', fin: '2026-06-20' },
  datePrevue: '2026-12-20',
  depart: { valeur: 15, date: '2026-11-18' },
  semaine: { valeur: 9, date: '2026-12-02' },
  journeesSansTabac: ['2026-11-25', '2026-11-30', '2026-12-04', '2026-12-08'],
  cigsParJourAvant: 20,
  prixPaquet: 12.5,
  cigsParPaquet: 20,
  suiviHebdo: true,
  rappelArretMontreLe: '2026-12-05',
  silences: { carteObjectif: '2026-11-10', questionSemaine: '2026-11-25', rappelArret: '2026-12-05', reprise: '2026-10-20' },
};

/** Aucun champ défini avant ne disparaît ni ne se vide ; les journées ne raccourcissent pas. */
function aucunChampPerdu(avant: EtatObjectif, apres: EtatObjectif): void {
  for (const [cle, valeur] of Object.entries(avant)) {
    if (valeur === undefined) continue;
    expect(apres, `champ ${cle}`).toHaveProperty(cle);
    expect((apres as unknown as Record<string, unknown>)[cle], `champ ${cle}`).not.toBeUndefined();
  }
  for (const s of Object.keys(avant.silences)) expect(apres.silences).toHaveProperty(s);
  for (const j of avant.journeesSansTabac) expect(apres.journeesSansTabac).toContain(j);
  expect(apres.depart).toEqual(avant.depart);
}

describe('jours civils', () => {
  it('jourLocal rend AAAA-MM-JJ en heure locale', () => {
    expect(jourLocal(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
    expect(jourLocal(new Date(2026, 11, 11, 0, 1))).toBe('2026-12-11');
  });

  it('joursEntre compte des jours civils, y compris à travers un changement d\'heure et un mois', () => {
    expect(joursEntre('2026-12-11', '2026-12-11')).toBe(0);
    expect(joursEntre('2026-12-11', '2026-12-18')).toBe(7);
    expect(joursEntre('2026-12-18', '2026-12-11')).toBe(-7);
    expect(joursEntre('2026-03-28', '2026-03-30')).toBe(2); // passage à l'heure d'été
    expect(joursEntre('2026-10-24', '2026-10-26')).toBe(2); // passage à l'heure d'hiver
    expect(joursEntre('2026-02-28', '2026-03-01')).toBe(1);
    expect(joursEntre('2026-12-31', '2027-01-01')).toBe(1);
  });

  it('estJour refuse les jours inexistants ou mal formés', () => {
    expect(estJour('2026-12-11')).toBe(true);
    for (const x of ['2026-02-30', '2026-13-01', '2026-1-01', '11/12/2026', '', 20261211, null]) {
      expect(estJour(x)).toBe(false);
    }
    expect(joursEntre('2026-02-30', '2026-03-01')).toBeNaN();
  });
});

describe('normaliserObjectif — lecture tolérante', () => {
  it.each([null, undefined, 'x', 3, [], true])('forme inconnue %j → pas d\'objectif', (brut) => {
    expect(normaliserObjectif(brut)).toEqual(OBJECTIF_VIDE);
  });

  it('objectif inconnu → pas d\'objectif, champs valides gardés', () => {
    const e = normaliserObjectif({ objectif: 'fumer', dateArret: '2026-10-01' });
    expect(e.objectif).toBeNull();
    expect(e.dateArret).toBe('2026-10-01');
  });

  it('donnée abîmée : champs invalides écartés, jamais d\'exception', () => {
    const e = normaliserObjectif({
      objectif: 'arrete',
      choisiLe: '2026-02-31',
      dateArret: 'hier',
      depart: { valeur: -3, date: '2026-11-18' },
      semaine: { valeur: 9 },
      journeesSansTabac: ['2026-12-04', 'x', '2026-12-04', 7, '2026-11-25'],
      cigsParJourAvant: Number.NaN,
      prixPaquet: 0,
      cigsParPaquet: '20',
      suiviHebdo: 'oui',
      silences: { carteObjectif: '2026-12-01', rappelArret: 12 },
    });
    expect(e).toEqual({
      objectif: 'arrete',
      journeesSansTabac: ['2026-11-25', '2026-12-04'],
      suiviHebdo: false,
      silences: { carteObjectif: '2026-12-01' },
    });
  });

  it('un état plein se relit à l\'identique', () => {
    expect(normaliserObjectif(JSON.parse(JSON.stringify(PLEIN)))).toEqual(PLEIN);
  });
});

describe('changerObjectif — les six passages de L3 §E ne perdent aucun champ', () => {
  const J = '2026-12-11';
  const passages: Array<[Objectif, Objectif]> = [
    ['diminue', 'prepare'],
    ['diminue', 'arrete'],
    ['prepare', 'arrete'],
    ['prepare', 'diminue'],
    ['arrete', 'diminue'],
    ['arrete', 'prepare'],
  ];

  it.each(passages)('%s → %s, sur un état plein', (de, vers) => {
    const avant: EtatObjectif = { ...PLEIN, objectif: de };
    const apres = changerObjectif(avant, vers, J);
    aucunChampPerdu(avant, apres);
    expect(apres.objectif).toBe(vers);
    expect(apres.choisiLe).toBe(J);
  });

  it('l\'état plein traverse les trois objectifs et revient : tout est gardé', () => {
    let e = changerObjectif(PLEIN, 'prepare', '2026-12-11', { datePrevue: '2026-12-24' });
    e = changerObjectif(e, 'arrete', '2026-12-24', { dateArret: '2026-12-24' });
    e = changerObjectif(e, 'diminue', '2027-01-10');
    e = changerObjectif(e, 'prepare', '2027-01-20');
    e = changerObjectif(e, 'diminue', '2027-02-01');
    aucunChampPerdu(PLEIN, e);
    expect(e).toEqual({
      ...PLEIN,
      objectif: 'diminue',
      choisiLe: '2027-02-01',
      dateArret: '2026-12-24',
      datePrevue: '2026-12-24',
    });
  });

  it('revenir à « je diminue » garde date d\'arrêt, chiffre de départ et journées', () => {
    const arrete = changerObjectif(PLEIN, 'arrete', '2026-12-11');
    const retour = changerObjectif(arrete, 'diminue', '2026-12-15');
    expect(retour.dateArret).toBe('2026-12-11');
    expect(retour.depart).toEqual(PLEIN.depart);
    expect(retour.semaine).toEqual(PLEIN.semaine);
    expect(retour.journeesSansTabac).toEqual(PLEIN.journeesSansTabac);
  });

  it('« j\'ai arrêté » : date d\'arrêt donnée, sinon le jour même', () => {
    expect(changerObjectif(OBJECTIF_VIDE, 'arrete', '2026-12-11').dateArret).toBe('2026-12-11');
    expect(changerObjectif(OBJECTIF_VIDE, 'arrete', '2026-12-11', { dateArret: '2026-12-01' }).dateArret).toBe(
      '2026-12-01',
    );
    expect(changerObjectif(OBJECTIF_VIDE, 'arrete', '2026-12-11', { dateArret: '2026-02-30' }).dateArret).toBe(
      '2026-12-11',
    );
  });

  it('« je prépare » : date gardée sans saisie, remplacée par une date, retirée par « je ne sais pas encore »', () => {
    const avecDate = { ...PLEIN, objectif: 'diminue' as const };
    expect(changerObjectif(avecDate, 'prepare', '2026-12-11').datePrevue).toBe('2026-12-20');
    expect(changerObjectif(avecDate, 'prepare', '2026-12-11', { datePrevue: '2027-01-05' }).datePrevue).toBe(
      '2027-01-05',
    );
    const sansDate = changerObjectif(avecDate, 'prepare', '2026-12-11', { datePrevue: null });
    expect(sansDate).not.toHaveProperty('datePrevue');
    expect(sansDate.dateArret).toBe(PLEIN.dateArret);
  });

  it('« je diminue » : le chiffre devient le départ s\'il manque, sinon le chiffre de la semaine', () => {
    const premier = changerObjectif(OBJECTIF_VIDE, 'diminue', '2026-11-18', { cigsParJour: 15 });
    expect(premier.depart).toEqual({ valeur: 15, date: '2026-11-18' });
    expect(premier.semaine).toBeUndefined();
    const retour = changerObjectif({ ...premier, objectif: 'arrete' }, 'diminue', '2027-01-10', { cigsParJour: 6 });
    expect(retour.depart).toEqual({ valeur: 15, date: '2026-11-18' });
    expect(retour.semaine).toEqual({ valeur: 6, date: '2027-01-10' });
    expect(changerObjectif(OBJECTIF_VIDE, 'diminue', '2026-11-18', { cigsParJour: -1 })).not.toHaveProperty('depart');
  });

  it('même objectif : le jour du choix ne bouge pas, seule la saisie s\'applique', () => {
    const e = changerObjectif(PLEIN, 'diminue', '2026-12-11');
    expect(e).toEqual(PLEIN);
  });

  it('ne modifie pas l\'état reçu', () => {
    const copie = JSON.parse(JSON.stringify(PLEIN));
    changerObjectif(PLEIN, 'prepare', '2026-12-11', { datePrevue: null });
    ajouterJourneeSansTabac(PLEIN, '2026-12-10', '2026-12-11');
    expect(PLEIN).toEqual(copie);
  });
});

describe('journées sans tabac', () => {
  it('redéclarer une date ne change rien (aucun doublon)', () => {
    const une = ajouterJourneeSansTabac(OBJECTIF_VIDE, '2026-12-10', '2026-12-11');
    const deux = ajouterJourneeSansTabac(une, '2026-12-10', '2026-12-11');
    expect(deux.journeesSansTabac).toEqual(['2026-12-10']);
    expect(deux).toBe(une);
  });

  it('l\'ensemble est trié et ne fait que grandir', () => {
    let e = OBJECTIF_VIDE;
    for (const d of ['2026-12-08', '2026-11-30', '2026-12-11', '2026-12-01']) e = ajouterJourneeSansTabac(e, d, '2026-12-11');
    expect(e.journeesSansTabac).toEqual(['2026-11-30', '2026-12-01', '2026-12-08', '2026-12-11']);
  });

  it('une date future ou invalide est ignorée', () => {
    expect(ajouterJourneeSansTabac(OBJECTIF_VIDE, '2026-12-12', '2026-12-11').journeesSansTabac).toEqual([]);
    expect(ajouterJourneeSansTabac(OBJECTIF_VIDE, '2026-02-30', '2026-12-11').journeesSansTabac).toEqual([]);
  });
});

describe('chiffres, prix, suivi, silences', () => {
  it('le chiffre de la semaine remplace le précédent (pas d\'historique), le départ reste', () => {
    const e = enregistrerChiffreSemaine(PLEIN, 7, '2026-12-09');
    expect(e.semaine).toEqual({ valeur: 7, date: '2026-12-09' });
    expect(e.depart).toEqual(PLEIN.depart);
    expect(JSON.stringify(e)).not.toContain('"valeur":9');
  });

  it('sans départ, le premier chiffre de la semaine devient le départ ; nombre invalide ignoré', () => {
    expect(enregistrerChiffreSemaine(OBJECTIF_VIDE, 12, '2026-12-11').depart).toEqual({ valeur: 12, date: '2026-12-11' });
    expect(enregistrerChiffreSemaine(PLEIN, -2, '2026-12-11')).toBe(PLEIN);
    expect(enregistrerChiffreSemaine(PLEIN, Number.POSITIVE_INFINITY, '2026-12-11')).toBe(PLEIN);
  });

  it('prix : valeurs invalides ignorées, jamais remplacées par un défaut', () => {
    expect(enregistrerPrix(OBJECTIF_VIDE, { prixPaquet: 0, cigsParPaquet: -20 })).toEqual(OBJECTIF_VIDE);
    expect(enregistrerPrix(OBJECTIF_VIDE, { prixPaquet: 12.5, cigsParPaquet: 20, cigsParJourAvant: 15 })).toEqual({
      ...OBJECTIF_VIDE,
      prixPaquet: 12.5,
      cigsParPaquet: 20,
      cigsParJourAvant: 15,
    });
    expect(enregistrerPrix(PLEIN, { prixPaquet: 13 }).cigsParPaquet).toBe(20);
  });

  it('suivi hebdomadaire et silences', () => {
    expect(activerSuiviHebdo(OBJECTIF_VIDE, true).suiviHebdo).toBe(true);
    const e = noterSilence(OBJECTIF_VIDE, 'questionSemaine', '2026-12-11');
    expect(e.silences).toEqual({ questionSemaine: '2026-12-11' });
    expect(noterSilence(e, 'rappelArret', '2026-12-12').silences).toEqual({
      questionSemaine: '2026-12-11',
      rappelArret: '2026-12-12',
    });
  });

  it('« choisir une autre date » remplace la date prévue', () => {
    expect(fixerDatePrevue(PLEIN, '2027-01-02').datePrevue).toBe('2027-01-02');
    expect(fixerDatePrevue(PLEIN, 'demain')).toBe(PLEIN);
  });
});

describe('stockage : une seule clé etp.patient.objectif', () => {
  let fake: FakeStorage;
  beforeEach(() => {
    fake = installer();
  });

  it('écrit puis relit l\'état ; rien sur le disque → pas d\'objectif', () => {
    expect(lireObjectif()).toEqual(OBJECTIF_VIDE);
    expect(ecrireObjectif(PLEIN)).toEqual({ ok: true });
    expect([...fake.store.keys()]).toEqual([CLE_OBJECTIF]);
    expect(lireObjectif()).toEqual(PLEIN);
  });

  it('donnée abîmée sur le disque → pas d\'objectif, sans exception', () => {
    fake.setItem(CLE_OBJECTIF, '{pas du json');
    expect(lireObjectif()).toEqual(OBJECTIF_VIDE);
    fake.setItem(CLE_OBJECTIF, '"une chaîne"');
    expect(lireObjectif()).toEqual(OBJECTIF_VIDE);
  });

  it('échec d\'écriture → { ok: false }, l\'état reste utilisable en mémoire', () => {
    fake.plein = true;
    const e = changerObjectif(OBJECTIF_VIDE, 'arrete', '2026-12-11');
    expect(ecrireObjectif(e)).toEqual({ ok: false });
    expect(e.objectif).toBe('arrete');
    expect(changerObjectif(e, 'diminue', '2026-12-12').dateArret).toBe('2026-12-11');
  });

  it('stockage absent ou qui lève → { ok: false } et lecture « pas d\'objectif »', () => {
    delete g.localStorage;
    expect(ecrireObjectif(PLEIN)).toEqual({ ok: false });
    expect(lireObjectif()).toEqual(OBJECTIF_VIDE);
    g.localStorage = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('SecurityError');
      },
    };
    expect(ecrireObjectif(PLEIN)).toEqual({ ok: false });
    expect(lireObjectif()).toEqual(OBJECTIF_VIDE);
  });

  it('la clé est exportée, restaurée et effacée par donnees.ts / storage.ts', () => {
    ecrireObjectif(PLEIN);
    const sauvegarde = JSON.parse(JSON.stringify(exporterDonnees()));
    expect(Object.keys(sauvegarde.donnees)).toContain(CLE_OBJECTIF);

    effacerDonneesPatient();
    expect(fake.getItem(CLE_OBJECTIF)).toBeNull();
    expect(lireObjectif()).toEqual(OBJECTIF_VIDE);

    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lireObjectif()).toEqual(PLEIN);
  });
});

describe("« Je n'y suis pas encore » : écrite, puis relue du disque (P18/S1)", () => {
  const vide = (): EtatObjectif => ({ ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} });
  beforeEach(() => {
    installer();
  });

  it('en premier dans OBJECTIFS', () => {
    expect(OBJECTIFS).toEqual(['reflexion', 'prepare', 'diminue', 'arrete']);
  });

  it('écrite puis relue par lireObjectif : la réponse et la date de la dernière revue restent', () => {
    const e = changerObjectif(vide(), 'reflexion', '2026-12-01');
    expect(e.objectif).toBe('reflexion');
    expect(e.revueLe).toBe('2026-12-01');
    expect(ecrireObjectif(e)).toEqual({ ok: true });
    const relu = lireObjectif();
    expect(relu.objectif).toBe('reflexion');
    expect(relu.revueLe).toBe('2026-12-01');
    expect(relu.choisiLe).toBe('2026-12-01');
  });

  it('la carte montrée : revueLe avance, rien d\'autre ne change ; jour invalide : rien', () => {
    const e = changerObjectif(vide(), 'reflexion', '2026-12-01');
    expect(noterRevueMontree(e, '2026-12-15')).toEqual({ ...e, revueLe: '2026-12-15' });
    expect(noterRevueMontree(e, 'demain')).toBe(e);
  });

  it('la même réponse redonnée fait repartir le délai ; une autre réponse le garde', () => {
    const e = changerObjectif(vide(), 'reflexion', '2026-12-01');
    expect(changerObjectif(e, 'reflexion', '2026-12-15').revueLe).toBe('2026-12-15');
    expect(changerObjectif(e, 'prepare', '2026-12-15', { datePrevue: null }).revueLe).toBe('2026-12-01');
  });

  it('valeur inconnue sur le disque → pas d\'objectif ; revueLe abîmée écartée', () => {
    globalThis.localStorage.setItem(CLE_OBJECTIF, JSON.stringify({ objectif: 'pas-encore', revueLe: '2026-12-01' }));
    expect(lireObjectif().objectif).toBeNull();
    globalThis.localStorage.setItem(CLE_OBJECTIF, JSON.stringify({ objectif: 'reflexion', revueLe: 'hier' }));
    expect(lireObjectif()).toEqual({ ...OBJECTIF_VIDE, objectif: 'reflexion' });
  });
});

describe('ce que la tirelire sait de l\'objectif (P18/S6, planche 9)', () => {
  const vide = (): EtatObjectif => ({ ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} });

  it('j\'ai arrêté : la date d\'arrêt arrive à la tirelire, et rien d\'autre', () => {
    const e = changerObjectif(vide(), 'arrete', '2026-12-18', { dateArret: '2026-12-02' });
    expect(reperesTirelire(e)).toEqual({ depuisLe: '2026-12-02' });
  });

  it('j\'ai arrêté sans date lisible : aucun repère (pas de somme passée inventée)', () => {
    expect(reperesTirelire({ ...vide(), objectif: 'arrete' })).toEqual({});
    expect(reperesTirelire({ ...vide(), objectif: 'arrete', dateArret: 'hier' })).toEqual({});
  });

  it('je diminue, je prépare, je n\'y suis pas encore : le calcul se lit « si vous arrêtiez », sans date', () => {
    for (const objectif of ['diminue', 'prepare', 'reflexion'] as const) {
      // Même avec une date d'arrêt gardée d'un ancien choix : elle ne compte pas tant qu'on n'a pas arrêté.
      const e: EtatObjectif = { ...vide(), objectif, dateArret: '2026-12-02' };
      expect(reperesTirelire(e), objectif).toEqual({ siArret: true });
    }
  });

  it('pas d\'objectif : aucun repère ; et la fonction n\'écrit rien', () => {
    const fake = installer();
    expect(reperesTirelire(vide())).toEqual({});
    expect(reperesTirelire({ ...vide(), objectif: 'arrete', dateArret: '2026-12-02' })).toEqual({ depuisLe: '2026-12-02' });
    expect(fake.length).toBe(0);
  });
});

describe("« J'ai repris » : l'arrêt gardé et le nouvel objectif, d'un seul geste (P23/S11)", () => {
  const J = '2026-12-15';
  const DEBUT = '2026-12-03';
  const FIN = '2026-12-10';
  /** « J'ai arrêté » le 3 décembre, après une date prévue le même jour. */
  const arrete = (): EtatObjectif => ({
    ...OBJECTIF_VIDE,
    objectif: 'arrete',
    choisiLe: DEBUT,
    dateArret: DEBUT,
    datePrevue: DEBUT,
    journeesSansTabac: ['2026-11-25'],
    silences: { rappelArret: '2026-12-04' },
  });
  /** Écrit puis relit : un champ que `normaliserObjectif` oublierait disparaîtrait ici. */
  const parLeDisque = (e: EtatObjectif): EtatObjectif => {
    expect(ecrireObjectif(e)).toEqual({ ok: true });
    return lireObjectif();
  };
  beforeEach(() => {
    installer();
  });

  it("« je diminue pour l'instant » : la tentative est gardée, l'objectif change, rien d'autre ne se perd", () => {
    const e = parLeDisque(changerApresReprise(arrete(), 'diminue', FIN, J, { cigsParJour: 6 }));
    expect(e.objectif).toBe('diminue');
    expect(e.choisiLe).toBe(J);
    expect(e.arretPrecedent).toEqual({ debut: DEBUT, fin: FIN });
    expect(e.depart).toEqual({ valeur: 6, date: J });
    aucunChampPerdu({ ...arrete(), depart: e.depart }, e);
  });

  it('« je choisis une nouvelle date » : la date prévue passée est remplacée, ou retirée', () => {
    const avec = parLeDisque(changerApresReprise(arrete(), 'prepare', FIN, J, { datePrevue: '2027-01-05' }));
    expect(avec.objectif).toBe('prepare');
    expect(avec.datePrevue).toBe('2027-01-05');
    for (const saisie of [{ datePrevue: null }, {}, { datePrevue: 'demain' }]) {
      const sans = parLeDisque(changerApresReprise(arrete(), 'prepare', FIN, J, saisie));
      expect(sans.objectif).toBe('prepare');
      expect(sans).not.toHaveProperty('datePrevue');
      expect(sans.arretPrecedent).toEqual({ debut: DEBUT, fin: FIN });
    }
  });

  it('un jour : gardé ; le jour même de l’arrêt : rien de gardé, l’objectif change quand même', () => {
    const un = parLeDisque(changerApresReprise(arrete(), 'diminue', '2026-12-04', J));
    expect(un.arretPrecedent).toEqual({ debut: DEBUT, fin: '2026-12-04' });
    const zero = parLeDisque(changerApresReprise(arrete(), 'diminue', DEBUT, J));
    expect(zero.objectif).toBe('diminue');
    expect(zero).not.toHaveProperty('arretPrecedent');
  });

  it("fin impossible (avant l'arrêt, à venir, hors calendrier) ou arrêt sans date : rien de gardé", () => {
    for (const fin of ['2026-12-02', '2026-12-16', '2026-02-30', '']) {
      const e = parLeDisque(changerApresReprise(arrete(), 'diminue', fin, J));
      expect(e.objectif, fin).toBe('diminue');
      expect(e, fin).not.toHaveProperty('arretPrecedent');
    }
    const { dateArret: _sansDate, ...reste } = arrete();
    expect(parLeDisque(changerApresReprise(reste, 'diminue', FIN, J))).not.toHaveProperty('arretPrecedent');
  });

  it('validée deux fois : une seule tentative, et la seconde fois ne change rien', () => {
    const une = parLeDisque(changerApresReprise(arrete(), 'diminue', FIN, J, { cigsParJour: 6 }));
    const deux = changerApresReprise(une, 'prepare', '2026-12-14', J, { datePrevue: null });
    expect(deux).toBe(une);
    expect(parLeDisque(deux)).toEqual(une);
  });

  it('un nouvel arrêt puis une nouvelle reprise : seule la dernière tentative reste ; 0 jour ne l’efface pas', () => {
    let e = parLeDisque(changerApresReprise(arrete(), 'diminue', FIN, J));
    e = parLeDisque(changerObjectif(e, 'arrete', '2027-01-10', { dateArret: '2027-01-10' }));
    expect(e.arretPrecedent).toEqual({ debut: DEBUT, fin: FIN });
    expect(changerApresReprise(e, 'diminue', '2027-01-10', '2027-01-12').arretPrecedent).toEqual({ debut: DEBUT, fin: FIN });
    expect(parLeDisque(changerApresReprise(e, 'diminue', '2027-01-15', '2027-01-16')).arretPrecedent).toEqual({
      debut: '2027-01-10',
      fin: '2027-01-15',
    });
  });

  it('« je continue » et « pas maintenant » : le silence s’écrit et se relit, rien d’autre ne change', () => {
    expect(parLeDisque(noterSilence(arrete(), 'reprise', J))).toEqual({
      ...arrete(),
      silences: { rappelArret: '2026-12-04', reprise: J },
    });
  });

  it('donnée abîmée : écartée, le reste se lit', () => {
    const abimes = [
      'hier',
      [],
      { debut: DEBUT },
      { debut: 'x', fin: FIN },
      { debut: FIN, fin: DEBUT },
      { debut: DEBUT, fin: DEBUT },
      { debut: DEBUT, fin: '2026-02-30' },
    ];
    for (const arretPrecedent of abimes) {
      const e = normaliserObjectif({ ...arrete(), arretPrecedent, silences: { reprise: 12, rappelArret: '2026-12-04' } });
      expect(e, JSON.stringify(arretPrecedent)).toEqual(arrete());
    }
    expect(normaliserObjectif({ ...arrete(), arretPrecedent: { debut: DEBUT, fin: FIN, note: 'x' } }).arretPrecedent).toEqual({
      debut: DEBUT,
      fin: FIN,
    });
  });
});
