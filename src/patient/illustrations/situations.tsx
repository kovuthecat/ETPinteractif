import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Fiche « Les envies liées à un moment précis » (plan P12, S11 ; idée de la maquette, planche 5,
 * sans correction) : une tasse, une assiette, une horloge de pause ; d'une tasse part un pointillé
 * qui, au lieu d'aller vers la cigarette, va vers un verre d'eau : le rituel changé d'avance.
 *
 * La cigarette est éteinte et pâlie : jamais mise en valeur. Mouvement : un pointillé part de la
 * tasse vers la cigarette, puis s'efface ; un autre part vers le verre d'eau, et reste. Image fixe :
 * la tasse reliée au verre d'eau, la cigarette à l'écart, sans lien.
 */
function Situations({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* l'horloge de la pause, au mur (sans chiffres) */}
      <circle className={styles.cSol} cx="124" cy="54" r="22" />
      <circle className={styles.cFond} cx="124" cy="54" r="16" />
      <path className={styles.tAiguille} d="M124 54 V43 M124 54 L132 59" />
      {/* la cigarette, éteinte, pâlie, à l'écart */}
      <g className={styles.pale}>
        <rect className={styles.cSol} x="230" y="58" width="66" height="12" rx="3" />
        <rect className={styles.cGris} x="230" y="58" width="18" height="12" rx="3" />
      </g>
      {/* les pointillés : vers la cigarette (effacé), vers le verre d'eau (gardé) */}
      <path className={`${styles.tTirets} ${styles.siLienCig}`} d="M76 110 Q150 66 222 64" />
      <path className={`${styles.tTirets} ${styles.siLienEau}`} d="M76 116 Q170 92 240 116" />
      {/* la table */}
      <rect className={styles.cSol} x="16" y="150" width="288" height="10" rx="5" />
      {/* la tasse, sur sa soucoupe */}
      <ellipse className={styles.cGris} cx="53" cy="150" rx="26" ry="4" />
      <rect className={styles.cCig} x="36" y="116" width="34" height="32" rx="6" />
      <path className={styles.tAnse} d="M70 124 h5 a7 7 0 0 1 0 14 h-5" />
      {/* l'assiette */}
      <ellipse className={styles.cGris} cx="138" cy="146" rx="34" ry="7" />
      <ellipse className={styles.cFond} cx="138" cy="144" rx="22" ry="3.5" />
      {/* le verre d'eau */}
      <path className={styles.cSol} d="M244 104 H282 L278 150 H248 Z" />
      <path className={styles.cEau} d="M246.4 122 H279.6 L278 150 H248 Z" />
    </svg>
  );
}

/** Vignette : la tasse et le départ du pointillé. */
export const DESSIN_SITUATIONS: DessinPatient = { Dessin: Situations, vignette: '22 52 116 116' };
