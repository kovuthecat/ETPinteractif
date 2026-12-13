import { defiEnCours, lireDefis } from '../defis/registreDefis';
import { lireMotivations } from '../motivations/motivations';
import type { EtatObjectif, Jour } from '../objectif/objectif';
import { useProgression } from './useProgression';
import type { SourcesIndicateurs } from './valeursIndicateurs';
import { indicateursProposables, type IndicateurId } from './victoires';

/**
 * Ce que l'accueil et la liste de Mon parcours lisent pour dire un repère : les données de
 * l'objectif et du registre des gestes, le défi en cours, une raison. Les deux dernières se lisent
 * sur le disque à chaque rendu (elles n'ont pas d'abonnement) ; l'écran qui les montre est remonté
 * à chaque visite.
 */
export function useSourcesIndicateurs(objectif: EtatObjectif, jour: Jour) {
  const { etat: gestes, contexte, modifier } = useProgression();
  const proposes: IndicateurId[] = indicateursProposables(objectif.objectif, objectif.suiviHebdo, gestes.afficherPoints);
  const sources: SourcesIndicateurs = {
    objectif,
    jour,
    progression: gestes,
    contexte,
    defi: objectif.objectif === null ? undefined : defiEnCours(objectif.objectif, lireDefis(), objectif.datePrevue)?.libelle,
    raison: lireMotivations().raisons[0],
  };
  return { gestes, proposes, sources, modifier };
}
