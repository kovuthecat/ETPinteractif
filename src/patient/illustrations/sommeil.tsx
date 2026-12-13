import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Fiche « Un sommeil perturbé » (plan P12, S11 ; idée de la maquette, planche 5, sans correction) :
 * plusieurs nuits côte à côte, chacune une petite lune au-dessus d'un oreiller ; une loupe les
 * regarde ensemble, pas une seule — c'est l'ensemble, sur plusieurs jours, qui oriente.
 *
 * Mouvement : les nuits paraissent l'une après l'autre, puis la loupe arrive et les prend toutes
 * dans son verre. Image fixe : les quatre nuits, ensemble, sous la loupe.
 */

/** Une nuit : un pan de ciel nocturne, une petite lune, un oreiller. Coin haut gauche en (x, y). */
function Nuit({ x, y, cls }: { x: number; y: number; cls: string }) {
  return (
    <g className={cls}>
      <rect className={styles.cBleuFonce} x={x} y={y} width="28" height="44" rx="6" />
      <path className={styles.cOr} d={`M${x + 17} ${y + 7} a8 8 0 1 0 0 14 a6 6 0 1 1 0 -14 Z`} />
      <rect className={styles.cFond} x={x + 4} y={y + 31} width="20" height="8" rx="4" />
    </g>
  );
}

const NUITS = [
  { x: 75, cls: styles.soN1 },
  { x: 109, cls: styles.soN2 },
  { x: 143, cls: styles.soN3 },
  { x: 177, cls: styles.soN4 },
];

function Sommeil({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {NUITS.map(({ x, cls }) => (
        <Nuit key={x} x={x} y={62} cls={cls} />
      ))}
      {/* la loupe : un seul verre pour toutes les nuits */}
      <g className={styles.soLoupe}>
        <circle className={styles.tLoupe} cx="140" cy="84" r="78" />
        <path className={styles.tManche} d="M197 141 L240 184" />
      </g>
    </svg>
  );
}

/** Vignette : le verre de la loupe et ses quatre nuits. */
export const DESSIN_SOMMEIL: DessinPatient = { Dessin: Sommeil, vignette: '57 1 166 166' };
