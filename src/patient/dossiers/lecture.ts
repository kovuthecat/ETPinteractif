/**
 * Position dans un dossier, en fonctions pures `(dossier, objectif, état, action) → état`
 * (plan P11, S10 ; `docs/patient/L4-apprendre.md`, « Forme arrêtée » §1, §3 et §4).
 *
 * Le déroulé : les écrans montrés → (« Terminer ») la proposition du quiz → (« Commencer ») les
 * questions → la fin du dossier ; « Plus tard » mène de la proposition à la fin ; un dossier sans
 * quiz passe du dernier écran à la fin. Les questions elles-mêmes se jouent dans `quiz.ts` : ici,
 * seule la phase « quiz » est connue.
 *
 * Deux écrans seulement dépendent de l'objectif déclaré (F0 et le bouton de D5) ; l'objectif non
 * déclaré (`null`) ne montre ni l'un ni l'autre, « je n'y suis pas encore » (`'reflexion'`) non plus
 * (aucun écran ne lui est restreint, P18/S1). Le compteur ne compte que les écrans montrés.
 *
 * Rien de cet état n'est écrit sur l'appareil : seule la marque « Lu » l'est (`etat.ts`), à
 * l'affichage du dernier écran (`estDernierEcran`).
 */
import type {
  CibleLien,
  Dossier,
  EcranDossier,
  ObjectifDossier,
} from '../../content/tabac/dossiers/types';

/** `ecran` : un écran du dossier · `proposition` : « Un quiz, si vous voulez » · `quiz` · `fin`. */
export type Phase = 'ecran' | 'proposition' | 'quiz' | 'fin';

export interface EtatLecture {
  phase: Phase;
  /** Index parmi les écrans montrés ; sans objet hors de la phase `ecran`. */
  ecran: number;
}

export type ActionLecture =
  | 'precedent'
  | 'suivant'
  | 'commencer'
  | 'plus-tard'
  | 'quiz-termine'
  | 'refaire';

/** Objectif déclaré, ou `null` s'il ne l'est pas (`useObjectif`). */
export type ObjectifLecture = ObjectifDossier | null;

function visiblePour(objectifs: readonly ObjectifDossier[] | undefined, objectif: ObjectifLecture): boolean {
  return objectifs === undefined || (objectif !== null && objectifs.includes(objectif));
}

/** Les écrans montrés pour cet objectif, dans l'ordre du dossier. */
export function ecransMontres(dossier: Dossier, objectif: ObjectifLecture): EcranDossier[] {
  return dossier.ecrans.filter((e) => visiblePour(e.pourObjectifs, objectif));
}

/** Le lien que porte l'écran, s'il est montré pour cet objectif ; sinon `null`. */
export function lienMontre(ecran: EcranDossier, objectif: ObjectifLecture): CibleLien | null {
  if (ecran.lien === undefined) return null;
  return visiblePour(ecran.lien.pourObjectifs, objectif) ? ecran.lien.cible : null;
}

/** Le dossier propose un quiz. */
export function aUnQuiz(dossier: Dossier): boolean {
  return dossier.quiz.length > 0;
}

/** Où va la lecture quand les écrans sont épuisés. */
function apresLesEcrans(dossier: Dossier): EtatLecture {
  return { phase: aUnQuiz(dossier) ? 'proposition' : 'fin', ecran: 0 };
}

/** Début de lecture : le premier écran montré (ou, faute d'écran, la suite directe). */
export function debutLecture(dossier: Dossier, objectif: ObjectifLecture): EtatLecture {
  return ecransMontres(dossier, objectif).length > 0 ? { phase: 'ecran', ecran: 0 } : apresLesEcrans(dossier);
}

/** Index de l'écran courant, ramené dans les bornes (l'objectif a pu changer depuis). */
function indice(dossier: Dossier, objectif: ObjectifLecture, etat: EtatLecture): number {
  const n = ecransMontres(dossier, objectif).length;
  return Math.max(0, Math.min(etat.ecran, n - 1));
}

/** L'écran affiché, ou `null` hors de la phase `ecran`. */
export function ecranCourant(dossier: Dossier, objectif: ObjectifLecture, etat: EtatLecture): EcranDossier | null {
  if (etat.phase !== 'ecran') return null;
  return ecransMontres(dossier, objectif)[indice(dossier, objectif, etat)] ?? null;
}

/** « 6 sur 8 » : écran courant sur écrans montrés (`numero` à partir de 1). `null` hors de la phase `ecran`. */
export function positionEcran(
  dossier: Dossier,
  objectif: ObjectifLecture,
  etat: EtatLecture,
): { numero: number; sur: number } | null {
  if (ecranCourant(dossier, objectif, etat) === null) return null;
  return { numero: indice(dossier, objectif, etat) + 1, sur: ecransMontres(dossier, objectif).length };
}

/** Le dernier écran est affiché (le bouton s'appelle « Terminer ») : c'est là que le dossier est marqué « Lu ». */
export function estDernierEcran(dossier: Dossier, objectif: ObjectifLecture, etat: EtatLecture): boolean {
  return (
    ecranCourant(dossier, objectif, etat) !== null &&
    indice(dossier, objectif, etat) === ecransMontres(dossier, objectif).length - 1
  );
}

/** « Précédent » existe : écran affiché, pas le premier. */
export function peutRevenir(dossier: Dossier, objectif: ObjectifLecture, etat: EtatLecture): boolean {
  return ecranCourant(dossier, objectif, etat) !== null && indice(dossier, objectif, etat) > 0;
}

/**
 * Plein écran : pendant les écrans, la proposition et le quiz, la barre des quatre espaces
 * disparaît ; elle revient sur l'écran de fin.
 */
export function pleinEcran(etat: EtatLecture): boolean {
  return etat.phase !== 'fin';
}

/** Un pas de la lecture. Une action qui n'a pas de sens à la phase courante rend l'état tel quel. */
export function avancer(
  dossier: Dossier,
  objectif: ObjectifLecture,
  etat: EtatLecture,
  action: ActionLecture,
): EtatLecture {
  switch (action) {
    case 'precedent':
      return peutRevenir(dossier, objectif, etat)
        ? { phase: 'ecran', ecran: indice(dossier, objectif, etat) - 1 }
        : etat;
    case 'suivant': {
      if (etat.phase !== 'ecran') return etat;
      // Plus aucun écran montré (l'objectif a changé en route) : la suite directe, sans rester coincé.
      return ecranCourant(dossier, objectif, etat) === null || estDernierEcran(dossier, objectif, etat)
        ? apresLesEcrans(dossier)
        : { phase: 'ecran', ecran: indice(dossier, objectif, etat) + 1 };
    }
    case 'commencer':
      return etat.phase === 'proposition' ? { phase: 'quiz', ecran: 0 } : etat;
    case 'plus-tard':
      return etat.phase === 'proposition' ? { phase: 'fin', ecran: 0 } : etat;
    case 'quiz-termine':
      return etat.phase === 'quiz' ? { phase: 'fin', ecran: 0 } : etat;
    case 'refaire':
      return etat.phase === 'fin' && aUnQuiz(dossier) ? { phase: 'quiz', ecran: 0 } : etat;
  }
}
