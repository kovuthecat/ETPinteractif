import type { ReactElement } from 'react';
import styles from './illustrations.module.css';

/**
 * Les illustrations de l'app patient hors dossiers (plan P12, S11 : les fiches du compagnon ; S12 :
 * les sections de « Bien utiliser mes substituts »). Style retenu par Thibault (`docs/patient/BRIEF.md`,
 * bloc « Illustrations ») : SVG en aplats doux, le style des dossiers — surfaces pleines, sans contour
 * ni dégradé, teintes de l'app —, écrit dans le code et animé en CSS, sans image, vidéo ni réseau.
 *
 * Le contenu ne connaît qu'un identifiant ; cette table le relie à son dessin. Chaque dessin :
 *  - est DÉCORATIF (`aria-hidden`) : le texte de l'écran suffit toujours, aucun mot dans le dessin ;
 *  - a pour image fixe son état final : sous « réduire les animations », plus rien ne bouge et
 *    l'image reste parlante (`illustrations.module.css`) ;
 *  - se rend dans la boîte `VUE_ECRAN` sur l'écran, et dans un recadrage carré (`vignette`) en
 *    vignette de liste — le même dessin, fixe.
 */

/** Boîte commune des dessins (celle des dossiers). */
export const VUE_ECRAN = '0 0 320 196';

export interface DessinPatient {
  /** Le dessin, rendu dans la boîte `vue` (`viewBox`). */
  Dessin: (props: { vue: string }) => ReactElement;
  /** Recadrage carré pour la vignette de liste (`viewBox`, dans la boîte `VUE_ECRAN`). */
  vignette: string;
}

// --- Illustration d'essai (T1) : prouve le câblage avant les vrais dessins -------------------------

function Essai({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      <circle className={styles.cOr} cx="160" cy="98" r="40" />
    </svg>
  );
}

const TABLE = {
  essai: { Dessin: Essai, vignette: '110 48 100 100' },
} satisfies Record<string, DessinPatient>;

/** Identifiant d'une illustration de la table. */
export type IdIllustrationPatient = keyof typeof TABLE;

/** Identifiant → dessin. */
export const ILLUSTRATIONS_PATIENT: Readonly<Record<IdIllustrationPatient, DessinPatient>> = TABLE;

/** Le dessin existe dans la table. */
export function illustrationPatientConnue(id: string): id is IdIllustrationPatient {
  return Object.hasOwn(ILLUSTRATIONS_PATIENT, id);
}

interface IllustrationPatientProps {
  id: string | undefined;
  /** `false` (défaut) : cadre d'écran, animé ; `true` : vignette de liste, petite et fixe. */
  vignette?: boolean;
}

/**
 * Rend le dessin `id`, ou **rien** s'il est absent ou inconnu : l'écran reste lisible sans son
 * dessin, jamais d'erreur.
 */
export function IllustrationPatient({ id, vignette = false }: IllustrationPatientProps) {
  if (id === undefined || !illustrationPatientConnue(id)) return null;
  const { Dessin, vignette: recadrage } = ILLUSTRATIONS_PATIENT[id];
  // La vignette vit dans le bouton d'une ligne de liste : un `span` (contenu admis dans un bouton).
  if (vignette) {
    return (
      <span className={`${styles.illustration} ${styles.vignette}`} data-illustration={id} aria-hidden="true">
        <Dessin vue={recadrage} />
      </span>
    );
  }
  return (
    <div className={`${styles.illustration} ${styles.cadre} ${styles.anime}`} data-illustration={id} aria-hidden="true">
      <Dessin vue={VUE_ECRAN} />
    </div>
  );
}

export default IllustrationPatient;
