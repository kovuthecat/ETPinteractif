/**
 * Registre des dossiers de l'app patient (plan P11). Vide à la fin de S10 : S12, S13 et S14 y
 * ajoutent chacun leurs dossiers, dans l'ordre d'affichage (dossiers 1 à 4) ; P12 les suivants, après
 * les quatre premiers (`docs/patient/L4-apprendre-suite.md`, décision n° 2 a : dossier 5 par S16,
 * dossiers 6 et 7 par S17).
 * Chaque entrée est gardée par `controleDossiers.test.ts`.
 */
import { FAUX_PAS_ET_RECHUTE } from './faux-pas-et-rechute';
import { METHODES_ALTERNATIVES } from './methodes-alternatives';
import { NICOTINE_ET_FUMEE } from './nicotine-et-fumee';
import { POURQUOI_SI_DUR } from './pourquoi-si-dur';
import { PRISE_DE_POIDS } from './prise-de-poids';
import { CE_QUE_L_ARRET_REPARE } from './risques-et-benefices';
import type { Dossier } from './types';
import { VAPOTEUSE } from './vapoteuse';

export type {
  CibleLien,
  ChoixQuiz,
  Dossier,
  EcranDossier,
  IdIllustration,
  LienEcran,
  ObjectifDossier,
  QuestionQuiz,
} from './types';

export const DOSSIERS: Dossier[] = [
  POURQUOI_SI_DUR,
  NICOTINE_ET_FUMEE,
  CE_QUE_L_ARRET_REPARE,
  FAUX_PAS_ET_RECHUTE,
  PRISE_DE_POIDS,
  VAPOTEUSE,
  METHODES_ALTERNATIVES,
];

/** Le dossier d'identifiant `id`, ou `undefined`. */
export function trouverDossier(id: string): Dossier | undefined {
  return DOSSIERS.find((d) => d.id === id);
}
