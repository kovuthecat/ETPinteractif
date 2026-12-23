/**
 * La carte du moment d'Aujourd'hui (P16/S1) : l'ordre des neuf cartes, la première qui a quelque
 * chose à montrer, les suivantes sous « Ensuite », et ce qu'il en reste au fil de la visite. Fonctions pures : chaque cas
 * part d'un état où aucune carte n'a rien à montrer, puis en allume une ou plusieurs.
 */
import { describe, expect, it } from 'vitest';
import { FICHES } from '../compagnon/fiches';
import type { Proposition } from '../compagnon/regles';
import type { CarnetEntry } from '../lib/carnetSynthese';
import { changerObjectif, noterSilence, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import { etatVide as pointDuJourVide } from '../pointDuJour/etatPointDuJour';
import { pasFaitParUnGeste, SOURCES_PAS_VIDES } from '../ouverture/premiersPas';
import { etatVide as progressionVide, type EtatProgression } from '../progression/gestes';
import { progression as progressionDe } from '../progression/points';
import { contexteVictoires } from '../progression/useProgression';
import { victoiresObtenues } from '../progression/victoires';
import { questionFaiteLe } from '../questions/QuestionRepartie';
import { ORDRE_QUESTIONS } from '../tests/moteur';
import { carteDuMoment, joursDEcart, ORDRE_CARTES, ordreCartes, plusTardAujourdhui, premierGesteFait, resteAFaire, type IdCarte, type SourcesCarte } from './carteDuMoment';

const JOUR = '2026-12-15';
const FICHE = FICHES[0];
const PROPOSITION: Proposition = { type: 'fiche', id: FICHE.id, fiche: FICHE };
/** Toutes les questions des tests répondues (0 est admis par tous les modes) : plus de question. */
const TOUT_REPONDU = Object.fromEntries(ORDRE_QUESTIONS.map((item) => [item.id, 0]));

function objectif(patch: Partial<EtatObjectif> = {}): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {}, ...patch };
}

/** Un objectif choisi (« j'ai arrêté », depuis dix jours) : aucune carte de suivi n'est due. */
const ARRETE = changerObjectif(objectif(), 'arrete', '2026-12-05', { dateArret: '2026-12-05' });

/** « J'ai arrêté », sans premiers pas proposés, et rien d'autre : aucune carte n'a rien à montrer. */
function rien(patch: Partial<SourcesCarte> = {}): SourcesCarte {
  const obj = patch.objectif ?? ARRETE;
  return {
    objectif: obj,
    jour: JOUR,
    joursEcart: [],
    premiersPas: null,
    sourcesPas: SOURCES_PAS_VIDES,
    vueCompagnon: { choixAProposer: false },
    progression: progressionVide(),
    contexteVictoires: contexteVictoires(obj, JOUR),
    pointDuJour: { ...pointDuJourVide(), jour: JOUR, passe: true },
    propositions: [],
    valeurs: TOUT_REPONDU,
    questionsPassees: {},
    questionFaite: false,
    ...patch,
  };
}

/** « Je prépare », date prévue aujourd'hui : la carte du jour choisi est due. */
const JOUR_CHOISI = changerObjectif(objectif(), 'prepare', '2026-12-01', { datePrevue: JOUR });

/**
 * Un outil mené au bout (« J'ai terminé ») — le premier geste qui ouvre le choix du compagnon (P18,
 * planche 3) —, ses victoires et son niveau déjà annoncés : il n'allume pas l'annonce.
 */
function outilTermine(obj: EtatObjectif = ARRETE): EtatProgression {
  const p = { ...progressionVide(), outils: { 'outil-respiration': 1 } };
  const ctx = contexteVictoires(obj, JOUR);
  return {
    ...p,
    victoiresAnnoncees: victoiresObtenues(p, ctx).map((v) => v.id),
    dernierNiveauAnnonce: Math.max(1, progressionDe(p, ctx.journeesSansTabac).niveau),
  };
}

/** Une source par carte, qui ne l'allume qu'elle (sur la base `rien`). */
const ALLUMER: Record<IdCarte, Partial<SourcesCarte>> = {
  objectif: { objectif: objectif() },
  reprise: { joursEcart: ['2026-12-11', '2026-12-13', '2026-12-15'] },
  premiersPas: { objectif: ARRETE, premiersPas: { objectif: 'arrete', range: false } },
  suivi: { objectif: JOUR_CHOISI },
  choixCompagnon: { vueCompagnon: { choixAProposer: true }, progression: outilTermine() },
  annonce: { progression: { ...progressionVide(), enviesTraversees: 1 } },
  pointDuJour: { pointDuJour: pointDuJourVide() },
  aLire: { propositions: [PROPOSITION] },
  question: { valeurs: {} },
};

describe('carteDuMoment — l\'ordre de la décision du 2026-12-15', () => {
  it('neuf cartes, dans l\'ordre : objectif, « j\'ai repris », premiers pas, suivi, compagnon, annonce, point du jour, à lire, question', () => {
    expect(ORDRE_CARTES).toEqual([
      'objectif',
      'reprise',
      'premiersPas',
      'suivi',
      'choixCompagnon',
      'annonce',
      'pointDuJour',
      'aLire',
      'question',
    ]);
  });

  it('rien à montrer : aucune carte, « Ensuite » vide', () => {
    expect(carteDuMoment(rien())).toEqual({ carte: null, ensuite: [], revue: false });
  });

  for (const id of ORDRE_CARTES) {
    it(`seule « ${id} » a quelque chose à montrer : elle est la carte, « Ensuite » est vide`, () => {
      expect(carteDuMoment(rien(ALLUMER[id]))).toEqual({ carte: id, ensuite: [], revue: false });
    });
  }

  it('chaque rang passe devant tous les suivants (annonce, point du jour, à lire, question allumés en plus)', () => {
    const suite = { ...ALLUMER.annonce, ...ALLUMER.pointDuJour, ...ALLUMER.aLire, ...ALLUMER.question };
    expect(carteDuMoment(rien({ ...suite, ...ALLUMER.objectif })).carte).toBe('objectif');
    expect(carteDuMoment(rien({ ...suite, ...ALLUMER.premiersPas })).carte).toBe('premiersPas');
    expect(carteDuMoment(rien({ ...suite, ...ALLUMER.suivi })).carte).toBe('suivi');
    expect(carteDuMoment(rien({ ...suite, ...ALLUMER.choixCompagnon })).carte).toBe('choixCompagnon');
    expect(carteDuMoment(rien(suite))).toEqual({
      carte: 'annonce',
      ensuite: ['pointDuJour', 'aLire', 'question'],
      revue: false,
    });
    expect(carteDuMoment(rien({ ...ALLUMER.aLire, ...ALLUMER.question })).carte).toBe('aLire');
  });

  it('l\'annonce passe après la carte de suivi (ce n\'est pas l\'ordre d\'affichage d\'avant)', () => {
    const m = carteDuMoment(rien({ ...ALLUMER.suivi, ...ALLUMER.annonce }));
    expect(m.carte).toBe('suivi');
    expect(m.ensuite).toEqual(['annonce']);
  });

  it('« Où en êtes-vous ? » due : ni premiers pas, ni suivi, ni choix du compagnon, même allumés ; les autres attendent', () => {
    const m = carteDuMoment(
      rien({ objectif: objectif(), premiersPas: { objectif: 'arrete', range: false }, ...ALLUMER.choixCompagnon, ...ALLUMER.annonce }),
    );
    expect(m).toEqual({ carte: 'objectif', ensuite: ['annonce'], revue: false });
  });

  it('le jour choisi pour arrêter passe devant les premiers pas (P23/S9) ; le reste ne bouge pas', () => {
    const prepare = { ...JOUR_CHOISI };
    expect(ordreCartes({ objectif: prepare, jour: JOUR })).toEqual([
      'objectif',
      'reprise',
      'suivi',
      'premiersPas',
      'choixCompagnon',
      'annonce',
      'pointDuJour',
      'aLire',
      'question',
    ]);
    const m = carteDuMoment(
      rien({
        objectif: prepare,
        premiersPas: { objectif: 'prepare', range: false },
        ...ALLUMER.choixCompagnon,
        progression: outilTermine(prepare),
      }),
    );
    expect(m).toEqual({
      carte: 'suivi',
      ensuite: ['premiersPas', 'choixCompagnon'],
      revue: false,
    });
  });

  it('la question de la semaine garde son rang, après les premiers pas ; sans suivi dû, l\'ordre est celui d\'avant', () => {
    const diminue = changerObjectif(objectif(), 'diminue', '2026-12-01', { cigsParJour: 12 });
    const s = rien({ objectif: diminue, premiersPas: { objectif: 'diminue', range: false } });
    expect(ordreCartes(s)).toEqual(ORDRE_CARTES);
    expect(carteDuMoment(s)).toEqual({ carte: 'premiersPas', ensuite: ['suivi'], revue: false });
    expect(ordreCartes(rien({ objectif: ARRETE }))).toEqual(ORDRE_CARTES);
    expect(ordreCartes(rien())).toEqual(ORDRE_CARTES);
    // La veille du jour choisi : pas encore.
    expect(ordreCartes({ objectif: JOUR_CHOISI, jour: '2026-12-14' })).toEqual(ORDRE_CARTES);
  });

  it('premiers pas rangés, ou d\'un autre objectif : rien à montrer', () => {
    expect(carteDuMoment(rien({ objectif: ARRETE, premiersPas: { objectif: 'arrete', range: true } })).carte).toBeNull();
    expect(carteDuMoment(rien({ objectif: ARRETE, premiersPas: { objectif: 'diminue', range: false } })).carte).toBeNull();
  });

  it('un nouveau niveau à annoncer attend sous « Ensuite » ; points masqués, et plus aucune victoire : rien', () => {
    const niveau = { ...progressionVide(), defisFaits: 5, victoiresAnnoncees: ['defis-1', 'defis-3', 'defis-5'] };
    const avant = ALLUMER.objectif;
    expect(carteDuMoment(rien({ ...avant, progression: niveau })).ensuite).toEqual(['annonce']);
    // Points masqués : pas d'annonce de niveau, et ici plus aucune victoire à annoncer.
    expect(carteDuMoment(rien({ ...avant, progression: { ...niveau, afficherPoints: false } })).ensuite).toEqual([]);
  });

  it('point du jour répondu (hors de la visite de la réponse) : rien ; « Très mal » répondu : l\'aide se montre', () => {
    const repondu = { ...pointDuJourVide(), jour: JOUR, humeur: 2, confiance: null };
    expect(carteDuMoment(rien({ pointDuJour: repondu })).carte).toBeNull();
    expect(carteDuMoment(rien({ pointDuJour: { ...repondu, humeur: 0 } })).carte).toBe('pointDuJour');
  });

  it('une question passée reste à poser (la plus anciennement passée) : seule une question répondue s\'éteint', () => {
    const passees = Object.fromEntries(ORDRE_QUESTIONS.map((item) => [item.id, '2026-12-01T10:00:00.000Z']));
    expect(carteDuMoment(rien({ valeurs: {}, questionsPassees: passees })).carte).toBe('question');
  });
});

describe("« J'ai repris » sur l'accueil (P23/S11)", () => {
  const TROIS = ['2026-12-11', '2026-12-13', '2026-12-15'];

  it('due : devant les premiers pas et tout le reste ; une réponse récente la fait taire', () => {
    const s = rien({ ...ALLUMER.premiersPas, ...ALLUMER.aLire, joursEcart: TROIS });
    expect(carteDuMoment(s)).toEqual({ carte: 'reprise', ensuite: ['premiersPas', 'aLire'], revue: false });
    expect(carteDuMoment({ ...s, objectif: noterSilence(ARRETE, 'reprise', '2026-12-09') }).carte).toBe('premiersPas');
    expect(carteDuMoment({ ...s, joursEcart: TROIS.slice(1) }).carte).toBe('premiersPas');
  });

  it('les jours des cigarettes notées après l’arrêt : ni avant, ni le jour même, ni une saisie abîmée', () => {
    const saisie = (dateHeure: unknown) => ({ id: 'x', dateHeure, contexte: '', ressenti: '' }) as CarnetEntry;
    const carnet = ['2026-12-15T08:00', '2026-12-15T21:10', '2026-12-06T00:05', '2026-12-05T23:00', '2026-12-01T10:00', 'hier', 12, undefined].map(saisie);
    expect(joursDEcart(carnet, ARRETE)).toEqual(['2026-12-15', '2026-12-15', '2026-12-06']);
    expect(joursDEcart([null as unknown as CarnetEntry, ...carnet], ARRETE)).toHaveLength(3);
    expect(joursDEcart({} as unknown as CarnetEntry[], ARRETE)).toEqual([]);
    expect(joursDEcart(carnet, { ...ARRETE, objectif: 'diminue' })).toEqual([]);
  });
});

describe('« Mon prochain pas » et le choix du compagnon (P18/S2, planche 3)', () => {
  const PREPARE = changerObjectif(objectif(), 'prepare', '2026-12-01', { datePrevue: '2026-12-28' });
  const PROPOSES = { premiersPas: { objectif: 'prepare' as const, range: false } };

  it('la carte « Mon prochain pas » reste tant qu\'un pas reste à faire ; tous faits, elle part', () => {
    const avecPas = rien({ objectif: PREPARE, ...PROPOSES });
    expect(carteDuMoment(avecPas).carte).toBe('premiersPas');
    const tousFaits = {
      ...SOURCES_PAS_VIDES,
      datePrevue: '2026-12-28',
      outilsTermines: { 'outil-si-alors': 1 },
      raisons: 1,
      craintes: 1,
      touches: ['fait:prepare:comprendre:liste=protocole'],
    };
    expect(carteDuMoment({ ...avecPas, sourcesPas: tousFaits }).carte).toBeNull();
    // La page à lire seulement ouverte (trace d'avant P23) : elle reste à faire.
    const visitee = { ...tousFaits, touches: ['comprendre:liste=protocole'] };
    expect(carteDuMoment({ ...avecPas, sourcesPas: visitee }).carte).toBe('premiersPas');
  });

  it('sans geste, pas de carte du compagnon : ni carte du moment, ni sous « Ensuite »', () => {
    const sansGeste = rien({ vueCompagnon: { choixAProposer: true } });
    expect(premierGesteFait(sansGeste)).toBe(false);
    expect(carteDuMoment(sansGeste)).toEqual({ carte: null, ensuite: [], revue: false });
    // La date choisie en répondant à « Où en êtes-vous ? » n'est pas un geste.
    const dateSeule = rien({ objectif: PREPARE, ...PROPOSES, vueCompagnon: { choixAProposer: true } });
    const avecDate = { ...dateSeule, sourcesPas: { ...SOURCES_PAS_VIDES, datePrevue: '2026-12-28' } };
    expect(pasFaitParUnGeste('prepare', avecDate.sourcesPas)).toBe(false);
    expect(carteDuMoment(avecDate)).toEqual({ carte: 'premiersPas', ensuite: [], revue: false });
  });

  it('après un outil terminé : la carte du compagnon est là', () => {
    const apres = rien({ vueCompagnon: { choixAProposer: true }, progression: outilTermine() });
    expect(carteDuMoment(apres).carte).toBe('choixCompagnon');
  });

  it('après une envie traversée, ou un premier pas fait : aussi', () => {
    const envie = rien({ vueCompagnon: { choixAProposer: true }, progression: { ...progressionVide(), enviesTraversees: 1 } });
    expect(carteDuMoment(envie)).toMatchObject({ carte: 'choixCompagnon', ensuite: ['annonce'] });
    const unPas = rien({
      objectif: PREPARE,
      ...PROPOSES,
      vueCompagnon: { choixAProposer: true },
      sourcesPas: { ...SOURCES_PAS_VIDES, raisons: 2 },
    });
    expect(carteDuMoment(unPas)).toMatchObject({ carte: 'premiersPas', ensuite: ['choixCompagnon'] });
  });
});

describe('« Plus tard » touché aujourd\'hui (P23/S9)', () => {
  const PLUS_TARD = objectif({ silences: { carteObjectif: JOUR } });

  it('les pas de « je n\'y suis pas encore », sans aucun premier pas enregistré ; tous faits, plus rien', () => {
    expect(carteDuMoment(rien({ objectif: PLUS_TARD }))).toEqual({ carte: 'premiersPas', ensuite: [], revue: false });
    const faits = { ...SOURCES_PAS_VIDES, raisons: 1, craintes: 1, dossiersLus: ['pourquoi-si-dur'] };
    expect(carteDuMoment(rien({ objectif: PLUS_TARD, sourcesPas: faits })).carte).toBeNull();
  });

  it('ne vaut que ce jour-là, et sans objectif : le lendemain, la question seule', () => {
    expect(plusTardAujourdhui(PLUS_TARD, JOUR)).toBe(true);
    expect(plusTardAujourdhui(objectif(), JOUR)).toBe(false);
    expect(plusTardAujourdhui({ ...ARRETE, silences: { carteObjectif: JOUR } }, JOUR)).toBe(false);
    expect(plusTardAujourdhui(PLUS_TARD, '2026-12-16')).toBe(false);
    const lendemain = carteDuMoment(rien({ objectif: PLUS_TARD, jour: '2026-12-16' }));
    expect(lendemain.carte).toBe('objectif');
    expect(lendemain.ensuite).not.toContain('premiersPas');
  });
});

describe("« Je n'y suis pas encore » : la carte des quatorze jours, après la carte du moment (P18/S1)", () => {
  /** Choisie le 1er décembre : la carte revient le 15 (quatorze jours), pas le 14. */
  const REFLEXION = changerObjectif(objectif(), 'reflexion', '2026-12-01');

  it('jamais la carte du moment, jamais sous « Ensuite » : un champ à part, qui ne bloque rien', () => {
    const m = carteDuMoment(
      rien({
        objectif: REFLEXION,
        premiersPas: { objectif: 'reflexion', range: false },
        ...ALLUMER.choixCompagnon,
        ...ALLUMER.annonce,
      }),
    );
    expect(m).toEqual({
      carte: 'premiersPas',
      ensuite: ['choixCompagnon', 'annonce'],
      revue: true,
    });
    // Seule, sans rien d'autre à montrer : aucune carte du moment, la revue quand même.
    expect(carteDuMoment(rien({ objectif: REFLEXION }))).toEqual({ carte: null, ensuite: [], revue: true });
  });

  it('due à J+14, pas à J+13 ; ni suivi, ni « Où en êtes-vous ? » à sa place', () => {
    expect(carteDuMoment(rien({ objectif: REFLEXION, jour: '2026-12-14' })).revue).toBe(false);
    expect(carteDuMoment(rien({ objectif: REFLEXION, jour: '2026-12-15' })).revue).toBe(true);
    expect(carteDuMoment(rien({ objectif: REFLEXION, jour: '2026-12-15' })).carte).toBeNull();
  });

  it('les trois autres objectifs, et sans objectif : jamais de revue', () => {
    expect(carteDuMoment(rien({ objectif: ARRETE })).revue).toBe(false);
    expect(carteDuMoment(rien({ objectif: JOUR_CHOISI })).revue).toBe(false);
    expect(carteDuMoment(rien(ALLUMER.objectif)).revue).toBe(false);
  });
});

describe('resteAFaire — la suite du jour se vide au fil de la visite (P22/S7)', () => {
  const TROIS = { ...ALLUMER.annonce, ...ALLUMER.pointDuJour, ...ALLUMER.aLire, ...ALLUMER.question };
  const repondu = (humeur: number) => ({ ...pointDuJourVide(), jour: JOUR, humeur, confiance: null });

  it('zéro, un, trois éléments : rien n\'est fait, la suite est entière', () => {
    for (const [patch, attendu] of [
      [ALLUMER.pointDuJour, []],
      [{ ...ALLUMER.pointDuJour, ...ALLUMER.question }, ['question']],
      [TROIS, ['pointDuJour', 'aLire', 'question']],
    ] as [Partial<SourcesCarte>, IdCarte[]][]) {
      const s = rien(patch);
      const { ensuite } = carteDuMoment(s);
      expect(ensuite).toEqual(attendu);
      expect(resteAFaire(ensuite, s)).toEqual(attendu);
    }
  });

  it('point du jour répondu, ou passé : il quitte la suite, l\'ordre des autres ne bouge pas', () => {
    const { ensuite } = carteDuMoment(rien(TROIS));
    expect(resteAFaire(ensuite, rien({ ...TROIS, pointDuJour: repondu(2) }))).toEqual(['aLire', 'question']);
    expect(resteAFaire(ensuite, rien({ ...TROIS, pointDuJour: { ...pointDuJourVide(), jour: JOUR, passe: true } }))).toEqual([
      'aLire',
      'question',
    ]);
  });

  it('« Très mal » répondu : le point du jour reste dans la suite, à sa place, pour montrer l\'aide', () => {
    const { ensuite } = carteDuMoment(rien(TROIS));
    expect(resteAFaire(ensuite, rien({ ...TROIS, pointDuJour: repondu(0) }))).toEqual(['pointDuJour', 'aLire', 'question']);
  });

  it('une question répondue ou passée aujourd\'hui : elle part, et aucune autre ne prend sa place avant demain', () => {
    const { ensuite } = carteDuMoment(rien(TROIS));
    expect(resteAFaire(ensuite, rien({ ...TROIS, questionFaite: true }))).toEqual(['pointDuJour', 'aLire']);
    expect(carteDuMoment(rien({ ...ALLUMER.question, questionFaite: true })).carte).toBeNull();
  });

  it('rien ne s\'ajoute pendant la visite : une victoire gagnée en répondant attend la visite suivante', () => {
    const { ensuite } = carteDuMoment(rien({ ...ALLUMER.objectif, ...ALLUMER.pointDuJour, ...ALLUMER.question }));
    expect(ensuite).toEqual(['pointDuJour', 'question']);
    const apres = rien({ ...ALLUMER.objectif, ...ALLUMER.annonce, ...ALLUMER.question });
    expect(resteAFaire(ensuite, apres)).toEqual(['question']);
  });

  it('tout est fait : la suite est vide', () => {
    expect(resteAFaire(carteDuMoment(rien(TROIS)).ensuite, rien())).toEqual([]);
  });
});

describe('questionFaiteLe — une question par jour, lue des dates déjà enregistrées', () => {
  const midi = new Date(2026, 11, 15, 12, 0).toISOString();

  it('répondue ou passée ce jour-là : oui ; la veille, ou jamais : non', () => {
    expect(questionFaiteLe({ reponses: { 'cds-1': { valeur: 50, date: midi } }, questionsPassees: {} }, JOUR)).toBe(true);
    expect(questionFaiteLe({ reponses: {}, questionsPassees: { 'cds-1': midi } }, JOUR)).toBe(true);
    expect(questionFaiteLe({ reponses: { 'cds-1': { valeur: 50, date: midi } }, questionsPassees: { 'horn-a': midi } }, '2026-12-16')).toBe(false);
    expect(questionFaiteLe({ reponses: {}, questionsPassees: {} }, JOUR)).toBe(false);
  });

  it('une date abîmée ne compte pas', () => {
    expect(questionFaiteLe({ reponses: {}, questionsPassees: { 'cds-1': 'hier' } }, JOUR)).toBe(false);
  });
});
