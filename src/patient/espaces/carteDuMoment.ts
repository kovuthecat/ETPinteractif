/**
 * La carte du moment d'Aujourd'hui (P16/S1, décision `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`) :
 * une seule carte montrée, les suivantes dans la suite du jour (« Ensuite », P22/S7).
 *
 * Seul le RANG est décidé ici. Que chaque carte ait quelque chose à montrer, c'est sa propre règle,
 * appelée telle quelle (le prédicat exporté par son composant, ou la règle déjà pure) : ce fichier
 * n'en recopie aucune — le jour où la règle d'une carte bouge, son rang suit.
 *
 * Fonctions pures : l'écran leur passe ce qu'il a lu. La carte et la suite se choisissent au montage,
 * une fois ; pendant la visite, la suite ne fait que se vider (`resteAFaire`).
 */
import { estEcartApresArret, jourDeSaisie, type Proposition } from '../compagnon/regles';
import { compagnonAMontrer } from '../compagnon/Compagnon';
import type { CarnetEntry } from '../lib/carnetSynthese';
import type { VueCompagnon } from '../monCompagnon/regles';
import { carteSuiviAMontrer } from '../objectif/CartesSuivi';
import type { EtatObjectif, Jour } from '../objectif/objectif';
import { carteObjectifDue, repriseDue } from '../objectif/regles';
import { carteSuiviDue } from '../objectif/textesCartesSuivi';
import { carteAMontrer, type EtatPremiersPas } from '../ouverture/etat';
import { pasFaitParUnGeste, prochainPas, type SourcesPasFaits } from '../ouverture/premiersPas';
import type { EtatPointDuJour } from '../pointDuJour/etatPointDuJour';
import { pointDuJourAMontrer } from '../pointDuJour/PointDuJour';
import { annonceDue } from '../progression/Annonce';
import type { EtatProgression } from '../progression/gestes';
import type { ContexteVictoires } from '../progression/victoires';
import { questionAPoser } from '../questions/QuestionRepartie';
import type { Valeurs } from '../tests/banque';

/** Les neuf cartes d'Aujourd'hui, dans l'ordre de la carte du moment (hors jour de l'arrêt : `ordreCartes`). */
export type IdCarte =
  | 'objectif'
  | 'reprise'
  | 'premiersPas'
  | 'suivi'
  | 'choixCompagnon'
  | 'annonce'
  | 'pointDuJour'
  | 'aLire'
  | 'question';

export const ORDRE_CARTES: readonly IdCarte[] = [
  'objectif',
  'reprise',
  'premiersPas',
  'suivi',
  'choixCompagnon',
  'annonce',
  'pointDuJour',
  'aLire',
  'question',
];

/** Ce que l'écran a lu, à passer tel quel aux règles des cartes. */
export interface SourcesCarte {
  objectif: EtatObjectif;
  jour: Jour;
  /** Les jours des cigarettes notées après l'arrêt (`joursDEcart`), pour « J'ai repris ». */
  joursEcart: readonly Jour[];
  premiersPas: EtatPremiersPas | null;
  /** Ce que l'appareil sait des pas faits (`lireSourcesPas`) : la carte montre le premier non fait. */
  sourcesPas: SourcesPasFaits;
  /** La vue du compagnon (`useVueCompagnon().vue`) : « Choisir un compagnon » est-il à proposer ? */
  vueCompagnon: Pick<VueCompagnon, 'choixAProposer'>;
  progression: EtatProgression;
  contexteVictoires: ContexteVictoires;
  pointDuJour: EtatPointDuJour;
  /** Ce que propose « À lire aujourd'hui » (`lirePropositions`). */
  propositions: readonly Proposition[];
  /** Réponses aux tests et questions passées (`tests/reponses`), pour la question répartie. */
  valeurs: Valeurs;
  questionsPassees: Readonly<Record<string, string>>;
  /** Une question a déjà été répondue ou passée aujourd'hui (`questionFaiteLe`) : pas de seconde. */
  questionFaite: boolean;
}

/**
 * Les jours où une cigarette a été notée après l'arrêt (`estEcartApresArret`), un par saisie ; vide hors
 * de « j'ai arrêté ». Une saisie retouchée à la main, sans date lisible, est ignorée.
 */
export function joursDEcart(entrees: readonly CarnetEntry[], objectif: Pick<EtatObjectif, 'objectif' | 'dateArret'>): Jour[] {
  if (!Array.isArray(entrees)) return [];
  return (entrees as readonly CarnetEntry[]).flatMap((saisie) => {
    if (typeof saisie?.dateHeure !== 'string' || !estEcartApresArret(saisie, objectif.objectif, objectif.dateArret)) return [];
    const jour = jourDeSaisie(saisie);
    return jour === undefined ? [] : [jour];
  });
}

export interface CarteDuMoment {
  /** La carte montrée ; `null` quand aucune n'a rien à montrer. */
  carte: IdCarte | null;
  /** Les cartes suivantes qui ont quelque chose à montrer, dans le même ordre (« Ensuite »). */
  ensuite: IdCarte[];
  /**
   * « Je n'y suis pas encore », quatorze jours passés : la carte discrète « Où en êtes-vous
   * aujourd'hui ? », juste **après** la carte du moment — jamais à sa place, jamais sous « Ensuite »
   * (P18, planche 2).
   */
  revue: boolean;
}

/**
 * La question « Où en êtes-vous ? » du premier choix (aucun objectif) est-elle due ? Pour « je n'y
 * suis pas encore », la carte des quatorze jours n'en est pas une : elle ne prend la place de rien.
 */
function questionDue(s: SourcesCarte): boolean {
  return s.objectif.objectif === null && carteObjectifDue(s.objectif, s.jour);
}

/** La carte des quatorze jours de « je n'y suis pas encore » est-elle due ? */
export function revueDue(objectif: EtatObjectif, jour: Jour): boolean {
  return objectif.objectif === 'reflexion' && carteObjectifDue(objectif, jour);
}

/**
 * « Plus tard » touché aujourd'hui, sans objectif (P23/S9 ; décision du 2026-12-23, point 21) : l'accueil
 * est celui de « je n'y suis pas encore », sans que cette réponse soit enregistrée. Le lendemain, la
 * question revient et cet accueil s'efface de lui-même.
 */
export function plusTardAujourdhui(objectif: EtatObjectif, jour: Jour): boolean {
  return objectif.objectif === null && !carteObjectifDue(objectif, jour);
}

/**
 * Un premier geste a-t-il eu lieu (P18, planche 3, « Compagnon le premier jour ») ? Un outil mené au
 * bout, une envie traversée, ou un premier pas fait — la date choisie en répondant à « Où en
 * êtes-vous ? » n'en est pas un. Avant, le choix du compagnon n'est pas proposé.
 */
export function premierGesteFait(s: Pick<SourcesCarte, 'objectif' | 'progression' | 'sourcesPas'>): boolean {
  if (Object.keys(s.progression.outils).length > 0 || s.progression.enviesTraversees > 0) return true;
  const objectif = s.objectif.objectif;
  return objectif !== null && pasFaitParUnGeste(objectif, s.sourcesPas);
}

/**
 * La carte a-t-elle quelque chose à montrer ? Les cartes de l'objectif (2 à 4) gardent la règle de
 * placement de l'accueil : jamais tant que « Où en êtes-vous ? » est due (une proposition à la fois).
 * « Mon prochain pas » : tant qu'il reste un pas à faire ; après « Plus tard », les pas de « je n'y suis
 * pas encore », sans état des premiers pas (rien n'est proposé, donc rien n'est écrit). Le choix du
 * compagnon : après un premier geste.
 */
export function aMontrer(id: IdCarte, s: SourcesCarte): boolean {
  const due = questionDue(s);
  const objectif = s.objectif.objectif;
  switch (id) {
    case 'objectif':
      return due;
    case 'reprise':
      return repriseDue(s.objectif, s.joursEcart, s.jour);
    case 'premiersPas':
      if (plusTardAujourdhui(s.objectif, s.jour)) return prochainPas('reflexion', s.sourcesPas) !== null;
      return (
        !due && objectif !== null && carteAMontrer(s.premiersPas, objectif) && prochainPas(objectif, s.sourcesPas) !== null
      );
    case 'suivi':
      return !due && carteSuiviAMontrer(s.objectif, s.jour);
    case 'choixCompagnon':
      return !due && s.vueCompagnon.choixAProposer && premierGesteFait(s);
    case 'annonce':
      return annonceDue(s.progression, s.contexteVictoires) !== null;
    case 'pointDuJour':
      return pointDuJourAMontrer(s.pointDuJour, s.jour);
    case 'aLire':
      return compagnonAMontrer(s.propositions);
    case 'question':
      return !s.questionFaite && questionAPoser(s.valeurs, s.questionsPassees) !== null;
  }
}

/**
 * L'ordre des cartes ce jour-là : le jour choisi pour arrêter passe devant « Mon prochain pas » (décision
 * du 2026-12-23, point 18). Les autres cartes de suivi gardent leur rang.
 */
export function ordreCartes(s: Pick<SourcesCarte, 'objectif' | 'jour'>): readonly IdCarte[] {
  if (carteSuiviDue(s.objectif, s.jour) !== 'jourChoisi') return ORDRE_CARTES;
  return ORDRE_CARTES.flatMap((id): IdCarte[] => (id === 'premiersPas' ? ['suivi', id] : id === 'suivi' ? [] : [id]));
}

/** La carte du moment : la première qui a quelque chose à montrer ; les suivantes, sous « Ensuite ». */
export function carteDuMoment(s: SourcesCarte): CarteDuMoment {
  const [carte = null, ...ensuite] = ordreCartes(s).filter((id) => aMontrer(id, s));
  return { carte, ensuite, revue: revueDue(s.objectif, s.jour) };
}

/**
 * Ce qui reste à faire de la suite choisie à l'arrivée, dans le même ordre : une chose faite la quitte
 * aussitôt, et rien ne s'y ajoute pendant la visite (une victoire gagnée en répondant s'annonce à la
 * visite suivante). « Très mal » répondu : le point du jour y reste, il montre l'aide.
 */
export function resteAFaire(ensuite: readonly IdCarte[], s: SourcesCarte): IdCarte[] {
  return ensuite.filter((id) => aMontrer(id, s));
}
