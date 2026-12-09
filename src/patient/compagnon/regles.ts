/**
 * Règles du compagnon : une table de données qui fait REMONTER des fiches génériques (`fiches.ts`)
 * et des outils (`outils.ts`). Une règle ne dit rien de la personne ; elle ne choisit que ce qui est
 * mis en avant, jamais ce qui est accessible (`toutesLesFiches()` rend toujours les sept).
 *
 * Entrées autorisées, et AUCUNE autre (L2-agir.md §G, §H n° 5, §I) :
 *  - les réponses de L1 (`Valeurs`) ;
 *  - la confiance de « Mes motivations » ;
 *  - du carnet, UNIQUEMENT l'heure des saisies des sept derniers jours, via les tranches de
 *    `carnetSynthese.ts`. Jamais le nombre de cigarettes, leur récence, le contexte ni le ressenti.
 *
 * Le compagnon ne connaît pas le traitement de la personne : aucune entrée sur un substitut pris,
 * une forme ou une quantité, et aucune date d'arrêt (L3). C'est pourquoi les fiches sur l'écart ou le
 * sommeil ne sont déclenchées par aucune règle : le carnet ne distingue pas une cigarette d'avant
 * l'arrêt d'un écart d'après.
 */
import type { Outil } from '../../content/tabac/outils';
import { observations, outilsMisEnAvant, valeurValide } from '../tests/moteur';
import { trouverItem, type Valeurs } from '../tests/banque';
import {
  syntheseCarnet,
  type CarnetEntry,
  type TrancheHoraire,
} from '../lib/carnetSynthese';
import { toutesLesFiches, trouverFiche, type Fiche } from './fiches';

export { toutesLesFiches, trouverFiche };

/** Nombre maximal d'éléments proposés (fiches puis outils). */
export const MAX_PROPOSITIONS = 3;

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
}

export interface RegleCompagnon {
  id: string;
  /** Fiche que la règle fait remonter (identifiant de `FICHES`). */
  fiche: string;
  /** Oblige à se poser la question, à l'ajout d'une règle : elle doit tenir autant AVANT qu'APRÈS la
   *  date d'arrêt, que l'app ne connaît pas. Une règle qui n'y tient pas ne s'écrit pas. */
  justeAvantEtApresArret: true;
  condition: (entrees: EntreesCompagnon) => boolean;
}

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
  // à revalider (Thibault) : seuil à confirmer
  {
    id: 'confiance-basse',
    fiche: 'fiche-confiance',
    justeAvantEtApresArret: true,
    condition: (e) =>
      typeof e.confiance === 'number' &&
      Number.isFinite(e.confiance) &&
      e.confiance >= 0 &&
      e.confiance <= CONFIANCE_BASSE_MAX,
  },
];

// ---------------------------------------------------------------------------------------
// Sortie
// ---------------------------------------------------------------------------------------

export type Proposition =
  | { type: 'fiche'; id: string; fiche: Fiche }
  | { type: 'outil'; id: string; outil: Outil };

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
 * Ce que le compagnon met en avant : au plus `MAX_PROPOSITIONS` éléments, les fiches d'abord, puis les
 * outils liés à une observation de L1 (`outilsMisEnAvant`), sans doublon. Liste vide si rien ne
 * s'applique. Ne retire rien : `toutesLesFiches()` reste la liste complète.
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

  return resultat.slice(0, MAX_PROPOSITIONS);
}
