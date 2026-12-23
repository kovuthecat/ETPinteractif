import type { SectionId } from '../../content/tabac/modulation';
import ImagePatient from '../images/ImagePatient';
import { TAILLE_VIGNETTE } from '../images/adresse';
import styles from './illustrations.module.css';

/**
 * Les illustrations de l'app patient hors dossiers : les treize fiches du compagnon et les six sections
 * de « Ajuster au quotidien ». Ce sont des images validées (`public/patient/illustrations/scenes/`,
 * décision du 2026-12-19, `docs/decisions/2026-12-19-app-patient-integration-illustrations.md`), servies
 * par `ImagePatient` : adresse unique, fondu à l'apparition, rien si le fichier manque.
 *
 * Le contenu ne connaît qu'un identifiant ; il désigne deux fichiers, `<id>.webp` à l'écran et
 * `<id>-vignette.webp` en vignette de liste. Chaque illustration est DÉCORATIVE (`alt=""`,
 * `aria-hidden`) : le texte de l'écran suffit toujours.
 */

/** Un fichier d'image (et sa vignette) par identifiant, nommé comme la fiche ou la section. */
export const IDS_ILLUSTRATIONS_PATIENT = [
  // Les treize fiches du compagnon (les six dernières : images validées le 2026-12-23).
  'envies-matin',
  'envies-soir',
  'situations',
  'sommeil',
  'apres-cigarette',
  'faire-le-point',
  'confiance',
  'obtenir-substituts',
  'duree-substituts',
  'gestes-formes-orales',
  'grossesse',
  'alcool',
  'cannabis',
  // Les six sections de « Ajuster au quotidien ».
  'protocole-associer',
  'protocole-observer',
  'protocole-ajuster',
  'protocole-dans-le-temps',
  'protocole-limites',
  'protocole-idees-fausses',
] as const;

/** Identifiant d'une illustration de la liste. */
export type IdIllustrationPatient = (typeof IDS_ILLUSTRATIONS_PATIENT)[number];

/**
 * Section du protocole → son illustration. Le lien vit ici, côté app : `modulation.ts` ne porte aucun
 * champ d'image, le contenu reste indépendant de sa mise en image. `Record<SectionId, …>` : une septième
 * section sans illustration ne compile pas.
 */
export const ILLUSTRATION_SECTION: Readonly<Record<SectionId, IdIllustrationPatient>> = {
  associer: 'protocole-associer',
  observer: 'protocole-observer',
  ajuster: 'protocole-ajuster',
  'dans-le-temps': 'protocole-dans-le-temps',
  limites: 'protocole-limites',
  'idees-fausses': 'protocole-idees-fausses',
};

/** L'identifiant est dans la liste. */
export function illustrationPatientConnue(id: string): id is IdIllustrationPatient {
  return (IDS_ILLUSTRATIONS_PATIENT as readonly string[]).includes(id);
}

interface IllustrationPatientProps {
  id: string | undefined;
  /** `false` (défaut) : cadre d'écran ; `true` : vignette de liste, petite. */
  vignette?: boolean;
}

/**
 * Rend l'illustration `id`, ou **rien** si elle est absente ou inconnue : l'écran reste lisible sans
 * elle, jamais d'erreur.
 */
export function IllustrationPatient({ id, vignette = false }: IllustrationPatientProps) {
  if (id === undefined || !illustrationPatientConnue(id)) return null;
  // La vignette vit dans le bouton d'une ligne de liste : un `span` (contenu admis dans un bouton).
  if (vignette) {
    return (
      <span className={styles.vignette} data-illustration={id} aria-hidden="true">
        <ImagePatient
          famille="scenes"
          nom={`${id}-vignette`}
          alt=""
          largeur={TAILLE_VIGNETTE.largeur}
          hauteur={TAILLE_VIGNETTE.hauteur}
        />
      </span>
    );
  }
  return (
    <div className={styles.cadre} data-illustration={id} aria-hidden="true">
      <ImagePatient famille="scenes" nom={id} alt="" />
    </div>
  );
}

export default IllustrationPatient;
