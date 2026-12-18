/**
 * Les trois cartes de suivi d'Aujourd'hui (L3 « Tenir », P7/S10) : la question de la semaine, le
 * jour choisi pour arrêter, le rappel de l'arrêt. Chacune n'apparaît que lorsque sa règle
 * (`regles.ts`, S6) le dit ; **une seule à la fois**, dans l'ordre fixé ici.
 *
 * Les phrases sont recopiées du doc d'autorité (`docs/patient/L3-tenir.md` §B points 2 et 5, §C
 * points 4 et 5, et les compléments du 2026-12-11 : une seule question, « combien par jour », la
 * seconde question du doc ne se code pas). Une constante par phrase, `// à revalider (Thibault)`
 * quand le doc la marque [proposition]. Aucune ne réagit au sens du chiffre (G1 n° 7).
 *
 * Fichier propre à S10 : les phrases de ces cartes ne vont ni dans `textes.ts` ni dans
 * `regles.ts`, que S9 modifie en même temps.
 */
import type { EtatObjectif, Jour } from './objectif';
import { carteJourJDue, questionSemaineDue, rappelArretDu } from './regles';

// ---------------------------------------------------------------------------------------
// Quelle carte montrer
// ---------------------------------------------------------------------------------------

export type CarteSuivi = 'jourChoisi' | 'questionSemaine' | 'rappelArret';

/**
 * La carte à montrer, ou `null`. Priorité quand plusieurs sont dues : le jour choisi (la
 * personne l'a fixé elle-même), puis la question de la semaine, puis le rappel de l'arrêt (le
 * seul qui ne répond à rien de ce qu'elle a demandé). Sans objectif, aucune carte.
 *
 * Garde ajoutée ici, en plus de la règle de S6 : le rappel de l'arrêt ne se montre pas le jour
 * même où la personne vient de choisir « je diminue » (par exemple en revenant de « j'ai
 * arrêté », journées sans tabac déjà déclarées) : il suivrait aussitôt la phrase « Ce qui est
 * fait reste fait », à contre-sens. Il se montre dès le lendemain, si la règle le dit toujours.
 */
export function carteSuiviDue(etat: EtatObjectif, jour: Jour): CarteSuivi | null {
  // Sans objectif, ou « je n'y suis pas encore » (ni date, ni chiffre, P18) : aucune carte de suivi.
  if (etat.objectif === null || etat.objectif === 'reflexion') return null;
  if (carteJourJDue(etat, jour)) return 'jourChoisi';
  if (questionSemaineDue(etat, jour)) return 'questionSemaine';
  if (etat.choisiLe !== jour && rappelArretDu(etat, jour)) return 'rappelArret';
  return null;
}

// ---------------------------------------------------------------------------------------
// La question de la semaine (§B point 2, et compléments du 2026-12-11)
// ---------------------------------------------------------------------------------------

// à revalider (Thibault)
export const QUESTION_SEMAINE = 'Cette semaine, combien de cigarettes par jour, à peu près ?';
/** La même phrase quel que soit le chiffre. */
// à revalider (Thibault)
export const SEMAINE_NOTEE = "C'est noté. Le dire chaque semaine, c'est déjà suivre son changement.";
/** Rien n'est dit après ce bouton : le chiffre précédent reste. */
// à revalider (Thibault)
export const PAS_CETTE_SEMAINE = 'Pas cette semaine';

// ---------------------------------------------------------------------------------------
// Le jour choisi (§C points 4 et 5)
// ---------------------------------------------------------------------------------------

// à revalider (Thibault)
export const JOUR_CHOISI = "C'est le jour que vous aviez choisi.";
// à revalider (Thibault)
export const J_ARRETE_AUJOURD_HUI = "J'arrête aujourd'hui";
// à revalider (Thibault)
export const CHOISIR_UNE_AUTRE_DATE = 'Choisir une autre date';
// à revalider (Thibault)
export const JE_DIMINUE_POUR_L_INSTANT = "Je diminue pour l'instant";

// ---------------------------------------------------------------------------------------
// Le rappel de l'arrêt (§B point 5)
// ---------------------------------------------------------------------------------------

// à revalider (Thibault)
export const RAPPEL_ARRET =
  "Des journées sans tabac, c'est déjà s'entraîner à ne pas fumer. Si un jour vous voulez aller plus loin, vous pouvez préparer un arrêt ici.";
// à revalider (Thibault)
export const PREPARER_UN_ARRET = 'Préparer un arrêt';
/** Silence de 30 jours, sans un mot de plus. */
// à revalider (Thibault)
export const PAS_MAINTENANT = 'Pas maintenant';
