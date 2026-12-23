/**
 * Passe d'ensemble du plan P22 (S9, T1) : un cas par point de la décision du 2026-12-22
 * (`docs/decisions/2026-12-22-app-patient-corrections-audit.md`) vérifiable sans navigateur, le numéro
 * du point en tête de chaque cas. Tout est lu dans le **rendu** : les phrases sont recopiées ici depuis
 * la décision, jamais importées des constantes de l'app (une phrase présente dans le code et jamais
 * affichée passerait). La taille des libellés de la barre (13 px) et ce qui se voit à l'œil relèvent du
 * navigateur : voir le bilan de `plans/P22/S9.md`.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import TitrationPatch from '../components/TitrationPatch';
import { DOSSIERS } from '../content/tabac/dossiers';
import { SECTIONS_PROTOCOLE, type SectionId } from '../content/tabac/modulation';
import { OUTILS } from '../content/tabac/outils';
import { FORMES_DATA } from '../content/tabac/substituts';
import { FICHES } from './compagnon/fiches';
import { QuestionSuite } from './objectif/ChoixObjectif';
import { OBJECTIF_VIDE } from './objectif/objectif';
import { fermerBulle, marquerPresentationVue } from './ouverture/etat';
import Presentation, { terminerPlusTard, terminerSurChoix } from './ouverture/Presentation';
import PatientApp from './PatientApp';
import type { Nav } from './navigation';
import PointDuJour from './pointDuJour/PointDuJour';
import ResultatTest from './profil/ResultatTest';
import { PHRASES } from './situations/phrases';
import Protocole, { CorpsAjuster } from './substituts/Protocole';
import { itemsDuTest, type TestId } from './tests/banque';
import { Question } from './tests/Question';
import type { Passation } from './tests/reponses';

// Banc d'essai des clics, sans navigateur (même principe que `substituts/Protocole.test.ts`) : tant que
// `etatDuBanc` est nul, `useState` est celui de React.
let etatDuBanc: ((initial: unknown) => [unknown, (valeur: unknown) => void]) | null = null;
vi.mock('react', async (importOriginal) => {
  const reel = await importOriginal<typeof import('react')>();
  return {
    ...reel,
    useState: (initial: unknown) =>
      etatDuBanc ? etatDuBanc(initial) : (reel.useState as (i: unknown) => unknown)(initial),
  };
});

/** Monte un composant hors de React : `rendre(props)` rend l'arbre, état gardé d'un appel à l'autre. */
function monter<P>(Composant: (props: P) => unknown): (props: P) => unknown {
  const casiers: unknown[] = [];
  return (props) => {
    let rang = 0;
    etatDuBanc = (initial) => {
      const k = rang++;
      if (!(k in casiers)) casiers[k] = initial;
      return [
        casiers[k],
        (valeur) => {
          casiers[k] = typeof valeur === 'function' ? (valeur as (v: unknown) => unknown)(casiers[k]) : valeur;
        },
      ];
    };
    try {
      return Composant(props);
    } finally {
      etatDuBanc = null;
    }
  };
}

interface Element {
  type: unknown;
  props: Record<string, unknown> & { children?: unknown };
}

function elements(noeud: unknown): Element[] {
  if (Array.isArray(noeud)) return noeud.flatMap(elements);
  if (noeud === null || typeof noeud !== 'object' || !('props' in noeud)) return [];
  const element = noeud as Element;
  return [element, ...elements(element.props.children)];
}

const rien = () => {};
const AUJOURD_HUI = '2026-12-15';

let stockage: Map<string, string>;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 15, 10, 0));
  appareilNeuf();
});

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
  delete (globalThis as { window?: unknown }).window;
});

function appareilNeuf(): void {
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
}

function poser(cle: string, valeur: unknown): void {
  stockage.set(cle, JSON.stringify(valeur));
}

/** Présentation faite, « Je prépare un arrêt », date choisie. */
function prepare(): void {
  appareilNeuf();
  terminerSurChoix('prepare', { datePrevue: '2026-12-28' }, null);
}

/** Texte visible d'un rendu : sans balise, entités remises en caractères, apostrophes et espaces normalisés. */
function lu(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/’/g, "'")
    .replace(/&nbsp;|\u00a0|\u202f/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** L'app entière, rendue sur un écran donné. */
function app(ecran: Omit<Nav, 'idx'>): string {
  const idx = ecran.envie ? (ecran.pasEnvie ?? 0) + 1 : 1;
  (globalThis as { window?: unknown }).window = { history: { state: { idx, ...ecran } } };
  return renderToStaticMarkup(createElement(PatientApp));
}

function presentation(mode: 'premiere' | 'revue', ecran: number): string {
  return renderToStaticMarkup(
    createElement(Presentation, { mode, ecran, onAller: rien, onPrecedent: rien, onTerminer: rien, onFermer: rien }),
  );
}

function protocole(section: SectionId): string {
  return renderToStaticMarkup(createElement(Protocole, { section, onBack: rien, onOuvrirOutil: rien }));
}

/** Tous les écrans d'un dossier, puis sa fin, à la suite. */
function dossier(id: string): string {
  const d = DOSSIERS.find((x) => x.id === id)!;
  return d.ecrans.map((_, i) => lu(app({ espace: 'comprendre', dossier: d.id, phase: 'ecran', ecran: i }))).join(' | ');
}

/** Les écrans que l'app peut montrer, lus un à un : de quoi dire qu'un mot n'y est nulle part. */
function tousLesEcrans(): Array<[string, string]> {
  const nav: Array<[string, Omit<Nav, 'idx'>]> = [
    ["Aujourd'hui", { espace: 'aujourdhui' }],
    ['Comprendre', { espace: 'comprendre' }],
    ...(['substituts', 'protocole', 'fiches'] as const).map((liste): [string, Omit<Nav, 'idx'>] => [
      `liste ${liste}`,
      { espace: 'comprendre', liste },
    ]),
    ...Object.keys(FORMES_DATA).map((f): [string, Omit<Nav, 'idx'>] => [`forme ${f}`, { espace: 'comprendre', forme: f }]),
    ...DOSSIERS.map((d): [string, Omit<Nav, 'idx'>] => [`fin ${d.id}`, { espace: 'comprendre', dossier: d.id, phase: 'fin', ecran: 0 }]),
    ...FICHES.map((f): [string, Omit<Nav, 'idx'>] => [`fiche ${f.id}`, { espace: 'comprendre', fiche: f.id }]),
    ['Outils', { espace: 'outils' }],
    ['Mes motivations', { espace: 'outils', motivations: true }],
    ...PHRASES.map((p): [string, Omit<Nav, 'idx'>] => [`phrase ${p.id}`, { espace: 'outils', phrase: p.id }]),
    ...OUTILS.map((o): [string, Omit<Nav, 'idx'>] => [`outil ${o.id}`, { espace: 'outils', phrase: PHRASES[0].id, outil: o.id }]),
    ['Mon parcours', { espace: 'parcours' }],
    ['Réglages', { espace: 'parcours', reglages: true }],
    ['Mes données', { espace: 'parcours', donnees: true }],
    ['Mon profil', { espace: 'parcours', profil: true }],
    ['Mon objectif', { espace: 'parcours', monObjectif: true }],
    ['Mes victoires', { espace: 'parcours', victoires: true }],
    ['Mon carnet', { espace: 'parcours', carnet: true }],
    ['Sources', { espace: 'parcours', sources: true }],
  ];
  return [
    ...nav.map(([nom, ecran]): [string, string] => [nom, lu(app(ecran))]),
    ...DOSSIERS.map((d): [string, string] => [`écrans ${d.id}`, dossier(d.id)]),
    ...SECTIONS_PROTOCOLE.map((s): [string, string] => [`protocole ${s.id}`, lu(protocole(s.id))]),
    ...[0, 1, 2].map((i): [string, string] => [`présentation ${i + 1}`, lu(presentation('premiere', i))]),
    ...[0, 1].map((i): [string, string] => [`présentation rouverte ${i + 1}`, lu(presentation('revue', i))]),
  ];
}

describe('P22 — « Écrans » de la décision, lus dans le rendu', () => {
  it('1 · « Envie » : la respiration est déjà lancée ; depuis Outils elle garde son bouton de départ', () => {
    prepare();
    const envie = lu(app({ espace: 'outils', envie: true, outil: 'outil-respiration' }));
    expect(envie).toContain('Pause');
    expect(envie).toContain('Arrêter');
    expect(envie).not.toContain("Démarrer l'exercice");
    const outils = lu(app({ espace: 'outils', phrase: PHRASES[0].id, outil: 'outil-respiration' }));
    expect(outils).toContain("Démarrer l'exercice");
  });

  it("2 · l'échelle d'envie n'a pas changé : onze cases, de 0 « aucune » à 10 « très forte »", () => {
    prepare();
    const html = app({ espace: 'outils', envie: true, outil: 'outil-respiration' });
    const cases = [...html.matchAll(/aria-label="(\d+) sur 10(?:, ([^"]+))?"/g)].map((m) => [Number(m[1]), m[2]]);
    expect(cases.map(([n]) => n)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(cases[0][1]).toBe('aucune');
    expect(cases[10][1]).toBe('très forte');
  });

  it("3 · Aujourd'hui : une seule carte « Ensuite », et « Voir le reste »", () => {
    prepare();
    const html = app({ espace: 'aujourdhui' });
    expect(html.match(/data-suite="/g)).toHaveLength(1);
    expect(lu(html)).toContain('Ensuite');
    expect(lu(html)).toContain('Voir le reste');
  });

  it("4 · la présentation : trois écrans, et « Je ne sais pas encore » à côté de « Valider »", () => {
    const titres = [0, 1, 2].map((i) => lu(presentation('premiere', i).match(/<h1[^>]*>([\s\S]*?)<\/h1>/)![1]));
    expect(titres).toEqual(['Bienvenue', "Où trouver de l'aide", 'Où en êtes-vous ?']);
    expect(lu(presentation('premiere', 0))).toContain('1 sur 3');
    const suite = renderToStaticMarkup(
      createElement(QuestionSuite, { objectif: 'prepare', de: null, etat: OBJECTIF_VIDE, jour: AUJOURD_HUI, onValider: rien }),
    );
    expect(suite).toMatch(/<div[^>]*><button type="submit"[^>]*>Valider<\/button><button[^>]*>Je ne sais pas encore<\/button><\/div>/);
  });

  it('4 · trois bulles, une par espace, chacune disparue une fois fermée', () => {
    appareilNeuf();
    terminerPlusTard();
    const bulles = {
      aujourdhui: 'Au centre de la barre, « Envie » lance tout de suite un exercice.',
      comprendre: 'Les substituts, des situations courantes et de courts dossiers pour comprendre ce qui se passe.',
      parcours: 'Votre objectif, votre carnet, et le chemin déjà fait. Pour tout effacer : la roue, puis « Mes données ».',
    } as const;
    for (const [espace, phrase] of Object.entries(bulles) as Array<[keyof typeof bulles, string]>) {
      expect(lu(app({ espace })), espace).toContain(phrase);
      fermerBulle(espace);
      expect(lu(app({ espace })), espace).not.toContain(phrase);
    }
    // La présentation rejouée ne les rouvre pas.
    marquerPresentationVue();
    expect(lu(app({ espace: 'aujourdhui' }))).not.toContain(bulles.aujourdhui);
  });

  it('5 · les noms neufs sont à leur place', () => {
    prepare();
    const comprendre = lu(app({ espace: 'comprendre' }));
    for (const nom of ['Les cinq formes', 'Ajuster au quotidien', 'Situations courantes', 'Pour comprendre']) {
      expect(comprendre).toContain(nom);
    }
    const parcours = app({ espace: 'parcours' });
    expect(parcours).toMatch(/<h1[^>]*>Mon parcours<\/h1>/);
    expect(lu(parcours)).toContain('Combien de cigarettes par jour cette semaine ?');
  });

  it('« Les cinq formes » (P23/S1) : « six formes » nulle part, et l\'ancienne fiche de la vapoteuse s\'ouvre encore', () => {
    prepare();
    for (const [nom, texte] of tousLesEcrans()) expect(texte, nom).not.toMatch(/six formes/i);
    const ancienne = app({ espace: 'comprendre', forme: 'vapoteuse' });
    expect(ancienne).toMatch(/<h1[^>]*>Vapoteuse<\/h1>/);
    for (const item of FORMES_DATA.vapoteuse.bonnesPratiques) expect(lu(ancienne)).toContain(lu(item));
  });

  it("5 · aucun ancien nom sur aucun écran, et « Parcours » seul n'est dit que par la barre du bas", () => {
    for (const objectif of ['prepare', 'diminue'] as const) {
      appareilNeuf();
      terminerSurChoix(objectif, objectif === 'prepare' ? { datePrevue: '2026-12-28' } : { cigsParJour: 12 }, null);
      const ecrans = tousLesEcrans();
      expect(ecrans.length).toBeGreaterThan(60);
      for (const [nom, texte] of ecrans) {
        expect(texte.length, nom).toBeGreaterThan(20);
        expect(texte, nom).not.toMatch(/Mes substituts|Bien utiliser mes substituts|Les fiches|Les dossiers|Donner mon chiffre/);
        const sansBarre = texte.replace('Accueil Comprendre Envie Outils Parcours', '');
        expect(sansBarre, nom).not.toMatch(/(?<!Mon )Parcours/);
      }
    }
  });

  it("6 · la question de profil : sur Aujourd'hui, et sur aucun autre écran", () => {
    appareilNeuf();
    terminerPlusTard();
    poser('etp.patient.pointDuJour', { jour: AUJOURD_HUI, humeur: null, confiance: null, passe: true });
    const titre = 'Une question pour mieux vous connaître';
    expect(lu(app({ espace: 'aujourdhui' }))).toContain(titre);
    for (const [nom, texte] of tousLesEcrans()) {
      if (nom !== "Aujourd'hui") expect(texte, nom).not.toContain(titre);
    }
  });

  it('7 · Mon parcours : trois rubriques, défi et compagnon repliés, le dessin sous le titre', () => {
    prepare();
    poser('etp.patient.progression', { outils: { 'outil-respiration': 1 }, enviesTraversees: 1, enviesAyantRapporte: 1 });
    const html = app({ espace: 'parcours' });
    const rubriques = [...html.matchAll(/<h2 class="eyebrow [^"]*pierreTitre[^"]*">([^<]*)<\/h2>/g)].map((m) => lu(m[1]));
    expect(rubriques).toEqual(['Mon objectif', 'Mon carnet', "Ce que j'ai fait"]);
    for (const [carte, titre] of [['defi', 'À essayer'], ['compagnon', 'Mon compagnon']]) {
      const bloc = new RegExp(`data-carte-repliee="${carte}"[^>]*><h2[^>]*><button[^>]*aria-expanded="false"[^>]*>([\\s\\S]*?)</button></h2><div id="[^"]*" hidden="">`);
      expect(lu(html.match(bloc)![1]), carte).toContain(titre);
    }
    expect(html.indexOf('>Mon parcours</h1>')).toBeLessThan(html.indexOf('<path'));
  });

  it('8 · la barre du bas dit « Accueil · Comprendre · Envie · Outils · Parcours »', () => {
    prepare();
    const barre = app({ espace: 'aujourdhui' }).match(/<nav[^>]*aria-label="Espaces"[^>]*>[\s\S]*?<\/nav>/)![0];
    expect(lu(barre)).toBe('Accueil Comprendre Envie Outils Parcours');
  });
});

describe('P22 — « Textes » de la décision, mot pour mot dans le rendu', () => {
  it("9 · l'accueil : la dose et le soignant ; « ni dose ni avis médical » n'est plus dit nulle part", () => {
    const bienvenue = lu(presentation('premiere', 0));
    expect(bienvenue).toContain("Elle ne fixe pas la dose : elle vous aide à l'ajuster, avec votre soignant.");
    expect(bienvenue).toContain('Elle ne remplace pas un professionnel de santé.');
    prepare();
    for (const [nom, texte] of tousLesEcrans()) expect(texte, nom).not.toContain('ni dose ni avis médical');
  });

  it("10 · « Ajuster mon patch » : sa phrase d'entrée, sans ajout", () => {
    expect(lu(protocole('ajuster'))).toContain('Ajuster mon patch Dans quel sens et à quel rythme moduler.');
  });

  it('11 · la butée : la phrase apparaît à la troisième hausse de suite, pas avant', () => {
    const phrase = "Vous pouvez en parler à un soignant si vous avez besoin d'aide pour ajuster.";
    const rendreCorps = monter(CorpsAjuster);
    const rendrePatch = monter(TitrationPatch);
    const corps = SECTIONS_PROTOCOLE.find((s) => s.id === 'ajuster')!.corps;
    const arbre = () => elements(rendreCorps({ corps, onOuvrirOutil: rien }));
    const patch = () => {
      const pose = arbre().find((e) => e.type === TitrationPatch)!;
      return elements(rendrePatch(pose.props as unknown as Parameters<typeof TitrationPatch>[0]));
    };
    const affiche = () =>
      lu(
        renderToStaticMarkup(
          createElement('div', null, ...(arbre().filter((e) => e.props['aria-live'] === 'polite').map((e) => e.props.children) as [])),
        ),
      );
    const hausse = () => (patch().find((e) => e.type === 'button' && e.props.children === '+ ¼')!.props.onClick as () => void)();
    // « L'envie de fumer persiste » (première case) rend les hausses possibles.
    (patch().find((e) => e.type === 'input')!.props.onChange as (e: unknown) => void)({ target: { checked: true } });
    hausse();
    hausse();
    expect(affiche()).toBe('');
    hausse();
    expect(affiche()).toBe(phrase);
  });

  it('12 · la découpe du patch (texte remplacé : décision du 2026-12-23, point 2)', () => {
    expect(lu(protocole('ajuster'))).toContain(
      "Les notices ne prévoient pas de couper les patchs. Des experts réunis par la HAS l'admettent pour ajuster la dose (2014). Certains patchs ne se coupent pas : demandez à votre pharmacien.",
    );
  });

  it('13 · trop de nicotine : rare, désagréable, et plus dite « sans danger »', () => {
    const observer = lu(protocole('observer'));
    expect(observer).toContain(
      "En avoir trop est rare. Les signes sont désagréables et passent en revenant à l'étape précédente. Les signes qui demandent un avis rapide sont dans « Les limites ».",
    );
    expect(observer).not.toMatch(/sans danger/i);
  });

  it('les mots de soignant ne sont plus lus nulle part (décision du 2026-12-23, point 11)', () => {
    prepare();
    const ecrans = tousLesEcrans();
    expect(ecrans.filter(([nom]) => nom.startsWith('forme '))).toHaveLength(6);
    for (const [nom, texte] of ecrans) {
      expect(texte, nom).not.toMatch(/lipothymie|céphalée|fébrilité|cf\. titration/i);
      if (nom !== 'protocole limites') expect(texte, nom).not.toMatch(/idées suicidaires/i);
    }
    const observer = lu(protocole('observer'));
    for (const mots of ['nervosité, agitation', 'maux de tête', 'impression de malaise, tête qui tourne']) {
      expect(observer).toContain(mots);
    }
  });

  it('14 · les médicaments sur ordonnance : dits, sans nom de molécule ni de marque', () => {
    const phrase =
      "Il existe aussi des médicaments sur ordonnance pour arrêter de fumer. Votre médecin peut vous dire s'ils vous conviennent.";
    expect(lu(presentation('premiere', 1))).toContain(phrase);
    prepare();
    expect(dossier('methodes-alternatives')).toContain(phrase);
    for (const [nom, texte] of tousLesEcrans()) {
      expect(texte, nom).not.toMatch(/varénicline|bupropion|cytisine|champix|zyban/i);
    }
  });

  it('15 · la vapoteuse : les deux phrases ajoutées après la phrase actuelle', () => {
    prepare();
    expect(dossier('vapoteuse')).toContain(
      'que les substituts nicotiniques. Beaucoup de personnes qui arrêtent ainsi continuent de vapoter longtemps. Le but final reste de se passer aussi de la vapoteuse, sans se presser.',
    );
  });

  it("16 et 17 · « Très mal » : le message (remplacé : décision du 2026-12-23, point 5), et le 3114 reste", () => {
    poser('etp.patient.pointDuJour', { jour: AUJOURD_HUI, humeur: 0, confiance: null, passe: false });
    const aide = lu(renderToStaticMarkup(createElement(PointDuJour, {})));
    expect(aide).toContain(
      "Vous n'allez pas bien, et cela compte. Quand on arrête de fumer, l'humeur peut baisser un temps, mais ce n'est pas forcément la seule cause. Parlez-en à un médecin, sans attendre que ça dure.",
    );
    expect(aide).not.toContain('signe de manque');
    expect(aide).toContain('3114');
  });

  it('17 · le 3114 est sorti de la présentation et reste sur Mon parcours', () => {
    for (const [mode, ecrans] of [['premiere', 3], ['revue', 2]] as const) {
      for (let i = 0; i < ecrans; i++) expect(lu(presentation(mode, i)), `${mode} ${i + 1}`).not.toContain('3114');
    }
    prepare();
    expect(lu(app({ espace: 'parcours' }))).toContain('3114');
  });

  it('18 (« Textes » 17) · les questionnaires rendent leur résultat en mots, sans score', () => {
    const passation = (test: TestId, indice: number): Passation => ({
      date: '2026-12-09T10:00:00.000Z',
      conditions: true,
      valeurs: Object.fromEntries(
        itemsDuTest(test).map((i) => [i.id, i.mode === 'choix' ? indice : i.mode === 'curseur' ? 50 : 10]),
      ),
    });
    const resultat = (test: TestId, p: Passation) => lu(renderToStaticMarkup(createElement(ResultatTest, { test, passation: p })));
    const cds = passation('cds', 1);
    Object.assign(cds.valeurs, { 'cds-3': 10, 'cds-5': 4 });
    expect(resultat('cds', cds)).toContain('Ce qui pèse le plus pour vous');
    const horn = passation('horn', 3);
    Object.assign(horn.valeurs, { 'horn-f': 0, 'horn-l': 0, 'horn-c': 0 });
    expect(resultat('horn', horn)).toContain('Ce que la cigarette vous apporte surtout');
    for (const t of [resultat('cds', cds), resultat('horn', horn)]) {
      expect(t).not.toMatch(/sur 15|\bscore\b|\/ ?\d/);
    }
  });

  it('18 (« Textes » 17) · le délai dit comme repère ; la question 0–100 réécrite, curseur sans valeur', () => {
    const question = (id: string) =>
      renderToStaticMarkup(createElement(Question, { item: itemsDuTest('cds').find((i) => i.id === id)!, onChange: rien }));
    expect(lu(question('cds-3'))).toContain('Ce délai est le repère le plus parlant de la dépendance physique.');
    const curseur = question('cds-1');
    expect(lu(curseur)).toContain('À quel point vous sentez-vous dépendant(e) de la cigarette ?');
    expect(curseur).toContain('aria-valuetext="pas encore de réponse"');
    expect(lu(curseur)).toContain('Déplacez le curseur pour répondre');
  });

  it('19 (« Textes » 18) · « D\'après : … » au bas des dossiers et des fiches, et la page « Sources »', () => {
    prepare();
    for (const d of DOSSIERS) {
      expect(lu(app({ espace: 'comprendre', dossier: d.id, phase: 'fin', ecran: 0 })), d.id).toContain("D'après : ");
    }
    // Deux fiches n'ont pas de source établie : elles n'affichent pas la ligne (S3).
    const sansSource = ['fiche-situations', 'fiche-confiance'];
    for (const f of FICHES) {
      const texte = lu(app({ espace: 'comprendre', fiche: f.id }));
      if (sansSource.includes(f.id)) expect(texte, f.id).not.toContain("D'après : ");
      else expect(texte, f.id).toContain("D'après : ");
    }
    expect(lu(app({ espace: 'parcours', reglages: true }))).toMatch(/À propos.*Sources/);
    const sources = lu(app({ espace: 'parcours', sources: true }));
    expect(sources).toContain('Les sources citées à la fin des dossiers et des fiches.');
    expect(sources).toContain('HAS');
  });

  it("19 (« Textes » 19) · les fiches relues et validées le 2026-12-22 sont dans la liste, sous leur titre validé", () => {
    prepare();
    const liste = lu(app({ espace: 'comprendre', liste: 'fiches' }));
    expect(liste).toContain('Les envies du matin');
    for (const titre of [
      'Obtenir des substituts',
      'Combien de temps garder les substituts',
      'Gommes, pastilles, spray : les bons gestes',
      'Enceinte ou allaitante : se faire aider',
      'Alcool et envie de fumer',
      'Cannabis et envie de fumer',
    ]) {
      expect(liste, titre).toContain(titre);
    }
  });
});
