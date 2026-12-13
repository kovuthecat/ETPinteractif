import type { ReactElement } from 'react';
import type { SectionId } from '../../content/tabac/modulation';
import { DESSIN_APRES_CIGARETTE } from './apresCigarette';
import { DESSIN_CONFIANCE } from './confiance';
import { DESSIN_ENVIES_MATIN } from './enviesMatin';
import { DESSIN_ENVIES_SOIR } from './enviesSoir';
import { DESSIN_FAIRE_LE_POINT } from './faireLePoint';
import styles from './illustrations.module.css';
import { DESSIN_PROTOCOLE_AJUSTER } from './protocoleAjuster';
import { DESSIN_PROTOCOLE_ASSOCIER } from './protocoleAssocier';
import { DESSIN_PROTOCOLE_DANS_LE_TEMPS } from './protocoleDansLeTemps';
import { DESSIN_PROTOCOLE_IDEES_FAUSSES } from './protocoleIdeesFausses';
import { DESSIN_PROTOCOLE_LIMITES } from './protocoleLimites';
import { DESSIN_PROTOCOLE_OBSERVER } from './protocoleObserver';
import { DESSIN_SITUATIONS } from './situations';
import { DESSIN_SOMMEIL } from './sommeil';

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

/** Un fichier par dessin, nommé comme la fiche ou la section (convention des dossiers). */
const TABLE = {
  // Les sept fiches du compagnon (S11).
  'envies-matin': DESSIN_ENVIES_MATIN,
  'envies-soir': DESSIN_ENVIES_SOIR,
  situations: DESSIN_SITUATIONS,
  sommeil: DESSIN_SOMMEIL,
  'apres-cigarette': DESSIN_APRES_CIGARETTE,
  'faire-le-point': DESSIN_FAIRE_LE_POINT,
  confiance: DESSIN_CONFIANCE,
  // Les six sections de « Bien utiliser mes substituts » (S12).
  'protocole-associer': DESSIN_PROTOCOLE_ASSOCIER,
  'protocole-observer': DESSIN_PROTOCOLE_OBSERVER,
  'protocole-ajuster': DESSIN_PROTOCOLE_AJUSTER,
  'protocole-dans-le-temps': DESSIN_PROTOCOLE_DANS_LE_TEMPS,
  'protocole-limites': DESSIN_PROTOCOLE_LIMITES,
  'protocole-idees-fausses': DESSIN_PROTOCOLE_IDEES_FAUSSES,
} satisfies Record<string, DessinPatient>;

/** Identifiant d'une illustration de la table. */
export type IdIllustrationPatient = keyof typeof TABLE;

/**
 * Section du protocole → son dessin. Le lien vit ici, côté app : `modulation.ts` ne porte aucun champ
 * d'image, le contenu reste indépendant de sa mise en image. `Record<SectionId, …>` : une septième
 * section sans dessin ne compile pas.
 */
export const ILLUSTRATION_SECTION: Readonly<Record<SectionId, IdIllustrationPatient>> = {
  associer: 'protocole-associer',
  observer: 'protocole-observer',
  ajuster: 'protocole-ajuster',
  'dans-le-temps': 'protocole-dans-le-temps',
  limites: 'protocole-limites',
  'idees-fausses': 'protocole-idees-fausses',
};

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
