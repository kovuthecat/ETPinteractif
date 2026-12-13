import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Fiche « Quand faire le point avec un soignant » (plan P12, S11 ; idée de la maquette, planche 5,
 * sans correction) : deux personnes assises de part et d'autre d'une table, une boîte de substituts
 * posée entre elles : on règle ensemble.
 *
 * Mouvement : l'une puis l'autre avance la main vers la boîte ; une lueur passe sur la boîte quand
 * les deux mains l'atteignent. Image fixe : les deux mains posées près de la boîte.
 */
function FaireLePoint({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* les chaises */}
      <rect className={styles.cGris} x="52" y="100" width="8" height="70" rx="4" />
      <rect className={styles.cGris} x="52" y="138" width="42" height="8" rx="4" />
      <rect className={styles.cGris} x="260" y="100" width="8" height="70" rx="4" />
      <rect className={styles.cGris} x="226" y="138" width="42" height="8" rx="4" />
      {/* la table, sur son pied */}
      <rect className={styles.cSol} x="154" y="124" width="12" height="46" rx="3" />
      <rect className={styles.cSol} x="136" y="168" width="48" height="6" rx="3" />
      {/* la personne, à gauche */}
      <rect className={styles.cBleuFonce} x="84" y="132" width="36" height="11" rx="5.5" />
      <rect className={styles.cBleuFonce} x="112" y="136" width="10" height="34" rx="5" />
      <rect className={styles.cBleu} x="70" y="88" width="30" height="52" rx="12" />
      <circle className={styles.cEncre} cx="84" cy="72" r="13" />
      {/* le soignant, à droite */}
      <rect className={styles.cVertFonce} x="200" y="132" width="36" height="11" rx="5.5" />
      <rect className={styles.cVertFonce} x="198" y="136" width="10" height="34" rx="5" />
      <rect className={styles.cVert} x="220" y="88" width="30" height="52" rx="12" />
      <circle className={styles.cEncre} cx="236" cy="72" r="13" />
      {/* le plateau, la lueur, la boîte de substituts */}
      <rect className={styles.cSol} x="108" y="116" width="104" height="10" rx="4" />
      <ellipse className={`${styles.cHalo} ${styles.fpHalo}`} cx="160" cy="104" rx="36" ry="24" />
      <rect className={styles.cCig} x="138" y="94" width="44" height="22" rx="5" />
      <rect className={styles.cFond} x="152" y="100" width="16" height="10" rx="3" />
      {/* les deux mains, qui se rejoignent près de la boîte */}
      <rect className={`${styles.cRose} ${styles.fpBrasG}`} x="92" y="104" width="44" height="10" rx="5" />
      <rect className={`${styles.cRose} ${styles.fpBrasD}`} x="184" y="104" width="44" height="10" rx="5" />
    </svg>
  );
}

/** Vignette : les deux personnes et la boîte entre elles (toute la hauteur). */
export const DESSIN_FAIRE_LE_POINT: DessinPatient = { Dessin: FaireLePoint, vignette: '62 0 196 196' };
