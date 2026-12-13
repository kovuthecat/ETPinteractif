import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Fiche « Un écart après l'arrêt » (plan P12, S11 ; idée de la maquette, planche 5, sans
 * correction) : sur un chemin, un caillou ; la silhouette a trébuché, se relève et repart, son patch
 * toujours sur le bras — on garde ses substituts et on continue.
 *
 * Mouvement : la silhouette avance, bute sur le caillou et penche, se redresse, puis repart jusqu'au
 * bout du chemin. Image fixe : la silhouette debout, en marche, passé le caillou, le patch au bras.
 */
function ApresCigarette({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* le chemin et son caillou */}
      <rect className={styles.cSol} x="16" y="162" width="288" height="16" rx="8" />
      <ellipse className={styles.cGris} cx="150" cy="159" rx="11" ry="7" />
      {/* la silhouette, en marche, le patch sur le bras */}
      <g className={styles.acMarcheur}>
        <path className={styles.tMembre} d="M231 136 L223 160 M241 136 L250 160" />
        <circle className={styles.cEncre} cx="236" cy="82" r="12" />
        <rect className={styles.cEncre} x="225" y="97" width="22" height="44" rx="9" />
        <path className={styles.tMembre} d="M243 103 L257 130" />
        <rect className={styles.cCig} x="243" y="107" width="10" height="10" rx="2.5" />
      </g>
    </svg>
  );
}

/** Vignette : la silhouette qui repart, le patch au bras. */
export const DESSIN_APRES_CIGARETTE: DessinPatient = { Dessin: ApresCigarette, vignette: '188 64 100 100' };
