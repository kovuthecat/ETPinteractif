/**
 * Rendu d'Aujourd'hui (P16/S1) avec un stockage simulé et la date fixée au mardi 15 décembre 2026 :
 * pour chaque rang de l'ordre, la carte choisie est rendue et affiche quelque chose ; la ligne
 * « Noter une cigarette » est là, « J'ai une envie de fumer » n'y est plus ; la carte ne change pas
 * pendant la visite. Ce qui se joue pendant une visite (P23/S9) est monté pour de vrai (`monter`).
 * L'ordre lui-même (fonction pure) est prouvé par `carteDuMoment.test.ts`.
 */
import { act, createElement, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { ACCUSE_NOTE, NOTE_NON_GARDEE } from '../carnet/NoterCigarette';
import { ECART_ACCUSE, ECART_SUITE, ECART_SUITE_COURTE, OUVRIR_PLAN_DE_SECOURS } from '../compagnon/regles';
import { CLE_CRAINTES } from '../craintes/craintes';
import { CLE_DOSSIERS } from '../dossiers/etat';
import { effacerDonneesPatient } from '../lib/storage';
import { CLE_JOUR_J, ENCOURAGEMENT, GESTES_PREMIER_JOUR, TITRE_PREMIER_JOUR } from '../jourJ/etatJourJ';
import { CLE_COMPAGNON, etatCompagnonVide } from '../monCompagnon/etat';
import { QUESTION_HUMEUR, HUMEURS } from '../pointDuJour/etatPointDuJour';
import { TITRE_CARTE_COMPAGNON } from '../monCompagnon/CarteChoixCompagnon';
import { changerObjectif, CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import {
  C_EST_NOTE,
  CHANGER_D_OBJECTIF,
  CHOISIR_MON_OBJECTIF,
  J_AI_REPRIS,
  JE_CHOISIS_UNE_NOUVELLE_DATE,
  JE_CONTINUE_MON_ARRET,
  JE_NE_SAIS_PAS_ENCORE,
  PHRASE_PLUS_TARD,
  PHRASE_REPRISE_A_LA_MAIN,
  PHRASE_REPRISE_PROPOSEE,
  PLUS_TARD,
  RENVOI_DIMINUE,
  REPERE_REFLEXION,
} from '../objectif/textes';
import { J_ARRETE_AUJOURD_HUI, JE_DIMINUE_POUR_L_INSTANT, JOUR_CHOISI, PAS_MAINTENANT } from '../objectif/textesCartesSuivi';
import { J_AI_TERMINE, NOTER_CETTE_CIGARETTE } from '../envie/textes';
import { CLE_PREMIERS_PAS, lireSourcesPas } from '../ouverture/etat';
import { LignePremiersPas } from '../ouverture/CartePremiersPas';
import {
  ACCUSE_RANGE,
  C_EST_FAIT,
  pasFait,
  PREMIERS_PAS,
  RANGER,
  TITRE_CARTE_PREMIERS_PAS,
  titreCartePremiersPas,
  VOIR_TOUS_MES_PREMIERS_PAS,
} from '../ouverture/premiersPas';
import { terminerPlusTard } from '../ouverture/Presentation';
import { CLE_POINT_DU_JOUR, lirePointDuJour, repondreEtGarder } from '../pointDuJour/etatPointDuJour';
import { CLE_PROGRESSION, etatVide as progressionVide } from '../progression/gestes';
import { progression as progressionDe } from '../progression/points';
import { contexteVictoires } from '../progression/useProgression';
import { NOUVELLE_VICTOIRE, victoiresObtenues } from '../progression/victoires';
import { CLE_MOTIVATIONS } from '../motivations/motivations';
import { questionAPoser } from '../questions/QuestionRepartie';
import PatientApp from '../PatientApp';
import PatientSituations from '../situations/PatientSituations';
import { itemsDuTest } from '../tests/banque';
import { CLE_QUESTIONS_PASSEES, CLE_REPONSES } from '../tests/reponses';
import Aujourdhui, { dateDuJour, ENSUITE, VOIR_LE_RESTE } from './Aujourdhui';
import sourceAccueil from './Aujourdhui.tsx?raw';
import type { IdCarte } from './carteDuMoment';

const JOUR = '2026-12-15';
const rien = () => {};

let stockage: Map<string, string>;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 15, 10, 0));
  stockage = new Map();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => stockage.get(k) ?? null,
    setItem: (k: string, v: string) => void stockage.set(k, v),
    removeItem: (k: string) => void stockage.delete(k),
    key: (i: number) => [...stockage.keys()][i] ?? null,
    get length() {
      return stockage.size;
    },
  };
});

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function objectif(patch: Partial<EtatObjectif> = {}): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {}, ...patch };
}

const ARRETE = changerObjectif(objectif(), 'arrete', '2026-12-05', { dateArret: '2026-12-05' });
const PREPARE_JOUR_CHOISI = changerObjectif(objectif(), 'prepare', '2026-11-25', { datePrevue: JOUR });

function poser(cle: string, valeur: unknown): void {
  stockage.set(cle, JSON.stringify(valeur));
}

/**
 * Un stockage où les cartes de rang 1 à 6 n'ont rien à montrer : « j'ai arrêté » depuis dix jours,
 * sans premiers pas proposés ; « Choisir un compagnon » remis à plus tard ; aucune annonce ; point du jour passé.
 * Les réponses (le profil de `Compagnon.test.ts`) donnent « À lire aujourd'hui » (rang 7) et
 * laissent des questions (rang 8).
 */
function baseRang7(): void {
  poser(CLE_OBJECTIF, ARRETE);
  poser(CLE_COMPAGNON, { ...etatCompagnonVide(), plusTard: true });
  poser(CLE_PROGRESSION, progressionVide());
  poser(CLE_POINT_DU_JOUR, { jour: JOUR, humeur: null, confiance: null, passe: true });
  const reponses = { 'cds-3': 10, 'horn-f': 0, 'horn-l': 0, 'horn-r': 0 };
  poser(CLE_REPONSES, Object.fromEntries(Object.entries(reponses).map(([id, valeur]) => [id, { valeur, date: '2026-12-01T10:00:00.000Z' }])));
  poser(CLE_MOTIVATIONS, { raisons: [], confiance: 2 });
}

/**
 * Un outil mené au bout, ses victoires et son niveau déjà annoncés : le premier geste qui ouvre le
 * choix du compagnon (P18/S2), sans allumer l'annonce.
 */
function outilTermine() {
  const p = { ...progressionVide(), outils: { 'outil-respiration': 1 } };
  const ctx = contexteVictoires(ARRETE, JOUR);
  return {
    ...p,
    victoiresAnnoncees: victoiresObtenues(p, ctx).map((v) => v.id),
    dernierNiveauAnnonce: Math.max(1, progressionDe(p, 0).niveau),
  };
}

/** Des cigarettes notées trois jours différents, le premier huit jours après l'arrêt de `ARRETE`. */
const TROIS_JOURS = ['2026-12-15T08:00', '2026-12-14T21:00', '2026-12-14T09:00', '2026-12-13T20:00'].map((dateHeure, i) => ({
  id: `c${i}`,
  dateHeure,
  contexte: '',
  ressenti: '',
}));

/** Pour chaque rang : le stockage qui le met en tête (sur la base de rang 7), et ce que sa carte affiche. */
const RANGS: Record<IdCarte, { preparer: () => void; affiche: string }> = {
  objectif: { preparer: () => poser(CLE_OBJECTIF, objectif()), affiche: 'Où en êtes-vous ?' },
  reprise: { preparer: () => poser(CLE_CARNET, TROIS_JOURS), affiche: PHRASE_REPRISE_PROPOSEE },
  premiersPas: {
    preparer: () => {
      poser(CLE_OBJECTIF, ARRETE);
      poser(CLE_PREMIERS_PAS, { objectif: 'arrete', range: false });
    },
    affiche: TITRE_CARTE_PREMIERS_PAS,
  },
  suivi: { preparer: () => poser(CLE_OBJECTIF, PREPARE_JOUR_CHOISI), affiche: JOUR_CHOISI },
  choixCompagnon: {
    // Pas de choix fait, et un premier geste (P18/S2 : rien avant).
    preparer: () => {
      stockage.delete(CLE_COMPAGNON);
      poser(CLE_PROGRESSION, outilTermine());
    },
    affiche: TITRE_CARTE_COMPAGNON,
  },
  annonce: {
    preparer: () => poser(CLE_PROGRESSION, { ...progressionVide(), enviesTraversees: 1 }),
    affiche: `aria-label="${NOUVELLE_VICTOIRE}"`,
  },
  pointDuJour: { preparer: () => stockage.delete(CLE_POINT_DU_JOUR), affiche: 'id="point-du-jour-titre"' },
  aLire: { preparer: () => {}, affiche: 'aria-labelledby="compagnon-titre"' },
  question: {
    // Ni réponse ni motivations : « À lire aujourd'hui » n'a rien à proposer, toutes les questions restent.
    preparer: () => {
      stockage.delete(CLE_REPONSES);
      stockage.delete(CLE_MOTIVATIONS);
    },
    affiche: 'id="question-repartie-titre"',
  },
};

function accueil(): string {
  return renderToStaticMarkup(
    createElement(Aujourdhui, {
      onNoter: rien,
      onOuvrirFiche: rien,
      onOuvrirOutil: rien,
      onOuvrirDossier: rien,
      onOuvrirParcours: rien,
      onOuvrirMonObjectif: rien,
      onOuvrirVictoires: rien,
    }),
  );
}

/** Texte visible d'un rendu (balises retirées, apostrophes rendues). */
function texte(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
}

/** La carte du moment marquée dans le rendu (`data-carte`), ou `null`. */
function carteRendue(html: string): string | null {
  return html.match(/data-carte="([^"]+)"/)?.[1] ?? null;
}

/** Les cartes de la suite présentes dans la page (`data-suite`), dans l'ordre. */
function cartesDeLaSuite(html: string): string[] {
  return [...html.matchAll(/data-suite="([^"]+)"/g)].map((m) => m[1]);
}

// ---------------------------------------------------------------------------------------
// Un écran monté pour de vrai (P23/S9) : effets, abonnements et gestes, dans la même visite
// ---------------------------------------------------------------------------------------

/**
 * Le strict nécessaire de DOM pour que `react-dom/client` monte un écran sous Node, sans dépendance
 * ajoutée : un arbre de nœuds, le focus, et `querySelector(All)` sur un attribut. Un geste appelle le
 * gestionnaire que React a posé sur l'élément.
 */
class Noeud {
  static actif: Noeud | null = null;
  enfants: Noeud[] = [];
  parentNode: Noeud | null = null;
  attributs = new Map<string, string>();
  style: Record<string, unknown> = { setProperty() {} };
  namespaceURI = 'http://www.w3.org/1999/xhtml';
  nodeType: number;
  nodeName: string;
  nodeValue: string;
  constructor(nodeType: number, nodeName: string, nodeValue = '') {
    this.nodeType = nodeType;
    this.nodeName = nodeName;
    this.nodeValue = nodeValue;
  }
  get tagName() { return this.nodeName; }
  get ownerDocument(): Noeud { return (globalThis as unknown as { document: Noeud }).document; }
  get firstChild(): Noeud | null { return this.enfants[0] ?? null; }
  get lastChild(): Noeud | null { return this.enfants.at(-1) ?? null; }
  get nextSibling(): Noeud | null {
    const freres = this.parentNode?.enfants ?? [];
    return freres[freres.indexOf(this) + 1] ?? null;
  }
  get textContent(): string { return this.nodeType === 3 ? this.nodeValue : this.enfants.map((e) => e.textContent).join(' '); }
  set textContent(t: string) { this.enfants = []; if (t !== '') this.appendChild(new Noeud(3, '#text', t)); }
  insertBefore(n: Noeud, avant: Noeud | null) {
    n.parentNode?.removeChild(n);
    this.enfants.splice(avant === null ? this.enfants.length : this.enfants.indexOf(avant), 0, n);
    n.parentNode = this;
    return n;
  }
  appendChild(n: Noeud) { return this.insertBefore(n, null); }
  removeChild(n: Noeud) {
    this.enfants = this.enfants.filter((e) => e !== n);
    n.parentNode = null;
    if (Noeud.actif !== null && n.contains(Noeud.actif)) Noeud.actif = null;
    return n;
  }
  contains(n: Noeud | null): boolean { return n !== null && (n === this || this.contains(n.parentNode)); }
  setAttribute(k: string, v: unknown) { this.attributs.set(k, String(v)); }
  getAttribute(k: string) { return this.attributs.get(k) ?? null; }
  hasAttribute(k: string) { return this.attributs.has(k); }
  removeAttribute(k: string) { this.attributs.delete(k); }
  addEventListener() {}
  removeEventListener() {}
  focus() { Noeud.actif = this; }
  scrollIntoView() {}
  getBoundingClientRect() { return { top: 0 }; }
  tous(): Noeud[] { return this.enfants.flatMap((e) => [e, ...e.tous()]); }
  querySelectorAll(selecteur: string): Noeud[] {
    const m = selecteur.match(/^\[([\w-]+)(?:="([^"]*)")?\]$/);
    if (m === null) throw new Error(`sélecteur non pris en charge : ${selecteur}`);
    return this.tous().filter((n) => n.attributs.has(m[1]) && (m[2] === undefined || n.attributs.get(m[1]) === m[2]));
  }
  querySelector(selecteur: string) { return this.querySelectorAll(selecteur)[0] ?? null; }
}

let demonter: (() => void) | null = null;

/** Monte un écran ; `quitter` le démonte (la visite est finie). `fenetre` : ce que `window` a de plus. */
function monter(element: ReactElement, fenetre: Record<string, unknown> = {}) {
  demonter?.();
  const g = globalThis as unknown as Record<string, unknown>;
  const doc = new Noeud(9, '#document');
  const corps = new Noeud(1, 'BODY');
  Object.assign(doc, {
    createElement: (n: string) => new Noeud(1, n.toUpperCase()),
    createElementNS: (_: string, n: string) => new Noeud(1, n),
    createTextNode: (t: string) => new Noeud(3, '#text', t),
    documentElement: corps,
    body: corps,
  });
  Object.defineProperty(doc, 'activeElement', { get: () => Noeud.actif ?? corps });
  g.document = doc;
  g.window = { document: doc, HTMLIFrameElement: class {}, addEventListener() {}, removeEventListener() {}, scrollTo() {}, ...fenetre };
  Object.assign(doc, { defaultView: g.window });
  g.IS_REACT_ACT_ENVIRONMENT = true;
  Noeud.actif = null;
  const racine = createRoot(corps as unknown as Element);
  act(() => racine.render(element));
  const quitter = () => {
    act(() => racine.unmount());
    delete g.document;
    delete g.window;
    demonter = null;
  };
  demonter = quitter;
  const dit = () => corps.textContent.replace(/\s+/g, ' ');
  const props = (n: Noeud) =>
    (n as unknown as Record<string, Record<string, ((e: unknown) => void) | undefined>>)[
      Object.keys(n).find((k) => k.startsWith('__reactProps$'))!
    ];
  const boutonsDits = (libelle: string) =>
    corps.tous().filter((n) => n.nodeName === 'BUTTON' && n.textContent.replace(/\s+/g, ' ').trim() === libelle);
  const cases = () => corps.tous().filter((n) => n.nodeName === 'INPUT' && (props(n).type as unknown) === 'checkbox');
  return {
    corps,
    dit,
    quitter,
    /** Combien de boutons portent exactement ce libellé. */
    boutons: (libelle: string) => boutonsDits(libelle).length,
    toucher(libelle: string, rang = 0) {
      const bouton = boutonsDits(libelle)[rang];
      if (bouton === undefined) throw new Error(`pas de bouton « ${libelle} » : ${dit()}`);
      act(() => {
        bouton.focus();
        props(bouton).onClick!({});
      });
    },
    /** Valide le formulaire de l'écran (« Ajouter »). */
    envoyer: () => act(() => props(corps.tous().find((n) => n.nodeName === 'FORM')!).onSubmit!({ preventDefault() {} })),
    /** Écrit dans le premier champ de ce type (« date », « text »). */
    remplir(type: string, valeur: string) {
      const champ = corps.tous().find((n) => n.nodeName === 'INPUT' && (props(n).type as unknown) === type)!;
      act(() => props(champ).onChange!({ target: { value: valeur } }));
    },
    cocher: (rang: number) => act(() => props(cases()[rang]).onChange!({})),
    cochees: () => cases().map((n) => props(n).checked as unknown as boolean),
    /** Le texte de l'élément qui a le focus ; `null` : aucun. */
    focus: () => Noeud.actif?.textContent ?? null,
  };
}

afterEach(() => demonter?.());

/** L'accueil monté, avec ses ouvertures notées dans `ouvertures`. */
function visite(props: Partial<Parameters<typeof Aujourdhui>[0]> = {}) {
  const ouvertures: unknown[] = [];
  const noter = (nom: string) => (x?: unknown) => void ouvertures.push([nom, x]);
  const ecran = monter(
    createElement(Aujourdhui, {
      onNoter: rien,
      onOuvrirFiche: rien,
      onOuvrirOutil: noter('outil'),
      onOuvrirDossier: noter('dossier'),
      onOuvrirParcours: rien,
      onOuvrirComprendre: noter('comprendre'),
      onOuvrirModule: noter('module'),
      onOuvrirMonObjectif: noter('objectif'),
      ...props,
    }),
  );
  return { ...ecran, ouvertures };
}

/** Un outil ouvert depuis Mes outils. */
function ouvrirOutil(outil: string) {
  return monter(
    createElement(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
      outil,
      onOpenOutil: rien,
      onCloseOutil: rien,
      onOtherSituation: rien,
      onOpenMotivations: rien,
    } as Parameters<typeof PatientSituations>[0]),
  );
}

describe("Aujourd'hui — le jour de l'arrêt (P23/S9)", () => {
  /** « Je prépare », date du jour, premiers pas proposés : le cas qui enterrait le bouton. */
  function jourJ(): void {
    baseRang7();
    poser(CLE_OBJECTIF, PREPARE_JOUR_CHOISI);
    poser(CLE_PREMIERS_PAS, { objectif: 'prepare', range: false });
  }

  it("« J'arrête aujourd'hui » est la première carte ; « Mon prochain pas » vient dans la suite ; pas encore de premier jour", () => {
    jourJ();
    const html = accueil();
    expect(carteRendue(html)).toBe('suivi');
    expect(cartesDeLaSuite(html)).toEqual(['premiersPas']);
    expect(texte(html).indexOf(J_ARRETE_AUJOURD_HUI)).toBeLessThan(texte(html).indexOf(TITRE_CARTE_PREMIERS_PAS));
    expect(texte(html)).not.toContain(TITRE_PREMIER_JOUR);
  });

  it('touché : « Mon premier jour » apparaît dans la même visite, sous le repère, et son titre a le focus', () => {
    jourJ();
    const v = visite();
    v.toucher(J_ARRETE_AUJOURD_HUI);
    const t = v.dit();
    expect(t).not.toContain(JOUR_CHOISI);
    expect(t).toContain(`${TITRE_PREMIER_JOUR} ${ENCOURAGEMENT} ${GESTES_PREMIER_JOUR.join(' ')}`);
    expect(t.indexOf("J'ai arrêté")).toBeLessThan(t.indexOf(TITRE_PREMIER_JOUR));
    expect(t.indexOf(TITRE_PREMIER_JOUR)).toBeLessThan(t.indexOf('Noter une cigarette'));
    expect(v.focus()).toBe(TITRE_PREMIER_JOUR);
  });

  it('les gestes cochés sont gardés à la visite suivante, sans rien compter ; vides après « Tout effacer »', () => {
    jourJ();
    const v = visite();
    v.toucher(J_ARRETE_AUJOURD_HUI);
    const compte = stockage.get(CLE_PROGRESSION);
    v.cocher(0);
    v.cocher(3);
    v.cocher(0);
    v.cocher(2);
    expect(v.cochees()).toEqual([false, false, true, true]);
    expect(stockage.get(CLE_PROGRESSION)).toBe(compte);
    v.quitter();
    const retour = visite();
    expect(retour.cochees()).toEqual([false, false, true, true]);
    // Une visite de plus ne vole pas le focus.
    expect(retour.focus()).toBeNull();
    act(() => effacerDonneesPatient());
    expect(stockage.has(CLE_JOUR_J)).toBe(false);
    expect(retour.dit()).not.toContain(TITRE_PREMIER_JOUR);
  });

  it('le lendemain, ou pour un arrêt plus ancien : la carte est absente', () => {
    jourJ();
    visite().toucher(J_ARRETE_AUJOURD_HUI);
    expect(texte(accueil())).toContain(TITRE_PREMIER_JOUR);
    vi.setSystemTime(new Date(2026, 11, 16, 8, 0));
    expect(texte(accueil())).not.toContain(TITRE_PREMIER_JOUR);
  });

  it('« Ne plus afficher ici » depuis la suite : la carte part, l\'accusé se dit', () => {
    jourJ();
    const v = visite();
    v.toucher(RANGER);
    expect(v.dit()).not.toContain(TITRE_CARTE_PREMIERS_PAS);
    expect(v.dit()).toContain(ACCUSE_RANGE);
  });
});

describe("Aujourd'hui — « Plus tard » mène à un accueil pour qui hésite (P23/S9)", () => {
  const TITRE_REFLEXION = titreCartePremiersPas('reflexion');
  const TROIS_PAS = ['Ce qui compte pour moi', "Ce qui m'inquiète", 'Comprendre ma dépendance'];

  /** Ni objectif, ni premiers pas enregistrés : « Plus tard » n'est pas une réponse. */
  function rienDEcrit(): void {
    expect(JSON.parse(stockage.get(CLE_OBJECTIF)!).objectif).toBeNull();
    expect(stockage.has(CLE_PREMIERS_PAS)).toBe(false);
  }

  /** Le repère sans son libellé, puis les trois pas, sans « Ne plus afficher ici » ni la question. */
  function accueilDeQuiHesite(t: string): void {
    expect(t).toContain(`${REPERE_REFLEXION} ${CHOISIR_MON_OBJECTIF}`);
    expect(t.indexOf(REPERE_REFLEXION)).toBeLessThan(t.indexOf(TITRE_REFLEXION));
    for (const pas of TROIS_PAS) expect(t).toContain(pas);
    for (const absent of ["Je n'y suis pas encore", 'Changer de réponse', RANGER, 'Où en êtes-vous']) expect(t).not.toContain(absent);
  }

  it('depuis la carte de l\'accueil, dans la même visite ; ouvrir un pas n\'écrit rien ; au retour, la carte est là', () => {
    const v = visite();
    expect(v.dit()).not.toContain(TITRE_REFLEXION);
    v.toucher(PLUS_TARD);
    accueilDeQuiHesite(v.dit());
    rienDEcrit();
    v.toucher('Mes motivations');
    expect(v.ouvertures).toEqual([['module', 'motivations']]);
    rienDEcrit();
    v.quitter();
    accueilDeQuiHesite(visite().dit());
  });

  it('depuis la présentation : le même accueil, et la phrase de « Plus tard » une fois', () => {
    terminerPlusTard();
    const html = renderToStaticMarkup(
      createElement(Aujourdhui, {
        onNoter: rien,
        onOuvrirFiche: rien,
        onOuvrirOutil: rien,
        onOuvrirParcours: rien,
        onOuvrirMonObjectif: rien,
        depuisPresentation: 'plus-tard',
      }),
    );
    accueilDeQuiHesite(texte(html));
    expect(carteRendue(html)).toBe('premiersPas');
    expect(texte(html).split(PHRASE_PLUS_TARD)).toHaveLength(2);
    rienDEcrit();
  });

  it('« Choisir mon objectif » ouvre « Mon objectif », sans réponse pré-choisie', () => {
    terminerPlusTard();
    const v = visite();
    v.toucher(`${REPERE_REFLEXION} ${CHOISIR_MON_OBJECTIF}`);
    expect(v.ouvertures).toEqual([['objectif', undefined]]);
  });

  it('un pas fait se coche ; les trois faits, la carte s\'efface, le repère reste', () => {
    terminerPlusTard();
    poser(CLE_MOTIVATIONS, { raisons: ['Mon souffle'], confiance: null });
    const v = visite();
    expect(v.corps.querySelectorAll('[data-pas-fait]')).toHaveLength(1);
    v.quitter();
    poser(CLE_CRAINTES, { cochees: [], libres: ['Grossir'], lignes: {} });
    poser(CLE_DOSSIERS, { lus: { 'pourquoi-si-dur': '2026-12-15' } });
    const t = texte(accueil());
    expect(t).not.toContain(TITRE_REFLEXION);
    expect(t).toContain(REPERE_REFLEXION);
  });

  it('le lendemain : la question, sans cet accueil', () => {
    terminerPlusTard();
    vi.setSystemTime(new Date(2026, 11, 16, 8, 0));
    const html = accueil();
    expect(carteRendue(html)).toBe('objectif');
    expect(texte(html)).not.toContain(REPERE_REFLEXION);
    expect(texte(html)).not.toContain(TITRE_REFLEXION);
  });
});

describe("Un premier pas se coche quand il est fait, pas visité (P23/S9)", () => {
  const PHARMACIEN = 'Parler des substituts à un pharmacien';
  const PAGE = 'Ajuster au quotidien';

  /** « Je diminue », premiers pas proposés ; le premier, un outil, déjà mené au bout. */
  function diminue(objectifs: Partial<EtatObjectif> = {}): void {
    baseRang7();
    poser(CLE_OBJECTIF, { ...changerObjectif(objectif(), 'diminue', '2026-12-14', { cigsParJour: 12 }), ...objectifs });
    poser(CLE_PREMIERS_PAS, { objectif: 'diminue', range: false });
    poser(CLE_PROGRESSION, { ...progressionVide(), outils: { 'outil-routine': 1 } });
  }

  /** Le parcours, « Mes premiers pas » ouvert. */
  function parcours() {
    return monter(
      createElement(LignePremiersPas, {
        ouvertAuDepart: true,
        objectif: 'diminue',
        etat: {},
        jour: JOUR,
        onOuvrirMonObjectif: rien,
        onOuvrirOutil: rien,
        onOuvrirComprendre: rien,
      }),
    );
  }

  it('ouvrir la page n\'écrit rien : au retour, le même pas, « 2 sur 5 »', () => {
    diminue();
    const avantOuverture = stockage.get(CLE_PREMIERS_PAS);
    const v = visite();
    v.toucher(PAGE);
    expect(v.ouvertures).toEqual([['comprendre', { liste: 'protocole' }]]);
    expect(stockage.get(CLE_PREMIERS_PAS)).toBe(avantOuverture);
    v.quitter();
    expect(visite().dit()).toContain(`${TITRE_CARTE_PREMIERS_PAS} 2 sur 5`);
  });

  it('« C\'est fait » sur l\'accueil : le pas suivant prend la place et le focus, sans quitter l\'écran', () => {
    diminue();
    const v = visite();
    expect(v.dit()).toContain(PHARMACIEN);
    v.toucher(C_EST_FAIT);
    expect(v.dit()).toContain(`${TITRE_CARTE_PREMIERS_PAS} 3 sur 5`);
    expect(v.dit()).not.toContain(PHARMACIEN);
    expect(v.focus()).toBe('Un lieu sans tabac');
    // Un outil ne se coche pas à la main.
    expect(v.boutons(C_EST_FAIT)).toBe(0);
    expect(v.ouvertures).toEqual([]);
    v.quitter();
    expect(visite().dit()).toContain(`${TITRE_CARTE_PREMIERS_PAS} 3 sur 5`);
  });

  it('« C\'est fait » dans « Voir tous mes premiers pas » : coché sur place, focus sur le suivant', () => {
    diminue();
    const v = visite();
    v.toucher(VOIR_TOUS_MES_PREMIERS_PAS);
    expect(v.corps.querySelectorAll('[data-pas-fait]')).toHaveLength(1);
    v.toucher(C_EST_FAIT);
    expect(v.corps.querySelectorAll('[data-pas-fait]')).toHaveLength(2);
    expect(v.dit()).toContain(PHARMACIEN);
    expect(v.focus()).toBe('Un lieu sans tabac');
  });

  it('« C\'est fait » dans Mon parcours : coché sur place, focus sur le suivant ; l\'accueil le sait', () => {
    diminue();
    const p = parcours();
    expect(p.corps.querySelectorAll('[data-pas-fait]')).toHaveLength(1);
    p.toucher(C_EST_FAIT);
    expect(p.corps.querySelectorAll('[data-pas-fait]')).toHaveLength(2);
    expect(p.boutons(C_EST_FAIT)).toBe(0);
    expect(p.focus()).toBe('Un lieu sans tabac');
    p.quitter();
    expect(visite().dit()).toContain(`${TITRE_CARTE_PREMIERS_PAS} 3 sur 5`);
  });

  it('le dernier pas coché : la liste entière, tous faits, le focus sur lui', () => {
    diminue();
    poser('etp.tabac.outil-place-nette', ['Les cendriers']);
    poser(CLE_MOTIVATIONS, { raisons: ['Mon souffle'], confiance: null });
    poser(CLE_CRAINTES, { cochees: [], libres: ['Grossir'], lignes: {} });
    const v = visite();
    v.toucher(C_EST_FAIT);
    expect(v.corps.querySelectorAll('[data-pas-fait]')).toHaveLength(5);
    expect(v.focus()).toBe(PHARMACIEN);
  });

  it.each([
    ['outil-routine', 'diminue'],
    ['outil-place-nette', 'diminue'],
    ['outil-si-alors', 'prepare'],
    ['outil-faux-pas', 'arrete'],
  ] as const)('%s : l\'ouvrir n\'enregistre rien, et ne fait pas le pas', (outil, pour) => {
    const pas = PREMIERS_PAS[pour].pas.find((p) => p.cible.type === 'outil' && p.cible.id === outil)!;
    const o = ouvrirOutil(outil);
    // L'outil est bien là, prêt à servir.
    expect(o.boutons("J'ai terminé")).toBe(1);
    o.quitter();
    expect([...stockage.keys()].filter((k) => k.startsWith('etp.tabac.'))).toEqual([]);
    expect(pasFait(pour, pas, lireSourcesPas({}))).toBe(false);
  });

  it('un geste enregistré dans l\'outil, ouvert depuis Outils : le pas est fait ; tout décoché, il ne l\'est plus', () => {
    diminue();
    poser(CLE_PROGRESSION, progressionVide());
    expect(texte(accueil())).toContain(`${TITRE_CARTE_PREMIERS_PAS} 1 sur 5`);
    const o = ouvrirOutil('outil-routine');
    o.toucher('Reprendre cette idée');
    expect(JSON.parse(stockage.get('etp.tabac.outil-routine')!)).toHaveLength(1);
    o.quitter();
    expect(texte(accueil())).toContain(`${TITRE_CARTE_PREMIERS_PAS} 2 sur 5`);

    const lieu = PREMIERS_PAS.diminue.pas[2];
    const lieuFait = () => pasFait('diminue', lieu, lireSourcesPas({}));
    const l = ouvrirOutil('outil-place-nette');
    l.cocher(0);
    expect(lieuFait()).toBe(true);
    l.cocher(0);
    expect(lieuFait()).toBe(false);
  });
});

// ---------------------------------------------------------------------------------------
// Après une cigarette notée (P23/S10) : l'app entière, de « Noter une cigarette » au retour
// ---------------------------------------------------------------------------------------

/** L'app montée sur un historique simulé, comme celui du navigateur ; `precedent` : le bouton du téléphone. */
function app() {
  const pile: unknown[] = [null];
  let ici = 0;
  let surPop: ((e: { state: unknown }) => void) | null = null;
  const history = {
    get state() { return pile[ici]; },
    replaceState: (s: unknown) => void (pile[ici] = s),
    pushState: (s: unknown) => { pile.splice(++ici, pile.length, s); },
    go: (n: number) => { ici += n; surPop?.({ state: structuredClone(pile[ici]) }); },
  };
  const ecran = monter(createElement(PatientApp), {
    history,
    innerHeight: 640,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    addEventListener: (type: string, f: typeof surPop) => { if (type === 'popstate') surPop = f; },
  });
  return {
    ...ecran,
    precedent: () => act(() => history.go(-1)),
    /** Les zones annoncées qui parlent d'une cigarette notée. */
    accuses: () =>
      ecran.corps.querySelectorAll('[role="status"]').map((n) => n.textContent.replace(/\s+/g, ' ').trim()).filter((t) => t.includes("C'est noté")),
    noter() {
      ecran.toucher('Noter une cigarette Ajoutez-la à votre carnet en quelques secondes.');
      ecran.envoyer();
    },
  };
}

describe('Après une cigarette notée : le message et le plan de secours, en haut (P23/S10)', () => {
  const PREMIERE = `${ECART_ACCUSE} ${ECART_SUITE} ${OUVRIR_PLAN_DE_SECOURS} Lire « Un écart après l'arrêt »`;
  const SUIVANTE = `${ECART_ACCUSE} ${ECART_SUITE_COURTE} ${OUVRIR_PLAN_DE_SECOURS}`;

  afterEach(() => vi.restoreAllMocks());

  it('la première, puis la deuxième : sous le bandeau, avant le repère, un seul accusé à l\'écran', () => {
    baseRang7();
    const a = app();
    expect(a.accuses()).toEqual([]);
    for (const attendu of [PREMIERE, SUIVANTE, SUIVANTE]) {
      a.noter();
      expect(a.accuses()).toEqual([attendu]);
      expect(a.dit()).toContain(`En chemin ${attendu}`);
      expect(a.dit().indexOf(attendu)).toBeLessThan(a.dit().indexOf('10 jours'));
    }
    expect(JSON.parse(stockage.get(CLE_CARNET)!)).toHaveLength(3);
  });

  it('« Ouvrir mon plan de secours » l\'ouvre ; « précédent » ramène à l\'accueil', () => {
    baseRang7();
    const a = app();
    a.noter();
    a.toucher(OUVRIR_PLAN_DE_SECOURS);
    expect(a.boutons(J_AI_TERMINE)).toBe(1);
    expect(window.history.state).toMatchObject({ espace: 'outils', outil: 'outil-faux-pas' });
    a.precedent();
    expect(a.dit()).toContain('10 jours');
    expect(a.accuses()).toEqual([]);
  });

  it('page remise au bas de l\'écran par le navigateur : l\'accusé est ramené dans la fenêtre ; déjà visible, rien ne bouge', () => {
    baseRang7();
    const place = vi.spyOn(Noeud.prototype, 'getBoundingClientRect').mockReturnValue({ top: 140, bottom: 371 } as { top: number });
    const ramener = vi.spyOn(Noeud.prototype, 'scrollIntoView');
    const a = app();
    a.noter();
    expect(ramener).not.toHaveBeenCalled();
    place.mockReturnValue({ top: -1941, bottom: -1786 } as { top: number });
    a.noter();
    expect(ramener).toHaveBeenCalledTimes(1);
    expect((ramener.mock.contexts[0] as unknown as Noeud).getAttribute('role')).toBe('status');
  });

  it('« Je diminue », ou le jour de l\'arrêt : la ligne d\'aujourd\'hui, sans plan de secours', () => {
    for (const etat of [
      changerObjectif(objectif(), 'diminue', '2026-12-05', { cigsParJour: 12 }),
      changerObjectif(objectif(), 'arrete', JOUR, { dateArret: JOUR }),
    ]) {
      baseRang7();
      poser(CLE_OBJECTIF, etat);
      const a = app();
      a.noter();
      a.noter();
      expect(a.accuses()).toEqual([ACCUSE_NOTE]);
      expect(a.boutons(OUVRIR_PLAN_DE_SECOURS)).toBe(0);
      a.quitter();
    }
  });

  it.each(['Accueil', 'Comprendre', 'Outils', 'Parcours'])('« Envie » touché depuis %s, « Pas cette fois », noter : au retour, l\'accusé est là, une fois', (onglet) => {
    baseRang7();
    const a = app();
    a.toucher(onglet);
    a.toucher('Envie');
    a.toucher(J_AI_TERMINE);
    a.toucher('Pas cette fois');
    a.toucher(NOTER_CETTE_CIGARETTE);
    a.envoyer();
    expect(a.accuses()).toEqual([PREMIERE]);
    a.toucher(OUVRIR_PLAN_DE_SECOURS);
    expect(window.history.state).toMatchObject({ outil: 'outil-faux-pas' });
  });

  it('écriture refusée par l\'appareil : on reste sur « Noter », même message, même bouton', () => {
    baseRang7();
    const a = app();
    localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
    a.noter();
    expect(a.accuses()).toEqual([`${NOTE_NON_GARDEE} ${PREMIERE}`]);
    a.toucher(OUVRIR_PLAN_DE_SECOURS);
    expect(window.history.state).toMatchObject({ outil: 'outil-faux-pas' });
    // La mémoire de session du carnet est oubliée, comme après un effacement.
    act(() => effacerDonneesPatient());
  });
});

// ---------------------------------------------------------------------------------------
// « J'ai repris » (P23/S11) : les deux entrées, de la question à ce qui se garde
// ---------------------------------------------------------------------------------------

describe("« J'ai repris » : proposé sur l'accueil, ou à la main dans Mon parcours (P23/S11)", () => {
  const garde = (): EtatObjectif => JSON.parse(stockage.get(CLE_OBJECTIF)!);

  /** Chaque entrée : l'écran où se posent les quatre choix, la fin et la durée qu'elle retient. */
  const ENTREES = [
    {
      entree: "la carte de l'accueil",
      ouvrir() {
        baseRang7();
        RANGS.reprise.preparer();
        return app();
      },
      fin: '2026-12-13',
      jours: 8,
    },
    {
      entree: 'le lien de Mon parcours',
      ouvrir() {
        baseRang7();
        const a = app();
        a.toucher('Parcours');
        a.toucher(J_AI_REPRIS);
        a.remplir('date', '2026-12-11');
        return a;
      },
      fin: '2026-12-11',
      jours: 6,
    },
  ];

  describe.each(ENTREES)('par $entree', ({ ouvrir, fin, jours }) => {
    const TENU = `Vous avez tenu ${jours} jours. Ce chemin reste à vous.`;
    const LIGNE = `Mon arrêt précédent : ${jours} jours`;

    it.each([JE_CONTINUE_MON_ARRET, PAS_MAINTENANT])('« %s » : la question part, rien d\'autre ne change', (choix) => {
      const a = ouvrir();
      a.toucher(choix);
      expect(garde()).toEqual({ ...ARRETE, silences: { reprise: JOUR } });
      expect(a.boutons(JE_CHOISIS_UNE_NOUVELLE_DATE)).toBe(0);
      expect(a.dit()).not.toContain('Vous avez tenu');
      expect(a.focus()).not.toBeNull();
      a.toucher('Accueil');
      expect(a.dit()).not.toContain(PHRASE_REPRISE_PROPOSEE);
    });

    it('« Je choisis une nouvelle date », avec une date : la durée dite et gardée, le nouvel objectif', () => {
      const a = ouvrir();
      a.toucher(JE_CHOISIS_UNE_NOUVELLE_DATE);
      // À la main, « Depuis quand ? » est le premier champ de date : on valide par « Je ne sais pas encore ».
      a.toucher(JE_NE_SAIS_PAS_ENCORE);
      expect(garde()).toMatchObject({ objectif: 'prepare', arretPrecedent: { debut: '2026-12-05', fin } });
      expect(garde()).not.toHaveProperty('datePrevue');
      expect(JSON.parse(stockage.get(CLE_PREMIERS_PAS)!)).toMatchObject({ objectif: 'prepare', range: false });
      expect(a.focus()).toContain(TENU);
      expect(a.boutons(JE_CONTINUE_MON_ARRET)).toBe(0);
      a.toucher('Accueil');
      expect(a.dit()).not.toContain(JOUR_CHOISI);
      a.toucher('Parcours');
      expect(a.dit()).toContain(LIGNE);
      expect(a.dit()).not.toContain(TENU);
      expect(a.boutons(J_AI_REPRIS)).toBe(0);
    });

    it('« Je diminue pour l\'instant » : la question du chiffre, puis la durée dite et gardée', () => {
      const a = ouvrir();
      a.toucher(JE_DIMINUE_POUR_L_INSTANT);
      a.remplir('text', '6');
      a.envoyer();
      expect(garde()).toMatchObject({ objectif: 'diminue', arretPrecedent: { debut: '2026-12-05', fin }, depart: { valeur: 6, date: JOUR } });
      expect(a.focus()).toContain(TENU);
      // Le renvoi vers un professionnel, une seule fois à l'écran.
      expect(a.dit().split(RENVOI_DIMINUE)).toHaveLength(2);
      a.toucher('Accueil');
      a.toucher('Parcours');
      expect(a.dit()).toContain(LIGNE);
    });

    it.each([JE_CHOISIS_UNE_NOUVELLE_DATE, JE_DIMINUE_POUR_L_INSTANT])('« %s » puis abandon : toujours « arrêté », pas d\'arrêt précédent', (choix) => {
      const a = ouvrir();
      const avant = stockage.get(CLE_OBJECTIF);
      a.toucher(choix);
      a.toucher('Comprendre');
      a.toucher('Parcours');
      expect(stockage.get(CLE_OBJECTIF)).toBe(avant);
      expect(a.dit()).not.toContain('Mon arrêt précédent');
      expect(a.boutons(J_AI_REPRIS)).toBe(1);
      // La question n'a pas eu de réponse : elle n'est pas perdue.
      a.toucher('Accueil');
      expect(a.dit().includes(PHRASE_REPRISE_PROPOSEE)).toBe(stockage.has(CLE_CARNET));
    });
  });

  it("une nouvelle date donnée sur l'accueil remplace l'ancienne", () => {
    baseRang7();
    RANGS.reprise.preparer();
    poser(CLE_OBJECTIF, { ...ARRETE, datePrevue: '2026-12-05' });
    const a = app();
    a.toucher(JE_CHOISIS_UNE_NOUVELLE_DATE);
    a.remplir('date', '2027-01-05');
    a.envoyer();
    expect(garde()).toMatchObject({ objectif: 'prepare', datePrevue: '2027-01-05', arretPrecedent: { debut: '2026-12-05', fin: '2026-12-13' } });
    expect(a.dit()).toContain('Mon arrêt : le 5 janvier 2027');
  });

  it("la troisième cigarette notée : l'accusé en haut, la question dessous, une seule question à la fois", () => {
    baseRang7();
    poser(CLE_CARNET, TROIS_JOURS.slice(1));
    const a = app();
    expect(a.dit()).not.toContain(PHRASE_REPRISE_PROPOSEE);
    a.noter();
    expect(a.accuses()).toHaveLength(1);
    expect(a.dit().indexOf(ECART_ACCUSE)).toBeLessThan(a.dit().indexOf(PHRASE_REPRISE_PROPOSEE));
    expect(a.corps.querySelectorAll('[data-carte]')).toHaveLength(1);
  });

  it('« Pas maintenant » sur l\'accueil : le focus va à la carte suivante', () => {
    baseRang7();
    RANGS.reprise.preparer();
    const v = visite();
    v.toucher(PAS_MAINTENANT);
    expect((Noeud.actif as Noeud | null)?.hasAttribute('data-suite')).toBe(true);
  });

  it('à la main : un jour au singulier ; le jour même de l\'arrêt, ni phrase ni ligne, l\'objectif change', () => {
    for (const [depuis, attendu] of [['2026-12-06', '1 jour'], ['2026-12-05', null]] as const) {
      baseRang7();
      const a = app();
      a.toucher('Parcours');
      a.toucher(J_AI_REPRIS);
      expect(a.dit()).toContain(PHRASE_REPRISE_A_LA_MAIN);
      a.remplir('date', depuis);
      a.toucher(JE_CHOISIS_UNE_NOUVELLE_DATE);
      a.toucher(JE_NE_SAIS_PAS_ENCORE);
      expect(garde().objectif).toBe('prepare');
      if (attendu !== null) {
        expect(a.focus()).toBe(`Vous avez tenu ${attendu}. Ce chemin reste à vous.`);
        expect(a.dit()).toMatch(/Mon arrêt précédent : 1 jour /);
      } else {
        expect(a.focus()).toBe(C_EST_NOTE);
        expect(a.dit()).not.toMatch(/Vous avez tenu|Mon arrêt précédent/);
        expect(garde()).not.toHaveProperty('arretPrecedent');
      }
      a.quitter();
    }
  });

  it("à la main, une date hors de l'arrêt : les deux changements de cap attendent une date, les deux autres non", () => {
    baseRang7();
    const a = app();
    a.toucher('Parcours');
    a.toucher(J_AI_REPRIS);
    a.toucher(JE_DIMINUE_POUR_L_INSTANT);
    expect(a.corps.tous().some((n) => n.nodeName === 'FORM' && n.textContent.includes('combien de cigarettes'))).toBe(true);
    for (const hors of ['2026-12-04', '2026-12-16', '']) {
      a.remplir('date', hors);
      expect(a.corps.tous().some((n) => n.nodeName === 'FORM' && n.textContent.includes('combien de cigarettes'))).toBe(false);
    }
    a.toucher(JE_CONTINUE_MON_ARRET);
    expect(garde()).toEqual({ ...ARRETE, silences: { reprise: JOUR } });
    expect(a.focus()).toBe(J_AI_REPRIS);
  });

  it('écriture refusée : la réponse vaut pour la session, et c\'est dit', () => {
    baseRang7();
    RANGS.reprise.preparer();
    const a = app();
    localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
    a.toucher(JE_CHOISIS_UNE_NOUVELLE_DATE);
    a.toucher(JE_NE_SAIS_PAS_ENCORE);
    expect(a.focus()).toContain("n'a pas pu être enregistrée");
    a.toucher('Parcours');
    expect(a.dit()).toContain('Mon arrêt précédent : 8 jours');
    expect(a.boutons(CHANGER_D_OBJECTIF)).toBe(1);
    act(() => effacerDonneesPatient());
  });
});

describe("Aujourd'hui — la carte du moment, rang par rang", () => {
  for (const [id, { preparer, affiche }] of Object.entries(RANGS) as [IdCarte, (typeof RANGS)[IdCarte]][]) {
    it(`« ${id} » en tête : elle est rendue, au-dessus de « Noter une cigarette », et affiche quelque chose`, () => {
      baseRang7();
      preparer();
      const html = accueil();
      expect(carteRendue(html)).toBe(id);
      const ici = html.indexOf(affiche.replace("'", '&#x27;'));
      expect(ici, affiche).toBeGreaterThan(-1);
      expect(ici).toBeLessThan(html.indexOf('Noter une cigarette'));
      expect(texte(html)).not.toContain("J'ai une envie de fumer");
      expect(texte(html)).toContain('Noter une cigarette');
    });
  }

  it('« Ensuite » : une seule carte rendue, avec son contenu ; les deux autres absentes, derrière « Voir le reste », sans compteur', () => {
    baseRang7();
    RANGS.annonce.preparer();
    RANGS.pointDuJour.preparer();
    const html = accueil();
    expect(carteRendue(html)).toBe('annonce');
    expect(cartesDeLaSuite(html)).toEqual(['pointDuJour']);
    const suite = html.slice(html.indexOf(`>${ENSUITE}</h2>`));
    const t = texte(suite);
    // La question et ses réponses, sans rien à ouvrir d'abord.
    expect(t).toContain(QUESTION_HUMEUR);
    for (const h of HUMEURS) expect(t).toContain(h);
    // Les deux autres ne sont pas dans la page, même cachées ; ni libellé, ni nombre.
    expect(html).not.toContain('id="aujourdhui-reste"');
    expect(html).not.toContain('aria-labelledby="compagnon-titre"');
    expect(html).not.toContain('id="question-repartie-titre"');
    expect(suite).toMatch(new RegExp(`<button[^>]*aria-expanded="false"[^>]*>${VOIR_LE_RESTE}<svg`));
    expect(t).not.toMatch(/\d/);
  });

  it('la question en « Ensuite » se montre dépliée ; seule à suivre : pas de « Voir le reste »', () => {
    baseRang7();
    const html = accueil();
    expect(carteRendue(html)).toBe('aLire');
    expect(cartesDeLaSuite(html)).toEqual(['question']);
    expect(html).toContain('id="question-repartie-corps"');
    expect(texte(html)).not.toContain(VOIR_LE_RESTE);
  });

  it('une question déjà passée aujourd\'hui : plus aucune avant demain, donc plus d\'« Ensuite »', () => {
    baseRang7();
    poser(CLE_QUESTIONS_PASSEES, { 'cds-1': new Date().toISOString() });
    const html = accueil();
    expect(carteRendue(html)).toBe('aLire');
    expect(cartesDeLaSuite(html)).toEqual([]);
    expect(texte(html)).not.toContain(ENSUITE);
  });

  it('une seule carte due : ni « Ensuite », ni « Voir le reste »', () => {
    baseRang7();
    RANGS.question.preparer();
    const html = accueil();
    expect(carteRendue(html)).toBe('question');
    expect(texte(html)).not.toContain(ENSUITE);
    expect(texte(html)).not.toContain(VOIR_LE_RESTE);
    expect(cartesDeLaSuite(html)).toEqual([]);
  });

  it('le bandeau : la date du jour en toutes lettres, puis le nom de l\'app', () => {
    baseRang7();
    expect(dateDuJour(new Date(2026, 11, 15))).toBe('Mardi 15 décembre');
    expect(texte(accueil())).toMatch(/^ ?Mardi 15 décembre /);
  });
});

describe("Aujourd'hui — « Je prépare un arrêt », date choisie (P18/S2, planche 3)", () => {
  /** Choisie le 1er décembre, arrêt prévu le 28 : premiers pas proposés, rien d'autre de fait. */
  function prepareAvecDate(): string {
    baseRang7();
    poser(CLE_OBJECTIF, changerObjectif(objectif(), 'prepare', '2026-12-01', { datePrevue: '2026-12-28' }));
    poser(CLE_PREMIERS_PAS, { objectif: 'prepare', range: false });
    return accueil();
  }

  it('le compte à rebours en tête, avant la carte du pas ; un seul pas, « Prévoir mes aides », « 2 sur 5 »', () => {
    const html = prepareAvecDate();
    const t = texte(html);
    expect(carteRendue(html)).toBe('premiersPas');
    expect(t).toContain('Mon arrêt : le 28 décembre, dans 13 jours');
    expect(t.indexOf('Mon arrêt')).toBeLessThan(t.indexOf(TITRE_CARTE_PREMIERS_PAS));
    expect(t).toContain(`${TITRE_CARTE_PREMIERS_PAS} 2 sur 5`);
    expect(t).toContain('Prévoir mes aides');
    // Un pas à la fois : ni le pas fait, ni les suivants.
    expect(t).not.toContain('Mes plans “SI… ALORS…”');
    expect(t).not.toContain("Mon jour d'arrêt est choisi");
    expect(t).toContain(VOIR_TOUS_MES_PREMIERS_PAS);
    expect(t).toContain(RANGER);
  });

  it('« 39 89 » une seule fois à l\'écran ; ni « Ranger dans Mon parcours », ni « Choisir mes repères »', () => {
    const t = texte(prepareAvecDate());
    expect(t.match(/39 89/g)).toHaveLength(1);
    expect(t).not.toContain('Ranger dans Mon parcours');
    expect(t).not.toContain('Choisir mes repères');
    // La phrase dite après une réponse n'est plus le bandeau de l'arrêt (`renvoiSurAujourdhui`).
    expect(sourceAccueil).not.toMatch(/ConfirmationObjectif|renvoiPour\(/);
    expect(sourceAccueil).toMatch(/renvoiSurAujourdhui\(objectif\)/);
  });

  it('un pas fait par une autre source que la date (« C\'est fait » sur « Prévoir mes aides ») : la carte passe au suivant, « 3 sur 5 »', () => {
    baseRang7();
    poser(CLE_OBJECTIF, changerObjectif(objectif(), 'prepare', '2026-12-01', { datePrevue: '2026-12-28' }));
    poser(CLE_PREMIERS_PAS, { objectif: 'prepare', range: false, touches: ['fait:prepare:comprendre:liste=protocole'] });
    const t = texte(accueil());
    expect(t).toContain(`${TITRE_CARTE_PREMIERS_PAS} 3 sur 5`);
    expect(t).toContain('Mes plans “SI… ALORS…”');
  });
});

describe("Aujourd'hui — la carte ne change pas pendant la visite", () => {
  it('répondre au point du jour : la visite suivante passe à la carte d\'après ; celle-ci ne recalcule pas', () => {
    baseRang7();
    RANGS.pointDuJour.preparer();
    expect(carteRendue(accueil())).toBe('pointDuJour');
    // La réponse, telle que la carte l'écrit.
    repondreEtGarder(lirePointDuJour(), JOUR, 2, null);
    // Une nouvelle visite recalcule : le point du jour répondu n'a plus rien à montrer.
    expect(carteRendue(accueil())).toBe('aLire');
    // Pendant la visite, la carte est figée : choisie dans un état initial paresseux, sans setter, et
    // le point du jour garde son accusé (`pointDuJourAMontrer(…, vientDeRepondre)`), testé dans
    // `pointDuJour/`. Rendu statique : pas d'interaction possible ici, la preuve est dans la source.
    expect(sourceAccueil).toMatch(/const \[moment\] = useState\(\(\) => carteDuMoment\(sources\)\);/);
    expect(sourceAccueil).not.toMatch(/setMoment/);
  });
});

// ---------------------------------------------------------------------------------------
// La question de profil, à un seul endroit (P22/S7)
// ---------------------------------------------------------------------------------------

describe("La question de profil n'est posée que sur Aujourd'hui, et toutes le restent", () => {
  /** Avant P22/S7 : Comprendre (cds), Outils (horn), Mes motivations (qmat), et Aujourd'hui (tous). */
  const ATTEIGNABLES_AVANT = (['cds', 'horn', 'qmat'] as const).flatMap((t) => itemsDuTest(t).map((i) => i.id));

  it('une réponse par jour : chaque question de la banque finit par être posée, une fois', () => {
    const valeurs: Record<string, number> = {};
    const posees: string[] = [];
    for (let item = questionAPoser(valeurs, {}); item !== null; item = questionAPoser(valeurs, {})) {
      posees.push(item.id);
      valeurs[item.id] = 0;
      expect(posees.length).toBeLessThanOrEqual(ATTEIGNABLES_AVANT.length);
    }
    expect([...posees].sort()).toEqual([...ATTEIGNABLES_AVANT].sort());
  });

  it('passer n\'en perd aucune : toutes passées, elles reviennent, la plus anciennement passée d\'abord', () => {
    const passees: Record<string, string> = {};
    const posees: string[] = [];
    for (let jour = 0; jour < 2 * ATTEIGNABLES_AVANT.length; jour++) {
      const item = questionAPoser({}, passees)!;
      posees.push(item.id);
      passees[item.id] = new Date(Date.UTC(2026, 0, 1 + jour)).toISOString();
    }
    const premierTour = posees.slice(0, ATTEIGNABLES_AVANT.length);
    expect([...premierTour].sort()).toEqual([...ATTEIGNABLES_AVANT].sort());
    expect(posees.slice(ATTEIGNABLES_AVANT.length)).toEqual(premierTour);
  });

  it('Aujourd\'hui est le seul écran de l\'app qui monte la question', () => {
    const sources = import.meta.glob<string>('../**/*.tsx', { query: '?raw', import: 'default', eager: true });
    const montent = Object.entries(sources).filter(([f, s]) => !f.includes('.test.') && s.includes('<QuestionRepartie'));
    expect(montent.map(([f]) => f)).toEqual(['./Aujourdhui.tsx']);
  });
});

// ---------------------------------------------------------------------------------------
// « Je n'y suis pas encore » (P18/S1)
// ---------------------------------------------------------------------------------------

describe("Aujourd'hui — « Je n'y suis pas encore »", () => {
  /** Choisie il y a cinq jours, ses premiers pas proposés. */
  function reflexion(choisiLe = '2026-12-10'): void {
    baseRang7();
    poser(CLE_OBJECTIF, changerObjectif(objectif(), 'reflexion', choisiLe));
    poser(CLE_PREMIERS_PAS, { objectif: 'reflexion', range: false });
  }

  /** Ce qu'une personne qui n'a rien décidé ne doit jamais voir sur l'accueil. */
  const ELEMENTS_D_ARRET = [
    /depuis mon arrêt/i,
    /Mon arrêt/,
    /au départ/,
    /Pas encore de date/,
    /journées? sans tabac/i,
    /\bdans \d+ jours?\b/,
    /Choisir mes repères/,
    /défi/i,
    new RegExp(JOUR_CHOISI),
  ];

  it('le repère, puis les trois pas sous « Pour commencer à y voir clair » ; « Noter une cigarette » reste', () => {
    reflexion();
    const html = accueil();
    const t = texte(html);
    expect(t.indexOf("Prenez le temps qu'il faut.")).toBeLessThan(t.indexOf('Pour commencer à y voir clair'));
    expect(carteRendue(html)).toBe('premiersPas');
    expect(t).toContain('Pour commencer à y voir clair');
    for (const pas of ['Ce qui compte pour moi', "Ce qui m'inquiète", 'Comprendre ma dépendance']) expect(t).toContain(pas);
    expect(t).toContain("Je n'y suis pas encore");
    expect(t).toContain("Prenez le temps qu'il faut. Rien ne presse ici.");
    expect(t).toContain('Changer de réponse');
    expect(t).toContain('Noter une cigarette');
    expect(html).toContain('data-repere="reflexion"');
  });

  it("aucun élément d'arrêt : ni compte à rebours, ni date, ni carte de suivi, ni défi, ni journées sans tabac", () => {
    reflexion();
    const t = texte(accueil());
    for (const motif of ELEMENTS_D_ARRET) expect(t, String(motif)).not.toMatch(motif);
    // Ni « Où en êtes-vous ? » (choisie), ni la carte des quatorze jours (pas encore due).
    expect(t).not.toContain('Où en êtes-vous');
  });

  it('même la veille de la date d\'une ancienne « je prépare » gardée : pas de carte du jour choisi', () => {
    baseRang7();
    const ancien = changerObjectif(objectif(), 'prepare', '2026-11-25', { datePrevue: JOUR });
    poser(CLE_OBJECTIF, changerObjectif(ancien, 'reflexion', '2026-12-10'));
    const html = accueil();
    expect(carteRendue(html)).not.toBe('suivi');
    expect(texte(html)).not.toContain(JOUR_CHOISI);
  });

  it("quatorze jours après : « Où en êtes-vous aujourd'hui ? », discrète, après la carte du moment, les quatre réponses", () => {
    reflexion('2026-12-01');
    const html = accueil();
    const t = texte(html);
    expect(carteRendue(html)).toBe('premiersPas');
    expect(html).toContain('data-carte="revue"');
    expect(html.indexOf('data-carte="premiersPas"')).toBeLessThan(html.indexOf('data-carte="revue"'));
    expect(t).toContain("Où en êtes-vous aujourd'hui ?");
    const revue = html.slice(html.indexOf('data-carte="revue"'));
    expect(revue.match(/<li class="/g)?.length).toBeGreaterThanOrEqual(4);
    for (const r of ["Je n'y suis pas encore", 'Je prépare un arrêt', 'Je diminue', "J'ai arrêté"]) expect(texte(revue)).toContain(r);
    expect(t).not.toContain('Plus tard');
  });

  it('treize jours après : pas encore', () => {
    reflexion('2026-12-02');
    expect(accueil()).not.toContain('data-carte="revue"');
  });

  it("montrée, elle fait repartir le délai à l'arrivée (effet sur `moment.revue`, `noterRevueMontree`)", () => {
    expect(sourceAccueil).toMatch(/if \(moment\.revue\) modifier\(noterRevueMontree\)/);
  });
});
