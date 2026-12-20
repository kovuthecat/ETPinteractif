/**
 * Passe d'ensemble du plan P21 (S4, T1) : ce que S1 (le repère « à préparer » de l'outil), S2 (la fenêtre en
 * pleine envie) et S3 (le champ du carnet) ont vérifié chacune de leur côté, suivi d'une pensée à l'autre.
 * Les contrôles déjà tenus par un module (textes mot pour mot, états de chaque écran) restent chez lui ; ne
 * sont écrits ici que les trous d'une lecture d'ensemble :
 *
 *  1. une pensée notée dans la fenêtre d'envie arrive à l'outil (« 1 pensée à préparer »), reçoit sa réponse,
 *     et le repère disparaît au profit d'une carte de plus — sans que l'exercice ait été quitté ;
 *  2. une pensée écrite au carnet suit le même chemin ; la cigarette supprimée, la pensée reste dans l'outil ;
 *     la pensée retirée de l'outil, la cigarette la garde ;
 *  3. la même pensée notée en envie puis au carnet (ou l'inverse) n'est qu'une dans l'outil ;
 *  4. sauvegarde puis restauration (« Mes données ») : la pensée de la cigarette et celle de l'outil
 *     reviennent ; « Tout effacer » efface les deux.
 *
 * Aucun navigateur ici : chaque geste passe par le composant réel qui le reçoit (la fenêtre et son formulaire,
 * le champ du formulaire de la cigarette, les écrans de l'outil), rejoué comme une fonction sur un banc
 * d'essai ; jamais un appel direct à `noterPensee`. Ce qui se voit à l'œil est joué au navigateur
 * (`/verif-visuelle`) et jugé dans `docs/patient/VALIDATION.md`.
 */
import { createElement, isValidElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import FinEnvie from './envie/FinEnvie';
import NoterPensee, { FenetrePensee } from './envie/NoterPensee';
import FormulaireCigarette from './carnet/FormulaireCigarette';
import { lireEntrees } from './carnet/entreesCarnet';
import { CLE_CARNET } from './carnet/lireCarnet';
import NoterCigarette from './carnet/NoterCigarette';
import PatientCarnet, { EntreeCarnet } from './carnet/PatientCarnet';
import { exporterDonnees, importerDonnees } from './lib/donnees';
import { effacerDonneesPatient, listerClesDonnees } from './lib/storage';
import { Choisir, Recapitulatif, Repondre } from './pensees/ecrans';
import MesPenseesPieges from './pensees/MesPenseesPieges';
import {
  CLE_PENSEES,
  PENSEES_VIDES,
  basculerPensee,
  cartes,
  changerReponse,
  cleLibre,
  ecrirePensees,
  lirePensees,
  type Pensees,
} from './pensees/pensees';
import { PREFIXE_PENSEE_CARNET, penseesAPreparer } from './pensees/textes';
import CadreOutil from './situations/CadreOutil';
import PatientSituations from './situations/PatientSituations';

// ---------------------------------------------------------------------------------------
// Banc d'essai : tant que `harnais` est nul, les crochets sont ceux de React (les rendus en chaîne n'y voient
// rien) ; sinon un composant est rejoué comme une fonction, état gardé d'un rendu à l'autre, pour appeler les
// rappels de l'arbre rendu. Les effets ne tournent pas. (Même principe que `envie/rendu.test.ts`.)
// ---------------------------------------------------------------------------------------

interface Harnais {
  useState: (initial: unknown) => [unknown, (valeur: unknown) => void];
  useRef: (initial: unknown) => { current: unknown };
}
let harnais: Harnais | null = null;
vi.mock('react', async (importOriginal) => {
  const reel = await importOriginal<typeof import('react')>();
  return {
    ...reel,
    useState: (initial: unknown) => (harnais ? harnais.useState(initial) : (reel.useState as (i: unknown) => unknown)(initial)),
    useRef: (initial: unknown) => (harnais ? harnais.useRef(initial) : (reel.useRef as (i: unknown) => unknown)(initial)),
    useEffect: (...args: Parameters<typeof reel.useEffect>) => (harnais ? undefined : reel.useEffect(...args)),
    useCallback: <T,>(fn: T, deps: readonly unknown[]) => (harnais ? fn : reel.useCallback(fn as never, deps)),
    useMemo: <T,>(fabrique: () => T, deps: readonly unknown[]) => (harnais ? fabrique() : reel.useMemo(fabrique, deps)),
    useId: () => (harnais ? ':banc:' : reel.useId()),
  };
});

const rien = () => {};

/** Un composant rejoué comme une fonction : chaque appel du résultat rend son arbre, l'état gardé. */
function monter<P>(Composant: (props: P) => unknown, props: () => P): () => ReactElement {
  const casiers = new Map<number, unknown>();
  let rang = 0;
  const banc: Harnais = {
    useState: (initial) => {
      const k = rang++;
      if (!casiers.has(k)) casiers.set(k, typeof initial === 'function' ? (initial as () => unknown)() : initial);
      return [
        casiers.get(k),
        (valeur) => {
          casiers.set(k, typeof valeur === 'function' ? (valeur as (v: unknown) => unknown)(casiers.get(k)) : valeur);
        },
      ];
    },
    useRef: (initial) => {
      const k = rang++;
      if (!casiers.has(k)) casiers.set(k, { current: initial });
      return casiers.get(k) as { current: unknown };
    },
  };
  return () => {
    // Les props se calculent avant le banc : elles peuvent elles-mêmes rendre un autre composant monté.
    const lesProps = props();
    rang = 0;
    harnais = banc;
    try {
      return Composant(lesProps) as ReactElement;
    } finally {
      harnais = null;
    }
  };
}

type Noeud = ReactElement<Record<string, unknown>>;

/** Les éléments d'un arbre rendu, en profondeur — enfants et props qui portent des éléments (`enTete`, `pied`). */
function* elements(noeud: unknown): Generator<Noeud> {
  if (Array.isArray(noeud)) {
    for (const n of noeud) yield* elements(n);
  } else if (isValidElement<Record<string, unknown>>(noeud)) {
    yield noeud;
    for (const valeur of Object.values(noeud.props)) yield* elements(valeur);
  }
}

function tous(arbre: unknown, type: unknown): Noeud[] {
  return [...elements(arbre)].filter((x) => x.type === type);
}

function trouver<P>(arbre: unknown, type: unknown): P {
  const e = tous(arbre, type)[0];
  expect(e, 'élément introuvable').toBeTruthy();
  return e.props as P;
}

/** Texte visible d'un rendu en chaîne : sans balise, entités remises en caractères, espaces normalisés. */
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

beforeEach(() => {
  simulerStockage();
});

afterEach(() => {
  harnais = null;
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

// ---------------------------------------------------------------------------------------
// Les trois entrées et l'outil, chacun par le composant qui reçoit le geste
// ---------------------------------------------------------------------------------------

type PropsNoter = Parameters<typeof NoterPensee>[0];
type PropsFenetre = Parameters<typeof FenetrePensee>[0];
type PropsForm = Parameters<typeof FormulaireCigarette>[0];
type PropsRecap = Parameters<typeof Recapitulatif>[0];
type PropsRepondre = Parameters<typeof Repondre>[0];
type PropsChoisir = Parameters<typeof Choisir>[0];
type PropsEntree = Parameters<typeof EntreeCarnet>[0];

const OUTIL_ENVIE = 'outil-respiration';
const PENSEE_ENVIE = 'Juste une, pour me calmer.';
const PENSEE_CARNET = "Sans cigarette, le café n'a pas de goût.";

/** Un exercice en pleine envie : l'écran réel, et ce que l'exercice aurait pu appeler pour être quitté. */
function exerciceEnEnvie() {
  const sorties = { onFinEnvie: vi.fn(), onCloseOutil: vi.fn(), onOpenOutil: vi.fn() };
  const rendu = monter(PatientSituations, () => ({
    onBack: rien,
    onNavigate: rien,
    situation: null,
    outil: OUTIL_ENVIE,
    onOpenSituation: rien,
    onOtherSituation: rien,
    onOpenMotivations: rien,
    envie: true,
    ...sorties,
  }));
  return { rendu, sorties };
}

/** « Noter une pensée-piège » en envie : ouvrir, écrire dans le champ de la fenêtre, « Garder » (formulaire). */
function noterEnEnvie(texte: string) {
  const { rendu, sorties } = exerciceEnEnvie();
  const noter = () => trouver<PropsNoter>(rendu(), NoterPensee);
  noter().onOuvrir();
  expect(noter().ouvert).toBe(true);
  // La fenêtre telle que le bouton la rend à partir des props que l'écran lui donne.
  const fenetre = tous(monter(NoterPensee, noter)(), FenetrePensee)[0];
  expect(fenetre, 'la fenêtre est ouverte').toBeTruthy();
  const rendreFenetre = monter(FenetrePensee, () => fenetre.props as unknown as PropsFenetre);
  const champ = [...elements(rendreFenetre())].find((e) => e.type === 'textarea')!;
  (champ.props.onChange as (e: { target: { value: string } }) => void)({ target: { value: texte } });
  const form = [...elements(rendreFenetre())].find((e) => e.type === 'form')!;
  (form.props.onSubmit as (e: { preventDefault: () => void }) => void)({ preventDefault: rien });
  return { rendu, sorties, noter };
}

/** « Noter une cigarette » avec la pensée d'avant : le champ du formulaire, puis « Ajouter » (formulaire). */
function noterAuCarnet(pensee: string): { onNotee: ReturnType<typeof vi.fn> } {
  const onNotee = vi.fn();
  const ecran = monter(NoterCigarette, () => ({ onBack: rien, onNotee }));
  const props = () => trouver<PropsForm>(ecran(), FormulaireCigarette);
  const formulaire = () => monter(FormulaireCigarette, props)();
  // Le champ de la pensée : le seul à limiter sa longueur à 120.
  const champ = [...elements(formulaire())].find((e) => e.type === 'input' && e.props.maxLength === 120)!;
  expect(champ, 'le champ de la pensée').toBeTruthy();
  (champ.props.onChange as (e: { target: { value: string } }) => void)({ target: { value: pensee } });
  expect(props().valeur.pensee).toBe(pensee);
  const form = [...elements(formulaire())].find((e) => e.type === 'form')!;
  (form.props.onSubmit as (e: { preventDefault: () => void }) => void)({ preventDefault: rien });
  return { onNotee };
}

/** L'outil « Mes pensées-pièges », ouvert à neuf (il relit le disque à l'ouverture), à son étape de départ. */
function ouvrirOutil() {
  return monter(MesPenseesPieges, () => ({ onOuvrirOutil: rien }));
}

/** Les cartes montrées par le récapitulatif de l'outil, rendu en chaîne. */
function recapEnChaine(): string {
  return lu(renderToStaticMarkup(createElement(MesPenseesPieges, { onOuvrirOutil: rien, etape: { nom: 'recap' } })));
}

/** Un appareil où l'outil a déjà une carte : sans carte, l'outil s'ouvre sur le choix, pas sur le récapitulatif. */
function avecUneCarte(): Pensees {
  let p = PENSEES_VIDES;
  p = basculerPensee(p, 'juste-une');
  p = changerReponse(p, 'juste-une', 'Je connais cette pensée. Je peux attendre un peu avant de décider.');
  ecrirePensees(p);
  return p;
}

/**
 * Toucher « N pensée(s) à préparer », écrire la réponse dans le champ de l'écran, « Garder » : le parcours de
 * l'outil, de la pensée notée à sa réponse. Rend le récapitulatif d'après.
 */
function preparerEtRepondre(pensee: string, reponse: string): { etapeFinale: ReactElement } {
  const outil = ouvrirOutil();
  const avant = trouver<PropsRecap>(outil(), Recapitulatif);
  expect(avant.nbAPreparer).toBeGreaterThan(0);
  avant.onPreparer();
  const ecran = outil();
  const props = trouver<PropsRepondre>(ecran, Repondre);
  expect(props.pensee).toBe(pensee);
  // Le champ de la réponse de l'écran : on y écrit, puis « Garder ».
  const champ = [...elements(Repondre(props))].find((e) => e.type === 'textarea')!;
  (champ.props.onChange as (e: { target: { value: string } }) => void)({ target: { value: reponse } });
  trouver<PropsRepondre>(outil(), Repondre).onGarder();
  return { etapeFinale: outil() };
}

// ---------------------------------------------------------------------------------------
// 1. Une pensée notée en pleine envie, jusqu'à sa réponse
// ---------------------------------------------------------------------------------------

describe('une pensée notée en pleine envie arrive à l’outil, puis à sa réponse', () => {
  it('fenêtre → « 1 pensée à préparer » → réponse gardée → plus de repère, une carte de plus', () => {
    avecUneCarte();
    expect(cartes(lirePensees())).toHaveLength(1);

    const { rendu, sorties, noter } = noterEnEnvie(`  ${PENSEE_ENVIE}  `);
    // La pensée est dans l'outil (relue sur disque), la fenêtre fermée, la ligne à la place du bouton.
    expect(lirePensees().libres).toEqual([PENSEE_ENVIE]);
    expect(noter().ouvert).toBe(false);
    expect(noter().notee).toBe(true);

    // L'exercice n'a pas été quitté : toujours le cadre de Respirer, aucune sortie appelée, pas de fin d'envie.
    expect(tous(rendu(), CadreOutil)).toHaveLength(1);
    expect(tous(rendu(), FinEnvie)).toHaveLength(0);
    for (const sortie of Object.values(sorties)) expect(sortie).not.toHaveBeenCalled();

    // Dans l'outil, le repère est en tête, avant la carte, et ne montre pas la pensée.
    const recap = recapEnChaine();
    expect(recap).toContain(penseesAPreparer(1));
    expect(recap.indexOf(penseesAPreparer(1))).toBeLessThan(recap.indexOf(cartes(lirePensees())[0].pensee));
    expect(recap).not.toContain(PENSEE_ENVIE);
    expect(trouver<PropsRecap>(ouvrirOutil()(), Recapitulatif).nbAPreparer).toBe(1);

    // La réponse, par le parcours de l'outil.
    const { etapeFinale } = preparerEtRepondre(PENSEE_ENVIE, 'Je respire, et je décide après.');
    const apres = trouver<PropsRecap>(etapeFinale, Recapitulatif);
    expect(apres.nbAPreparer).toBe(0);
    expect(apres.cartes).toHaveLength(2);
    expect(lirePensees().reponses[cleLibre(PENSEE_ENVIE)]).toBe('Je respire, et je décide après.');

    // Relu à neuf : plus de repère, la carte de la pensée, finie sur sa réponse.
    const t = recapEnChaine();
    expect(t).not.toContain('à préparer');
    expect(t).toContain(`« ${PENSEE_ENVIE} »`);
    expect(t).toContain('Je respire, et je décide après.');
    expect(cartes(lirePensees())).toHaveLength(2);
  });

  it('une fenêtre fermée sans « Garder » n’envoie rien à l’outil : pas de repère', () => {
    avecUneCarte();
    const { rendu } = exerciceEnEnvie();
    const noter = () => trouver<PropsNoter>(rendu(), NoterPensee);
    noter().onOuvrir();
    noter().onFermer();
    expect(lirePensees().libres).toEqual([]);
    expect(recapEnChaine()).not.toContain('à préparer');
  });
});

// ---------------------------------------------------------------------------------------
// 2. Une pensée écrite au carnet : le même chemin, puis deux vies séparées
// ---------------------------------------------------------------------------------------

describe('une pensée écrite au carnet arrive à l’outil, puis les deux vivent séparément', () => {
  it('champ du carnet → « 1 pensée à préparer » → réponse gardée → plus de repère, une carte de plus', () => {
    avecUneCarte();
    const { onNotee } = noterAuCarnet(`  ${PENSEE_CARNET} `);
    expect(onNotee).toHaveBeenCalledTimes(1);

    // La cigarette porte la pensée, l'outil l'a reçue : relus sur disque.
    expect(lireEntrees()[0].pensee).toBe(PENSEE_CARNET);
    expect(lirePensees().libres).toEqual([PENSEE_CARNET]);

    expect(recapEnChaine()).toContain(penseesAPreparer(1));
    const { etapeFinale } = preparerEtRepondre(PENSEE_CARNET, 'Le café a du goût aussi sans cigarette.');
    const apres = trouver<PropsRecap>(etapeFinale, Recapitulatif);
    expect(apres.nbAPreparer).toBe(0);
    expect(apres.cartes).toHaveLength(2);
    expect(recapEnChaine()).not.toContain('à préparer');
  });

  it('la cigarette supprimée (écran du carnet), la pensée reste dans l’outil, avec sa réponse', () => {
    avecUneCarte();
    noterAuCarnet(PENSEE_CARNET);
    preparerEtRepondre(PENSEE_CARNET, 'Je peux attendre un peu.');

    const carnet = monter(PatientCarnet, () => ({ onBack: rien, onNoter: rien }));
    const entree = tous(carnet(), EntreeCarnet).find((e) => (e.props as unknown as PropsEntree).entree.pensee === PENSEE_CARNET);
    expect(entree, 'la cigarette est dans le carnet').toBeTruthy();
    (entree!.props.onSupprimer as () => void)();

    expect(lireEntrees()).toEqual([]);
    expect(lirePensees().libres).toEqual([PENSEE_CARNET]);
    expect(recapEnChaine()).toContain('Je peux attendre un peu.');
  });

  it('la pensée retirée de l’outil (écran « Choisir »), la cigarette la garde et l’affiche', () => {
    avecUneCarte();
    noterAuCarnet(PENSEE_CARNET);
    expect(lirePensees().libres).toEqual([PENSEE_CARNET]);

    const outil = monter(MesPenseesPieges, () => ({ onOuvrirOutil: rien, etape: { nom: 'choisir' as const } }));
    trouver<PropsChoisir>(outil(), Choisir).onRetirerLibre(PENSEE_CARNET);

    expect(lirePensees().libres).toEqual([]);
    expect(lireEntrees()[0].pensee).toBe(PENSEE_CARNET);
    expect(lu(renderToStaticMarkup(createElement(PatientCarnet, { onBack: rien, onNoter: rien })))).toContain(
      `${PREFIXE_PENSEE_CARNET} ${PENSEE_CARNET}`,
    );
  });
});

// ---------------------------------------------------------------------------------------
// 3. La même pensée par deux entrées : une seule dans l'outil
// ---------------------------------------------------------------------------------------

describe('la même pensée notée en envie puis au carnet (ou l’inverse) n’est qu’une dans l’outil', () => {
  it('envie puis carnet : une pensée, un seul repère', () => {
    avecUneCarte();
    noterEnEnvie('Juste une, ça ne compte pas.');
    noterAuCarnet('  Juste une, ça ne compte pas.  ');
    expect(lirePensees().libres).toEqual(['Juste une, ça ne compte pas.']);
    expect(recapEnChaine()).toContain(penseesAPreparer(1));
    expect(recapEnChaine()).not.toContain(penseesAPreparer(2));
    // La cigarette, elle, garde sa pensée.
    expect(lireEntrees()[0].pensee).toBe('Juste une, ça ne compte pas.');
  });

  it('carnet puis envie : une pensée, un seul repère', () => {
    avecUneCarte();
    noterAuCarnet('Juste une, ça ne compte pas.');
    noterEnEnvie('Juste une, ça ne compte pas.');
    expect(lirePensees().libres).toEqual(['Juste une, ça ne compte pas.']);
    expect(trouver<PropsRecap>(ouvrirOutil()(), Recapitulatif).nbAPreparer).toBe(1);
  });

  it('deux pensées différentes, une par entrée : deux repères, dans l’ordre où elles sont arrivées', () => {
    avecUneCarte();
    noterEnEnvie(PENSEE_ENVIE);
    noterAuCarnet(PENSEE_CARNET);
    expect(lirePensees().libres).toEqual([PENSEE_ENVIE, PENSEE_CARNET]);
    expect(recapEnChaine()).toContain(penseesAPreparer(2));
  });
});

// ---------------------------------------------------------------------------------------
// 4. Sauvegarde, restauration, « Tout effacer »
// ---------------------------------------------------------------------------------------

describe('« Mes données » : la pensée de la cigarette et celle de l’outil, sauvegardées, restaurées, effacées', () => {
  it('sauvegarde puis restauration : les deux reviennent ; « Tout effacer » efface les deux', () => {
    avecUneCarte();
    noterEnEnvie(PENSEE_ENVIE);
    noterAuCarnet(PENSEE_CARNET);
    preparerEtRepondre(PENSEE_ENVIE, 'Je respire, et je décide après.');

    const avant = { entrees: lireEntrees(), pensees: lirePensees() };
    expect(avant.entrees[0].pensee).toBe(PENSEE_CARNET);
    expect(avant.pensees.libres).toEqual([PENSEE_ENVIE, PENSEE_CARNET]);

    // La sauvegarde porte les deux clés ; elle passe par le texte, comme le fichier qu'on rouvre.
    const sauvegarde = exporterDonnees();
    expect(Object.keys(sauvegarde.donnees)).toEqual(expect.arrayContaining([CLE_CARNET, CLE_PENSEES]));
    const fichier = JSON.parse(JSON.stringify(sauvegarde)) as unknown;

    // « Tout effacer » : le carnet comme l'outil sont vides, leurs clés parties.
    effacerDonneesPatient();
    expect(lireEntrees()).toEqual([]);
    expect(lirePensees()).toEqual(PENSEES_VIDES);
    expect(listerClesDonnees()).not.toContain(CLE_CARNET);
    expect(listerClesDonnees()).not.toContain(CLE_PENSEES);
    expect(recapEnChaine()).not.toContain(PENSEE_ENVIE);

    // Restauration : la pensée de la cigarette (sur la cigarette) et celle de l'outil (avec sa réponse) reviennent.
    expect(importerDonnees(fichier)).toEqual({ ok: true });
    expect(lireEntrees()).toEqual(avant.entrees);
    expect(lirePensees()).toEqual(avant.pensees);
    expect(lu(renderToStaticMarkup(createElement(PatientCarnet, { onBack: rien, onNoter: rien })))).toContain(
      `${PREFIXE_PENSEE_CARNET} ${PENSEE_CARNET}`,
    );
    const t = recapEnChaine();
    expect(t).toContain(`« ${PENSEE_ENVIE} »`);
    expect(t).toContain('Je respire, et je décide après.');
    // La pensée du carnet, copiée dans l'outil, y est revenue : à préparer.
    expect(t).toContain(penseesAPreparer(1));
  });

  it('la sauvegarde d’avant ce plan (cigarette sans pensée, outil sans pensée notée) se restaure sans erreur', () => {
    const ancienne = {
      app: 'etp-patient',
      version: 1,
      exporteLe: '2026-12-01T10:00:00.000Z',
      donnees: {
        [CLE_CARNET]: JSON.stringify([{ id: 'a', dateHeure: '2026-12-01T09:00', contexte: 'Café', ressenti: '' }]),
        [CLE_PENSEES]: JSON.stringify({ cochees: ['juste-une'], libres: [], reponses: { 'juste-une': 'Je peux attendre.' } }),
      },
    };
    expect(importerDonnees(ancienne)).toEqual({ ok: true });
    expect(lireEntrees()).toEqual([{ id: 'a', dateHeure: '2026-12-01T09:00', contexte: 'Café', ressenti: '' }]);
    const t = lu(renderToStaticMarkup(createElement(PatientCarnet, { onBack: rien, onNoter: rien })));
    expect(t).toContain('Contexte — Café');
    expect(t).not.toContain(PREFIXE_PENSEE_CARNET);
    expect(recapEnChaine()).not.toContain('à préparer');
  });
});
