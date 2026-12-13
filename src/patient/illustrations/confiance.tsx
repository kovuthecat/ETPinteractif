import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Fiche « Quand la confiance manque » (plan P12, S11 ; idée de la maquette, planche 5, sans
 * correction) : une silhouette au pied d'un escalier ; une rampe se pose le long des marches : le
 * plan « si… alors… » qui soutient.
 *
 * Mouvement : la rampe se trace le long des marches, ses poteaux paraissent un à un ; la silhouette
 * s'approche et pose la main sur la rampe. Image fixe : la silhouette au pied de l'escalier, la main
 * sur la rampe posée.
 */

/** Hauteur de la rampe à l'abscisse `x` : parallèle aux nez des marches. */
function rampe(x: number): number {
  return 120 - (26 / 44) * (x - 110);
}

/** Les poteaux : un par marche, de la rampe au giron. */
const POTEAUX = [
  { x: 142, giron: 144, cls: styles.coP1 },
  { x: 186, giron: 118, cls: styles.coP2 },
  { x: 230, giron: 92, cls: styles.coP3 },
  { x: 274, giron: 66, cls: styles.coP4 },
];

function Confiance({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* le sol et l'escalier */}
      <rect className={styles.cSol} x="16" y="170" width="288" height="6" rx="3" />
      <path className={styles.cVert} d="M120 170 V144 H164 V118 H208 V92 H252 V66 H300 V170 Z" />
      {/* la rampe qui se pose */}
      {POTEAUX.map(({ x, giron, cls }) => (
        <path key={x} className={`${styles.tPoteau} ${cls}`} d={`M${x} ${rampe(x).toFixed(1)} V${giron}`} />
      ))}
      <path className={`${styles.tRampe} ${styles.coRampe}`} pathLength="1" d={`M110 ${rampe(110)} L290 ${rampe(290).toFixed(1)}`} />
      {/* la silhouette, au pied de l'escalier, la main sur la rampe */}
      <g className={styles.coMarcheur}>
        <circle className={styles.cEncre} cx="86" cy="104" r="12" />
        <rect className={styles.cEncre} x="75" y="119" width="22" height="50" rx="9" />
        <path className={`${styles.tMembre} ${styles.coBras}`} d="M93 128 L110 121" />
      </g>
    </svg>
  );
}

/** Vignette : la silhouette, la main sur la rampe, les premières marches. */
export const DESSIN_CONFIANCE: DessinPatient = { Dessin: Confiance, vignette: '62 40 130 130' };
