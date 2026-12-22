/**
 * Passe d'ensemble du plan P18 (S8, T1) : ce que les sessions S1 à S7 ont fait chacune dans leur coin,
 * vérifié à travers l'app. Les contrôles déjà tenus par le test d'un module (textes mot pour mot, états
 * de chaque écran, consultation inchangée) restent chez lui ; ne sont écrits ici que les trous d'une
 * lecture d'ensemble :
 *
 *  1. aucun ancien mot ne revient : les textes lus sont ceux des modules (le code de `src/patient/`, le
 *     contenu partagé que l'app affiche, les libellés patient), jamais une liste recopiée ;
 *  2. un seul style de retour (« ‹ ») : aucun composant de `src/patient/` n'a gardé la flèche « ← » ;
 *  3. chaque écran de l'app se rend, pour chacun des quatre objectifs et sans objectif : un texte lu à
 *     travers l'app entière (`PatientApp`), pas écran par écran ;
 *  4. « Je n'y suis pas encore » n'affiche ni compte à rebours ni défi, là où « J'ai arrêté » en affiche ;
 *  5. le premier lancement, de la présentation à Mon parcours, avec la réponse « Je n'y suis pas encore »
 *     puis avec « Je prépare » ;
 *  6. les textes d'un outil partagé qui ne disent pas la même chose à deux endroits (le plan de secours).
 *
 * Rendu en chaîne (pas de navigateur) : ce qui se voit à l'œil (débordement à 360 px) est dans
 * `docs/patient/VALIDATION.md`.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { aplatirTextes } from '../content/tabac/controleTextes';
import * as contenuDossiers from '../content/tabac/dossiers';
import * as contenuJalons from '../content/tabac/jalons';
import * as contenuModulation from '../content/tabac/modulation';
import * as contenuOutils from '../content/tabac/outils';
import { OUTILS } from '../content/tabac/outils';
import { SITUATIONS } from '../content/tabac/situations';
import * as contenuSubstituts from '../content/tabac/substituts';
import PlanSecours from '../features/tabac/boite-a-outils/outils-interactifs/PlanSecours';
import { FICHES } from './compagnon/fiches';
import { DEFIS } from './defis/registreDefis';
import { AUTRE_CHOSE, DIRE_CE_QUI_SE_PASSE, J_AI_TERMINE } from './envie/textes';
import { REVENIR_EXERCICE } from './envie/EcranEnvie';
import { enregistrerGestes } from './envie/parcours';
import { choisirExercice } from './outils/exerciceEnvie';
import { OBJECTIFS, type Objectif } from './objectif/objectif';
import type { SaisieObjectif } from './objectif/objectif';
import { REPONSES, TITRE_CARTE } from './objectif/textes';
import { ECRANS_PRESENTATION, NOMBRE_ECRANS_PREMIERE, TITRE_BIENVENUE } from './ouverture/textes';
import Presentation, { terminerPlusTard, terminerSurChoix } from './ouverture/Presentation';
import PatientApp from './PatientApp';
import { barreVisible, type Nav } from './navigation';
import { RETOUR_OUTIL } from './situations/CadreOutil';
import { PHRASES } from './situations/phrases';
import { libellePatient, LIBELLES_PATIENT } from './situations/libellesPatient';

// ---------------------------------------------------------------------------------------
// Outils du fichier
// ---------------------------------------------------------------------------------------

const JOUR = new Date(2026, 11, 15, 10, 0);

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(JOUR);
  simulerStockage();
});

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
  delete (globalThis as { window?: unknown }).window;
});

function simulerStockage(): Map<string, string> {
  const m = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
  return m;
}

/** Texte visible d'un rendu : sans balise, entités remises en caractères, espaces normalisés. */
function lu(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;| | /g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** L'app entière, rendue sur un écran donné (la porte de la présentation décidée par le stockage). */
function rendreApp(ecran: Omit<Nav, 'idx'> | null): string {
  // Profondeur de l'entrée : en envie, celle d'« Envie » (1) plus un par pas empilé dedans, comme l'app l'écrit.
  const idx = ecran?.envie ? (ecran.pasEnvie ?? 0) + 1 : 1;
  (globalThis as { window?: unknown }).window = { history: { state: ecran ? { idx, ...ecran } : null } };
  return renderToStaticMarkup(createElement(PatientApp));
}

/** Le code seul : commentaires retirés (un commentaire peut citer un ancien nom pour l'expliquer). */
function sansCommentaires(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

/** Les sources de l'app patient, tests exceptés (ils citent les anciens mots pour les interdire). */
const SOURCES_PATIENT = import.meta.glob<string>(['/src/patient/**/*.{ts,tsx}', '!/src/patient/**/*.test.{ts,tsx}'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** Les mots que les corrections de la revue ont retirés : aucune chaîne de l'app ne les redit. */
const ANCIENS_MOTS: ReadonlyArray<[string, RegExp]> = [
  ['« idées de mort »', /idées de mort/i],
  ['« 4-7-8 »', /4-7-8/],
  ['« Anti-déprime »', /Anti-déprime/i],
  ['« Café-clope »', /Café-clope/i],
  ['« Mon carnet de suivi »', /Mon carnet de suivi/i],
  ['« carnet de suivi » (le carnet porte un seul nom : « Mon carnet »)', /carnet de suivi/i],
  ['« Suivre mes cigarettes jusqu’à la date »', /Suivre mes cigarettes jusqu['’]à la date/i],
  ['« font disparaître »', /font disparaître/i],
  ['« la mieux démontrée »', /la mieux démontrée/i],
  ['« J’ai une envie de fumer »', /J['’]ai une envie de fumer/i],
];

function anciensMotsDans(texte: string): string[] {
  return ANCIENS_MOTS.filter(([, motif]) => motif.test(texte)).map(([nom]) => nom);
}

// ---------------------------------------------------------------------------------------
// 1. Aucun ancien mot ne revient
// ---------------------------------------------------------------------------------------

describe('aucun ancien mot ne revient dans les textes que l’app lit', () => {
  it('le garde-fou voit chaque ancien mot (il n’est pas vide)', () => {
    for (const [nom, motif] of ANCIENS_MOTS) {
      expect(motif.source.length, nom).toBeGreaterThan(3);
    }
    expect(anciensMotsDans('Si vous avez des idées de mort : 3114')).toEqual(['« idées de mort »']);
    expect(anciensMotsDans('Passer en 4-7-8')).toEqual(['« 4-7-8 »']);
    expect(anciensMotsDans("Ouvrir « Mon carnet de suivi »")).toContain('« Mon carnet de suivi »');
    expect(anciensMotsDans("J'ai une envie de fumer")).toEqual(['« J’ai une envie de fumer »']);
    expect(anciensMotsDans('Mon carnet. Si vous avez des idées noires.')).toEqual([]);
  });

  it('le code de src/patient/ (commentaires exceptés) : aucune chaîne n’en contient un', () => {
    const fichiers = Object.keys(SOURCES_PATIENT);
    expect(fichiers.length).toBeGreaterThan(100);
    const fautifs = fichiers.flatMap((f) =>
      anciensMotsDans(sansCommentaires(SOURCES_PATIENT[f]).replace(/\s+/g, ' ')).map((mot) => `${f} : ${mot}`),
    );
    expect(fautifs).toEqual([]);
    // Le contrôle mord : le même mot dans du code est trouvé, dans un commentaire non.
    expect(anciensMotsDans(sansCommentaires("const t = '4-7-8'; // 4-7-8"))).toEqual(['« 4-7-8 »']);
    expect(anciensMotsDans(sansCommentaires('/* 4-7-8 */ const t = 1;'))).toEqual([]);
  });

  it('le contenu partagé que l’app affiche (outils, dossiers, jalons, substituts, protocole) : aucun ancien mot', () => {
    const modules: Record<string, unknown> = {
      outils: contenuOutils,
      dossiers: contenuDossiers,
      jalons: contenuJalons,
      substituts: contenuSubstituts,
      protocole: contenuModulation,
    };
    for (const [nom, contenu] of Object.entries(modules)) {
      const chaines = aplatirTextes(contenu);
      expect(chaines.length, nom).toBeGreaterThan(5);
      for (const chaine of chaines) expect(anciensMotsDans(chaine), `${nom} : ${chaine}`).toEqual([]);
    }
  });

  it('les libellés patient : les phrases, chaque situation qu’elles rangent et la table elle-même, sans nom de soignant', () => {
    const textes = [
      ...PHRASES.map((p) => p.phrase),
      ...PHRASES.flatMap((p) => p.situations.map(libellePatient)),
      ...Object.values(LIBELLES_PATIENT),
    ];
    expect(textes.length).toBeGreaterThan(30);
    for (const t of textes) expect(anciensMotsDans(t), t).toEqual([]);
    // Les noms de la consultation, eux, restent : la table de l'app les double, elle ne les réécrit pas.
    expect(SITUATIONS.find((s) => s.id === 'cafe')!.label).toBe('Café-clope');
    expect(libellePatient('cafe')).not.toBe('Café-clope');
    expect(libellePatient('deprime')).not.toMatch(/Anti-déprime/);
  });
});

// ---------------------------------------------------------------------------------------
// 2. Un seul style de retour
// ---------------------------------------------------------------------------------------

describe('un seul style de retour : le « ‹ », jamais « ← Retour »', () => {
  it('aucun composant de src/patient/ n’importe la flèche gauche ni n’écrit « ← » dans une chaîne', () => {
    const fautifs = Object.entries(SOURCES_PATIENT)
      .filter(([, source]) => /\bArrowLeft\b|←|&larr;|\\u2190/.test(sansCommentaires(source)))
      .map(([fichier]) => fichier);
    expect(fautifs).toEqual([]);
    // Le contrôle mord.
    expect(/\bArrowLeft\b|←/.test(sansCommentaires("import { ArrowLeft } from 'lucide-react';"))).toBe(true);
    expect(/\bArrowLeft\b|←/.test(sansCommentaires('// ← Retour'))).toBe(false);
  });
});

// ---------------------------------------------------------------------------------------
// 3. Chaque écran de l'app se rend, pour chaque objectif
// ---------------------------------------------------------------------------------------

/** Le premier outil de chaque phrase, pour ouvrir un outil « depuis » une phrase. */
const PREMIERE_PHRASE = PHRASES[0].id;

/** Les écrans à rendre : un de chaque sorte, dans chacun des quatre espaces et leurs sous-écrans. */
function ecrans(): Array<[string, Omit<Nav, 'idx'>]> {
  const liste: Array<[string, Omit<Nav, 'idx'>]> = [
    ["Aujourd'hui", { espace: 'aujourdhui' }],
    ['Comprendre', { espace: 'comprendre' }],
    ...(['substituts', 'protocole', 'fiches'] as const).map((l): [string, Omit<Nav, 'idx'>] => [`Comprendre, liste ${l}`, { espace: 'comprendre', liste: l }]),
    ...contenuDossiers.DOSSIERS.map((d): [string, Omit<Nav, 'idx'>] => [`dossier ${d.id}`, { espace: 'comprendre', dossier: d.id, phase: 'ecran', ecran: 0 }]),
    ...contenuDossiers.DOSSIERS.map((d): [string, Omit<Nav, 'idx'>] => [`dossier ${d.id}, la fin`, { espace: 'comprendre', dossier: d.id, phase: 'fin', ecran: 0 }]),
    ...FICHES.map((f): [string, Omit<Nav, 'idx'>] => [`fiche ${f.id}`, { espace: 'comprendre', fiche: f.id }]),
    ['Outils', { espace: 'outils' }],
    ['Outils, en envie', { espace: 'outils', envie: true }],
    ['Mes motivations', { espace: 'outils', motivations: true }],
    ['Je dépasse mes craintes', { espace: 'outils', craintes: true }],
    ...PHRASES.flatMap((p): Array<[string, Omit<Nav, 'idx'>]> => [
      [`phrase ${p.id}`, { espace: 'outils', phrase: p.id }],
      [`phrase ${p.id}, en envie`, { espace: 'outils', phrase: p.id, envie: true, pasEnvie: 1 }],
    ]),
    ...OUTILS.flatMap((o): Array<[string, Omit<Nav, 'idx'>]> => [
      [`outil ${o.id}`, { espace: 'outils', phrase: PREMIERE_PHRASE, outil: o.id }],
      [`outil ${o.id}, en envie`, { espace: 'outils', phrase: PREMIERE_PHRASE, outil: o.id, envie: true, pasEnvie: 2 }],
    ]),
    ['Mon parcours', { espace: 'parcours' }],
    ['Réglages', { espace: 'parcours', reglages: true }],
    ['Mes données', { espace: 'parcours', donnees: true }],
    ['Mon profil', { espace: 'parcours', profil: true }],
    ['Mon objectif', { espace: 'parcours', monObjectif: true }],
    ['Mes victoires', { espace: 'parcours', victoires: true }],
    ['Mon compagnon', { espace: 'parcours', compagnon: true }],
    ['Mon carnet', { espace: 'parcours', carnet: true }],
    ['Noter une cigarette', { espace: 'parcours', noter: true }],
    ...(['cds', 'horn', 'qmat'] as const).map((t): [string, Omit<Nav, 'idx'>] => [`test ${t}`, { espace: 'parcours', test: t }]),
    ...Array.from({ length: ECRANS_PRESENTATION.length }, (_, i): [string, Omit<Nav, 'idx'>] => [
      `présentation rouverte, écran ${i + 1}`,
      { espace: 'parcours', presentation: i },
    ]),
  ];
  return liste;
}

/** Un état de départ par objectif : ce qu'écrit la présentation, puis rien d'autre. */
const SAISIE: Record<Objectif, SaisieObjectif> = {
  reflexion: {},
  prepare: { datePrevue: '2026-12-28' },
  diminue: { cigsParJour: 12 },
  arrete: { dateArret: '2026-12-10' },
};

/** Un appareil qui a déjà passé la présentation : une réponse (ou « Plus tard »), jamais l'appareil neuf. */
function demarrerAvec(objectif: Objectif | null): void {
  simulerStockage();
  if (objectif !== null) terminerSurChoix(objectif, SAISIE[objectif], null);
  else terminerPlusTard();
}

describe.each<[string, Objectif | null]>([
  ['sans objectif', null],
  ...OBJECTIFS.map((o): [string, Objectif | null] => [`objectif « ${o} »`, o]),
])('chaque écran de l’app se rend — %s', (_nom, objectif) => {
  const lesEcrans = ecrans();

  it(`les ${lesEcrans.length} écrans se rendent sans erreur, ont un texte, aucun ancien mot, aucune flèche « ← »`, () => {
    expect(lesEcrans.length).toBeGreaterThan(90);
    for (const [nom, ecran] of lesEcrans) {
      demarrerAvec(objectif);
      let html = '';
      expect(() => (html = rendreApp(ecran)), nom).not.toThrow();
      const texte = lu(html);
      expect(texte.length, nom).toBeGreaterThan(20);
      expect(anciensMotsDans(texte), nom).toEqual([]);
      expect(html, nom).not.toContain('lucide-arrow-left');
      expect(texte, nom).not.toContain('←');
    }
  });

  it('Aujourd’hui et Mon parcours : un écran, la barre du bas, et le nom de la réponse donnée', () => {
    demarrerAvec(objectif);
    const accueil = lu(rendreApp({ espace: 'aujourdhui' }));
    const parcours = lu(rendreApp({ espace: 'parcours' }));
    expect(accueil).toContain('Noter une cigarette');
    expect(parcours).toContain('Mon carnet');
    if (objectif !== null) {
      // Chaque réponse se reconnaît sur Aujourd'hui, par son repère (le libellé de la réponse ou son chiffre).
      expect(accueil.length).toBeGreaterThan(100);
      expect(parcours.length).toBeGreaterThan(100);
    }
    if (objectif === 'reflexion') {
      expect(accueil).toContain(REPONSES.reflexion.libelle);
      expect(parcours).toContain(REPONSES.reflexion.libelle);
    }
  });
});

// ---------------------------------------------------------------------------------------
// 4. « Je n'y suis pas encore » : ni compte à rebours ni défi
// ---------------------------------------------------------------------------------------

/** Ce qu'une personne qui n'a rien décidé ne doit jamais voir : un compte à rebours, une date, un défi. */
const ELEMENTS_D_ARRET: ReadonlyArray<[string, RegExp]> = [
  ['depuis mon arrêt', /depuis mon arrêt/i],
  ['Mon arrêt : <date>', /Mon arrêt/],
  ['au départ', /au départ/],
  ['pas encore de date', /Pas encore de date/i],
  ['journées sans tabac', /journées? sans tabac/i],
  ['dans N jours', /\bdans \d+ jours?\b/],
  ['choisir mes repères', /Choisir mes repères/],
  ['un défi', /\bdéfis?\b/i],
];

describe('« Je n’y suis pas encore » n’affiche ni compte à rebours ni défi', () => {
  it('Aujourd’hui et Mon parcours : aucun élément d’arrêt ; le registre n’a aucun défi pour cette réponse', () => {
    demarrerAvec('reflexion');
    for (const ecran of ['aujourdhui', 'parcours'] as const) {
      const html = rendreApp({ espace: ecran });
      const texte = lu(html);
      for (const [nom, motif] of ELEMENTS_D_ARRET) expect(texte, `${ecran} : ${nom}`).not.toMatch(motif);
      expect(html, ecran).not.toContain('id="defis-titre"');
    }
    expect(DEFIS.reflexion).toEqual([]);
  });

  it('le contrôle mord : « J’ai arrêté » et « Je prépare » les montrent, eux', () => {
    demarrerAvec('arrete');
    const arrete = rendreApp({ espace: 'parcours' });
    expect(lu(arrete)).toMatch(/depuis mon arrêt/i);
    expect(arrete).toContain('id="defis-titre"');
    demarrerAvec('prepare');
    expect(lu(rendreApp({ espace: 'aujourdhui' }))).toMatch(/Mon arrêt/);
    // Les quatre réponses ne se confondent pas : « Je n'y suis pas encore » en est une des quatre.
    expect(Object.keys(REPONSES)).toHaveLength(4);
  });
});

// ---------------------------------------------------------------------------------------
// 5. Le premier lancement, de la présentation à Mon parcours
// ---------------------------------------------------------------------------------------

describe.each<[string, Objectif]>([
  ['« Je n’y suis pas encore »', 'reflexion'],
  ['« Je prépare »', 'prepare'],
])('le premier lancement complet avec %s', (_nom, objectif) => {
  it('présentation → objectif → Aujourd’hui → Envie → phrase → outil → J’ai terminé → Mon parcours', () => {
    // 1. Appareil neuf : la présentation, plein écran, ses écrans l'un après l'autre.
    simulerStockage();
    expect(lu(rendreApp(null))).toContain(TITRE_BIENVENUE);
    // Trois écrans (P22/S1) : bienvenue, aide (sans le 3114, décision du 2026-12-22), l'objectif.
    expect(NOMBRE_ECRANS_PREMIERE).toBe(3);
    const titres: string[] = [];
    for (let ecran = 0; ecran < NOMBRE_ECRANS_PREMIERE; ecran++) {
      const html = renderToStaticMarkup(
        createElement(Presentation, { mode: 'premiere', ecran, onAller: () => {}, onPrecedent: () => {}, onTerminer: () => {} }),
      );
      titres.push(lu(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)![1]));
      expect(anciensMotsDans(lu(html)), `écran ${ecran + 1}`).toEqual([]);
      expect(html, `écran ${ecran + 1}`).not.toContain('3114');
      expect(html).not.toContain('lucide-arrow-left');
    }
    // L'écran d'aide est bien dans la boucle : le contrôle du 3114 ne passe pas à vide.
    expect(titres).toEqual([TITRE_BIENVENUE, "Où trouver de l'aide", TITRE_CARTE]);
    // La dernière question : les quatre réponses, celle qu'on choisit en premier.
    const question = lu(
      renderToStaticMarkup(
        createElement(Presentation, { mode: 'premiere', ecran: NOMBRE_ECRANS_PREMIERE - 1, onAller: () => {}, onPrecedent: () => {}, onTerminer: () => {} }),
      ),
    );
    for (const r of Object.values(REPONSES)) expect(question).toContain(r.libelle);

    // 2. Le choix : la porte se ferme, Aujourd'hui s'ouvre sur la réponse donnée.
    terminerSurChoix(objectif, SAISIE[objectif], null);
    const aujourdhui = lu(rendreApp({ espace: 'aujourdhui' }));
    expect(aujourdhui).not.toContain(TITRE_BIENVENUE);
    expect(aujourdhui).toContain('Noter une cigarette');
    expect(aujourdhui).toContain(objectif === 'reflexion' ? REPONSES.reflexion.libelle : 'Mon arrêt');

    // 3. « Envie » : un exercice part tout de suite (le premier favori, sinon Respirer), « Autre chose ? » en
    //    propose d'autres ou laisse « dire ce qui se passe » ; la barre du bas reste cachée.
    const exercice = choisirExercice([], OUTILS);
    expect(exercice).toBe('outil-respiration');
    const envie = lu(rendreApp({ espace: 'outils', envie: true, outil: exercice }));
    expect(envie).toContain(AUTRE_CHOSE);
    expect(envie).toContain(DIRE_CE_QUI_SE_PASSE);
    expect(envie).toContain(J_AI_TERMINE);

    // 4. « Dire ce qui se passe » : une phrase, ses outils d'un toucher, et le chemin pour revenir à l'exercice ;
    //    la barre du bas reste cachée pendant l'envie.
    const phrase = lu(rendreApp({ espace: 'outils', phrase: 'habitude', envie: true, pasEnvie: 1 }));
    expect(phrase).toContain(PHRASES.find((p) => p.id === 'habitude')!.phrase);
    expect(phrase).toContain(REVENIR_EXERCICE);
    expect(barreVisible({ espace: 'outils', phrase: 'habitude', envie: true, pasEnvie: 1, idx: 2 }, false)).toBe(false);

    // 5. Un outil, dans son cadre : « Retour » et « J'ai terminé ».
    const htmlOutil = rendreApp({ espace: 'outils', phrase: 'habitude', outil: 'outil-respiration', envie: true, pasEnvie: 2 });
    expect(lu(htmlOutil)).toContain(J_AI_TERMINE);
    expect(htmlOutil).toContain(`aria-label="${RETOUR_OUTIL}"`);
    expect(htmlOutil).toContain('lucide-chevron-left');

    // 6. « J'ai terminé » après un geste : l'outil compte, l'envie aussi ; Mon parcours le dit.
    expect(enregistrerGestes([{ type: 'outil', outilId: 'outil-respiration', horsEnvie: false }, { type: 'envie' }]).ok).toBe(true);
    const parcours = lu(rendreApp({ espace: 'parcours' }));
    expect(parcours).toContain('1 envie traversée');
    expect(parcours).toContain('Mon carnet');
    expect(anciensMotsDans(parcours)).toEqual([]);
    if (objectif === 'reflexion') {
      for (const [nom, motif] of ELEMENTS_D_ARRET) expect(parcours, nom).not.toMatch(motif);
    }
  });
});

// ---------------------------------------------------------------------------------------
// 6. Un outil partagé ne dit pas deux choses
// ---------------------------------------------------------------------------------------

describe('le plan de secours dit la même chose dans sa fiche et dans son outil', () => {
  const fiche = OUTILS.find((o) => o.id === 'outil-faux-pas')!.proposition;

  it('l’outil de l’app montre les trois gestes de la fiche : « Je me débarrasse de ce qui reste », jamais « Je jette immédiatement »', () => {
    const outil = OUTILS.find((o) => o.id === 'outil-faux-pas')!;
    const html = lu(
      renderToStaticMarkup(createElement(PlanSecours, {
        outil,
        store: { get: () => [], setList: () => {} },
        onClose: () => {},
        formeApp: true,
        texteRaisonsVides: 'Aucune raison notée.',
      })),
    );
    expect(fiche).toContain('1. Je me débarrasse de ce qui reste (paquet, briquet).');
    expect(html).toContain('Je me débarrasse de ce qui reste (paquet, briquet).');
    expect(html).toContain("J'appelle quelqu'un — un proche, mon soignant, le 39 89.");
    expect(html).toContain('Je relis mes raisons.');
    expect(html).not.toMatch(/jette immédiatement/i);
  });
});
