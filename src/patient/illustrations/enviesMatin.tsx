import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Fiche « Les envies du matin » (plan P12, S11 ; dessin de la maquette, planche 4, idée de la
 * planche 5 sans correction) : au réveil, une personne encore couchée, un patch sur le bras ; près
 * de sa tête, une petite flamme d'envie ; par la fenêtre, le jour se lève.
 *
 * Mouvement : le soleil monte derrière la colline, puis la flamme naît, grandit et se pose. Image
 * fixe : le soleil levé, la flamme posée.
 */
function EnviesMatin({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* la fenêtre, le jour qui se lève */}
      <rect className={styles.cSol} x="200" y="22" width="100" height="90" rx="8" />
      <rect className={styles.cCiel} x="208" y="30" width="84" height="70" rx="4" />
      <circle className={`${styles.cOr} ${styles.emSoleil}`} cx="250" cy="74" r="14" />
      <path className={styles.cVert} d="M208 100 V86 C230 76 250 90 270 82 C280 78 288 80 292 82 V100 Z" />
      <rect className={styles.cSol} x="200" y="100" width="100" height="12" rx="4" />
      {/* le lit */}
      <rect className={styles.cSol} x="18" y="132" width="210" height="26" rx="8" />
      <rect className={styles.cSol} x="26" y="156" width="10" height="16" rx="3" />
      <rect className={styles.cSol} x="210" y="156" width="10" height="16" rx="3" />
      <rect className={styles.cCiel} x="26" y="112" width="58" height="24" rx="11" />
      {/* la personne couchée, le bras sur la couverture, le patch sur le bras */}
      <circle className={styles.cEncre} cx="58" cy="108" r="14" />
      <path className={styles.cBleu} d="M74 140 C74 120 94 114 118 116 L210 120 C218 121 222 128 222 134 L222 140 Z" />
      <rect className={styles.cRose} x="80" y="108" width="66" height="13" rx="6.5" />
      <rect className={styles.cCig} x="102" y="105" width="17" height="17" rx="4" />
      {/* la petite flamme d'envie, près de la tête */}
      <g className={styles.emFlamme}>
        <path className={styles.cFlamme} d="M88 94 C76 88 76 76 88 60 C100 76 100 88 88 94 Z" />
        <path className={styles.cFlammeInt} d="M88 92 C82 88 82 82 88 74 C94 82 94 88 88 92 Z" />
      </g>
    </svg>
  );
}

/** Vignette : la tête, la flamme, le bras et son patch. */
export const DESSIN_ENVIES_MATIN: DessinPatient = { Dessin: EnviesMatin, vignette: '36 52 92 92' };
