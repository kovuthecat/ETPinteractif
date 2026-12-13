import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Section « Dans le temps » (plan P12, S12 ; idée de la maquette, planche 5, sans correction) : un
 * long sentier sinueux, sans borne ni date ; une silhouette y marche sans se presser, une boîte de
 * substituts sous le bras. Aucun repère de distance sur le chemin : on prend le temps qu'il faut.
 *
 * Mouvement : la silhouette avance lentement sur le sentier. Image fixe : la silhouette en marche, la
 * boîte au bras, le sentier devant elle.
 */
function ProtocoleDansLeTemps({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* la colline au loin, la prairie devant */}
      <path className={styles.cCiel} d="M0 126 C60 90 120 94 180 116 C230 134 280 102 320 96 V196 H0 Z" />
      <path className={styles.cVert} d="M0 142 C80 120 160 142 220 130 C260 122 290 124 320 114 V196 H0 Z" />
      <circle className={styles.cVertFonce} cx="58" cy="136" r="10" />
      <circle className={styles.cVertFonce} cx="74" cy="140" r="7" />
      <circle className={styles.cVertFonce} cx="278" cy="122" r="9" />
      {/* le sentier */}
      <path className={styles.tSentier} d="M-10 180 C50 180 90 154 150 154 S240 170 330 132" />
      {/* la silhouette, en marche, la boîte de substituts sous le bras */}
      <g className={styles.dtMarcheur}>
        <path className={styles.tMembre} d="M232 138 L225 160 M242 138 L249 160" />
        <circle className={styles.cEncre} cx="237" cy="86" r="12" />
        <rect className={styles.cEncre} x="226" y="100" width="22" height="42" rx="9" />
        <path className={styles.tMembre} d="M242 110 L254 124" />
        <rect className={styles.cCig} x="246" y="120" width="24" height="14" rx="4" />
        <rect className={styles.cFond} x="254" y="124" width="8" height="6" rx="2" />
      </g>
    </svg>
  );
}

/** Vignette : la silhouette, la boîte et le sentier devant elle. */
export const DESSIN_PROTOCOLE_DANS_LE_TEMPS: DessinPatient = { Dessin: ProtocoleDansLeTemps, vignette: '110 0 196 196' };
