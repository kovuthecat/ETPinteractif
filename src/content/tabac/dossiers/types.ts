/**
 * Forme d'un dossier de l'onglet « Comprendre » de l'app patient (plan P11, S10 ;
 * `docs/patient/L4-apprendre.md`, « Forme arrêtée » §1, §3, §6 et §8).
 *
 * Du contenu, rien que des données : aucune illustration n'est un composant ici (l'animation vit
 * côté `src/patient/dossiers/`, S12), et ce module n'importe rien de `src/patient/` ni de
 * `src/features/`. Un dossier est lu pour tous les objectifs ; seuls deux cas dépendent de
 * l'objectif déclaré (l'écran F0 et le bouton de l'écran D5), d'où les deux champs optionnels.
 *
 * Pas d'accroche : aucun écran n'en montre (tuiles, « Pour vous », carte) ; le titre seul suffit.
 */

/**
 * Les quatre objectifs de la personne, recopiés de `OBJECTIFS` (`src/patient/objectif/objectif.ts`).
 * Aucun écran n'est restreint à « je n'y suis pas encore » (`'reflexion'`) : elle lit les dossiers
 * comme sans objectif déclaré (ni l'écran F0 de « je diminue », ni le lien vers la frise).
 */
export type ObjectifDossier = 'reflexion' | 'prepare' | 'diminue' | 'arrete';

/**
 * Identifiant d'une illustration (un dessin animé en SVG/CSS, ou une vignette). Une chaîne, pas un
 * composant : le contenu reste des données ; la table des dessins est celle de S12.
 */
export type IdIllustration = string;

/**
 * Liste fermée des liens qu'un écran peut porter :
 *  - `securite` : la section « Les limites » de « Ajuster au quotidien ». Réservé au dossier des
 *    substituts (écran B7, « Associer deux formes » ; décision 2026-12-23, n° 16) ;
 *  - `frise` : Mon parcours, où la frise des jalons est affichée (D5).
 */
export type CibleLien = 'securite' | 'frise';

export interface LienEcran {
  cible: CibleLien;
  /** Objectifs pour lesquels le lien est montré ; absent = tous. D5 : `['arrete']`. */
  pourObjectifs?: readonly ObjectifDossier[];
}

export interface EcranDossier {
  id: string;
  /** Quelques mots, qui reprennent ceux du texte. */
  titre: string;
  /** Un paragraphe par phrase (au plus trois). */
  texte: string[];
  illustration?: IdIllustration;
  lien?: LienEcran;
  /**
   * Objectifs pour lesquels l'écran est montré ; absent = tous. F0 : `['diminue']`. Objectif non
   * déclaré : un écran restreint n'est pas montré.
   */
  pourObjectifs?: readonly ObjectifDossier[];
}

export interface ChoixQuiz {
  id: string;
  texte: string;
  /** Exactement un choix juste par question. */
  juste: boolean;
  /** Une ou deux phrases, pour CHAQUE choix : « Oui : … » ou « Pas tout à fait : … ». */
  retour: string;
}

export interface QuestionQuiz {
  id: string;
  enonce: string;
  choix: ChoixQuiz[];
}

export interface Dossier {
  id: string;
  titre: string;
  /** Vignette de la tuile dans Comprendre (et de « Pour vous »). */
  vignette: IdIllustration;
  ecrans: EcranDossier[];
  /** Vide = un dossier sans quiz : du dernier écran à la fin. */
  quiz: QuestionQuiz[];
}
