/**
 * Passe d'ensemble du plan P23 (S12, T1) : les points « Avant la séance » de la décision du 2026-12-23
 * (`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`), le numéro du point en tête de
 * chaque cas. Tout est lu dans le **rendu** : les phrases sont recopiées ici depuis la décision et
 * `docs/patient/textes-p23.md`, jamais importées des constantes de l'app (une phrase présente dans le
 * code et jamais affichée passerait). Les points 3 et 7 se constatent par leur absence de changement.
 * Restent au navigateur (bilan de `plans/P23/S12.md`) : ce qui se voit sans défiler (19), « Passer » et
 * « Fermer » (16), la page soignants imprimée (28).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import pageSoignants from '../../public/soignants.html?raw';
import TitrationPatch from '../components/TitrationPatch';
import { DOSSIERS } from '../content/tabac/dossiers';
import { SECTIONS_PROTOCOLE, type SectionId } from '../content/tabac/modulation';
import BeneficesArretModule from '../features/tabac/benefices-arret/BeneficesArretModule';
import { AccuseNote } from './carnet/NoterCigarette';
import { FICHES } from './compagnon/fiches';
import { marquerPresentationVue } from './ouverture/etat';
import Presentation, { terminerPlusTard, terminerSurChoix } from './ouverture/Presentation';
import PatientApp from './PatientApp';
import type { Nav } from './navigation';
import PointDuJour from './pointDuJour/PointDuJour';
import PassationTest from './profil/PassationTest';
import { PHRASES } from './situations/phrases';
import { ETAT_VIDE } from './tests/reponses';
import Protocole, { CorpsAjuster } from './substituts/Protocole';

// Banc d'essai des clics, sans navigateur (même principe que `passeEnsembleP22.test.ts`) : tant que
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
/** Le « jour même » des cas (la Date est simulée). */
const JOUR = '2026-12-15';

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

/** Un appareil vide, la présentation déjà vue : sans cela l'app ne montre qu'elle. */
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
  marquerPresentationVue();
}

function poser(cle: string, valeur: unknown): void {
  stockage.set(cle, JSON.stringify(valeur));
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

function presentation(ecran: number): string {
  return renderToStaticMarkup(
    createElement(Presentation, { mode: 'premiere', ecran, onAller: rien, onPrecedent: rien, onTerminer: rien, onFermer: rien }),
  );
}

function protocole(section: SectionId): string {
  return renderToStaticMarkup(createElement(Protocole, { section, onBack: rien, onOuvrirOutil: rien }));
}

const accueil = () => app({ espace: 'aujourdhui' });
const parcours = () => app({ espace: 'parcours' });

function objectif(champs: Record<string, unknown>): void {
  poser('etp.patient.objectif', { journeesSansTabac: [], suiviHebdo: false, silences: {}, ...champs });
}

/** « J'ai arrêté » depuis le `dateArret`. */
function arrete(dateArret: string, champs: Record<string, unknown> = {}): void {
  objectif({ objectif: 'arrete', choisiLe: dateArret, dateArret, ...champs });
}

/** Une cigarette notée chacun de ces jours, sous la forme d'avant P23 (ni moment ni texte libre). */
function cigarettes(...jours: string[]): void {
  poser(
    'etp.patient.carnetConso',
    jours.map((jour, i) => ({ id: `c${i}`, dateHeure: `${jour}T08:00`, contexte: '', ressenti: '' })),
  );
}

describe('P23 — sécurité et patch', () => {
  it('1 · le plafond : à quatre quarts de plus, « + ¼ » s\'éteint et la phrase du maximum paraît', () => {
    const phrase = "C'est le maximum à régler seul. Si l'envie persiste, voyez votre soignant avant d'aller plus loin.";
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
    const quart = () => patch().find((e) => e.type === 'button' && e.props.children === '+ ¼')!;
    (patch().find((e) => e.type === 'input')!.props.onChange as (e: unknown) => void)({ target: { checked: true } });
    for (let i = 0; i < 4; i++) {
      expect(affiche(), `après ${i} hausses`).not.toContain(phrase);
      expect(quart().props.disabled, `après ${i} hausses`).toBeFalsy();
      (quart().props.onClick as () => void)();
    }
    expect(affiche()).toBe(phrase);
    expect(quart().props.disabled).toBe(true);
    // Le dessin n'est pas une limite du nombre de patchs qu'un soignant prescrit (textes-p23, 20).
    expect(lu(protocole('ajuster'))).toContain(
      "Ce dessin illustre la méthode : il ne limite pas le nombre de patchs qu'un soignant peut prescrire.",
    );
  });

  it('2 · la découpe : les notices, des experts réunis par la HAS ; jamais « la HAS le recommande »', () => {
    const texte = lu(protocole('ajuster'));
    expect(texte).toContain(
      "Les notices ne prévoient pas de couper les patchs. Des experts réunis par la HAS l'admettent pour ajuster la dose (2014). Certains patchs ne se coupent pas : demandez à votre pharmacien.",
    );
    expect(texte).not.toContain('La plupart des patchs se découpent');
    for (const s of SECTIONS_PROTOCOLE) expect(lu(protocole(s.id)), s.id).not.toMatch(/HAS le recommande/i);
  });

  it('3 · la consigne de nuit n\'a pas changé, pour le patch 16 h comme 24 h', () => {
    const fiche = lu(app({ espace: 'comprendre', forme: 'patch' }));
    expect(fiche).toContain('Patch (24 h / 16 h)');
    expect(fiche).toContain('Autant que possible, garder le patch la nuit pour ne pas manquer de nicotine le matin.');
    expect(fiche).toContain("Retirer le patch la nuit alors qu'on a besoin de nicotine au réveil (sauf sommeil perturbé → dose de nuit plus faible, ");
    expect(fiche).toContain('Gardez-le la nuit, pour ne pas manquer de nicotine au réveil.');
  });

  it('4 · le 3114 dans « Les limites » : la phrase, puis les numéros ; « Humeur très basse » reste à voir vite', () => {
    // Les numéros sont des liens d'appel : la balise laisse une espace avant la ponctuation.
    const limites = lu(protocole('limites')).replace(/ ([,.])/g, '$1');
    expect(limites).toContain('Idées suicidaires : appelez le 3114, gratuit, jour et nuit. En danger immédiat : le 15 ou le 112.');
    expect(protocole('limites')).toContain('href="tel:3114"');
    const vite = limites.indexOf('Voyez rapidement');
    expect(vite).toBeGreaterThan(limites.indexOf('Idées suicidaires'));
    expect(limites.indexOf('humeur très basse', vite)).toBeGreaterThan(vite);
  });

  it('5 · « Très mal » : la phrase neuve, puis les numéros', () => {
    poser('etp.patient.pointDuJour', { jour: JOUR, humeur: 0, confiance: null, passe: false });
    const html = renderToStaticMarkup(createElement(PointDuJour, {}));
    const texte = lu(html);
    const phrase =
      "Vous n'allez pas bien, et cela compte. Quand on arrête de fumer, l'humeur peut baisser un temps, mais ce n'est pas forcément la seule cause. Parlez-en à un médecin, sans attendre que ça dure.";
    expect(texte).toContain(phrase);
    expect(texte.indexOf('3114')).toBeGreaterThan(texte.indexOf(phrase));
    expect(texte).not.toContain('signe de manque');
  });

  it('6 · les médicaments : la consigne, avec la méthadone et le ropinirole', () => {
    const limites = lu(protocole('limites'));
    expect(limites).toContain(
      "Prévenez votre médecin ou votre pharmacien avant d'arrêter, ou si vous fumez nettement moins. Ne modifiez rien vous-même. Cette liste n'est pas complète : dites-lui tout ce que vous prenez, surtout un traitement psychiatrique.",
    );
    expect(limites).toContain('méthadone');
    expect(limites).toContain('ropinirole');
  });

  it('7 · les formes orales n\'ont pas changé, sans maximum', () => {
    const attendus: Record<string, string[]> = {
      gomme: [
        "Prendre une gomme dès que l'envie de fumer se fait sentir.",
        "Gérer « au coup par coup » : une gomme dès que l'envie réapparaît dans la journée.",
      ],
      pastille: ["Prendre une pastille dès que l'envie de fumer se fait sentir."],
      sublingual: ["Prendre un ou deux comprimés dès que l'envie se fait sentir."],
      spray: ["Une ou deux pulvérisations à chaque fois que l'envie de fumer se fait sentir."],
    };
    for (const [forme, phrases] of Object.entries(attendus)) {
      const texte = lu(app({ espace: 'comprendre', forme }));
      for (const phrase of phrases) expect(texte, forme).toContain(phrase);
      expect(texte, forme).not.toMatch(/maximum|pas plus de|par jour au plus/i);
    }
  });
});

describe('P23 — phrases, preuve et mots', () => {
  it('8 · 20 minutes : « La pression artérielle et la fréquence cardiaque baissent. », app et consultation', () => {
    const phrase = 'La pression artérielle et la fréquence cardiaque baissent.';
    arrete('2026-12-10');
    expect(lu(parcours())).toContain(phrase);
    const consultation = lu(renderToStaticMarkup(createElement(BeneficesArretModule)));
    expect(consultation).toContain(phrase);
    expect(`${lu(parcours())} ${consultation}`).not.toContain('redeviennent normales');
  });

  it('9 · après une cigarette notée, les premiers repères disent « En cours » au lieu d\'« Atteint »', () => {
    arrete('2026-12-10');
    const sans = lu(parcours());
    expect(sans).toContain('Atteint');
    expect(sans).not.toContain('En cours');
    cigarettes(JOUR);
    expect(lu(parcours())).toContain('En cours');
  });

  it('10 · « Bouger » : dix minutes de marche, un effet à court terme (app seule)', () => {
    const bouger = lu(app({ espace: 'outils', phrase: PHRASES[0].id, outil: 'outil-bouger' }));
    expect(bouger).toContain("Dix minutes de marche peuvent faire baisser l'envie sur le moment.");
    // La preuve est dite sur la carte de l'outil, sous la phrase qui le propose.
    const cartes = PHRASES.map((p) => lu(app({ espace: 'outils', phrase: p.id }))).join(' | ');
    expect(cartes).toContain("Effet montré sur l'envie, à court terme");
  });

  it('11 · les mots de soignant sont remplacés, et la liste des formes dit quoi faire', () => {
    expect(lu(app({ espace: 'comprendre', liste: 'substituts' }))).toContain('Choisissez la forme que vous utilisez.');
    expect(lu(app({ espace: 'comprendre', forme: 'patch' }))).toContain('voir « Ajuster mon patch »');
    const observer = lu(protocole('observer'));
    for (const mots of ['impression de malaise, tête qui tourne', 'maux de tête', 'nervosité, agitation']) {
      expect(observer).toContain(mots);
    }
    expect(observer).not.toMatch(/lipothymie|céphalée|fébrilité/i);
  });

  it('12 · « Les cinq formes », et « La vapoteuse » à part', () => {
    const liste = lu(app({ espace: 'comprendre', liste: 'substituts' }));
    expect(liste).toContain('Les cinq formes');
    expect(liste).toContain('Spray buccal La vapoteuse');
    expect(liste).not.toContain('six formes');
  });

  it('13 · « Qui est derrière l\'app » en tête d\'« À propos », la relecture dite à créer', () => {
    const reglages = lu(app({ espace: 'parcours', reglages: true }));
    expect(reglages).toContain("À propos Qui est derrière l'app Écrite par");
    expect(reglages).toContain('Relecture Comité de relecture à créer au sein de la CPTS');
    expect(reglages).toContain("Financement Aucun pour l'instant");
    expect(reglages).toContain('Contact Sera renseigné au déploiement');
    expect(reglages).not.toContain('Relue par');
  });

  it('14 · « Sources » : titre entier, date et site de chaque document', () => {
    const html = app({ espace: 'parcours', sources: true });
    expect(lu(html)).toContain(
      'Joint position of the French speaking society of pulmonology (SPLF) and tabacology (SFT) on e-cigarette use as a smoking cessation tool SPLF et SFT · 22 octobre 2020 · tobaccopreventioncessation.com',
    );
    const documents = [...html.matchAll(/<li><span[^>]*>([\s\S]*?)<\/span><span[^>]*>([\s\S]*?)<\/span><\/li>/g)];
    expect(documents.length).toBeGreaterThan(10);
    for (const [, titre, meta] of documents) expect(lu(meta), lu(titre)).toMatch(/[a-z0-9-]+\.[a-z]{2,}$/i);
  });

  it('15 · le reste à charge : la complémentaire santé solidaire', () => {
    expect(FICHES.map((f) => f.id)).toContain('fiche-obtenir-substituts');
    expect(lu(app({ espace: 'comprendre', fiche: 'fiche-obtenir-substituts' }))).toContain(
      'Avec la complémentaire santé solidaire et une ordonnance, les substituts remboursables sont pris en charge sans rien avancer.',
    );
  });

  it('16 · petits défauts : le quiz, le numéro, « Plus tard », « Cochez d\'abord », le lien réservé, le CDS', () => {
    const fin = lu(app({ espace: 'comprendre', dossier: 'vapoteuse', phase: 'fin', ecran: 0 }));
    expect(fin).toContain('Faire le quiz');
    expect(fin).not.toContain('Refaire le quiz');
    expect(lu(presentation(1))).toContain('Ce numéro reste dans Mon parcours, « À propos ».');
    expect(presentation(2)).toMatch(/<button type="button" class="btn btn--ghost">Plus tard<\/button>/);
    expect(lu(protocole('ajuster'))).toContain("Cochez d'abord ce que vous ressentez");
    // Le lien de sécurité n'est porté que par le dossier des substituts.
    const porteurs = DOSSIERS.filter((d) =>
      d.ecrans.some((_, i) =>
        lu(app({ espace: 'comprendre', dossier: d.id, phase: 'ecran', ecran: i })).includes(
          "Quand demander conseil avant d'ajuster seul",
        ),
      ),
    ).map((d) => d.id);
    expect(porteurs).toEqual(['nicotine-et-fumee']);
    expect(lu(renderToStaticMarkup(createElement(PassationTest, { test: 'cds', onReponse: rien, onTerminer: () => ({ ok: true, etat: ETAT_VIDE }) as const, onTermine: rien })))).toContain(
      'Fumez-vous des cigarettes, manufacturées ou roulées, tous les jours ?',
    );
  });
});

describe('P23 — l\'envie, le jour d\'arrêt, la reprise', () => {
  it('17 · pendant l\'envie : la forme rapide, « Voir le geste » et mes plans ; l\'exercice est déjà lancé', () => {
    arrete('2026-12-10');
    poser('etp.tabac.outil-si-alors', ['SI je bois mon café, ALORS je sors marcher.']);
    const envie = lu(app({ espace: 'outils', envie: true, outil: 'outil-respiration' }));
    expect(envie).toContain("Si un professionnel vous a conseillé une forme rapide (gomme, pastille, spray), c'est le moment de la prendre.");
    expect(envie).toContain('Voir le geste');
    expect(envie).toContain('Mes plans (1)');
    expect(envie).toContain('Pause');
  });

  it('18 · le jour d\'arrêt : « J\'arrête aujourd\'hui » en première carte, puis « Mon premier jour »', () => {
    terminerSurChoix('prepare', { datePrevue: JOUR }, null);
    const avant = lu(accueil());
    expect(avant.indexOf("J'arrête aujourd'hui")).toBeGreaterThan(-1);
    expect(avant.indexOf("J'arrête aujourd'hui")).toBeLessThan(avant.indexOf('Ensuite'));
    arrete(JOUR);
    const apres = lu(accueil());
    for (const phrase of [
      'Mon premier jour',
      "C'est parti. Une journée à la fois, et une envie à la fois.",
      "Le patch est posé, si j'en utilise un.",
      "J'ai mes gommes ou mes pastilles sur moi, si on m'en a conseillé.",
      'Tabac, briquet et cendrier sont hors de vue.',
      "Quelqu'un sait que j'arrête aujourd'hui.",
    ]) {
      expect(apres, phrase).toContain(phrase);
    }
    expect(accueil().match(/type="checkbox"/g)?.length).toBeGreaterThanOrEqual(4);
  });

  it('19 · après une cigarette : le message et le plan de secours ; plus court à la suivante', () => {
    const accuse = (lequel: 'premiere' | 'suivante') =>
      lu(renderToStaticMarkup(createElement(AccuseNote, { accuse: lequel, onOuvrirPlan: rien, onOuvrirFiche: rien })));
    expect(accuse('premiere')).toContain(
      "C'est noté. Un écart n'efface pas le chemin fait : vos repères restent. Ce qui compte maintenant, c'est la prochaine envie. Ouvrir mon plan de secours",
    );
    expect(accuse('suivante')).toBe(
      "C'est noté. Vous pouvez encore choisir ce que vous faites de la prochaine envie. Ouvrir mon plan de secours",
    );
  });

  it('20 · « J\'ai repris » : proposé après trois jours de cigarettes sur sept, et à la main', () => {
    const phrase = 'Vous avez noté des cigarettes plusieurs jours cette semaine. Ça arrive souvent, et ce que vous avez appris reste.';
    arrete('2026-12-01');
    cigarettes('2026-12-13', '2026-12-14');
    expect(lu(accueil())).not.toContain(phrase);
    cigarettes('2026-12-13', '2026-12-14', JOUR);
    const due = lu(accueil());
    expect(due).toContain('Où en êtes-vous ?');
    expect(due).toContain(phrase);
    for (const choix of ['Je continue mon arrêt', 'Je choisis une nouvelle date', "Je diminue pour l'instant", 'Pas maintenant']) {
      expect(due, choix).toContain(choix);
    }
    appareilNeuf();
    arrete('2026-12-01');
    expect(lu(parcours())).toContain("J'ai repris");
    appareilNeuf();
    objectif({ objectif: 'prepare', choisiLe: JOUR, arretPrecedent: { debut: '2026-12-01', fin: '2026-12-13' } });
    expect(lu(parcours())).toContain('Mon arrêt précédent : 12 jours');
  });

  it('21 · le premier écran ; « Plus tard » : l\'accueil de qui hésite, sans réponse gardée, la question le lendemain', () => {
    appareilNeuf();
    expect(lu(presentation(0))).toContain(
      "Que vous ayez décidé ou non d'arrêter, cette application réunit des informations et des outils, à votre rythme.",
    );
    terminerPlusTard();
    const soir = lu(accueil());
    expect(soir).toContain('Pour commencer à y voir clair');
    expect(soir).not.toContain('Où en êtes-vous ?');
    expect(JSON.parse(stockage.get('etp.patient.objectif') ?? '{}').objectif ?? null).toBeNull();
    vi.setSystemTime(new Date(2026, 11, 16, 10, 0));
    expect(lu(accueil())).toContain('Où en êtes-vous ?');
  });

  it('24 · l\'alcool et « autre chose » : sur « Noter une cigarette » et dans « SI… ALORS… »', () => {
    arrete('2026-12-10');
    const noter = lu(app({ espace: 'parcours', noter: true }));
    expect(noter).toContain("avec de l'alcool");
    expect(noter).toContain('autre chose');
    expect(noter).not.toContain('Avec vos mots, si vous voulez');
    expect(lu(app({ espace: 'parcours', noter: true, moment: 'autre' }))).toContain('Avec vos mots, si vous voulez');
    expect(lu(app({ espace: 'outils', outil: 'outil-si-alors' }))).toContain("je bois de l'alcool");
  });

  it('27 · un pas à lire se coche par « C\'est fait », que la personne touche elle-même', () => {
    terminerSurChoix('prepare', { datePrevue: '2026-12-28' }, null);
    // Qu'une visite ne coche rien se joue en touchant : `espaces/renduAujourdhui.test.tsx`.
    const html = accueil();
    expect(lu(html)).toContain('Prévoir mes aides');
    expect(lu(html)).toContain("C'est fait");
  });

  it('28 · la page des soignants : le titre et la position sur le plafond', () => {
    const texte = lu(pageSoignants.slice(pageSoignants.indexOf('<body>')));
    expect(texte).toContain("« En chemin » : une app pour accompagner l'arrêt du tabac entre deux rendez-vous");
    expect(texte).toContain('Ce plafond est un choix de prudence');
  });
});

describe('P23 — une donnée d\'avant le plan s\'ouvre sans perte', () => {
  it('carnet et objectif sans les champs neufs : lus, affichés, inchangés', () => {
    const objectifAvant = {
      objectif: 'arrete',
      choisiLe: '2026-11-20',
      dateArret: '2026-11-20',
      journeesSansTabac: ['2026-11-21', '2026-11-22'],
      suiviHebdo: false,
      silences: {},
      depart: { valeur: 14, date: '2026-11-01' },
    };
    const carnetAvant = [{ id: 'a1', dateHeure: '2026-11-25T09:10', contexte: 'au travail', ressenti: 'stressé' }];
    poser('etp.patient.objectif', objectifAvant);
    poser('etp.patient.carnetConso', carnetAvant);
    accueil();
    const rendu = lu(parcours());
    const carnet = lu(app({ espace: 'parcours', carnet: true }));
    expect(carnet).toContain('au travail');
    expect(carnet).toContain('stressé');
    expect(rendu).toContain("J'ai repris");
    expect(rendu).not.toContain('arrêt précédent');
    expect(JSON.parse(stockage.get('etp.patient.objectif')!)).toEqual(objectifAvant);
    expect(JSON.parse(stockage.get('etp.patient.carnetConso')!)).toEqual(carnetAvant);
  });
});
