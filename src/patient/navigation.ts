/**
 * Navigation de l'app patient : quatre espaces + sous-écrans, portés par `history.state`.
 *
 * Fonctions pures (testées) : l'état d'historique ne contient JAMAIS de donnée saisie, seulement
 * des identifiants d'écran. `idx` = profondeur de l'entrée dans la pile de l'app (0 = entrée de
 * base, celle que « précédent » quitte).
 */
import { trouverDossier } from '../content/tabac/dossiers';
import { SECTIONS_PROTOCOLE, type SectionId } from '../content/tabac/modulation';
import { trouverFiche } from './compagnon/fiches';
import { pleinEcran, type EtatLecture, type Phase } from './dossiers/lecture';
import { NOM_APP } from './identite';
import { ECRANS_PRESENTATION } from './ouverture/textes';
import { estMoment } from './lib/carnetSynthese';
import { OBJECTIFS, type Objectif } from './objectif/objectif';
import { phraseDeSituation, trouverPhrase } from './situations/phrases';
import { TITRE_SOURCES } from './sources/sources';
import { TITRE_CARTE } from './objectif/textes';
import { titreEcranSection } from './substituts/titresSections';
import { NOMS_A_L_ECRAN, type TestId } from './tests/banque';

export type Espace = 'aujourdhui' | 'comprendre' | 'outils' | 'parcours';

export const ESPACES: readonly Espace[] = ['aujourdhui', 'comprendre', 'outils', 'parcours'];

/** Comprendre : les trois listes du sommaire. */
export type ListeComprendre = 'substituts' | 'protocole' | 'fiches';

const LISTES: readonly ListeComprendre[] = ['substituts', 'protocole', 'fiches'];

function estListe(x: unknown): x is ListeComprendre {
  return typeof x === 'string' && (LISTES as readonly string[]).includes(x);
}

export interface Nav {
  espace: Espace;
  /** Comprendre : liste ouverte depuis le sommaire (racine de Comprendre). Exclusive des écrans de
   *  détail ci-dessous : « précédent » depuis un détail ramène à la liste, puis au sommaire. */
  liste?: ListeComprendre;
  /** Comprendre : fiche d'une forme de substitut ouverte. */
  forme?: string;
  /** Comprendre : section du protocole (« Ajuster au quotidien ») ouverte. Exclusive de `forme`. */
  section?: SectionId;
  /** Comprendre : fiche du compagnon ouverte (identifiant de `fiches.ts`). Exclusive de `forme` ;
   *  une `section` ouverte depuis la fiche la remplace (« précédent » ramène à la fiche). */
  fiche?: string;
  /**
   * Comprendre : dossier ouvert (identifiant de `DOSSIERS`), avec la position de lecture — `phase`
   * (un écran, la proposition du quiz, le quiz, la fin) et `ecran` (index parmi les écrans montrés,
   * 0 hors de la phase `ecran`). Les trois vont ensemble : présents tous trois, ou aucun.
   * Une entrée d'historique par écran du dossier, une pour la proposition, une pour le quiz (ses
   * questions avancent en mémoire), une pour la fin : « précédent » recule d'un écran, puis sort du
   * dossier. Une `section` ouverte depuis un écran (lien de sécurité) le remplace.
   */
  dossier?: string;
  phase?: Phase;
  ecran?: number;
  /**
   * Mes outils : phrase de « Qu'est-ce qui se passe ? » ouverte (identifiant de `PHRASES`, P18/S3 :
   * la phrase ouvre ses outils d'un toucher), puis outil ouvert depuis elle. La nuance choisie dans la
   * phrase (une pastille) est un état d'écran, pas une entrée d'historique. Un état d'une version
   * précédente, qui ouvrait une `situation`, se relit comme la phrase qui la range.
   */
  phrase?: string;
  outil?: string;
  /** Mes outils : écran « Mes motivations » ouvert. */
  motivations?: boolean;
  /** Mes outils : module « Je dépasse mes craintes » ouvert (P17/S7). Exclusif de `motivations`. */
  craintes?: boolean;
  /** Mes outils : « mode envie » — arrivée par le bouton « Envie » (P7/S11, P16/S7).
   *  Gardé par les sous-écrans de Mes outils (situation, outil), perdu au changement d'onglet. */
  envie?: boolean;
  /**
   * Mode envie (P16/S7) : nombre d'entrées empilées DANS l'envie après la première (« Dire ce qui se
   * passe », une situation, un outil) — un compte de pas, jamais une donnée saisie. Absent = 0. Il dit
   * à `retourFinEnvie` combien d'entrées remonter pour revenir à l'écran d'où « Envie » a été touché.
   */
  pasEnvie?: number;
  /** Mon parcours : écran « Mes données » ouvert. */
  donnees?: boolean;
  /** Mon parcours : écran « Mon profil » ouvert. */
  profil?: boolean;
  /**
   * Mon parcours : écran « Réglages » ouvert (P16/S4), par la roue en tête de la racine. Il mène à
   * « Mon profil », « Mes données » et « À propos » : « précédent » depuis l'un d'eux ramène aux
   * Réglages, puis à Mon parcours. Un état d'une version précédente, sans ce champ, se relit tel quel.
   */
  reglages?: boolean;
  /** Mon parcours : page « Sources » ouverte depuis « À propos », sur les Réglages (P22/S3). */
  sources?: boolean;
  /** Mon parcours : test passé en entier (passation ou résultat) ouvert. */
  test?: TestId;
  /** Mon parcours : écran « Mon objectif » ouvert. */
  monObjectif?: boolean;
  /** « Mon objectif » : objectif ouvert d'emblée (un identifiant d'écran, pas une réponse). */
  vers?: Objectif;
  /** Mon parcours : écran « Mes victoires » ouvert (P7/S14). */
  victoires?: boolean;
  /** Mon parcours : écran « Choisir mon compagnon » / « Changer de compagnon » ouvert (P10/S3). */
  compagnon?: boolean;
  /**
   * Mon parcours : écran « Mon carnet » ouvert (P12/S9, R9). Ancien repère d'arrivée de
   * D29 converti en sous-écran : un état `{ espace: 'parcours', carnet: true }` resté dans
   * l'historique d'une version précédente se relit comme cet écran.
   */
  carnet?: boolean;
  /** Mon parcours : écran « Noter une cigarette » ouvert (P12/S9, R8). */
  noter?: boolean;
  /**
   * « Noter une cigarette » : le moment à toucher d'avance (P18/S5), l'identifiant d'une des sept phrases
   * de « Qu'est-ce qui se passe ? » — celle choisie pendant l'envie qui vient de finir. Un identifiant de
   * phrase, jamais une saisie ; valable avec `noter` seulement.
   */
  moment?: string;
  /**
   * La présentation de l'app (P12/S14, R1) : index de l'écran affiché (0 = le premier). Une entrée
   * d'historique par écran : « précédent » recule d'un écran. Exclusive de tout sous-écran, dans
   * n'importe quel espace. À la première ouverture, `PatientApp` montre la présentation quel que
   * soit l'état (absent = le premier écran) ; ensuite, ce champ désigne la présentation rouverte
   * depuis « À propos ».
   */
  presentation?: number;
  idx: number;
}

/** Ce qu'un sous-écran ajoute à l'état courant. */
export type SousEcran = Partial<
  Pick<
    Nav,
    | 'liste'
    | 'forme'
    | 'section'
    | 'fiche'
    | 'phrase'
    | 'outil'
    | 'motivations'
    | 'craintes'
    | 'donnees'
    | 'profil'
    | 'reglages'
    | 'sources'
    | 'test'
    | 'monObjectif'
    | 'vers'
    | 'victoires'
    | 'compagnon'
    | 'carnet'
    | 'noter'
  >
>;

/** Un écran de Comprendre à ouvrir depuis un autre espace (liens des blocs de Mon parcours). */
export type CibleComprendre = Partial<Pick<Nav, 'liste' | 'forme' | 'section' | 'fiche'>>;

const TESTS: readonly TestId[] = ['cds', 'horn', 'qmat'];

function estObjectif(x: unknown): x is Objectif {
  return typeof x === 'string' && (OBJECTIFS as readonly string[]).includes(x);
}

function estTest(x: unknown): x is TestId {
  return typeof x === 'string' && (TESTS as readonly string[]).includes(x);
}

function estSection(x: unknown): x is SectionId {
  return typeof x === 'string' && SECTIONS_PROTOCOLE.some((s) => s.id === x);
}

function estFiche(x: unknown): x is string {
  return typeof x === 'string' && trouverFiche(x) !== undefined;
}

function estDossier(x: unknown): x is string {
  return typeof x === 'string' && trouverDossier(x) !== undefined;
}

const PHASES: readonly Phase[] = ['ecran', 'proposition', 'quiz', 'fin'];

function estPhase(x: unknown): x is Phase {
  return typeof x === 'string' && (PHASES as readonly string[]).includes(x);
}

function estPhrase(x: unknown): x is string {
  return typeof x === 'string' && trouverPhrase(x) !== undefined;
}

function estIndex(x: unknown): x is number {
  return typeof x === 'number' && Number.isInteger(x) && x >= 0;
}

/** Racine d'un espace, en entrée de base (aucune entrée d'historique avant elle). */
export function racine(espace: Espace): Nav {
  return { espace, idx: 0 };
}

/** Écran de départ : Aujourd'hui. */
export const ACCUEIL: Nav = racine('aujourdhui');

/** Garde, pour un espace donné, uniquement les champs de sous-écran qui lui appartiennent. */
function normaliser(nav: Nav): Nav {
  const { espace, idx } = nav;
  // La présentation passe avant tout sous-écran, dans tout espace.
  if (estIndex(nav.presentation)) return { espace, idx, presentation: nav.presentation };
  switch (espace) {
    case 'comprendre':
      // Un seul sous-écran à la fois : une section du protocole prime sur une fiche du compagnon,
      // qui prime sur la fiche d'une forme (la section est ouverte depuis l'une ou l'autre,
      // « précédent » ramène à l'écran d'où l'on vient). Un dossier se place entre les deux : une
      // section s'ouvre depuis lui ; il ne s'ouvre jamais depuis une fiche ou une forme. Position
      // absente ou invalide : le premier écran.
      if (estSection(nav.section)) return { espace, idx, section: nav.section };
      if (estDossier(nav.dossier)) {
        const phase = estPhase(nav.phase) ? nav.phase : 'ecran';
        const ecran = phase === 'ecran' && estIndex(nav.ecran) ? nav.ecran : 0;
        return { espace, idx, dossier: nav.dossier, phase, ecran };
      }
      if (estFiche(nav.fiche)) return { espace, idx, fiche: nav.fiche };
      if (nav.forme) return { espace, idx, forme: nav.forme };
      return estListe(nav.liste) ? { espace, idx, liste: nav.liste } : { espace, idx };
    case 'outils': {
      // Les deux modules (« Mes motivations », « Je dépasse mes craintes ») : un écran à part, sans
      // le mode envie ; motivations prime s'il en reste deux.
      if (nav.motivations) return { espace, idx, motivations: true };
      if (nav.craintes) return { espace, idx, craintes: true };
      // Mode envie : ajouté seulement quand il est vrai, pour que les états hors envie gardent
      // exactement leur forme d'avant (aucun champ ajouté). Le compte des pas, seulement s'il est > 0.
      const pas = nav.envie === true && estIndex(nav.pasEnvie) && nav.pasEnvie > 0 ? { pasEnvie: nav.pasEnvie } : {};
      const envie = nav.envie === true ? { envie: true, ...pas } : {};
      // `outil` seul est valide (ouverture directe d'un outil, sans phrase choisie).
      if (!nav.phrase) return nav.outil ? { espace, idx, outil: nav.outil, ...envie } : { espace, idx, ...envie };
      return nav.outil
        ? { espace, idx, phrase: nav.phrase, outil: nav.outil, ...envie }
        : { espace, idx, phrase: nav.phrase, ...envie };
    }
    case 'parcours':
      // Un seul sous-écran à la fois : un test prime sur « Mon objectif », qui prime sur « Mes
      // victoires », qui prime sur l'écran du compagnon, qui prime sur le profil, qui prime sur
      // « Mes données » et « Sources », qui priment sur les Réglages (ils s'ouvrent depuis eux), qui
      // priment sur « Noter une cigarette », qui prime sur le carnet (« Noter » s'ouvre depuis le
      // carnet : l'écran ouvert l'emporte sur celui d'où l'on vient).
      if (estTest(nav.test)) return { espace, idx, test: nav.test };
      if (nav.monObjectif) {
        return estObjectif(nav.vers) ? { espace, idx, monObjectif: true, vers: nav.vers } : { espace, idx, monObjectif: true };
      }
      if (nav.victoires) return { espace, idx, victoires: true };
      if (nav.compagnon) return { espace, idx, compagnon: true };
      if (nav.profil) return { espace, idx, profil: true };
      if (nav.donnees) return { espace, idx, donnees: true };
      if (nav.sources) return { espace, idx, sources: true };
      if (nav.reglages) return { espace, idx, reglages: true };
      if (nav.noter) return estMoment(nav.moment) ? { espace, idx, noter: true, moment: nav.moment } : { espace, idx, noter: true };
      return nav.carnet ? { espace, idx, carnet: true } : { espace, idx };
    default:
      return { espace, idx };
  }
}

/**
 * Lecture défensive de `history.state`. Renvoie `null` si l'état est absent, malformé ou d'un
 * ancien format (`view: 'home'`, avant les quatre espaces) : l'appelant retombe alors sur
 * Aujourd'hui. Les champs de sous-écran incohérents avec l'espace sont écartés.
 */
export function lireEtat(state: unknown): Nav | null {
  if (!state || typeof state !== 'object') return null;
  const s = state as Record<string, unknown>;
  if (typeof s.espace !== 'string' || !ESPACES.includes(s.espace as Espace)) return null;
  if (typeof s.idx !== 'number' || !Number.isInteger(s.idx) || s.idx < 0) return null;
  return normaliser({
    espace: s.espace as Espace,
    idx: s.idx,
    // Liste inconnue : écartée, on retombe sur le sommaire.
    liste: estListe(s.liste) ? s.liste : undefined,
    forme: typeof s.forme === 'string' && s.forme ? s.forme : undefined,
    // Identifiant de section inconnu : écarté, on retombe sur la fiche ou la racine de Comprendre.
    section: estSection(s.section) ? s.section : undefined,
    // Identifiant de fiche inconnu : écarté, on retombe sur la fiche d'une forme ou la racine.
    fiche: estFiche(s.fiche) ? s.fiche : undefined,
    // Dossier inconnu : écarté, on retombe sur la racine de Comprendre. Position invalide : le
    // premier écran du dossier (normaliser).
    dossier: estDossier(s.dossier) ? s.dossier : undefined,
    phase: estPhase(s.phase) ? s.phase : undefined,
    ecran: estIndex(s.ecran) ? s.ecran : undefined,
    // Phrase inconnue : écartée, on retombe sur la racine de Mes outils. Une `situation` d'une version
    // précédente (avant P18/S3) se relit comme la phrase qui la range.
    phrase: estPhrase(s.phrase)
      ? s.phrase
      : typeof s.situation === 'string'
        ? phraseDeSituation(s.situation)?.id
        : undefined,
    outil: typeof s.outil === 'string' && s.outil ? s.outil : undefined,
    motivations: s.motivations === true ? true : undefined,
    craintes: s.craintes === true ? true : undefined,
    envie: s.envie === true ? true : undefined,
    // Compte invalide : écarté (0), le retour de fin d'envie remonte d'une seule entrée.
    pasEnvie: estIndex(s.pasEnvie) ? s.pasEnvie : undefined,
    donnees: s.donnees === true ? true : undefined,
    profil: s.profil === true ? true : undefined,
    reglages: s.reglages === true ? true : undefined,
    sources: s.sources === true ? true : undefined,
    // Identifiant de test inconnu : écarté, on retombe sur la racine de Mon parcours.
    test: estTest(s.test) ? s.test : undefined,
    monObjectif: s.monObjectif === true ? true : undefined,
    // Objectif inconnu : écarté, « Mon objectif » s'ouvre sans rien de pré-choisi.
    vers: estObjectif(s.vers) ? s.vers : undefined,
    victoires: s.victoires === true ? true : undefined,
    compagnon: s.compagnon === true ? true : undefined,
    // Aussi l'ancien repère d'arrivée de D29 : il se relit comme l'écran du carnet.
    carnet: s.carnet === true ? true : undefined,
    noter: s.noter === true ? true : undefined,
    // Moment inconnu : écarté, « Noter une cigarette » s'ouvre sans pastille touchée.
    moment: estMoment(s.moment) ? s.moment : undefined,
    // Index d'écran invalide : écarté (l'écran ramené dans les bornes se décide à l'affichage).
    presentation: estIndex(s.presentation) ? s.presentation : undefined,
  });
}

/** État à afficher pour un `history.state` donné : l'état lu, sinon Aujourd'hui. */
export function etatOuAccueil(state: unknown): Nav {
  return lireEtat(state) ?? ACCUEIL;
}

/** `true` si l'écran courant est la racine de son espace (aucun sous-écran ouvert). */
export function estRacine(nav: Nav): boolean {
  return (
    nav.liste === undefined &&
    nav.forme === undefined &&
    nav.section === undefined &&
    nav.fiche === undefined &&
    nav.dossier === undefined &&
    nav.phrase === undefined &&
    nav.outil === undefined &&
    !nav.motivations &&
    !nav.craintes &&
    !nav.donnees &&
    !nav.profil &&
    !nav.reglages &&
    !nav.sources &&
    nav.test === undefined &&
    !nav.monObjectif &&
    !nav.victoires &&
    !nav.compagnon &&
    !nav.carnet &&
    !nav.noter &&
    nav.presentation === undefined
  );
}

/**
 * Ouvrir un sous-écran de l'espace courant : EMPILE une entrée (`idx + 1`). En mode envie, l'entrée
 * compte un pas de plus (`pasEnvie`) ; un écran qui ne garde pas le mode (« Mes motivations », « Je
 * dépasse mes craintes ») le perd.
 */
export function ouvrirSousEcran(nav: Nav, sous: SousEcran): Nav {
  return normaliser({ ...nav, ...sous, idx: nav.idx + 1, pasEnvie: (nav.pasEnvie ?? 0) + 1 });
}

/**
 * Ouvre un outil de Mes outils directement, depuis n'importe quel espace, sans situation
 * choisie : EMPILE `{ espace: 'outils', outil }`, pour que « précédent » ramène d'où l'on vient.
 */
export function ouvrirOutil(nav: Nav, outil: string): Nav {
  return normaliser({ espace: 'outils', outil, idx: nav.idx + 1 });
}

/** Les deux modules de Mes outils qu'un premier pas ouvre (P17/S7). */
export type ModuleOutils = 'motivations' | 'craintes';

/**
 * Ouvre « Mes motivations » ou « Je dépasse mes craintes » depuis n'importe quel espace (un premier
 * pas d'Aujourd'hui ou de Mon parcours), sur le modèle de `ouvrirOutil` : EMPILE
 * `{ espace: 'outils', <module>: true }`, pour que « précédent » ramène d'où l'on vient.
 */
export function ouvrirModule(nav: Nav, module: ModuleOutils): Nav {
  const ecran = module === 'motivations' ? { motivations: true } : { craintes: true };
  return normaliser({ espace: 'outils', ...ecran, idx: nav.idx + 1 });
}

/**
 * Ouvre une fiche du compagnon (Comprendre) depuis n'importe quel espace : EMPILE
 * `{ espace: 'comprendre', fiche }`, pour que « précédent » ramène d'où l'on vient (Aujourd'hui).
 * Un identifiant inconnu donne la racine de Comprendre.
 */
export function ouvrirFiche(nav: Nav, fiche: string): Nav {
  return normaliser({ espace: 'comprendre', fiche, idx: nav.idx + 1 });
}

/**
 * Ouvre un dossier à son premier écran, depuis n'importe quel écran (tuile de Comprendre, « Les
 * autres dossiers » d'une fin de dossier) : EMPILE `{ espace: 'comprendre', dossier, … }`, pour que
 * « précédent » ramène d'où l'on vient. Un identifiant inconnu donne la racine de Comprendre.
 */
export function ouvrirDossier(nav: Nav, dossier: string): Nav {
  return normaliser({ espace: 'comprendre', dossier, phase: 'ecran', ecran: 0, idx: nav.idx + 1 });
}

/** Position de lecture du dossier ouvert, ou `null` si aucun dossier n'est ouvert. */
export function lectureDe(nav: Nav): EtatLecture | null {
  if (nav.dossier === undefined || nav.phase === undefined) return null;
  return { phase: nav.phase, ecran: nav.ecran ?? 0 };
}

/**
 * Un pas en avant dans le dossier ouvert (« Suivant », « Terminer », « Commencer », « Plus tard »,
 * fin du quiz, « Refaire le quiz ») : EMPILE la nouvelle position, pour que « précédent » (bouton
 * ou retour du téléphone) recule d'un pas. Sans dossier ouvert : l'état est rendu tel quel.
 */
export function allerDansDossier(nav: Nav, lecture: EtatLecture): Nav {
  if (nav.dossier === undefined) return nav;
  return normaliser({
    espace: 'comprendre',
    dossier: nav.dossier,
    phase: lecture.phase,
    ecran: lecture.ecran,
    idx: nav.idx + 1,
  });
}

/**
 * Ouvre un écran de Comprendre (liste, forme, section ou fiche) depuis n'importe quel espace :
 * EMPILE `{ espace: 'comprendre', … }`, pour que « précédent » ramène d'où l'on vient (Mon
 * parcours). Une cible inconnue donne la racine de Comprendre.
 */
export function ouvrirComprendre(nav: Nav, cible: CibleComprendre): Nav {
  return normaliser({ espace: 'comprendre', ...cible, idx: nav.idx + 1 });
}

/**
 * Ouvre l'écran « Mon objectif » (sous-écran de Mon parcours) depuis n'importe quel espace, avec
 * un objectif ouvert d'emblée si `vers` est donné (rappel de l'arrêt, jour choisi : S10) : EMPILE,
 * pour que « précédent » ramène d'où l'on vient.
 */
export function ouvrirMonObjectif(nav: Nav, vers?: Objectif): Nav {
  return normaliser({ espace: 'parcours', monObjectif: true, vers, idx: nav.idx + 1 });
}

/**
 * Ouvre l'écran « Mes victoires » (sous-écran de Mon parcours) depuis n'importe quel espace
 * (carte d'un nouveau niveau sur Aujourd'hui, S15) : EMPILE, pour que « précédent » ramène d'où
 * l'on vient.
 */
export function ouvrirMesVictoires(nav: Nav): Nav {
  return normaliser({ espace: 'parcours', victoires: true, idx: nav.idx + 1 });
}

/**
 * Ouvre l'écran « Mon carnet » (sous-écran de Mon parcours) depuis n'importe quel écran
 * (« Ouvrir mon carnet » du journal, « Voir mon carnet » de Mon parcours) : EMPILE, pour que
 * « précédent » ramène d'où l'on vient.
 */
export function ouvrirCarnet(nav: Nav): Nav {
  return normaliser({ espace: 'parcours', carnet: true, idx: nav.idx + 1 });
}

/**
 * Ouvre l'écran « Noter une cigarette » (sous-écran de Mon parcours) depuis n'importe quel écran
 * (Aujourd'hui, l'entrée du carnet de Mon parcours, le carnet, la fin d'une envie) : EMPILE, pour que
 * « précédent » ramène d'où l'on vient. `moment` (P18/S5) : la pastille touchée d'avance, l'identifiant
 * de la phrase choisie pendant l'envie ; un identifiant inconnu est écarté.
 */
export function ouvrirNoter(nav: Nav, moment?: string): Nav {
  return normaliser({ espace: 'parcours', noter: true, moment, idx: nav.idx + 1 });
}

/**
 * Un écran de la présentation (« Suivant », ou la présentation rouverte depuis « À propos », écran
 * 0) : EMPILE l'écran, dans l'espace courant, pour que « précédent » (bouton ou retour du
 * téléphone) recule d'un écran — et, depuis le premier, revienne d'où l'on vient.
 */
export function allerDansPresentation(nav: Nav, ecran: number): Nav {
  return normaliser({ espace: nav.espace, presentation: ecran, idx: nav.idx + 1 });
}

/**
 * « Fermer » sur la présentation rouverte : nombre d'entrées à remonter pour revenir à l'écran d'où
 * elle a été ouverte (`presentation + 1`). `0` si l'état ne le permet pas (entrée de départ
 * introuvable) : l'appelant revient alors à la racine de l'espace, comme un changement d'onglet.
 */
export function retourFinPresentation(nav: Nav): number {
  if (nav.presentation === undefined) return 0;
  const n = nav.presentation + 1;
  return n <= nav.idx ? n : 0;
}

/**
 * Raccourci vers la racine d'un autre espace (ex. un renvoi d'Aujourd'hui vers Mes outils) : EMPILE une
 * entrée, pour que « précédent » ramène à l'écran d'où l'on vient.
 */
export function ouvrirEspace(nav: Nav, espace: Espace): Nav {
  return { espace, idx: nav.idx + 1 };
}

/**
 * Bouton « Envie » (au centre de la barre du bas, P16/S1) : EMPILE **une seule** entrée, l'exercice
 * choisi ouvert en mode envie (`{ espace: 'outils', envie: true, outil }`, P16/S7) — on ne change pas
 * d'onglet, la fin de l'envie ramène d'où l'on vient. L'identifiant vient de `PatientApp`, qui lit les
 * favoris au moment du toucher (`choisirExercice`) : la navigation ne lit aucune donnée. Déjà en mode
 * envie : rien ne change (l'état est rendu tel quel). L'onglet Mes outils n'ouvre jamais ce mode.
 */
export function ouvrirEnvie(nav: Nav, outil: string): Nav {
  if (nav.espace === 'outils' && nav.envie) return nav;
  return normaliser({ espace: 'outils', envie: true, outil, idx: nav.idx + 1 });
}

/**
 * « Autre chose ? » pendant une envie (P16/S7) : l'exercice touché REMPLACE l'entrée courante (même
 * `idx`, même compte de pas) — « précédent » ne fait pas repasser par chaque exercice essayé. Hors
 * mode envie, l'état est rendu tel quel.
 */
export function changerExercice(nav: Nav, outil: string): Nav {
  if (nav.espace !== 'outils' || !nav.envie) return nav;
  return normaliser({ espace: 'outils', envie: true, pasEnvie: nav.pasEnvie, outil, idx: nav.idx });
}

/**
 * « Dire ce qui se passe › » pendant une envie (P16/S7) : EMPILE la racine de Mes outils en mode envie
 * (les sept phrases), un pas de plus. Hors mode envie, l'état est rendu tel quel.
 */
export function direCeQuiSePasse(nav: Nav): Nav {
  if (nav.espace !== 'outils' || !nav.envie) return nav;
  return normaliser({ espace: 'outils', envie: true, pasEnvie: (nav.pasEnvie ?? 0) + 1, idx: nav.idx + 1 });
}

/**
 * Fin du parcours d'une envie : nombre d'entrées à remonter pour revenir à l'écran d'où « Envie » a
 * été touché — `1 + pasEnvie` (la première entrée de l'envie, puis chaque pas empilé dedans ; un
 * exercice changé par « Autre chose ? » remplace, il ne compte pas). Jamais plus que `nav.idx` (on
 * ne quitte pas l'app). `0` hors mode envie, ou si l'entrée de départ est introuvable : l'appelant
 * revient alors à Aujourd'hui par un changement d'onglet. Un état d'une version précédente (sans
 * compte) remonte d'une entrée.
 */
export function retourFinEnvie(nav: Nav): number {
  if (nav.espace !== 'outils' || !nav.envie) return 0;
  const n = 1 + (nav.pasEnvie ?? 0);
  return n <= nav.idx ? n : 0;
}

/**
 * « Revenir à mon exercice » (P18/S3, T3), depuis un écran empilé dans l'envie (« Dire ce qui se passe »,
 * une phrase, un outil ouvert d'ici) : nombre d'entrées à remonter pour retrouver l'exercice laissé —
 * la première entrée de l'envie, `pasEnvie` plus bas (un exercice changé par « Autre chose ? » la
 * remplace : c'est lui qu'on retrouve). Le mode envie reste. `0` quand il n'y a rien à retrouver : hors
 * mode envie, sur l'exercice lui-même (aucun pas), ou si l'entrée de l'exercice est introuvable (elle
 * est au moins à `idx` 1 : l'envie s'empile toujours sur un écran).
 */
export function retourExercice(nav: Nav): number {
  if (nav.espace !== 'outils' || !nav.envie) return 0;
  const n = nav.pasEnvie ?? 0;
  return n > 0 && n < nav.idx ? n : 0;
}

/**
 * Changer d'onglet : on revient toujours à la racine de l'espace cible, en entrée de base.
 * `retour` = nombre d'entrées à remonter dans l'historique avant de REMPLACER l'entrée de base
 * par `cible` : 0 à la racine d'une entrée de base (simple remplacement), `nav.idx` sinon (le
 * geste « précédent » depuis la racine d'un espace quitte alors l'app, jamais un sous-écran de
 * l'espace d'avant).
 */
export function changerEspace(nav: Nav, espace: Espace): { retour: number; cible: Nav } {
  return { retour: nav.idx, cible: racine(espace) };
}

/**
 * La barre du bas est-elle montrée (P16/S1) ? Non pendant la présentation (première ouverture,
 * `presentationOuverte`, ou rouverte depuis « À propos »), ni pendant un dossier en plein écran
 * (écrans, proposition, quiz : elle revient sur l'écran de fin), ni quand un outil est ouvert dans
 * Mes outils — avec ou sans situation, en mode envie ou non : l'outil prend tout l'écran, on en sort
 * par « ‹ » (décision du 2026-12-15, `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`),
 * ni pendant une envie, sur aucun de ses écrans (P18/S3, T3 : « Dire ce qui se passe », les phrases —
 * la barre, revenue avec « Outils » allumé, laissait croire qu'on avait quitté l'envie ; on en sort par
 * « Revenir à mon exercice » ou la fin de l'envie). Partout ailleurs, racines et sous-écrans compris : oui.
 */
export function barreVisible(nav: Nav, presentationOuverte: boolean): boolean {
  if (presentationOuverte || nav.presentation !== undefined) return false;
  if (nav.espace === 'comprendre' && nav.dossier !== undefined && trouverDossier(nav.dossier) !== undefined) {
    const lecture = lectureDe(nav);
    if (lecture !== null && pleinEcran(lecture)) return false;
  }
  if (nav.espace === 'outils' && nav.outil !== undefined) return false;
  if (nav.espace === 'outils' && nav.envie) return false;
  return true;
}

/** Titre d'un écran de la présentation ; au-delà des cinq écrans, celui de la carte de l'objectif. */
function titreEcranPresentation(ecran: number): string {
  return ECRANS_PRESENTATION[ecran]?.titre ?? TITRE_CARTE;
}

const TITRES_LISTE: Record<ListeComprendre, string> = {
  substituts: 'Les cinq formes',
  protocole: 'Ajuster au quotidien',
  fiches: 'Situations courantes',
};

/** Titre d'une liste de Comprendre, tel que l'écran l'affiche (nom de cible des premiers pas). */
export function titreListe(liste: ListeComprendre): string {
  return TITRES_LISTE[liste];
}

/** Le nom de l'écran derrière la roue de Mon parcours (P16/S4), titre de page et titre à l'écran. */
// à revalider (Thibault)
export const TITRE_REGLAGES = 'Réglages';

const TITRES_ESPACE: Record<Espace, string | null> = {
  aujourdhui: null,
  comprendre: 'Comprendre',
  outils: 'Mes outils',
  parcours: 'Mon parcours',
};

/** Titre de page (`document.title`) : « <écran> — <nom de l'app> ». */
export function titrePage(nav: Nav): string {
  if (nav.presentation !== undefined) return `${titreEcranPresentation(nav.presentation)} — ${NOM_APP}`;
  if (nav.motivations) return `Mes motivations — ${NOM_APP}`;
  if (nav.craintes) return `Je dépasse mes craintes — ${NOM_APP}`;
  if (nav.section !== undefined) return `${titreEcranSection(nav.section)} — ${NOM_APP}`;
  if (nav.dossier !== undefined) {
    const dossier = trouverDossier(nav.dossier);
    if (dossier) return `${dossier.titre} — ${NOM_APP}`;
  }
  if (nav.fiche !== undefined) {
    const fiche = trouverFiche(nav.fiche);
    if (fiche) return `${fiche.titre} — ${NOM_APP}`;
  }
  if (nav.liste !== undefined) return `${TITRES_LISTE[nav.liste]} — ${NOM_APP}`;
  if (nav.test !== undefined) return `${NOMS_A_L_ECRAN[nav.test]} — ${NOM_APP}`;
  if (nav.monObjectif) return `Mon objectif — ${NOM_APP}`;
  if (nav.victoires) return `Mes victoires — ${NOM_APP}`;
  // Titre fixe : la navigation ne lit aucune donnée (« Choisir » ou « Changer » se dit à l'écran).
  if (nav.compagnon) return `Mon compagnon — ${NOM_APP}`;
  if (nav.profil) return `Mon profil — ${NOM_APP}`;
  if (nav.donnees) return `Mes données — ${NOM_APP}`;
  if (nav.sources) return `${TITRE_SOURCES} — ${NOM_APP}`;
  if (nav.reglages) return `${TITRE_REGLAGES} — ${NOM_APP}`;
  if (nav.noter) return `Noter une cigarette — ${NOM_APP}`;
  // Un seul nom pour le carnet (P18/S2, planche 5) : « Mon carnet », partout.
  if (nav.carnet) return `Mon carnet — ${NOM_APP}`;
  const titre = TITRES_ESPACE[nav.espace];
  return titre ? `${titre} — ${NOM_APP}` : NOM_APP;
}
