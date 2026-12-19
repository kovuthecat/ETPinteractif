import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import { ILLUSTRATIONS_FAUX_PAS_ET_RECHUTE } from './fauxPasEtRechute';
import { ILLUSTRATIONS_IMAGES } from './images';
import styles from './illustrations.module.css';
import { ILLUSTRATIONS_METHODES_ALTERNATIVES } from './methodesAlternatives';
import { ILLUSTRATIONS_NICOTINE_ET_FUMEE } from './nicotineEtFumee';
import { ILLUSTRATIONS_POURQUOI_SI_DUR } from './pourquoiSiDur';
import { ILLUSTRATIONS_PRISE_DE_POIDS } from './priseDePoids';
import { ILLUSTRATIONS_RISQUES_ET_BENEFICES } from './risquesEtBenefices';
import { ILLUSTRATIONS_VAPOTEUSE } from './vapoteuse';

/**
 * Les illustrations des dossiers (plan P11, S12 ; `docs/patient/L4-apprendre.md`, « Forme arrêtée »
 * §2) : une image validée (`images.tsx`, plan P20/S4) pour 32 écrans ; pour les autres, du SVG écrit
 * dans le code, animé en CSS (`illustrations.module.css`) ; ni vidéo ni réseau. Les 13 schémas
 * retouchés (P20/S5) portent le trait d'encre et la palette des images ; les autres dessins restent
 * en aplats doux, sans contour ni dégradé, dans la veine du compagnon.
 *
 * Le contenu (`src/content/tabac/dossiers/`) ne connaît qu'un identifiant ; cette table le relie à
 * son dessin. Chaque dessin :
 *  - dit, par son `aria-label`, ce qu'il montre (ou est `aria-hidden` s'il est décoratif, comme les
 *    vignettes, dont le titre est écrit à côté) — le texte de l'écran suffit toujours ;
 *  - (SVG) a pour image fixe son état final : sous « réduire les animations », plus rien ne bouge et
 *    l'image reste parlante ;
 *  - ne dit rien que le texte ne dit pas : ni chiffre, ni légende médicale.
 */
export type DessinDossier = () => ReactElement;

/** Identifiant → dessin. Chaque dossier y verse sa table (P11/S12 à S14, puis P12/S16 et S17). */
export const ILLUSTRATIONS: Readonly<Record<IdIllustration, DessinDossier>> = {
  ...ILLUSTRATIONS_POURQUOI_SI_DUR,
  ...ILLUSTRATIONS_NICOTINE_ET_FUMEE,
  ...ILLUSTRATIONS_RISQUES_ET_BENEFICES,
  ...ILLUSTRATIONS_FAUX_PAS_ET_RECHUTE,
  ...ILLUSTRATIONS_PRISE_DE_POIDS,
  ...ILLUSTRATIONS_VAPOTEUSE,
  ...ILLUSTRATIONS_METHODES_ALTERNATIVES,
  // Les identifiants servis par une image n'ont plus de dessin : les deux tables sont disjointes
  // (gardé par `rendu.test.tsx`), l'ordre n'est plus porteur.
  ...ILLUSTRATIONS_IMAGES,
};

/** Le dessin existe dans la table. */
export function illustrationConnue(id: IdIllustration): boolean {
  return Object.hasOwn(ILLUSTRATIONS, id);
}

interface IllustrationProps {
  id: IdIllustration | undefined;
  /** `true` : cadre d'écran de dossier (animé) ; `false` : vignette de tuile (fixe, petite). */
  cadre?: boolean;
}

/**
 * Rend le dessin `id`, ou **rien** s'il est absent ou inconnu : un dossier reste lisible sans son
 * dessin, jamais d'erreur.
 */
export function Illustration({ id, cadre = true }: IllustrationProps) {
  if (id === undefined || !illustrationConnue(id)) return null;
  const Dessin = ILLUSTRATIONS[id];
  return (
    <div className={cadre ? `${styles.illustration} ${styles.cadre} ${styles.anime}` : `${styles.illustration} ${styles.vignette}`}>
      <Dessin />
    </div>
  );
}

export default Illustration;
