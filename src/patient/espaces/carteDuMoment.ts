/**
 * La carte du moment d'Aujourd'hui (P16/S1, décision `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`) :
 * une seule carte montrée, les suivantes rangées sous « Ensuite ».
 *
 * Seul le RANG est décidé ici. Que chaque carte ait quelque chose à montrer, c'est sa propre règle,
 * appelée telle quelle (le prédicat exporté par son composant, ou la règle déjà pure) : ce fichier
 * n'en recopie aucune — le jour où la règle d'une carte bouge, son rang suit.
 *
 * Fonction pure : l'écran lui passe ce qu'il a lu (au montage, une fois : la carte ne change pas
 * pendant la visite).
 */
import type { Proposition } from '../compagnon/regles';
import { compagnonAMontrer } from '../compagnon/Compagnon';
import type { VueCompagnon } from '../monCompagnon/regles';
import { carteSuiviAMontrer } from '../objectif/CartesSuivi';
import type { EtatObjectif, Jour } from '../objectif/objectif';
import { carteObjectifDue } from '../objectif/regles';
import { carteAMontrer, type EtatPremiersPas } from '../ouverture/etat';
import { pasFaitParUnGeste, prochainPas, type SourcesPasFaits } from '../ouverture/premiersPas';
import type { EtatPointDuJour } from '../pointDuJour/etatPointDuJour';
import { pointDuJourAMontrer } from '../pointDuJour/PointDuJour';
import { annonceDue } from '../progression/Annonce';
import type { EtatProgression } from '../progression/gestes';
import type { ContexteVictoires } from '../progression/victoires';
import { questionAPoser } from '../questions/QuestionRepartie';
import type { Valeurs } from '../tests/banque';

/** Les huit cartes d'Aujourd'hui, dans l'ordre de la carte du moment. */
export type IdCarte =
  | 'objectif'
  | 'premiersPas'
  | 'suivi'
  | 'choixCompagnon'
  | 'annonce'
  | 'pointDuJour'
  | 'aLire'
  | 'question';

export const ORDRE_CARTES: readonly IdCarte[] = [
  'objectif',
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
}

export interface CarteDuMoment {
  /** La carte montrée ; `null` quand aucune n'a rien à montrer. */
  carte: IdCarte | null;
  /** Les cartes suivantes qui ont quelque chose à montrer, dans le même ordre (« Ensuite »). */
  ensuite: IdCarte[];
  /** Le nom court de chaque carte d'« Ensuite », dans le même ordre (la sous-ligne). */
  noms: string[];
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
 * « Mon prochain pas » : tant qu'il reste un pas à faire. Le choix du compagnon : après un premier geste.
 */
export function aMontrer(id: IdCarte, s: SourcesCarte): boolean {
  const due = questionDue(s);
  const objectif = s.objectif.objectif;
  switch (id) {
    case 'objectif':
      return due;
    case 'premiersPas':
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
      return questionAPoser(s.valeurs, s.questionsPassees) !== null;
  }
}

// à revalider (Thibault) : noms courts des cartes, dans la sous-ligne d'« Ensuite »
const NOMS_COURTS: Record<Exclude<IdCarte, 'annonce'>, string> = {
  objectif: 'votre objectif',
  premiersPas: 'mon prochain pas',
  suivi: 'le suivi de votre objectif',
  choixCompagnon: 'choisir un compagnon',
  pointDuJour: 'le point du jour',
  aLire: "à lire aujourd'hui",
  question: 'une question',
};
// à revalider (Thibault)
const NOM_NIVEAU = 'un nouveau niveau';
// à revalider (Thibault)
const NOM_VICTOIRE = 'une victoire';

/** Le nom court d'une carte ; celui de l'annonce dit ce qu'elle annonce. */
export function nomCourt(id: IdCarte, s: SourcesCarte): string {
  if (id !== 'annonce') return NOMS_COURTS[id];
  const due = annonceDue(s.progression, s.contexteVictoires);
  return due !== null && 'niveau' in due ? NOM_NIVEAU : NOM_VICTOIRE;
}

/** La sous-ligne d'« Ensuite » : les noms courts, séparés d'un point médian, le premier en capitale. */
export function sousLigne(noms: readonly string[]): string {
  const texte = noms.join(' · ');
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}

/** La carte du moment : la première qui a quelque chose à montrer ; les suivantes, sous « Ensuite ». */
export function carteDuMoment(s: SourcesCarte): CarteDuMoment {
  const montrees = ORDRE_CARTES.filter((id) => aMontrer(id, s));
  const [carte = null, ...ensuite] = montrees;
  return { carte, ensuite, noms: ensuite.map((id) => nomCourt(id, s)), revue: revueDue(s.objectif, s.jour) };
}
