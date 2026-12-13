import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Section « Idées fausses » (plan P12, S12 ; idée de la maquette, planche 5, sans correction) : une
 * bulle de pensée embrouillée se défait et laisse place à une bulle claire.
 *
 * Mouvement : le fouillis de la bulle s'efface, un fil dénoué reste à côté, et une forme calme, avec
 * sa coche, paraît à la place. Image fixe : la bulle claire et le fil dénoué (le fouillis a disparu).
 */
function ProtocoleIdeesFausses({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* la personne qui pense, en bas à gauche */}
      <path className={styles.cBleu} d="M30 196 C30 166 50 152 70 152 C90 152 110 166 110 196 Z" />
      <circle className={styles.cEncre} cx="70" cy="134" r="20" />
      {/* la traîne de la pensée, puis la bulle */}
      <circle className={styles.cGris} cx="100" cy="128" r="4.5" />
      <circle className={styles.cGris} cx="116" cy="121" r="6.5" />
      <ellipse className={styles.cCiel} cx="206" cy="70" rx="84" ry="54" />
      {/* le fouillis qui s'efface */}
      <path
        className={`${styles.tFouillis} ${styles.idPelote}`}
        d="M166 78 C180 44 206 44 196 68 C188 88 160 70 184 52 C210 36 236 56 222 78 C210 96 176 98 190 74 C198 60 238 66 244 82 C248 94 214 100 202 84"
      />
      {/* la forme claire qui paraît */}
      <g className={styles.idClair}>
        <circle className={styles.cVert} cx="206" cy="70" r="26" />
        <path className={styles.tCoche} d="M194 70 L203 79 L219 61" />
      </g>
      {/* le fil dénoué, posé à côté */}
      <path className={`${styles.tFil} ${styles.idFil}`} d="M150 152 C176 138 196 166 222 152 C244 140 262 152 290 144" />
    </svg>
  );
}

/** Vignette : la bulle claire, la traîne de la pensée et le fil dénoué (toute la hauteur). */
export const DESSIN_PROTOCOLE_IDEES_FAUSSES: DessinPatient = { Dessin: ProtocoleIdeesFausses, vignette: '84 0 196 196' };
