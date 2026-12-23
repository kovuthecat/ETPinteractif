/**
 * Quiz menés jusqu'à « Terminer » pendant cette séance (décision 2026-12-23, n° 16) : de quoi dire
 * « Refaire le quiz » plutôt que « Faire le quiz » à la fin d'un dossier.
 *
 * **En mémoire seule** : rien sur le disque, ni réponse ni marque — après un rechargement, « Faire le
 * quiz ». « Tout effacer » et la restauration (`surChangementDonnees`) l'oublient aussi.
 */
import { surChangementDonnees } from '../lib/storage';

const faits = new Set<string>();
surChangementDonnees(() => faits.clear());

export function noterQuizFait(idDossier: string): void {
  faits.add(idDossier);
}

export function quizFait(idDossier: string): boolean {
  return faits.has(idDossier);
}
