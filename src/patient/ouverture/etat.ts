/**
 * Ce que l'ouverture garde sur l'appareil (P12/S14) : des clés sous `etp.patient.`, donc
 * sauvegardées, restaurées et effacées avec le reste (« Tout effacer » : l'appareil est comme neuf —
 * `docs/patient/premier-lancement.md` §G.1). Lecture tolérante : une valeur illisible vaut absence,
 * rien ne lève.
 *
 * **La présentation vue** (`CLE_PRESENTATION`) : écrite à la fin de la présentation, jamais à son
 * ouverture. La porte se décide **une fois, au lancement** (`presentationAMontrer`), et vit en
 * mémoire dans `PatientApp` : ce module n'offre aucun abonnement pour elle.
 */
import { CLE_VERSION, type EtatDonnees } from '../lib/donnees';
import { ecrireBrut, lireBrut, listerClesDonnees } from '../lib/storage';

// ---------------------------------------------------------------------------------------
// La présentation vue
// ---------------------------------------------------------------------------------------

export const CLE_PRESENTATION = 'etp.patient.presentation';

/**
 * Décide, au lancement, si la présentation est à montrer :
 * - stockage indisponible (ou qui lève à la lecture) → oui : elle revient à chaque lancement, et
 *   `PatientApp`, qui garde la réponse en mémoire, ne la montre jamais deux fois dans une séance ;
 * - marque présente (quelle que soit sa valeur) → non ;
 * - sans marque, un appareil qui porte déjà des données de l'app (objectif, carnet, ou toute autre
 *   clé `etp.*` hors version) → non : une personne qui utilise déjà l'app n'est pas à sa première
 *   ouverture (passage de version, restauration d'une sauvegarde d'avant ce plan) ;
 * - sinon (appareil neuf, ou effacé par « Tout effacer ») → oui.
 *
 * La clé de version ne compte pas : `initialiserDonnees` l'écrit avant cet appel.
 */
export function presentationAMontrer(etatDonnees: EtatDonnees): boolean {
  if (etatDonnees.etat === 'indisponible') return true;
  try {
    if (lireBrut(CLE_PRESENTATION) !== null) return false;
    return !listerClesDonnees().some((cle) => cle !== CLE_VERSION && cle !== CLE_PRESENTATION);
  } catch {
    return true;
  }
}

/** Écrit la marque, à la fin de la présentation. `false` si l'écriture a échoué (rien n'est affiché). */
export function marquerPresentationVue(): boolean {
  try {
    ecrireBrut(CLE_PRESENTATION, '1');
    return true;
  } catch {
    return false;
  }
}
