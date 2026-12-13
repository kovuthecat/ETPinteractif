import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Fiche « Les envies de fin de journée » (plan P12, S11 ; idée de la maquette, planche 5, sans
 * correction) : le soleil se couche ; la bande du patch reste plate et calme ; au-dessus, une vague
 * d'envie monte, culmine et redescend d'elle-même.
 *
 * Mouvement : le soleil descend derrière la colline ; la vague se découvre de gauche à droite
 * (elle monte, culmine, redescend) ; la bande du patch ne bouge jamais. Image fixe : le soleil bas,
 * la vague entière au-dessus de la bande plate.
 */
function EnviesSoir({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* la fenêtre, le soleil qui se couche */}
      <rect className={styles.cSol} x="20" y="22" width="100" height="90" rx="8" />
      <rect className={styles.cCiel} x="28" y="30" width="84" height="70" rx="4" />
      <circle className={`${styles.cOr} ${styles.esSoleil}`} cx="70" cy="90" r="14" />
      <path className={styles.cVert} d="M28 100 V90 C46 82 64 94 84 88 C96 84 106 86 112 88 V100 Z" />
      <rect className={styles.cSol} x="20" y="100" width="100" height="12" rx="4" />
      {/* la vague d'envie, qui monte, culmine et redescend */}
      <path className={styles.cEau} d="M150 140 C190 140 200 50 225 50 C250 50 260 140 300 140 Z" />
      <rect className={styles.cSol} x="146" y="140" width="158" height="3" rx="1.5" />
      <rect className={`${styles.voile} ${styles.esVoile}`} x="146" y="40" width="160" height="99" />
      {/* le patch et sa bande, plate et calme */}
      <rect className={styles.cCig} x="146" y="152" width="24" height="24" rx="6" />
      <rect className={styles.cSol} x="152" y="158" width="12" height="12" rx="3" />
      <path className={styles.tBande} d="M184 164 H300" />
    </svg>
  );
}

/** Vignette : la vague au-dessus de la bande plate du patch. */
export const DESSIN_ENVIES_SOIR: DessinPatient = { Dessin: EnviesSoir, vignette: '146 34 150 150' };
