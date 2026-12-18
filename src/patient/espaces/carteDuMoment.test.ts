/**
 * La carte du moment d'Aujourd'hui (P16/S1) : l'ordre des huit cartes, la première qui a quelque
 * chose à montrer, les suivantes sous « Ensuite » avec leurs noms courts. Fonction pure : chaque cas
 * part d'un état où aucune carte n'a rien à montrer, puis en allume une ou plusieurs.
 */
import { describe, expect, it } from 'vitest';
import { FICHES } from '../compagnon/fiches';
import type { Proposition } from '../compagnon/regles';
import { changerObjectif, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import { etatVide as pointDuJourVide } from '../pointDuJour/etatPointDuJour';
import { pasFaitParUnGeste, SOURCES_PAS_VIDES } from '../ouverture/premiersPas';
import { etatVide as progressionVide, type EtatProgression } from '../progression/gestes';
import { progression as progressionDe } from '../progression/points';
import { contexteVictoires } from '../progression/useProgression';
import { victoiresObtenues } from '../progression/victoires';
import { ORDRE_QUESTIONS } from '../tests/moteur';
import { carteDuMoment, ORDRE_CARTES, premierGesteFait, sousLigne, type IdCarte, type SourcesCarte } from './carteDuMoment';

const JOUR = '2026-12-15';
const FICHE = FICHES[0];
const PROPOSITION: Proposition = { type: 'fiche', id: FICHE.id, fiche: FICHE };
/** Toutes les questions des tests répondues (0 est admis par tous les modes) : plus de question. */
const TOUT_REPONDU = Object.fromEntries(ORDRE_QUESTIONS.map((item) => [item.id, 0]));

function objectif(patch: Partial<EtatObjectif> = {}): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {}, ...patch };
}

/** Sans objectif, carte passée aujourd'hui, et rien d'autre : aucune carte n'a rien à montrer. */
function rien(patch: Partial<SourcesCarte> = {}): SourcesCarte {
  const obj = patch.objectif ?? objectif({ silences: { carteObjectif: JOUR } });
  return {
    objectif: obj,
    jour: JOUR,
    premiersPas: null,
    sourcesPas: SOURCES_PAS_VIDES,
    vueCompagnon: { choixAProposer: false },
    progression: progressionVide(),
    contexteVictoires: contexteVictoires(obj, JOUR),
    pointDuJour: { ...pointDuJourVide(), jour: JOUR, passe: true },
    propositions: [],
    valeurs: TOUT_REPONDU,
    questionsPassees: {},
    ...patch,
  };
}

/** Un objectif choisi (« j'ai arrêté », depuis dix jours) : aucune carte de suivi n'est due. */
const ARRETE = changerObjectif(objectif(), 'arrete', '2026-12-05', { dateArret: '2026-12-05' });
/** « Je prépare », date prévue aujourd'hui : la carte du jour choisi est due. */
const JOUR_CHOISI = changerObjectif(objectif(), 'prepare', '2026-12-01', { datePrevue: JOUR });

/**
 * Un outil mené au bout (« J'ai terminé ») — le premier geste qui ouvre le choix du compagnon (P18,
 * planche 3) —, ses victoires et son niveau déjà annoncés : il n'allume pas l'annonce.
 */
function outilTermine(obj: EtatObjectif = objectif({ silences: { carteObjectif: JOUR } })): EtatProgression {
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
  premiersPas: { objectif: ARRETE, premiersPas: { objectif: 'arrete', range: false } },
  suivi: { objectif: JOUR_CHOISI },
  choixCompagnon: { vueCompagnon: { choixAProposer: true }, progression: outilTermine() },
  annonce: { progression: { ...progressionVide(), enviesTraversees: 1 } },
  pointDuJour: { pointDuJour: pointDuJourVide() },
  aLire: { propositions: [PROPOSITION] },
  question: { valeurs: {} },
};

describe('carteDuMoment — l\'ordre de la décision du 2026-12-15', () => {
  it('huit cartes, dans l\'ordre : objectif, premiers pas, suivi, compagnon, annonce, point du jour, à lire, question', () => {
    expect(ORDRE_CARTES).toEqual([
      'objectif',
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
    expect(carteDuMoment(rien())).toEqual({ carte: null, ensuite: [], noms: [], revue: false });
  });

  for (const id of ORDRE_CARTES) {
    it(`seule « ${id} » a quelque chose à montrer : elle est la carte, « Ensuite » est vide`, () => {
      expect(carteDuMoment(rien(ALLUMER[id]))).toEqual({ carte: id, ensuite: [], noms: [], revue: false });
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
      noms: ['le point du jour', "à lire aujourd'hui", 'une question'],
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
    expect(m).toEqual({ carte: 'objectif', ensuite: ['annonce'], noms: ['une victoire'], revue: false });
  });

  it('premiers pas et suivi ensemble : premiers pas d\'abord, le suivi sous « Ensuite »', () => {
    const prepare = { ...JOUR_CHOISI };
    const m = carteDuMoment(
      rien({
        objectif: prepare,
        premiersPas: { objectif: 'prepare', range: false },
        ...ALLUMER.choixCompagnon,
        progression: outilTermine(prepare),
      }),
    );
    expect(m).toEqual({
      carte: 'premiersPas',
      ensuite: ['suivi', 'choixCompagnon'],
      noms: ['le suivi de votre objectif', 'choisir un compagnon'],
      revue: false,
    });
  });

  it('premiers pas rangés, ou d\'un autre objectif : rien à montrer', () => {
    expect(carteDuMoment(rien({ objectif: ARRETE, premiersPas: { objectif: 'arrete', range: true } })).carte).toBeNull();
    expect(carteDuMoment(rien({ objectif: ARRETE, premiersPas: { objectif: 'diminue', range: false } })).carte).toBeNull();
  });

  it('le nom de l\'annonce dit ce qu\'elle annonce : un nouveau niveau (points affichés), sinon une victoire', () => {
    const niveau = { ...progressionVide(), defisFaits: 5, victoiresAnnoncees: ['defis-1', 'defis-3', 'defis-5'] };
    const avant = ALLUMER.objectif;
    expect(carteDuMoment(rien({ ...avant, progression: niveau })).noms).toEqual(['un nouveau niveau']);
    // Points masqués : pas d'annonce de niveau, et ici plus aucune victoire à annoncer.
    expect(carteDuMoment(rien({ ...avant, progression: { ...niveau, afficherPoints: false } })).ensuite).toEqual([]);
    expect(carteDuMoment(rien({ ...avant, ...ALLUMER.annonce })).noms).toEqual(['une victoire']);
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
      touches: ['comprendre:liste=protocole'],
    };
    expect(carteDuMoment({ ...avecPas, sourcesPas: tousFaits }).carte).toBeNull();
  });

  it('sans geste, pas de carte du compagnon : ni carte du moment, ni sous « Ensuite »', () => {
    const sansGeste = rien({ vueCompagnon: { choixAProposer: true } });
    expect(premierGesteFait(sansGeste)).toBe(false);
    expect(carteDuMoment(sansGeste)).toEqual({ carte: null, ensuite: [], noms: [], revue: false });
    // La date choisie en répondant à « Où en êtes-vous ? » n'est pas un geste.
    const dateSeule = rien({ objectif: PREPARE, ...PROPOSES, vueCompagnon: { choixAProposer: true } });
    const avecDate = { ...dateSeule, sourcesPas: { ...SOURCES_PAS_VIDES, datePrevue: '2026-12-28' } };
    expect(pasFaitParUnGeste('prepare', avecDate.sourcesPas)).toBe(false);
    expect(carteDuMoment(avecDate)).toEqual({ carte: 'premiersPas', ensuite: [], noms: [], revue: false });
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
      noms: ['choisir un compagnon', 'une victoire'],
      revue: true,
    });
    // Seule, sans rien d'autre à montrer : aucune carte du moment, la revue quand même.
    expect(carteDuMoment(rien({ objectif: REFLEXION }))).toEqual({ carte: null, ensuite: [], noms: [], revue: true });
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

describe('sousLigne — les noms courts d\'« Ensuite »', () => {
  it('séparés d\'un point médian, le premier en capitale (la maquette : « Une victoire · le point du jour · une question »)', () => {
    expect(sousLigne(['une victoire', 'le point du jour', 'une question'])).toBe('Une victoire · le point du jour · une question');
    expect(sousLigne(["à lire aujourd'hui"])).toBe("À lire aujourd'hui");
  });
});
