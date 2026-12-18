import type { IdCompagnon } from './catalogue';
import { ImageCompagnon } from './ChoixCompagnon';
import styles from './monCompagnon.module.css';

interface CompagnonEnTeteProps {
  id: IdCompagnon;
  /** Détails choisis pour ce compagnon. */
  choisis: readonly number[];
  stade: number;
}

/**
 * Le compagnon à l'entrée du chemin : tout en haut à gauche de la bannière d'Aujourd'hui
 * (`CheminDePierres`, prop `compagnon`), 64 px, animé (immobile si le système demande moins de
 * mouvement). Aucun texte, aucun chiffre : seulement son image et son libellé pour le lecteur
 * d'écran. L'appelant ne le rend que si un compagnon est choisi.
 */
export default function CompagnonEnTete({ id, choisis, stade }: CompagnonEnTeteProps) {
  return (
    <div className={styles.enTete}>
      <ImageCompagnon id={id} choisis={choisis} stade={stade} animer className={styles.dessinEnTete} />
    </div>
  );
}
