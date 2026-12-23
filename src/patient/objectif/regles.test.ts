import { afterEach, describe, expect, it, vi } from 'vitest';
import { JALONS_ARRET } from '../../content/tabac/jalons';
import {
  CLE_TIRELIRE_PARAMS,
  OBJECTIF_VIDE,
  changerObjectif,
  ecrireObjectif,
  lireObjectif,
  lirePreremplissagePrix,
  noterRevueMontree,
  noterSilence,
  preremplissageDepuisTirelire,
  type EtatObjectif,
} from './objectif';
import {
  carteJourJDue,
  carteObjectifDue,
  chiffresManquantsEconomies,
  cigarettesDeMoinsParJour,
  cigarettesEnMoinsEstimees,
  dateArretParDefaut,
  dureeArretPrecedent,
  economies,
  finDeReprise,
  jalonsAtteints,
  jalonsEnCours,
  joursAvantDatePrevue,
  joursDepuisArret,
  journeesCompteesDepuis,
  JOURS_ENTRE_REVUES,
  MINUTES_PAR_JOUR,
  nombreJourneesSansTabac,
  noterRappelArretMontre,
  prixCigarette,
  questionSemaineDue,
  rappelArretDu,
  repriseDue,
} from './regles';

/** Toutes les dates sont injectées : aucune règle ne lit l'horloge. */
const J = '2026-12-11';

const vide = (patch: Partial<EtatObjectif> = {}): EtatObjectif => ({
  ...OBJECTIF_VIDE,
  journeesSansTabac: [],
  silences: {},
  ...patch,
});

/** « Je diminue » : 15 au départ le 18 novembre, 9 la semaine du 2 décembre, paquet de 20 à 12,50 €. */
const DIMINUE = vide({
  objectif: 'diminue',
  choisiLe: '2026-11-18',
  depart: { valeur: 15, date: '2026-11-18' },
  semaine: { valeur: 9, date: '2026-12-02' },
  prixPaquet: 12.5,
  cigsParPaquet: 20,
});

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as unknown as { localStorage?: unknown }).localStorage;
});

describe('carte de l\'objectif', () => {
  it('due sans objectif ; « Plus tard » la fait taire le jour même, elle revient le lendemain', () => {
    expect(carteObjectifDue(vide(), J)).toBe(true);
    expect(carteObjectifDue(vide({ silences: { carteObjectif: J } }), J)).toBe(false);
    expect(carteObjectifDue(vide({ silences: { carteObjectif: '2026-12-10' } }), J)).toBe(true);
  });

  it('jamais due une fois un objectif choisi (hors « je n\'y suis pas encore »)', () => {
    for (const objectif of ['prepare', 'diminue', 'arrete'] as const) {
      expect(carteObjectifDue(vide({ objectif }), J)).toBe(false);
    }
  });
});

describe("« je n'y suis pas encore » : la carte revient tous les quatorze jours (P18/S1)", () => {
  /** Écrit l'état sur un faux disque et le relit : un champ oublié par `normaliserObjectif` se verrait. */
  function parLeDisque(etat: EtatObjectif): EtatObjectif {
    const m = new Map<string, string>();
    (globalThis as unknown as { localStorage: unknown }).localStorage = {
      getItem: (k: string) => m.get(k) ?? null,
      setItem: (k: string, v: string) => void m.set(k, v),
      removeItem: (k: string) => void m.delete(k),
      key: (i: number) => [...m.keys()][i] ?? null,
      get length() {
        return m.size;
      },
    };
    expect(ecrireObjectif(etat)).toEqual({ ok: true });
    return lireObjectif();
  }

  it('quatorze jours', () => {
    expect(JOURS_ENTRE_REVUES).toBe(14);
  });

  it('après écriture et relecture : pas due à J+13, due à J+14', () => {
    const relu = parLeDisque(changerObjectif(vide(), 'reflexion', '2026-12-01'));
    expect(carteObjectifDue(relu, '2026-12-01')).toBe(false);
    expect(carteObjectifDue(relu, '2026-12-14')).toBe(false);
    expect(carteObjectifDue(relu, '2026-12-15')).toBe(true);
    expect(carteObjectifDue(relu, '2027-01-30')).toBe(true);
  });

  it('montrée à J+14 : le délai repart de ce jour (relu du disque), même sans réponse', () => {
    const montre = parLeDisque(noterRevueMontree(parLeDisque(changerObjectif(vide(), 'reflexion', '2026-12-01')), '2026-12-15'));
    expect(carteObjectifDue(montre, '2026-12-15')).toBe(false);
    expect(carteObjectifDue(montre, '2026-12-28')).toBe(false);
    expect(carteObjectifDue(montre, '2026-12-29')).toBe(true);
  });

  it('la même réponse redonnée : le délai repart aussi', () => {
    const e = parLeDisque(changerObjectif(changerObjectif(vide(), 'reflexion', '2026-12-01'), 'reflexion', '2026-12-10'));
    expect(carteObjectifDue(e, '2026-12-23')).toBe(false);
    expect(carteObjectifDue(e, '2026-12-24')).toBe(true);
  });

  it('« Plus tard » ne la concerne pas : le silence du jour ne compte que sans objectif', () => {
    const e = parLeDisque(changerObjectif(vide({ silences: { carteObjectif: '2026-12-15' } }), 'reflexion', '2026-12-01'));
    expect(carteObjectifDue(e, '2026-12-15')).toBe(true);
  });

  it("aucune autre règle par objectif ne s'allume pour elle", () => {
    const e = changerObjectif(vide(), 'reflexion', '2026-12-01');
    expect(questionSemaineDue(e, J)).toBe(false);
    expect(carteJourJDue(e, J)).toBe(false);
    expect(rappelArretDu(e, J)).toBe(false);
    expect(joursDepuisArret(e, J)).toBeUndefined();
    expect(joursAvantDatePrevue(e, J)).toBeUndefined();
  });
});

describe('question de la semaine', () => {
  it('6 jours après la dernière réponse : pas due ; 7 jours : due', () => {
    const e = { ...DIMINUE, semaine: { valeur: 9, date: '2026-12-05' } };
    expect(questionSemaineDue(e, '2026-12-11')).toBe(false);
    expect(questionSemaineDue(e, '2026-12-12')).toBe(true);
  });

  it('« Pas cette semaine » repousse de sept jours (6 / 7)', () => {
    const e = { ...DIMINUE, silences: { questionSemaine: '2026-12-08' } };
    expect(questionSemaineDue(e, '2026-12-14')).toBe(false);
    expect(questionSemaineDue(e, '2026-12-15')).toBe(true);
  });

  it('le chiffre de départ compte comme une réponse (pas de question le jour du choix)', () => {
    const e = vide({ objectif: 'diminue', depart: { valeur: 15, date: J } });
    expect(questionSemaineDue(e, J)).toBe(false);
    expect(questionSemaineDue(e, '2026-12-17')).toBe(false);
    expect(questionSemaineDue(e, '2026-12-18')).toBe(true);
  });

  it('aucun chiffre du tout : due', () => {
    expect(questionSemaineDue(vide({ objectif: 'diminue' }), J)).toBe(true);
  });

  it('« je prépare » : seulement si le suivi est activé ; jamais pour « j\'ai arrêté » ni sans objectif', () => {
    const prepare = { ...DIMINUE, objectif: 'prepare' as const };
    expect(questionSemaineDue({ ...prepare, suiviHebdo: false }, '2027-01-30')).toBe(false);
    expect(questionSemaineDue({ ...prepare, suiviHebdo: true }, '2027-01-30')).toBe(true);
    expect(questionSemaineDue({ ...DIMINUE, objectif: 'arrete' }, '2027-01-30')).toBe(false);
    expect(questionSemaineDue({ ...DIMINUE, objectif: null }, '2027-01-30')).toBe(false);
  });
});

describe('carte du jour choisi', () => {
  const prepare = (datePrevue?: string) => vide({ objectif: 'prepare', ...(datePrevue ? { datePrevue } : {}) });

  it('date prévue hier : due ; aujourd\'hui : due ; demain : pas due', () => {
    expect(carteJourJDue(prepare('2026-12-10'), J)).toBe(true);
    expect(carteJourJDue(prepare(J), J)).toBe(true);
    expect(carteJourJDue(prepare('2026-12-12'), J)).toBe(false);
  });

  it('date passée depuis longtemps : la carte reste ; sans date ou autre objectif : jamais', () => {
    expect(carteJourJDue(prepare('2026-10-01'), J)).toBe(true);
    expect(carteJourJDue(prepare(), J)).toBe(false);
    expect(carteJourJDue(vide({ objectif: 'diminue', datePrevue: '2026-12-01' }), J)).toBe(false);
  });
});

describe('rappel de l\'arrêt', () => {
  const journees = (n: number) => Array.from({ length: n }, (_, i) => `2026-11-${String(10 + i).padStart(2, '0')}`);
  const diminue = (patch: Partial<EtatObjectif> = {}) => ({ ...DIMINUE, journeesSansTabac: journees(3), ...patch });

  it('2 journées sans tabac : pas dû ; 3 journées : dû', () => {
    expect(rappelArretDu(diminue({ journeesSansTabac: journees(2) }), J)).toBe(false);
    expect(rappelArretDu(diminue(), J)).toBe(true);
  });

  it('« Pas maintenant » il y a 29 jours : pas dû ; il y a 30 jours : dû', () => {
    expect(rappelArretDu(diminue({ silences: { rappelArret: '2026-11-12' } }), J)).toBe(false);
    expect(rappelArretDu(diminue({ silences: { rappelArret: '2026-11-11' } }), J)).toBe(true);
  });

  it('montré il y a 29 jours : pas dû ; il y a 30 jours : dû ; montré aujourd\'hui : reste visible', () => {
    expect(rappelArretDu(diminue({ rappelArretMontreLe: '2026-11-12' }), J)).toBe(false);
    expect(rappelArretDu(diminue({ rappelArretMontreLe: '2026-11-11' }), J)).toBe(true);
    expect(rappelArretDu(diminue({ rappelArretMontreLe: J }), J)).toBe(true);
    expect(rappelArretDu(diminue({ rappelArretMontreLe: J, silences: { rappelArret: J } }), J)).toBe(false);
  });

  it('seulement pour « je diminue »', () => {
    for (const objectif of ['prepare', 'arrete', null] as const) {
      expect(rappelArretDu(diminue({ objectif, suiviHebdo: true }), J)).toBe(false);
    }
  });

  it('noter « montré » est idempotent dans la fenêtre de 30 jours', () => {
    const une = noterRappelArretMontre(diminue(), J);
    expect(une.rappelArretMontreLe).toBe(J);
    expect(noterRappelArretMontre(une, J)).toBe(une);
    expect(noterRappelArretMontre(une, '2026-12-20')).toBe(une);
    expect(noterRappelArretMontre(une, '2027-01-10').rappelArretMontreLe).toBe('2027-01-10');
    // Le lendemain du jour montré, il n'est plus dû (au plus une fois par mois).
    expect(rappelArretDu(une, '2026-12-12')).toBe(false);
  });
});

describe('dates et durées', () => {
  it('date d\'arrêt par défaut : la date prévue si elle est passée ou aujourd\'hui, sinon aujourd\'hui', () => {
    expect(dateArretParDefaut(vide({ datePrevue: '2026-12-08' }), J)).toBe('2026-12-08');
    expect(dateArretParDefaut(vide({ datePrevue: J }), J)).toBe(J);
    expect(dateArretParDefaut(vide({ datePrevue: '2026-12-20' }), J)).toBe(J);
    expect(dateArretParDefaut(vide(), J)).toBe(J);
  });

  it('durée depuis l\'arrêt en jours civils ; date à venir ou autre objectif → aucun nombre', () => {
    const arrete = vide({ objectif: 'arrete', dateArret: '2026-11-29' });
    expect(joursDepuisArret(arrete, J)).toBe(12);
    expect(joursDepuisArret({ ...arrete, dateArret: J }, J)).toBe(0);
    expect(joursDepuisArret({ ...arrete, dateArret: '2026-12-12' }, J)).toBeUndefined();
    expect(joursDepuisArret({ ...arrete, objectif: 'diminue' }, J)).toBeUndefined();
  });

  it('temps avant la date prévue : hier → rien ; aujourd\'hui → 0 ; demain → 1', () => {
    const prepare = (datePrevue: string) => vide({ objectif: 'prepare', datePrevue });
    expect(joursAvantDatePrevue(prepare('2026-12-10'), J)).toBeUndefined();
    expect(joursAvantDatePrevue(prepare(J), J)).toBe(0);
    expect(joursAvantDatePrevue(prepare('2026-12-12'), J)).toBe(1);
    expect(joursAvantDatePrevue(prepare('2026-12-20'), J)).toBe(9);
    expect(joursAvantDatePrevue(vide({ objectif: 'prepare' }), J)).toBeUndefined();
  });

  it('journées sans tabac : le nombre de dates', () => {
    expect(nombreJourneesSansTabac(vide())).toBe(0);
    expect(nombreJourneesSansTabac(vide({ journeesSansTabac: ['2026-11-30', '2026-12-04'] }))).toBe(2);
  });
});

describe('cigarettes de moins par jour', () => {
  it('chiffre plus bas : la différence ; égal : rien ; plus haut : rien', () => {
    expect(cigarettesDeMoinsParJour(DIMINUE)).toBe(6);
    expect(cigarettesDeMoinsParJour({ ...DIMINUE, semaine: { valeur: 15, date: '2026-12-02' } })).toBeUndefined();
    expect(cigarettesDeMoinsParJour({ ...DIMINUE, semaine: { valeur: 18, date: '2026-12-02' } })).toBeUndefined();
  });

  it('seulement pour qui suit son chiffre ; pas de chiffre de la semaine : rien', () => {
    expect(cigarettesDeMoinsParJour({ ...DIMINUE, objectif: 'prepare', suiviHebdo: true })).toBe(6);
    expect(cigarettesDeMoinsParJour({ ...DIMINUE, objectif: 'prepare', suiviHebdo: false })).toBeUndefined();
    expect(cigarettesDeMoinsParJour({ ...DIMINUE, objectif: 'arrete' })).toBeUndefined();
    expect(cigarettesDeMoinsParJour(vide({ objectif: 'diminue', depart: { valeur: 15, date: J } }))).toBeUndefined();
  });
});

describe('économies', () => {
  it('l\'exemple du doc : 15 puis 9 par jour, paquet de 20 à 12,50 € → environ 110 € par mois', () => {
    expect(prixCigarette(DIMINUE)).toBe(0.625);
    expect(economies(DIMINUE, J)).toEqual({ mode: 'parMois', montant: 110 });
  });

  it('« je prépare » avec suivi : même calcul ; sans suivi : rien', () => {
    expect(economies({ ...DIMINUE, objectif: 'prepare', suiviHebdo: true }, J)).toEqual({ mode: 'parMois', montant: 110 });
    expect(economies({ ...DIMINUE, objectif: 'prepare', suiviHebdo: false }, J)).toBeUndefined();
  });

  it('chiffre égal ou plus haut : aucun montant (jamais négatif, jamais zéro)', () => {
    expect(economies({ ...DIMINUE, semaine: { valeur: 15, date: '2026-12-02' } }, J)).toBeUndefined();
    expect(economies({ ...DIMINUE, semaine: { valeur: 20, date: '2026-12-02' } }, J)).toBeUndefined();
  });

  it('arrondi à la dizaine : un montant qui s\'arrondit à 0 n\'est pas affiché', () => {
    // 1 cigarette de moins à 0,10 € → 3 € par mois → 0 à la dizaine.
    const petit = { ...DIMINUE, semaine: { valeur: 14, date: '2026-12-02' }, prixPaquet: 2, cigsParPaquet: 20 };
    expect(economies(petit, J)).toBeUndefined();
    // 1 de moins à 0,625 € → 18,75 € → 20 €.
    expect(economies({ ...DIMINUE, semaine: { valeur: 14, date: '2026-12-02' } }, J)).toEqual({ mode: 'parMois', montant: 20 });
  });

  it('« j\'ai arrêté » : cumul depuis la date d\'arrêt, arrondi à l\'euro', () => {
    const arrete = { ...DIMINUE, objectif: 'arrete' as const, dateArret: '2026-11-29' };
    // 12 jours × 15 (départ) × 0,625 € = 112,50 € → 113 €.
    expect(economies(arrete, J)).toEqual({ mode: 'cumul', montant: 113 });
    // Le jour même : 0 € → rien.
    expect(economies({ ...arrete, dateArret: J }, J)).toBeUndefined();
    // Date d'arrêt à venir : rien.
    expect(economies({ ...arrete, dateArret: '2026-12-20' }, J)).toBeUndefined();
  });

  it('« j\'ai arrêté » sans chiffre de départ : le chiffre d\'avant donné par la personne, sinon rien', () => {
    const base = vide({ objectif: 'arrete', dateArret: '2026-12-01', prixPaquet: 12.5, cigsParPaquet: 20 });
    expect(economies(base, J)).toBeUndefined();
    // 10 jours × 20 × 0,625 = 125 €.
    expect(economies({ ...base, cigsParJourAvant: 20 }, J)).toEqual({ mode: 'cumul', montant: 125 });
  });

  it('prix absent : aucune économie, aucune cigarette par défaut (jamais les 10 cigarettes / 12 € de la tirelire)', () => {
    const sansPrix = { ...DIMINUE, prixPaquet: undefined, cigsParPaquet: undefined };
    expect(prixCigarette(sansPrix)).toBeUndefined();
    expect(economies(sansPrix, J)).toBeUndefined();
    expect(economies({ ...DIMINUE, cigsParPaquet: undefined }, J)).toBeUndefined();
    expect(economies({ ...DIMINUE, prixPaquet: undefined }, J)).toBeUndefined();
    const arreteSansChiffres = vide({ objectif: 'arrete', dateArret: '2026-11-01' });
    expect(economies(arreteSansChiffres, J)).toBeUndefined();
    expect(cigarettesEnMoinsEstimees(arreteSansChiffres, J)).toBeUndefined();
  });

  it('réglages de la tirelire présents sur l\'appareil : les règles ne les lisent pas', () => {
    const fake = new Map<string, string>([[CLE_TIRELIRE_PARAMS, '["10","12","20",""]']]);
    (globalThis as unknown as { localStorage: unknown }).localStorage = {
      getItem: (k: string) => fake.get(k) ?? null,
      setItem: (k: string, v: string) => void fake.set(k, v),
    };
    const sansPrix = { ...DIMINUE, prixPaquet: undefined, cigsParPaquet: undefined };
    expect(economies(sansPrix, J)).toBeUndefined();
    expect(lirePreremplissagePrix()).toEqual({ cigsParJour: 10, prixPaquet: 12, cigsParPaquet: 20 });
  });
});

describe('pré-remplissage depuis la tirelire', () => {
  it('absent ou d\'une autre forme : rien, jamais les valeurs par défaut', () => {
    expect(preremplissageDepuisTirelire(null)).toBeUndefined();
    expect(preremplissageDepuisTirelire(['6.5'])).toBeUndefined();
    expect(preremplissageDepuisTirelire('10,12,20')).toBeUndefined();
    expect(preremplissageDepuisTirelire(['', 'x', '0', 'récompense'])).toBeUndefined();
    expect(lirePreremplissagePrix()).toBeUndefined(); // aucun stockage
  });

  it('présent : ses valeurs, virgule acceptée ; une valeur illisible est omise', () => {
    expect(preremplissageDepuisTirelire(['15', '12,50', '20', 'un vélo'])).toEqual({
      cigsParJour: 15,
      prixPaquet: 12.5,
      cigsParPaquet: 20,
    });
    expect(preremplissageDepuisTirelire(['abc', '11', '-3', ''])).toEqual({ prixPaquet: 11 });
  });
});

describe('cigarettes en moins (estimation)', () => {
  it('« j\'ai arrêté » : jours × cigarettes par jour d\'avant', () => {
    const arrete = { ...DIMINUE, objectif: 'arrete' as const, dateArret: '2026-11-29' };
    expect(cigarettesEnMoinsEstimees(arrete, J)).toBe(12 * 15);
    expect(cigarettesEnMoinsEstimees({ ...arrete, dateArret: J }, J)).toBeUndefined();
  });

  it('« je diminue » : (départ − semaine) × jours depuis le chiffre de départ, seulement si positif', () => {
    // 6 de moins × 23 jours (18 novembre → 11 décembre).
    expect(cigarettesEnMoinsEstimees(DIMINUE, J)).toBe(6 * 23);
    expect(cigarettesEnMoinsEstimees({ ...DIMINUE, semaine: { valeur: 16, date: '2026-12-02' } }, J)).toBeUndefined();
    expect(cigarettesEnMoinsEstimees({ ...DIMINUE, objectif: 'prepare', suiviHebdo: false }, J)).toBeUndefined();
  });
});

describe('garde-fous transverses', () => {
  it('aucun nombre négatif ne sort d\'aucune fonction', () => {
    const jours = ['2020-01-01', '2026-11-01', '2026-11-18', J, '2026-12-25', '2030-06-30'];
    const etats: EtatObjectif[] = [];
    for (const objectif of ['prepare', 'diminue', 'arrete', null] as const) {
      for (const semaine of [3, 15, 40]) {
        for (const date of ['2019-01-01', '2026-11-18', '2027-03-01']) {
          etats.push({
            ...DIMINUE,
            objectif,
            suiviHebdo: true,
            dateArret: date,
            datePrevue: date,
            depart: { valeur: 15, date },
            semaine: { valeur: semaine, date },
            cigsParJourAvant: 20,
          });
        }
      }
    }
    for (const e of etats) {
      for (const jour of jours) {
        const nombres = [
          joursDepuisArret(e, jour),
          joursAvantDatePrevue(e, jour),
          cigarettesDeMoinsParJour(e),
          nombreJourneesSansTabac(e),
          prixCigarette(e),
          economies(e, jour)?.montant,
          cigarettesEnMoinsEstimees(e, jour),
        ];
        for (const n of nombres) {
          if (n !== undefined) {
            expect(Number.isFinite(n)).toBe(true);
            expect(n).toBeGreaterThanOrEqual(0);
          }
        }
      }
    }
  });

  it('les règles ne lisent pas l\'horloge : même résultat quelle que soit la date système', () => {
    const arrete = { ...DIMINUE, objectif: 'arrete' as const, dateArret: '2026-11-29' };
    const avant = [questionSemaineDue(DIMINUE, J), economies(arrete, J), joursDepuisArret(arrete, J)];
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2031, 5, 15));
    expect([questionSemaineDue(DIMINUE, J), economies(arrete, J), joursDepuisArret(arrete, J)]).toEqual(avant);
  });
});

describe('jalons atteints (frise de « j\'ai arrêté », P7/S9)', () => {
  const minutes = (jours: number) => jours * MINUTES_PAR_JOUR;
  const echeances = (d: number) => jalonsAtteints(d, JALONS_ARRET).map((j) => j.echeance);

  it('aucun jalon atteint à la date d\'arrêt même (durée nulle), ni pour une durée négative ou illisible', () => {
    expect(jalonsAtteints(0, JALONS_ARRET)).toEqual([]);
    expect(jalonsAtteints(-5, JALONS_ARRET)).toEqual([]);
    expect(jalonsAtteints(Number.NaN, JALONS_ARRET)).toEqual([]);
  });

  it('le premier jalon est atteint à 20 minutes, pas avant', () => {
    expect(echeances(19)).toEqual([]);
    expect(echeances(20)).toEqual(['20 minutes']);
  });

  it('une fourchette est atteinte à son début (« 2 semaines à 3 mois » à 14 jours)', () => {
    expect(echeances(minutes(13))).not.toContain('2 semaines à 3 mois');
    expect(echeances(minutes(14))).toContain('2 semaines à 3 mois');
    expect(echeances(minutes(10 * 365))).toContain('10 à 15 ans');
  });

  it('trois dates : aujourd\'hui (rien), 13 jours (cinq jalons), 2 ans (huit jalons)', () => {
    const arrete = (dateArret: string) => vide({ objectif: 'arrete', dateArret });
    const atteints = (dateArret: string) => echeances(minutes(joursDepuisArret(arrete(dateArret), J)!));
    expect(atteints(J)).toEqual([]);
    expect(atteints('2026-11-28')).toEqual(['20 minutes', '8 heures', '24 heures', '48 heures', '72 heures']);
    expect(atteints('2024-12-11')).toEqual([
      '20 minutes',
      '8 heures',
      '24 heures',
      '48 heures',
      '72 heures',
      '2 semaines à 3 mois',
      '1 à 9 mois',
      '1 an',
    ]);
  });

  it('les jalons atteints gardent l\'ordre du fichier et ne reculent jamais quand la durée grandit', () => {
    let avant = 0;
    for (let d = 0; d <= minutes(20 * 365); d += 997) {
      const n = jalonsAtteints(d, JALONS_ARRET).length;
      expect(n).toBeGreaterThanOrEqual(avant);
      avant = n;
    }
    expect(jalonsAtteints(minutes(20 * 365), JALONS_ARRET)).toEqual([...JALONS_ARRET]);
  });
});

describe('repères « En cours » après une cigarette notée (P23/S7)', () => {
  const MAINTENANT = new Date(2026, 11, 11, 10, 0);
  /** Vingt jours d'arrêt : les cinq premiers jalons et « 2 semaines à 3 mois » sont atteints. */
  const atteints = jalonsAtteints(20 * MINUTES_PAR_JOUR, JALONS_ARRET);
  const ilYA = (heures: number) => new Date(MAINTENANT.getTime() - heures * 3_600_000);
  const enCours = (dernierEcart: Date | undefined) =>
    jalonsEnCours(atteints, dernierEcart, MAINTENANT).map((j) => j.echeance);
  const TROIS_PREMIERS_JOURS = ['20 minutes', '8 heures', '24 heures', '48 heures', '72 heures'];

  it.each([0, 1, 71])('cigarette il y a %i h : les repères des trois premiers jours, et eux seuls', (heures) => {
    expect(enCours(ilYA(heures))).toEqual(TROIS_PREMIERS_JOURS);
  });

  it.each([72, 73, 24 * 30])('cigarette il y a %i h : plus aucun', (heures) => {
    expect(enCours(ilYA(heures))).toEqual([]);
  });

  it('aucune cigarette, une cigarette datée du futur ou illisible : aucun', () => {
    expect(enCours(undefined)).toEqual([]);
    expect(enCours(ilYA(-1))).toEqual([]);
    expect(enCours(new Date('pas une date'))).toEqual([]);
  });

  it('un jalon non atteint reste ce qu\'il était ; la liste des atteints n\'est pas modifiée', () => {
    const unJour = jalonsAtteints(MINUTES_PAR_JOUR, JALONS_ARRET);
    expect(jalonsEnCours(unJour, ilYA(1), MAINTENANT).map((j) => j.echeance)).toEqual([
      '20 minutes',
      '8 heures',
      '24 heures',
    ]);
    expect(atteints).toHaveLength(6);
  });
});

describe('chiffres manquants des économies (P7/S9)', () => {
  it('« j\'ai arrêté » sans rien : les trois chiffres', () => {
    expect(chiffresManquantsEconomies(vide({ objectif: 'arrete', dateArret: '2026-11-28' }))).toEqual([
      'cigsParJourAvant',
      'prixPaquet',
      'cigsParPaquet',
    ]);
  });

  it('« j\'ai arrêté » avec un chiffre de départ : il tient lieu de cigarettes par jour d\'avant', () => {
    expect(
      chiffresManquantsEconomies(vide({ objectif: 'arrete', depart: { valeur: 15, date: '2026-11-01' }, prixPaquet: 12 })),
    ).toEqual(['cigsParPaquet']);
  });

  it('« je diminue » : seulement si le chiffre a baissé ; alors le prix et le paquet', () => {
    const sansPrix = { ...DIMINUE, prixPaquet: undefined, cigsParPaquet: undefined };
    expect(chiffresManquantsEconomies(sansPrix)).toEqual(['prixPaquet', 'cigsParPaquet']);
    expect(chiffresManquantsEconomies(DIMINUE)).toEqual([]);
    for (const valeur of [15, 18]) {
      expect(chiffresManquantsEconomies({ ...sansPrix, semaine: { valeur, date: J } })).toBeUndefined();
    }
    expect(chiffresManquantsEconomies({ ...sansPrix, semaine: undefined })).toBeUndefined();
  });

  it('« je prépare » : seulement avec le suivi activé (et un chiffre qui a baissé) ; sans objectif : rien', () => {
    const prepare = { ...DIMINUE, objectif: 'prepare' as const };
    expect(chiffresManquantsEconomies(prepare)).toBeUndefined();
    expect(chiffresManquantsEconomies({ ...prepare, suiviHebdo: true })).toEqual([]);
    expect(chiffresManquantsEconomies({ ...DIMINUE, objectif: null })).toBeUndefined();
  });
});

describe('« depuis le … » des journées sans tabac (P7/S9)', () => {
  it('le jour du choix de l\'objectif, ou la première journée si elle est plus ancienne', () => {
    expect(journeesCompteesDepuis(vide({ choisiLe: '2026-11-18' }))).toBe('2026-11-18');
    expect(journeesCompteesDepuis(vide({ choisiLe: '2026-11-18', journeesSansTabac: ['2026-11-20'] }))).toBe(
      '2026-11-18',
    );
    expect(journeesCompteesDepuis(vide({ choisiLe: '2026-12-05', journeesSansTabac: ['2026-11-02', '2026-12-06'] }))).toBe(
      '2026-11-02',
    );
    expect(journeesCompteesDepuis(vide())).toBeUndefined();
  });
});

describe("« J'ai repris » : quand la question se pose (P23/S11)", () => {
  // Aujourd'hui : le 11 décembre ; les sept derniers jours vont du 5 au 11.
  const ARRETE = vide({ objectif: 'arrete', dateArret: '2026-11-28' });
  const TROIS = ['2026-12-07', '2026-12-09', '2026-12-11'];

  it('deux jours : non ; trois : oui', () => {
    expect(repriseDue(ARRETE, [], J)).toBe(false);
    expect(repriseDue(ARRETE, ['2026-12-09', '2026-12-11'], J)).toBe(false);
    expect(repriseDue(ARRETE, TROIS, J)).toBe(true);
  });

  it('trois cigarettes le même jour, ou cinq sur deux jours : non', () => {
    expect(repriseDue(ARRETE, ['2026-12-11', '2026-12-11', '2026-12-11'], J)).toBe(false);
    expect(repriseDue(ARRETE, ['2026-12-10', '2026-12-11', '2026-12-10', '2026-12-11', '2026-12-10'], J)).toBe(false);
  });

  it('le troisième jour au bord de la fenêtre compte, hors de la fenêtre ou à venir il ne compte pas', () => {
    expect(repriseDue(ARRETE, ['2026-12-05', '2026-12-09', '2026-12-11'], J)).toBe(true);
    expect(repriseDue(ARRETE, ['2026-12-04', '2026-12-09', '2026-12-11'], J)).toBe(false);
    expect(repriseDue(ARRETE, ['2026-12-09', '2026-12-11', '2026-12-12'], J)).toBe(false);
  });

  it('seulement pour « j’ai arrêté »', () => {
    for (const objectif of ['reflexion', 'prepare', 'diminue', null] as const) {
      expect(repriseDue({ ...ARRETE, objectif }, TROIS, J), String(objectif)).toBe(false);
    }
  });

  it('après une réponse : pas à six jours, de nouveau à sept', () => {
    expect(repriseDue(noterSilence(ARRETE, 'reprise', J), TROIS, J)).toBe(false);
    expect(repriseDue(noterSilence(ARRETE, 'reprise', '2026-12-05'), TROIS, J)).toBe(false);
    expect(repriseDue(noterSilence(ARRETE, 'reprise', '2026-12-04'), TROIS, J)).toBe(true);
  });

  it('la fin de l’arrêt : le premier des jours de la fenêtre, quel que soit l’ordre reçu', () => {
    expect(finDeReprise(['2026-12-11', '2026-12-07', '2026-12-09', '2026-12-01'], J)).toBe('2026-12-07');
    expect(finDeReprise(['2026-12-01'], J)).toBeUndefined();
  });

  it('la durée de l’arrêt précédent', () => {
    expect(dureeArretPrecedent(ARRETE)).toBeUndefined();
    expect(dureeArretPrecedent({ ...ARRETE, arretPrecedent: { debut: '2026-11-28', fin: '2026-12-10' } })).toBe(12);
  });
});
