import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Section « Observer » (plan P12, S12 ; idée de la maquette, planche 5, sans correction) : une loupe
 * sur deux petits tas de signes, sans mots — l'un du côté du manque, l'autre du côté de l'excès ;
 * un même signe, une lune, est posé entre les deux (l'insomnie figure dans les deux listes). Les deux
 * tas ont le même poids et des teintes sœurs : aucun n'est plus inquiétant que l'autre.
 *
 * Mouvement : la loupe regarde le tas de gauche, puis celui de droite, et se pose sur la lune. Image
 * fixe : la loupe sur la lune.
 */
function ProtocoleObserver({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      <rect className={styles.cSol} x="24" y="150" width="272" height="10" rx="5" />
      {/* le tas du manque, à gauche */}
      <circle className={styles.cBleu} cx="84" cy="136" r="14" />
      <rect className={styles.cBleuFonce} x="98" y="128" width="22" height="22" rx="7" />
      <circle className={styles.cBleu} cx="100" cy="118" r="10" />
      {/* le tas de l'excès, à droite */}
      <circle className={styles.cVert} cx="236" cy="136" r="14" />
      <rect className={styles.cVertFonce} x="200" y="128" width="22" height="22" rx="7" />
      <circle className={styles.cVert} cx="220" cy="118" r="10" />
      {/* le même signe, entre les deux : une lune */}
      <path className={styles.cOr} d="M166 116 a14 14 0 1 0 0 28 a11 11 0 1 1 0 -28 Z" />
      {/* la loupe */}
      <g className={styles.obLoupe}>
        <circle className={styles.tLoupe} cx="160" cy="126" r="34" />
        <path className={styles.tManche} d="M186 152 L214 180" />
      </g>
    </svg>
  );
}

/** Vignette : les deux tas, la lune et la loupe (toute la hauteur). */
export const DESSIN_PROTOCOLE_OBSERVER: DessinPatient = { Dessin: ProtocoleObserver, vignette: '62 0 196 196' };
