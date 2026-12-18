/**
 * Victoires, annonces, écologie et indicateurs de l'accueil, CALCULÉS depuis les compteurs de
 * `gestes.ts` et quelques nombres fournis par l'objectif (S6) en paramètre — ce module n'importe
 * rien de `src/patient/objectif/`.
 *
 * Mots et seuils : `docs/patient/L3-tenir-ajouts.md` §L (six familles, réponse G1 n° 2), §N
 * (indicateurs), « Décisions tranchées » n° 3 (écologie) et n° 11 (aucune victoire de durée).
 * Les seuils sont inventés (§L) : la première victoire vient vite, les suivantes s'espacent.
 *
 * Règles tenues ici :
 *  - une victoire nomme un geste, sans exclamation ni « bravo », sans série de jours, sans rien
 *    qui se réclame de l'arrêt ni de la santé ;
 *  - une victoire obtenue ne se perd jamais : elle est « obtenue » si son seuil est atteint, OU si
 *    elle a déjà été annoncée (un nombre fourni par l'objectif, comme les cigarettes en moins, peut
 *    redescendre ; la victoire annoncée, elle, reste) ;
 *  - « Journées sans tabac » ne se PROPOSE qu'à « je diminue » et à « je prépare » avec suivi ; une
 *    victoire déjà obtenue reste dans la liste quel que soit l'objectif courant.
 */
import { MAX_INDICATEURS, type EtatProgression } from './gestes';
import { progression } from './points';

/**
 * Objectif déclaré (S6) ; `null` = aucun objectif choisi. « Je n'y suis pas encore »
 * (`'reflexion'`, P18) : aucun repère à épingler, comme sans objectif (son repère est fixe).
 */
export type Objectif = 'reflexion' | 'prepare' | 'diminue' | 'arrete';

export type FamilleId = 'envies' | 'outils' | 'defis' | 'journees' | 'recompense' | 'ecologie';

export const NOMS_FAMILLES: Record<FamilleId, string> = {
  envies: 'Envies traversées',
  outils: 'Outils essayés',
  defis: 'Défis relevés',
  journees: 'Journées sans tabac',
  recompense: 'Se récompenser',
  ecologie: 'Écologie',
};

export const ORDRE_FAMILLES: readonly FamilleId[] = [
  'envies',
  'outils',
  'defis',
  'journees',
  'recompense',
  'ecologie',
];

export interface Victoire {
  id: string;
  famille: FamilleId;
  libelle: string;
}

/** Ce que les victoires ont besoin de savoir de l'objectif (S6), passé par l'appelant. */
export interface ContexteVictoires {
  objectif: Objectif | null;
  /** « Je prépare » : suivi hebdomadaire activé. Sans effet pour les autres objectifs. */
  suiviActive: boolean;
  /** Nombre de journées sans tabac déclarées. */
  journeesSansTabac: number;
  /** Cigarettes en moins calculées par S6 depuis les chiffres déclarés ; `null` si inconnues. */
  cigarettesEnMoins: number | null;
  /** Somme que la personne s'est fixée pour sa récompense (tirelire) ; `null` si aucune. */
  sommeVisee: number | null;
}

// ---------------------------------------------------------------------------------------
// Catalogue
// ---------------------------------------------------------------------------------------

/** Mesures dérivées des compteurs et du contexte, lues par les conditions des victoires. */
interface Mesures {
  envies: number;
  outilsDifferents: number;
  maxFoisUnOutil: number;
  defis: number;
  journees: number;
  sommeMiseDeCote: number;
  depots: number;
  sommeVisee: number;
  cigarettesEnMoins: number;
}

interface Definition extends Victoire {
  atteinte: (m: Mesures) => boolean;
}

/** Nombre écrit à la française, espace insécable entre les milliers (« 1 000 »). */
function enFrancais(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

const SEUILS_ENVIES = [1, 5, 10, 25, 50, 100];
const SEUILS_OUTILS_DIFFERENTS = [3, 5, 8];
const FOIS_UN_OUTIL = 10;
const SEUILS_DEFIS = [1, 3, 5, 10];
const SEUILS_JOURNEES = [1, 3, 7, 15, 30];
const SEUILS_ECOLOGIE = [100, 500, 1000, 5000];

const CATALOGUE: readonly Definition[] = [
  ...SEUILS_ENVIES.map<Definition>((n) => ({
    id: `envies-${n}`,
    famille: 'envies',
    libelle: n === 1 ? 'Première envie traversée' : `${n} envies traversées`,
    atteinte: (m) => m.envies >= n,
  })),
  {
    id: 'outils-1',
    famille: 'outils',
    libelle: 'Premier outil essayé',
    atteinte: (m) => m.outilsDifferents >= 1,
  },
  ...SEUILS_OUTILS_DIFFERENTS.map<Definition>((n) => ({
    id: `outils-differents-${n}`,
    famille: 'outils',
    libelle: `${n} outils différents essayés`,
    atteinte: (m) => m.outilsDifferents >= n,
  })),
  {
    id: `outil-${FOIS_UN_OUTIL}-fois`,
    famille: 'outils',
    libelle: `Un outil essayé ${FOIS_UN_OUTIL} fois`,
    atteinte: (m) => m.maxFoisUnOutil >= FOIS_UN_OUTIL,
  },
  ...SEUILS_DEFIS.map<Definition>((n) => ({
    id: `defis-${n}`,
    famille: 'defis',
    libelle: n === 1 ? 'Premier défi relevé' : `${n} défis relevés`,
    atteinte: (m) => m.defis >= n,
  })),
  // « 7 journées sans tabac notées », jamais « une semaine sans tabac » : un cumul, pas une suite.
  ...SEUILS_JOURNEES.map<Definition>((n) => ({
    id: `journees-${n}`,
    famille: 'journees',
    libelle: n === 1 ? 'Première journée sans tabac notée' : `${n} journées sans tabac notées`,
    atteinte: (m) => m.journees >= n,
  })),
  {
    id: 'recompense-premiere',
    famille: 'recompense',
    libelle: 'Première somme mise de côté',
    atteinte: (m) => m.depots >= 1,
  },
  {
    id: 'recompense-a-portee',
    famille: 'recompense',
    libelle: 'Ma récompense est à portée',
    atteinte: (m) => m.sommeVisee > 0 && m.sommeMiseDeCote >= m.sommeVisee,
  },
  ...SEUILS_ECOLOGIE.map<Definition>((n) => ({
    id: `ecologie-${n}`,
    famille: 'ecologie',
    libelle: `${enFrancais(n)} cigarettes en moins : autant de mégots en moins.`,
    atteinte: (m) => m.cigarettesEnMoins >= n,
  })),
];

function sansCondition({ id, famille, libelle }: Definition): Victoire {
  return { id, famille, libelle };
}

/** Toutes les victoires possibles, dans l'ordre des familles puis des seuils. */
export const VICTOIRES: readonly Victoire[] = CATALOGUE.map(sansCondition);

function positif(n: number | null | undefined): number {
  return typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : 0;
}

function mesures(etat: EtatProgression, ctx: ContexteVictoires): Mesures {
  const fois = Object.values(etat.outils);
  return {
    envies: etat.enviesTraversees,
    outilsDifferents: fois.length,
    maxFoisUnOutil: fois.length ? Math.max(...fois) : 0,
    defis: etat.defisFaits,
    journees: positif(ctx.journeesSansTabac),
    sommeMiseDeCote: etat.sommeMiseDeCote,
    depots: etat.depots,
    sommeVisee: positif(ctx.sommeVisee),
    cigarettesEnMoins: positif(ctx.cigarettesEnMoins),
  };
}

// ---------------------------------------------------------------------------------------
// Victoires obtenues, par famille, à annoncer
// ---------------------------------------------------------------------------------------

/** « Journées sans tabac » se propose à « je diminue », et à « je prépare » avec suivi. */
export function journeesProposees(objectif: Objectif | null, suiviActive: boolean): boolean {
  return objectif === 'diminue' || (objectif === 'prepare' && suiviActive);
}

/** Victoires obtenues : seuil atteint, ou déjà annoncée (rien ne se perd). Ordre du catalogue. */
export function victoiresObtenues(etat: EtatProgression, ctx: ContexteVictoires): Victoire[] {
  const m = mesures(etat, ctx);
  return CATALOGUE.filter((v) => v.atteinte(m) || etat.victoiresAnnoncees.includes(v.id)).map(sansCondition);
}

export interface Famille {
  id: FamilleId;
  nom: string;
  obtenues: Victoire[];
  /** La prochaine victoire à gagner ; `null` si la famille n'est pas proposée ou est complète. */
  prochaine: Victoire | null;
}

/**
 * La famille « Écologie » se propose seulement quand des cigarettes en moins se calculent depuis
 * les chiffres de la personne (P7/S14 : rien ne s'affiche sans eux, ni pour « je diminue » /
 * « je prépare » quand le chiffre n'a pas baissé).
 */
export function ecologieProposee(cigarettesEnMoins: number | null): boolean {
  return positif(cigarettesEnMoins) > 0;
}

/**
 * Les familles à montrer, dans l'ordre. Une famille non proposée (« Journées sans tabac » hors de
 * « je diminue » / « je prépare » avec suivi ; « Écologie » sans cigarettes en moins calculables)
 * n'apparaît que si elle a déjà une victoire, et sans prochaine victoire. « Ma récompense est à
 * portée » n'est proposée qu'une fois une somme fixée.
 */
export function victoiresParFamille(etat: EtatProgression, ctx: ContexteVictoires): Famille[] {
  const obtenues = victoiresObtenues(etat, ctx);
  const ids = new Set(obtenues.map((v) => v.id));
  const sommeFixee = positif(ctx.sommeVisee) > 0;
  const sortie: Famille[] = [];
  for (const famille of ORDRE_FAMILLES) {
    const proposee =
      famille === 'journees'
        ? journeesProposees(ctx.objectif, ctx.suiviActive)
        : famille === 'ecologie'
          ? ecologieProposee(ctx.cigarettesEnMoins)
          : true;
    const deLaFamille = obtenues.filter((v) => v.famille === famille);
    if (!proposee && deLaFamille.length === 0) continue;
    const suivante = proposee
      ? VICTOIRES.find(
          (v) => v.famille === famille && !ids.has(v.id) && (v.id !== 'recompense-a-portee' || sommeFixee),
        )
      : undefined;
    sortie.push({ id: famille, nom: NOMS_FAMILLES[famille], obtenues: deLaFamille, prochaine: suivante ?? null });
  }
  return sortie;
}

export interface Annonces {
  /** Victoires obtenues pas encore annoncées, dans l'ordre du catalogue. */
  victoires: Victoire[];
  /** Niveau à annoncer s'il dépasse le dernier niveau annoncé ; sinon `null`. */
  niveau: number | null;
}

/** Ce qui reste à annoncer : victoires obtenues moins annoncées ; niveau au-dessus du dernier annoncé. */
export function aAnnoncer(etat: EtatProgression, ctx: ContexteVictoires): Annonces {
  const victoires = victoiresObtenues(etat, ctx).filter((v) => !etat.victoiresAnnoncees.includes(v.id));
  const { niveau } = progression(etat, ctx.journeesSansTabac);
  return { victoires, niveau: niveau > etat.dernierNiveauAnnonce ? niveau : null };
}

// ---------------------------------------------------------------------------------------
// Écologie (réponse G1 n° 3 : cumul personnel calculé, contre la recommandation du doc)
// ---------------------------------------------------------------------------------------

/**
 * Litres d'eau par cigarette, sur tout son cycle de vie : « about 3.7 litres (L) of water » (OMS,
 * « Tobacco: Poisoning our planet », 2022, p. 2 — document E12 du relevé
 * `docs/evidence-tabac/2026-12-11-sources-documentaires-L3-ajouts.md`, d'après Zafeiridou 2018).
 * Chiffre issu d'une division d'un total mondial (eau de 2014 ÷ cigarettes produites), pas d'une
 * mesure par cigarette ; l'OMS le dit probablement sous-estimé. Aucune source française ne le reprend.
 */
export const LITRES_EAU_PAR_CIGARETTE = 3.7;

/**
 * Kilogrammes de CO2 par cigarette, sur tout son cycle de vie : « Approximately 14 grams of CO2 »
 * (OMS, même document E12, p. 1). Même construction : issu d'une division d'un total mondial.
 */
export const KG_CO2_PAR_CIGARETTE = 0.014;

export interface Ecologie {
  cigarettesEnMoins: number;
  /** Ordre de grandeur, à présenter « environ », arrondi à deux chiffres significatifs. */
  litresEau: number;
  /** Ordre de grandeur, à présenter « environ », arrondi à deux chiffres significatifs. */
  kgCO2: number;
}

function deuxChiffresSignificatifs(x: number): number {
  return Number(x.toPrecision(2));
}

/**
 * Les deux cumuls « écologie » pour des cigarettes en moins (nombre calculé par S6 depuis les
 * chiffres donnés par la personne). Nul, négatif ou inconnu → `null` : ni zéro, ni négatif. C'est
 * un comportement converti en ordre de grandeur, jamais un bénéfice santé.
 */
export function ecologie(cigarettesEnMoins: number | null): Ecologie | null {
  const n = positif(cigarettesEnMoins);
  if (n === 0) return null;
  return {
    cigarettesEnMoins: n,
    litresEau: deuxChiffresSignificatifs(n * LITRES_EAU_PAR_CIGARETTE),
    kgCO2: deuxChiffresSignificatifs(n * KG_CO2_PAR_CIGARETTE),
  };
}

/** Nombre écrit à la française pour l'écran : virgule décimale, espace entre les milliers. */
export function nombreFr(x: number): string {
  const [entier, decimales] = String(x).split('.');
  return decimales === undefined ? enFrancais(Number(entier)) : `${enFrancais(Number(entier))},${decimales}`;
}

export interface TextesEcologie {
  /** Les cigarettes en moins, rappelées comme une estimation tirée des chiffres de la personne. */
  cigarettes: string;
  /** Les deux cumuls, ordres de grandeur (« environ »), attribués à l'OMS : eau, puis CO2. */
  cumuls: [string, string];
}

/**
 * Textes des deux cumuls « écologie » (réponse G1 n° 3 : « environ N litres d'eau », « environ N
 * kg de CO2 », attribués à l'OMS). Toujours « environ » : ce sont des ordres de grandeur issus
 * d'une division d'un total mondial, jamais une mesure ni un bénéfice santé. `null` sans
 * cigarettes en moins calculables (aucun chiffre donné, ou chiffre qui n'a pas baissé).
 * à revalider (Thibault) : la tournure des phrases autour des mots du doc.
 */
export function textesEcologie(cigarettesEnMoins: number | null): TextesEcologie | null {
  const e = ecologie(cigarettesEnMoins);
  if (e === null) return null;
  return {
    cigarettes: `D'après vos chiffres, environ ${nombreFr(e.cigarettesEnMoins)} ${
      e.cigarettesEnMoins === 1 ? 'cigarette' : 'cigarettes'
    } en moins.`,
    cumuls: [
      `Soit environ ${nombreFr(e.litresEau)} litres d'eau, d'après l'estimation de l'OMS (3,7 litres par cigarette, sur tout son cycle de vie).`,
      `Et environ ${nombreFr(e.kgCO2)} kg de CO2, d'après l'estimation de l'OMS (14 grammes par cigarette, sur tout son cycle de vie).`,
    ],
  };
}

/**
 * Les deux informations générales du ministère retenues (§L, É1 et É2 ; réponse G1 n° 3), avec
 * leur source. Jamais multipliées par un nombre de cigarettes.
 */
export const INFORMATIONS_ECOLOGIE = [
  { texte: "Un mégot jeté par terre peut polluer jusqu'à 500 litres d'eau.", source: "Ministère chargé de l'écologie" },
  { texte: 'Un mégot peut mettre plus de dix ans à se dégrader.', source: "Ministère chargé de l'écologie" },
] as const;

/**
 * Celle qui s'affiche (le doc en demande une des deux) : É2. É1 parle aussi de litres d'eau ; à
 * côté du cumul « environ N litres d'eau », elle se lirait comme un troisième chiffre à additionner.
 * à revalider (Thibault).
 */
export const INFORMATION_ECOLOGIE = INFORMATIONS_ECOLOGIE[1];

// ---------------------------------------------------------------------------------------
// Envies traversées (§J point 4, réponse G1 n° 10)
// ---------------------------------------------------------------------------------------

/** « 9 envies traversées » : le total cumulé, jamais par jour ni par semaine. */
export function libelleEnviesTraversees(n: number): string {
  return n === 1 ? '1 envie traversée' : `${enFrancais(n)} envies traversées`;
}

/** Sous-titre fixe du compteur (réponse G1 n° 10). */
export const SOUS_TITRE_ENVIES = 'Autant de fois où vous vous êtes entraîné(e) à laisser passer une envie.';

/**
 * Déclarer une envie tenue sans outil, depuis Mon parcours (§J point 3) — renommé pour dire qu'il ne
 * compte pas une envie déjà dite en fin d'exercice (P18, planche 4 ; décision du 2026-12-18, n° 4).
 */
export const J_AI_LAISSE_PASSER = "J'ai tenu face à une envie, sans l'app";

/**
 * « Ce que j'ai fait », tant que rien n'y est encore (P18, planche 4) : la phrase d'attente, à la
 * place de cartes qui ne disent encore rien.
 */
export const ATTENTE_VICTOIRES = 'Vos victoires viendront ici : envies traversées, outils essayés, jours tenus.';

// ---------------------------------------------------------------------------------------
// Se récompenser : déclarer une somme mise de côté (P7/S14, T2)
// ---------------------------------------------------------------------------------------

/** à revalider (Thibault) : bouton de la rangée « Se récompenser » (mots du plan P7/S14). */
export const J_AI_MIS_DE_COTE = "J'ai mis de l'argent de côté";

/** Montant le plus grand accepté pour un dépôt : au-delà, une faute de frappe plus qu'une somme. */
export const DEPOT_MAX = 10000;

/**
 * Montant saisi par la personne (« 5 », « 12,50 », « 7.5 € ») → euros au centime ; vide, nul,
 * négatif, illisible ou au-delà de `DEPOT_MAX` → `null` (rien n'est enregistré).
 */
export function montantSaisi(saisie: string): number | null {
  const propre = saisie.replace(/€/g, '').replace(/[\s  ]/g, '').replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(propre)) return null;
  const n = Number(propre);
  return n > 0 && n <= DEPOT_MAX ? Math.round(n * 100) / 100 : null;
}

/** Une somme en euros à la française : « 5 € », « 12,50 € ». */
export function enEuros(n: number): string {
  return Number.isInteger(n) ? `${enFrancais(n)} €` : `${enFrancais(Math.trunc(n))},${n.toFixed(2).split('.')[1]} €`;
}

// ---------------------------------------------------------------------------------------
// Indicateurs proposables pour l'accueil (§N)
// ---------------------------------------------------------------------------------------

export type IndicateurId =
  | 'duree-arret'
  | 'prochain-repere'
  | 'deux-chiffres'
  | 'journees-sans-tabac'
  | 'date-arret'
  | 'euros'
  | 'envies-traversees'
  | 'defi-en-cours'
  | 'une-raison'
  | 'niveau'
  | 'derniere-victoire';

/**
 * Repère montré par défaut tant que rien n'est choisi ; `null` sans objectif (accueil inchangé) et
 * pour « je n'y suis pas encore », dont le repère n'a ni date ni chiffre (`RepereReflexion`).
 */
export function indicateurParDefaut(objectif: Objectif | null): IndicateurId | null {
  if (objectif === 'arrete') return 'duree-arret';
  if (objectif === 'diminue') return 'deux-chiffres';
  if (objectif === 'prepare') return 'date-arret';
  return null;
}

/**
 * Indicateurs que la personne peut épingler, dans l'ordre du tableau de §N. Sans objectif :
 * aucun. « Prochain repère de la frise » n'est proposé qu'à « j'ai arrêté » — jamais à « je
 * diminue » ni à « je prépare ». « Mon niveau » seulement si les points sont affichés.
 * « Euros non dépensés » est proposé à « je diminue » (et à « je prépare » avec suivi, réponse
 * n° 12) : il ne s'AFFICHE que si le chiffre a baissé, règle de l'écran des économies.
 * « Je n'y suis pas encore » : aucun, comme sans objectif — son repère est fixe, sans date ni
 * chiffre (P18/S1), et il n'a aucun défi.
 */
export function indicateursProposables(
  objectif: Objectif | null,
  suiviActive: boolean,
  pointsAffiches: boolean,
): IndicateurId[] {
  if (objectif === null || objectif === 'reflexion') return [];
  const arrete = objectif === 'arrete';
  const diminue = objectif === 'diminue';
  const prepare = objectif === 'prepare';
  const avecSuivi = diminue || (prepare && suiviActive);
  const liste: [IndicateurId, boolean][] = [
    ['duree-arret', arrete],
    ['prochain-repere', arrete],
    ['deux-chiffres', avecSuivi],
    ['journees-sans-tabac', avecSuivi],
    ['date-arret', prepare],
    ['euros', arrete || avecSuivi],
    ['envies-traversees', true],
    ['defi-en-cours', true],
    ['une-raison', true],
    ['niveau', pointsAffiches],
    ['derniere-victoire', true],
  ];
  return liste.filter(([, propose]) => propose).map(([id]) => id);
}

// ---------------------------------------------------------------------------------------
// L'accueil composé (P7/S15) : repères épinglés, annonces
// ---------------------------------------------------------------------------------------

/**
 * Ce que l'accueil montre du choix gardé : les repères épinglés que l'objectif courant propose,
 * dans l'ordre où la personne les a épinglés, trois au plus. **Le choix n'est jamais modifié** :
 * un repère que le nouvel objectif ne propose pas disparaît de l'écran sans un mot (il reste gardé)
 * et revient avec l'objectif d'avant. `proposes` vient de `indicateursProposables`, qui porte déjà
 * la règle « jamais de prochain repère de la frise pour qui diminue ou prépare ».
 */
export function reperesAffiches(choix: readonly string[], proposes: readonly IndicateurId[]): IndicateurId[] {
  const sortie: IndicateurId[] = [];
  for (const id of choix) {
    const propose = proposes.find((p) => p === id);
    if (propose !== undefined && !sortie.includes(propose)) sortie.push(propose);
    if (sortie.length === MAX_INDICATEURS) break;
  }
  return sortie;
}

/** Libellé de chaque repère épinglable : sur Aujourd'hui (ligne du repère) et dans Mon parcours (liste). */
export const LIBELLES_INDICATEURS: Record<IndicateurId, string> = {
  'duree-arret': 'Depuis mon arrêt',
  'prochain-repere': 'Prochain repère',
  'deux-chiffres': 'Au départ · cette semaine',
  'journees-sans-tabac': 'Journées sans tabac',
  'date-arret': 'Mon arrêt',
  euros: 'Non dépensés',
  'envies-traversees': 'Envies traversées',
  'defi-en-cours': 'Mon défi',
  'une-raison': 'Une de mes raisons',
  niveau: 'Mon niveau',
  'derniere-victoire': 'Dernière victoire',
};

// `L3-tenir-ajouts.md` §N : titre et sous-titre de l'écran de choix, mot pour mot.
export const TITRE_CHOIX_REPERES = "Ce que je veux voir en ouvrant l'app";
export const SOUS_TITRE_CHOIX_REPERES = 'Choisissez jusqu’à trois repères. Vous pourrez changer quand vous voulez.';
/** Le lien de l'accueil vers ce choix (plan P7/S15). */
export const CHOISIR_MES_REPERES = 'Choisir mes repères';
// à revalider (Thibault) : boutons et phrase de refus de la liste (§N ne les écrit pas).
export const EPINGLER = 'Épingler';
export const SUR_L_ACCUEIL = "Sur l'accueil";
export const TROIS_REPERES_AU_PLUS = 'Trois repères au plus sur l’accueil : retirez-en un pour en ajouter un autre.';
export const PAS_ENCORE_DE_VALEUR = 'pas encore de valeur';

/** Le repère « dernière victoire » : la dernière annoncée qui est encore obtenue ; `null` s'il n'y en a pas. */
export function derniereVictoire(etat: EtatProgression, ctx: ContexteVictoires): Victoire | null {
  const obtenues = victoiresObtenues(etat, ctx);
  for (let i = etat.victoiresAnnoncees.length - 1; i >= 0; i--) {
    const v = obtenues.find((o) => o.id === etat.victoiresAnnoncees[i]);
    if (v !== undefined) return v;
  }
  return null;
}

/** « 9 envies traversées, 6 outils essayés, 3 défis » : ce qui, parmi les gestes, a compté pour le niveau. */
export function gestesDuNiveau(etat: EtatProgression): string {
  const outils = Object.keys(etat.outils).length;
  const parties: string[] = [];
  if (etat.enviesTraversees > 0) parties.push(libelleEnviesTraversees(etat.enviesTraversees));
  if (outils > 0) parties.push(`${enFrancais(outils)} ${outils === 1 ? 'outil essayé' : 'outils essayés'}`);
  if (etat.defisFaits > 0) {
    parties.push(`${enFrancais(etat.defisFaits)} ${etat.defisFaits === 1 ? 'défi' : 'défis'}`);
  }
  return parties.join(', ');
}

/** La phrase de la carte d'un nouveau niveau (planche 4-A) ; sans geste à citer, la phrase seule. */
export function phraseNiveau(etat: EtatProgression): string {
  const gestes = gestesDuNiveau(etat);
  return gestes === '' ? 'Gagné par vos gestes.' : `Gagné par vos gestes : ${gestes}.`;
}

export const NOUVELLE_VICTOIRE = 'Nouvelle victoire';
export const NOUVEAU_NIVEAU = 'Nouveau niveau';
export const MES_VICTOIRES = 'Mes victoires';
export const OK = 'OK';
