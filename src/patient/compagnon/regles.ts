/**
 * Règles du compagnon : une table de données qui fait REMONTER des fiches génériques (`fiches.ts`)
 * et des outils (`outils.ts`). Une règle ne dit rien de la personne ; elle ne choisit que ce qui est
 * mis en avant, jamais ce qui est accessible (`toutesLesFiches()` les rend toujours toutes).
 *
 * Entrées autorisées, et AUCUNE autre (L2-agir.md §G, §H n° 5, §I ; L3-tenir.md §G) :
 *  - les réponses de L1 (`Valeurs`) ;
 *  - la confiance de « Mes motivations » ;
 *  - du carnet, UNIQUEMENT l'heure des saisies des sept derniers jours, via les tranches de
 *    `carnetSynthese.ts`. Jamais le nombre de cigarettes, leur récence, le contexte ni le ressenti ;
 *  - **exception unique, décidée à la G1 (P7/S12, `L3-tenir.md` §G point 5)** : la règle
 *    `ecart-apres-arret`, seule à dépendre de l'objectif déclaré, lit l'objectif, la date d'arrêt et
 *    la DATE (le jour civil) d'une saisie du carnet, pour la comparer à la date d'arrêt. Rien de plus :
 *    ni le nombre de saisies, ni leur heure, ni leur contexte, ni leur ressenti. La lecture de la date
 *    est confinée dans un seul bloc balisé (`jourDeSaisie`), que `regles.test.ts` vérifie ;
 *  - **dossier déjà lu** (`dossiersLus`), seule entrée ajoutée par L4 (G1 n° 14, option b ;
 *    `docs/patient/L4-apprendre.md` §I « Dossier déjà lu » et « Forme arrêtée » §5) : l'état de
 *    `src/patient/dossiers/etat.ts`, dont seul « lu ou non » est lu (`estLu`), jamais la date. Un
 *    dossier lu n'est plus mis en avant ; il reste listé dans Comprendre.
 *
 * Les dossiers (P11/S15) : la table des suggestions du §I (Sug-1 à Sug-8, recopiée en tête des
 * règles de `moteur.ts`) les fait remonter, sans entrée nouvelle ; Sug-7 et Sug-8 sont portées
 * ici, par les règles `confiance-basse` et `ecart-apres-arret`. Sur la carte, au plus un dossier, à
 * la place réservée (G1 n° 3, option c, confirmée sur la maquette) : voir `proposer`.
 *
 * Le compagnon ne connaît pas le traitement de la personne : aucune entrée sur un substitut pris,
 * une forme ou une quantité. La fiche sur l'écart n'est déclenchée que par la règle ci-dessus, donc
 * seulement pour qui a déclaré avoir arrêté ; celle sur le sommeil, par aucune règle. Les cinq autres
 * règles parlent d'envies, de moments et de confiance : elles tiennent dans les trois états de
 * l'objectif (garde `justeAvantEtApresArret`, inchangée).
 */
import { trouverDossier, type Dossier } from '../../content/tabac/dossiers';
import type { Outil } from '../../content/tabac/outils';
import { estLu, type EtatDossiers } from '../dossiers/etat';
import { estJour, joursEntre, type Jour, type Objectif } from '../objectif/objectif';
import { dossiersMisEnAvant, observations, outilsMisEnAvant, valeurValide } from '../tests/moteur';
import { trouverItem, type Valeurs } from '../tests/banque';
import {
  syntheseCarnet,
  type CarnetEntry,
  type TrancheHoraire,
} from '../lib/carnetSynthese';
import { toutesLesFiches, trouverFiche, type Fiche } from './fiches';

export { toutesLesFiches, trouverFiche };

/** Nombre maximal d'éléments proposés (fiches, outils, dossier). */
export const MAX_PROPOSITIONS = 3;

/** Au plus un dossier sur la carte, toujours en dernier (G1 n° 3 ; L4-apprendre.md §I). */
export const MAX_DOSSIERS_CARTE = 1;

/** La fiche « Un écart après l'arrêt » (`fiches.ts`) : celle que la règle `ecart-apres-arret` fait remonter. */
export const FICHE_ECART = 'fiche-apres-cigarette';

/** Entrées du compagnon. `maintenant` est un paramètre (pas d'horloge ici) : les sept jours
 *  glissants du carnet se testent à date fixe. */
export interface EntreesCompagnon {
  /** Réponses de L1 (`valeursDe`). */
  valeurs: Valeurs;
  /** Confiance de « Mes motivations », 0 à 10 ; `undefined` tant que non renseignée. */
  confiance?: number;
  /** Entrées bien formées du carnet (`lireCarnet`). Seule leur HEURE est lue. */
  carnet: readonly CarnetEntry[];
  maintenant: Date;
  /** Objectif déclaré (P7/S6) ; `null` ou absent = aucun. Lu par la seule règle `ecart-apres-arret`. */
  objectif?: Objectif | null;
  /** Date d'arrêt déclarée (jour civil `AAAA-MM-JJ`). Lue par la seule règle `ecart-apres-arret`. */
  dateArret?: Jour;
  /** Dossiers lus (`lireDossiers()` de `etat.ts`) ; absent = aucun. Seul « lu ou non » est lu (G1 n° 14). */
  dossiersLus?: EtatDossiers;
}

interface RegleDeBase {
  id: string;
  /** Fiche que la règle fait remonter (identifiant de `FICHES`). */
  fiche: string;
  /** Dossier que la règle met aussi en avant (identifiant de `DOSSIERS`) : Sug-7 et Sug-8 du §I seulement. */
  dossier?: string;
  condition: (entrees: EntreesCompagnon) => boolean;
}

/** Règle qui parle d'envies, de moments ou de confiance : elle tient dans les trois états de l'objectif. */
export interface RegleIndependante extends RegleDeBase {
  /** Oblige à se poser la question, à l'ajout d'une règle : elle doit tenir autant AVANT qu'APRÈS la
   *  date d'arrêt. Une règle qui n'y tient pas ne s'écrit que comme `RegleSelonObjectif`. */
  justeAvantEtApresArret: true;
}

/** La seule exception (L3 §G) : une règle qui dépend de l'objectif déclaré. Une par décision, pas plus. */
export interface RegleSelonObjectif extends RegleDeBase {
  selonObjectif: true;
}

export type RegleCompagnon = RegleIndependante | RegleSelonObjectif;

// ---------------------------------------------------------------------------------------
// Lectures autorisées
// ---------------------------------------------------------------------------------------

/** Même borne (minutes) que la règle `delai-premiere-cigarette` de L1 (`moteur.ts`). */
export const DELAI_PREMIERE_CIGARETTE_TOT = 30;

/** Confiance (sur 10) au plus égale à laquelle la fiche « confiance » remonte. */
export const CONFIANCE_BASSE_MAX = 3;

/** Tranches les plus fournies sur sept jours ; vide si le volume est trop faible. Seule la
 *  répartition par tranche est lue : ni le total, ni les contextes. */
function tranchesLesPlusFournies(entrees: EntreesCompagnon): TrancheHoraire[] {
  const synthese = syntheseCarnet([...entrees.carnet], entrees.maintenant);
  if (synthese === null) return [];
  const sommets = Object.entries(synthese.parTranche) as [TrancheHoraire, number][];
  const max = Math.max(...sommets.map(([, n]) => n));
  return sommets.filter(([, n]) => n === max).map(([t]) => t);
}

// >>> lecture de la date d'une saisie (seule exception du fichier, L3 §G point 5)
/**
 * Le jour civil local d'une saisie du carnet (même « jour » que celui de l'objectif : les dix
 * premiers caractères de la date-heure locale). `undefined` si la valeur n'est pas un jour valide.
 * C'est la SEULE lecture de la date d'une saisie dans ce fichier.
 */
export function jourDeSaisie(saisie: CarnetEntry): Jour | undefined {
  const jour = saisie.dateHeure.slice(0, 10);
  return estJour(jour) ? jour : undefined;
}
// <<< lecture de la date d'une saisie

/**
 * Un écart : une cigarette notée à un jour STRICTEMENT postérieur au jour d'arrêt, pour qui a
 * déclaré avoir arrêté. Au jour même de l'arrêt, ce n'est jamais un écart : la comparaison est au
 * jour, jamais à l'heure, donc une cigarette du jour d'arrêt, notée avant ou après la déclaration,
 * ne compte pas. Sans objectif « j'ai arrêté » ou sans date d'arrêt valide : jamais.
 */
export function estEcartApresArret(
  saisie: CarnetEntry,
  objectif: Objectif | null | undefined,
  dateArret: Jour | undefined,
): boolean {
  if (objectif !== 'arrete' || dateArret === undefined || !estJour(dateArret)) return false;
  const jour = jourDeSaisie(saisie);
  return jour !== undefined && joursEntre(dateArret, jour) > 0;
}

// ---------------------------------------------------------------------------------------
// Table des règles : « règle → fiche », relue ligne à ligne par Thibault
// ---------------------------------------------------------------------------------------

export const REGLES_COMPAGNON: readonly RegleCompagnon[] = [
  // à revalider (Thibault) : la tranche « matin » est seule en tête
  {
    id: 'carnet-matin',
    fiche: 'fiche-envies-matin',
    justeAvantEtApresArret: true,
    condition: (e) => {
      const tetes = tranchesLesPlusFournies(e);
      return tetes.length === 1 && tetes[0] === 'matin';
    },
  },
  // à revalider (Thibault) : « après-midi » ou « soir » en tête (ex æquo entre les deux compris)
  {
    id: 'carnet-soir',
    fiche: 'fiche-envies-soir',
    justeAvantEtApresArret: true,
    condition: (e) => {
      const tetes = tranchesLesPlusFournies(e);
      return tetes.length > 0 && tetes.every((t) => t === 'apres-midi' || t === 'soir');
    },
  },
  // à revalider (Thibault) : même borne que la règle de L1
  {
    id: 'premiere-cigarette-tot',
    fiche: 'fiche-envies-matin',
    justeAvantEtApresArret: true,
    condition: (e) => {
      const v = e.valeurs['cds-3'];
      const item = trouverItem('cds-3');
      return item !== undefined && valeurValide(item, v) && v <= DELAI_PREMIERE_CIGARETTE_TOT;
    },
  },
  // à revalider (Thibault) : observation « habitude acquise » du Horn, telle que L1 la produit
  {
    id: 'horn-habitude',
    fiche: 'fiche-situations',
    justeAvantEtApresArret: true,
    condition: (e) => observations(e.valeurs).some((o) => o.id === 'horn-habitude-acquise'),
  },
  // à revalider (Thibault) : seuil à confirmer. Sug-7 (L4 §I) : le dossier 1, après la fiche.
  {
    id: 'confiance-basse',
    fiche: 'fiche-confiance',
    dossier: 'pourquoi-si-dur',
    justeAvantEtApresArret: true,
    condition: (e) =>
      typeof e.confiance === 'number' &&
      Number.isFinite(e.confiance) &&
      e.confiance >= 0 &&
      e.confiance <= CONFIANCE_BASSE_MAX,
  },
  // Décidé à la G1 (L3-tenir.md §G, P7/S12) : la fiche sur l'écart ne remonte qu'à qui a déclaré avoir
  // arrêté ET a noté une cigarette un jour après la date d'arrêt. Seule règle selon l'objectif. Pour
  // « je diminue », « je prépare » ou sans objectif : jamais (la fiche reste lisible dans Comprendre).
  // Sug-8 (L4 §I) : le dossier 4, après la fiche, mêmes entrées.
  {
    id: 'ecart-apres-arret',
    fiche: FICHE_ECART,
    dossier: 'faux-pas-et-rechute',
    selonObjectif: true,
    condition: (e) => e.carnet.some((saisie) => estEcartApresArret(saisie, e.objectif, e.dateArret)),
  },
];

// ---------------------------------------------------------------------------------------
// La phrase après une cigarette notée (planche 4-A, G1 n° 4)
// ---------------------------------------------------------------------------------------

/** « C'est noté. » : la première moitié de la phrase, en tête de la carte. Validée, G1 n° 4 (ajouts). */
export const ECART_ACCUSE = "C'est noté.";

/** La suite de la phrase. Validée, G1 n° 4 (`L3-tenir-ajouts.md`, « Décisions tranchées »). */
export const ECART_SUITE =
  "Un écart n'efface pas le chemin fait : vos repères restent. Ce qui compte maintenant, c'est la prochaine envie.";

/** Après la première du jour, la version courte (P23/S10 ; `docs/patient/textes-p23.md`, point 6). */
export const ECART_SUITE_COURTE = 'Vous pouvez encore choisir ce que vous faites de la prochaine envie.';

/** Le bouton des deux phrases (`docs/patient/textes-p23.md`, points 5 et 6). */
export const OUVRIR_PLAN_DE_SECOURS = 'Ouvrir mon plan de secours';

/**
 * Ce qu'une cigarette qu'on vient de noter est, au regard de l'arrêt : `aucun` (pas un écart),
 * `premiere` (le premier écart de son jour au carnet), `suivante` (un autre y est déjà).
 */
export type EcartNote = 'aucun' | 'premiere' | 'suivante';

/** Ce que décide « quelle phrase juste après cette saisie ? ». */
export interface EntreesPhraseEcart {
  objectif: Objectif | null | undefined;
  dateArret: Jour | undefined;
  /** Les saisies déjà au carnet AVANT celle qu'on vient de noter. */
  autres: readonly CarnetEntry[];
  /** La saisie qu'on vient de noter. */
  saisie: CarnetEntry;
}

/**
 * La phrase entière au plus une fois par jour (§G point 4) : la saisie est un écart après l'arrêt ET la
 * première de son jour au carnet ; les suivantes du même jour ont la version courte. « Jour » est celui de
 * la saisie, pas celui où on la note. Ni la durée, ni les points, ni les compteurs n'en dépendent : rien ne
 * baisse. Pour « je diminue », « je prépare » et sans objectif, `aucun` : le carnet note sans rien dire.
 */
export function ecartNote({ objectif, dateArret, autres, saisie }: EntreesPhraseEcart): EcartNote {
  if (!estEcartApresArret(saisie, objectif, dateArret)) return 'aucun';
  const jour = jourDeSaisie(saisie);
  return autres.some((autre) => jourDeSaisie(autre) === jour) ? 'suivante' : 'premiere';
}

// ---------------------------------------------------------------------------------------
// Sortie
// ---------------------------------------------------------------------------------------

export type Proposition =
  | { type: 'fiche'; id: string; fiche: Fiche }
  | { type: 'outil'; id: string; outil: Outil }
  | { type: 'dossier'; id: string; dossier: Dossier };

/** Fiches que les règles font remonter, dans l'ordre de la table, sans doublon. */
export function fichesProposees(entrees: EntreesCompagnon): Fiche[] {
  const fiches: Fiche[] = [];
  for (const regle of REGLES_COMPAGNON) {
    if (!regle.condition(entrees)) continue;
    const fiche = trouverFiche(regle.fiche);
    if (fiche !== undefined && !fiches.includes(fiche)) fiches.push(fiche);
  }
  return fiches;
}

/**
 * Dossiers que la table du §I met en avant, NON LUS, dans l'ordre de la table (Sug-1 … Sug-8), sans
 * doublon : Sug-1 à Sug-6 par les observations de L1 (`dossiersMisEnAvant`), puis Sug-7 et Sug-8 par
 * les règles du compagnon, dans l'ordre de `REGLES_COMPAGNON`. Sert à la carte (le premier) et au
 * bloc « Pour vous » de Comprendre (tous). Ne retire rien : `DOSSIERS` reste la liste complète.
 */
export function dossiersProposes(entrees: EntreesCompagnon): Dossier[] {
  const lus = entrees.dossiersLus ?? { lus: {} };
  const resultat: Dossier[] = [];
  const ajouter = (dossier: Dossier | undefined) => {
    if (dossier !== undefined && !estLu(lus, dossier.id) && !resultat.includes(dossier)) resultat.push(dossier);
  };
  for (const dossier of dossiersMisEnAvant(observations(entrees.valeurs))) ajouter(dossier);
  for (const regle of REGLES_COMPAGNON) {
    if (regle.dossier !== undefined && regle.condition(entrees)) ajouter(trouverDossier(regle.dossier));
  }
  return resultat;
}

/**
 * Ce que le compagnon met en avant : au plus `MAX_PROPOSITIONS` éléments, les fiches d'abord, puis les
 * outils liés à une observation de L1 (`outilsMisEnAvant`), sans doublon. Liste vide si rien ne
 * s'applique. Ne retire rien : `toutesLesFiches()` reste la liste complète.
 *
 * Place réservée d'un dossier (G1 n° 3, option c ; L4-apprendre.md §I, règles d'application) : si un
 * dossier non lu est à proposer, fiches et outils sont coupés à `MAX_PROPOSITIONS - 1`, puis le
 * PREMIER de `dossiersProposes` s'ajoute à la fin (juste après eux s'ils sont moins nombreux). Sinon
 * — aucune ligne déclenchée, ou tous ses dossiers lus — la carte est celle d'avant, sans coupe.
 */
export function proposer(entrees: EntreesCompagnon): Proposition[] {
  const resultat: Proposition[] = [];
  const vus = new Set<string>();

  for (const fiche of fichesProposees(entrees)) {
    if (vus.has(fiche.id)) continue;
    vus.add(fiche.id);
    resultat.push({ type: 'fiche', id: fiche.id, fiche });
  }

  const obs = observations(entrees.valeurs);
  const lies = new Set(obs.flatMap((o) => o.outils));
  for (const outil of outilsMisEnAvant(obs)) {
    if (!lies.has(outil.id) || vus.has(outil.id)) continue;
    vus.add(outil.id);
    resultat.push({ type: 'outil', id: outil.id, outil });
  }

  const dossiers = dossiersProposes(entrees).slice(0, MAX_DOSSIERS_CARTE);
  if (dossiers.length === 0) return resultat.slice(0, MAX_PROPOSITIONS);
  return [
    ...resultat.slice(0, MAX_PROPOSITIONS - dossiers.length),
    ...dossiers.map((dossier): Proposition => ({ type: 'dossier', id: dossier.id, dossier })),
  ];
}
