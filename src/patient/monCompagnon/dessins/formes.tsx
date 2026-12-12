import type { ReactElement } from 'react';
import type { Famille } from '../catalogue';
import styles from './dessins.module.css';

/**
 * Les trente stades du compagnon : six compagnons (deux par famille) × cinq stades, portés de
 * `design/maquettes/compagnon.html` (sprite en tête de page), un symbole après l'autre, en JSX.
 * Écrits dans le code : aucun fichier image, aucun `<use href>`, rien à ajouter au précache de
 * l'app installée. Boîte 64 × 64, même emprise à chaque stade ; les teintes viennent de variables
 * CSS (`--viv-*`, `--pla-*`, `--abs-*`, `--cmp-*`) posées sur le `<svg>` par DessinCompagnon.
 *
 * Plantes : ce qui sort de terre est dans un `<g className={styles.planteTige}>` (seul ce groupe
 * ondule) ; la terre et les racines sont hors du groupe et restent fixes. Au stade 1, la graine ou
 * le gland est peint derrière la terre : le stade a donc deux groupes de tige, la terre entre les deux.
 */

/** La famille du catalogue (`catalogue.ts`), seule source : plus de copie ici (P10/S3). */
export type FamilleDessin = Famille;
export type VarianteDessin = 1 | 2;
export type StadeDessin = 1 | 2 | 3 | 4 | 5;

/** vivant 1, stade 1 — enroulé sur lui-même, les yeux plissés de contentement, les pattes contre lui. */
const VIVANT_1_S1 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M32 17C47 17 54 30 54 42C54 53 45 58 32 58C19 58 10 53 10 42C10 30 17 17 32 17Z" style={{ fill: 'var(--viv-1)' }} />
    <ellipse cx="32" cy="48" rx="13" ry="7.5" style={{ fill: 'var(--viv-3)' }} />
    <ellipse cx="25.5" cy="46.5" rx="6" ry="3.6" transform="rotate(-25 25.5 46.5)" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="38.5" cy="46.5" rx="6" ry="3.6" transform="rotate(25 38.5 46.5)" style={{ fill: 'var(--viv-2)' }} />
    <circle cx="20" cy="38" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <circle cx="44" cy="38" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <path d="M22.5 34.5Q25.5 31 28.5 34.5M35.5 34.5Q38.5 31 41.5 34.5" fill="none" style={{ stroke: 'var(--cmp-encre)' }} strokeWidth="2" strokeLinecap="round" />
    <path d="M29.5 39.5Q32 41.5 34.5 39.5" fill="none" style={{ stroke: 'var(--cmp-encre)' }} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M32 17.5Q28.5 12 32.5 8.5Q36.5 12.5 32 17.5Z" style={{ fill: 'var(--viv-2)' }} />
  </>
);

/** vivant 1, stade 2 — il ouvre les yeux et pose ses pieds : il s'ancre ; l'aigrette devient une feuille. */
const VIVANT_1_S2 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <ellipse cx="24.5" cy="55" rx="6" ry="3.2" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="39.5" cy="55" rx="6" ry="3.2" style={{ fill: 'var(--viv-2)' }} />
    <path d="M32 14C45 14 51 26 51 37C51 48 43 54 32 54C21 54 13 48 13 37C13 26 19 14 32 14Z" style={{ fill: 'var(--viv-1)' }} />
    <ellipse cx="32" cy="43" rx="11" ry="8" style={{ fill: 'var(--viv-3)' }} />
    <ellipse cx="14" cy="41" rx="3" ry="5.5" transform="rotate(15 14 41)" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="50" cy="41" rx="3" ry="5.5" transform="rotate(-15 50 41)" style={{ fill: 'var(--viv-2)' }} />
    <circle cx="21.5" cy="36.5" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <circle cx="42.5" cy="36.5" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <circle cx="26" cy="31" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="38" cy="31" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="26.9" cy="30.1" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="30.1" r="0.9" fill="#fff" />
    <path d="M29 37.5Q32 40 35 37.5" fill="none" style={{ stroke: 'var(--cmp-encre)' }} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M32 14.5V9" fill="none" style={{ stroke: 'var(--viv-2)' }} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M32 9.5Q36 4 41.5 6Q37.5 11.5 32 9.5Z" style={{ fill: 'var(--viv-2)' }} />
  </>
);

/** vivant 1, stade 3 — debout, les bras sortent. */
const VIVANT_1_S3 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M17 35Q9 37 9.5 44Q14.5 44.5 18.5 40Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M47 35Q55 37 54.5 44Q49.5 44.5 45.5 40Z" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="25" cy="54.5" rx="5.5" ry="3" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="39" cy="54.5" rx="5.5" ry="3" style={{ fill: 'var(--viv-2)' }} />
    <path d="M32 12C44 12 48 24 48 34C48 44 41 51 32 51C23 51 16 44 16 34C16 24 20 12 32 12Z" style={{ fill: 'var(--viv-1)' }} />
    <ellipse cx="32" cy="41" rx="10" ry="7.5" style={{ fill: 'var(--viv-3)' }} />
    <circle cx="22.5" cy="35.5" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <circle cx="41.5" cy="35.5" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <circle cx="26" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="38" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="26.9" cy="29.1" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="29.1" r="0.9" fill="#fff" />
    <path d="M29 36.5Q32 39 35 36.5" fill="none" style={{ stroke: 'var(--cmp-encre)' }} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M32 12.5V6.5" fill="none" style={{ stroke: 'var(--viv-2)' }} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M32 7Q37 1.5 42.5 4Q37 9.5 32 7Z" style={{ fill: 'var(--viv-2)' }} />
  </>
);

/** vivant 1, stade 4 — les bras se lèvent et s'ouvrent, une seconde feuille pousse. */
const VIVANT_1_S4 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <ellipse cx="12.5" cy="27" rx="3.4" ry="7.5" transform="rotate(-42 12.5 27)" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="51.5" cy="27" rx="3.4" ry="7.5" transform="rotate(42 51.5 27)" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="25" cy="54.5" rx="5.5" ry="3" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="39" cy="54.5" rx="5.5" ry="3" style={{ fill: 'var(--viv-2)' }} />
    <path d="M32 13C44 13 48 24 48 34C48 44 41 51 32 51C23 51 16 44 16 34C16 24 20 13 32 13Z" style={{ fill: 'var(--viv-1)' }} />
    <ellipse cx="32" cy="41" rx="10" ry="7.5" style={{ fill: 'var(--viv-3)' }} />
    <circle cx="22.5" cy="35.5" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <circle cx="41.5" cy="35.5" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <circle cx="26" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="38" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="26.9" cy="29.1" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="29.1" r="0.9" fill="#fff" />
    <path d="M28 36.5Q32 40.5 36 36.5" fill="none" style={{ stroke: 'var(--cmp-encre)' }} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M32 13.5V5.5" fill="none" style={{ stroke: 'var(--viv-2)' }} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M32 7Q37 1.5 42.5 4Q37 9.5 32 7Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M32 10Q27 5 21.5 7Q26.5 12.5 32 10Z" style={{ fill: 'var(--viv-2)' }} />
  </>
);

/** vivant 1, stade 5 — les bras grands ouverts, les ailes déployées, un bourgeon au sommet. */
const VIVANT_1_S5 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M18 43C10 45 4 41 3 33C9 31 14.5 33 18.5 37Z" style={{ fill: 'var(--viv-3)' }} />
    <path d="M46 43C54 45 60 41 61 33C55 31 49.5 33 45.5 37Z" style={{ fill: 'var(--viv-3)' }} />
    <ellipse cx="11" cy="22.5" rx="3.4" ry="9" transform="rotate(-36 11 22.5)" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="53" cy="22.5" rx="3.4" ry="9" transform="rotate(36 53 22.5)" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="25" cy="54.5" rx="5.5" ry="3" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="39" cy="54.5" rx="5.5" ry="3" style={{ fill: 'var(--viv-2)' }} />
    <path d="M32 13C44 13 48 24 48 34C48 44 41 51 32 51C23 51 16 44 16 34C16 24 20 13 32 13Z" style={{ fill: 'var(--viv-1)' }} />
    <ellipse cx="32" cy="41" rx="10" ry="7.5" style={{ fill: 'var(--viv-3)' }} />
    <circle cx="22.5" cy="35.5" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <circle cx="41.5" cy="35.5" r="2.8" style={{ fill: 'var(--viv-2)' }} opacity="0.4" />
    <circle cx="26" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="38" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="26.9" cy="29.1" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="29.1" r="0.9" fill="#fff" />
    <path d="M27.5 36Q32 41 36.5 36Z" style={{ fill: 'var(--cmp-encre)' }} />
    <path d="M32 13.5V6" fill="none" style={{ stroke: 'var(--viv-2)' }} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M32 8.5Q37 3 42.5 5.5Q37 11 32 8.5Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M32 11Q27 6 21.5 8Q26.5 13.5 32 11Z" style={{ fill: 'var(--viv-2)' }} />
    <circle cx="32" cy="4.2" r="3.2" style={{ fill: 'var(--viv-1)' }} />
  </>
);

/** vivant 2, stade 1 — encore lové dans sa coquille, les yeux ouverts sur le monde. */
const VIVANT_2_S1 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <circle cx="32" cy="36" r="17" style={{ fill: 'var(--viv-1)' }} />
    <path d="M30.5 19.5Q29 14 33 11.5Q34.5 16 33.5 19.5Z" style={{ fill: 'var(--viv-2)' }} />
    <circle cx="26" cy="32" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="38" cy="32" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="26.9" cy="31.1" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="31.1" r="0.9" fill="#fff" />
    <path d="M29.5 36H34.5L32 39.5Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M11 41L16.5 37L21.5 42L26.5 37L32 42L37.5 37L42.5 42L47.5 37L53 41C53 52 44 58 32 58C20 58 11 52 11 41Z" style={{ fill: 'var(--viv-3)' }} />
  </>
);

/** vivant 2, stade 2 — sorti de sa coquille, assis, deux petites ailes contre lui. */
const VIVANT_2_S2 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <ellipse cx="27" cy="55.5" rx="4" ry="2" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="37" cy="55.5" rx="4" ry="2" style={{ fill: 'var(--viv-2)' }} />
    <circle cx="32" cy="37" r="17" style={{ fill: 'var(--viv-1)' }} />
    <ellipse cx="32" cy="44" rx="11" ry="8.5" style={{ fill: 'var(--viv-3)' }} />
    <ellipse cx="16.5" cy="40" rx="3.5" ry="6.5" transform="rotate(20 16.5 40)" style={{ fill: 'var(--viv-2)' }} />
    <ellipse cx="47.5" cy="40" rx="3.5" ry="6.5" transform="rotate(-20 47.5 40)" style={{ fill: 'var(--viv-2)' }} />
    <path d="M30 20.5Q27 15 30.5 11.5Q33.5 16 33 20.5Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M33 20.5Q35 15 39.5 14Q38.5 18.5 35.5 21Z" style={{ fill: 'var(--viv-2)' }} />
    <circle cx="26" cy="32" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="38" cy="32" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="26.9" cy="31.1" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="31.1" r="0.9" fill="#fff" />
    <path d="M29.5 36H34.5L32 39.5Z" style={{ fill: 'var(--viv-2)' }} />
  </>
);

/** vivant 2, stade 3 — debout sur ses pattes, les ailes le long du corps, une crête de trois plumes. */
const VIVANT_2_S3 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M28 49V55.5M36 49V55.5M24.5 56H31M33 56H39.5" fill="none" style={{ stroke: 'var(--viv-2)' }} strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="32" cy="35" r="16" style={{ fill: 'var(--viv-1)' }} />
    <ellipse cx="32" cy="41.5" rx="10" ry="8" style={{ fill: 'var(--viv-3)' }} />
    <path d="M17 29C10.5 32 8.5 41 11 47.5C15.5 45.5 18.5 41 19.5 35Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M47 29C53.5 32 55.5 41 53 47.5C48.5 45.5 45.5 41 44.5 35Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M29.5 19.5Q25 14.5 27.5 10Q31.5 14 32.5 19.5Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M31 19Q31 12 34.5 9Q36.5 14 34 19.5Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M33.5 19.5Q36.5 14.5 41 14.5Q39.5 18.5 36 20.5Z" style={{ fill: 'var(--viv-2)' }} />
    <circle cx="26" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="38" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="26.9" cy="29.1" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="29.1" r="0.9" fill="#fff" />
    <path d="M29.5 34H34.5L32 37.5Z" style={{ fill: 'var(--viv-2)' }} />
  </>
);

/** vivant 2, stade 4 — les ailes s'écartent à l'horizontale, la crête s'étoffe. */
const VIVANT_2_S4 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M28 49V55.5M36 49V55.5M24.5 56H31M33 56H39.5" fill="none" style={{ stroke: 'var(--viv-2)' }} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M18 31C10 27 4.5 30 3 37C6 41 13 41 18.5 38Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M46 31C54 27 59.5 30 61 37C58 41 51 41 45.5 38Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M17 36C11.5 35.5 8 37 6.5 39.5C10.5 41 14.5 40.5 17.5 39Z" style={{ fill: 'var(--viv-3)' }} />
    <path d="M47 36C52.5 35.5 56 37 57.5 39.5C53.5 41 49.5 40.5 46.5 39Z" style={{ fill: 'var(--viv-3)' }} />
    <circle cx="32" cy="35" r="16" style={{ fill: 'var(--viv-1)' }} />
    <ellipse cx="32" cy="41.5" rx="10" ry="8" style={{ fill: 'var(--viv-3)' }} />
    <path d="M28.5 19.5Q23 15 24.5 9.5Q29.5 13.5 31.5 19.5Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M31 19Q30.5 11 34 7Q37 13 34 19.5Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M33.5 19.5Q37 13.5 42.5 13Q41 18 36.5 20.5Z" style={{ fill: 'var(--viv-2)' }} />
    <circle cx="26" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="38" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="26.9" cy="29.1" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="29.1" r="0.9" fill="#fff" />
    <path d="M29.5 34H34.5L32 37.5Z" style={{ fill: 'var(--viv-2)' }} />
  </>
);

/** vivant 2, stade 5 — les ailes grandes ouvertes vers le ciel, la crête en éventail. */
const VIVANT_2_S5 = (
  <>
    <ellipse cx="32" cy="58" rx="21" ry="2.6" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M28 49V55.5M36 49V55.5M24.5 56H31M33 56H39.5" fill="none" style={{ stroke: 'var(--viv-2)' }} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M18.5 32C13 23 6 18.5 2.5 19.5C2 28 6.5 37.5 17.5 40Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M45.5 32C51 23 58 18.5 61.5 19.5C62 28 57.5 37.5 46.5 40Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M17.5 34C12 30 7.5 28.5 5 29C6 34 10.5 38 17 38.5Z" style={{ fill: 'var(--viv-3)' }} />
    <path d="M46.5 34C52 30 56.5 28.5 59 29C58 34 53.5 38 47 38.5Z" style={{ fill: 'var(--viv-3)' }} />
    <circle cx="32" cy="35" r="16" style={{ fill: 'var(--viv-1)' }} />
    <ellipse cx="32" cy="41.5" rx="10" ry="8" style={{ fill: 'var(--viv-3)' }} />
    <path d="M27.5 20Q20.5 16.5 21 10Q27 13 30.5 19.5Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M30.5 19Q29 10 32 5Q35 10 33.5 19Z" style={{ fill: 'var(--viv-2)' }} />
    <path d="M33.5 19.5Q37 13 43 10Q43 16.5 36.5 20Z" style={{ fill: 'var(--viv-2)' }} />
    <circle cx="32" cy="5" r="2.6" style={{ fill: 'var(--viv-1)' }} />
    <circle cx="26" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="38" cy="30" r="2.7" style={{ fill: 'var(--cmp-encre)' }} />
    <circle cx="26.9" cy="29.1" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="29.1" r="0.9" fill="#fff" />
    <path d="M29.5 34H34.5L32 37.5Z" style={{ fill: 'var(--viv-2)' }} />
  </>
);

/** plante 1, stade 1 — une grosse graine posée dans la terre, qui germe : une première racine, une première feuille. */
const PLANTE_1_S1 = (
  <>
    <g className={styles.planteTige}>
      <path d="M32 22C40 22 44 32 44 40C44 48 39 53 32 53C25 53 20 48 20 40C20 32 24 22 32 22Z" style={{ fill: 'var(--pla-3)' }} />
      <ellipse cx="27" cy="34" rx="2.4" ry="5" fill="#fff" opacity="0.35" />
    </g>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 50Q30 54 31.5 58" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M32 22.5Q31.5 16 36 12.5" fill="none" style={{ stroke: 'var(--pla-1)' }} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M36 12.5Q39 6.5 45.5 7Q43 13.5 36 12.5Z" style={{ fill: 'var(--pla-2)' }} />
    </g>
  </>
);

/** plante 1, stade 2 — les racines s'ancrent, deux larges feuilles s'ouvrent. */
const PLANTE_1_S2 = (
  <>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 46V57M32 49Q25 51 20 56.5M32 49Q39 51 44 56.5" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M32 46V26" fill="none" style={{ stroke: 'var(--pla-1)' }} strokeWidth="3" strokeLinecap="round" />
      <path d="M32 31Q19 33 10 21Q24 14 32 31Z" style={{ fill: 'var(--pla-1)' }} />
      <path d="M32 28Q45 30 54 18Q40 11 32 28Z" style={{ fill: 'var(--pla-2)' }} />
    </g>
  </>
);

/** plante 1, stade 3 — une tige, quatre feuilles en quinconce. */
const PLANTE_1_S3 = (
  <>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 46V58M32 49Q25 51 19.5 57M32 49Q39 51 44.5 57M32 53Q28 55 26.5 58.5M32 53Q36 55 37.5 58.5" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M32 46C32 36 31 22 32 8" fill="none" style={{ stroke: 'var(--pla-1)' }} strokeWidth="3" strokeLinecap="round" />
      <path d="M32 40Q22 41 15.5 31.5Q28 28.5 32 40Z" style={{ fill: 'var(--pla-1)' }} />
      <path d="M32 32Q42 33 48.5 23.5Q36 20.5 32 32Z" style={{ fill: 'var(--pla-2)' }} />
      <path d="M32 24Q24 25 19.5 17Q29 14.5 32 24Z" style={{ fill: 'var(--pla-1)' }} />
      <path d="M32 16Q38.5 16.5 42 10Q34 8 32 16Z" style={{ fill: 'var(--pla-2)' }} />
    </g>
  </>
);

/** plante 1, stade 4 — les feuilles s'élargissent, un bouton fermé au sommet. */
const PLANTE_1_S4 = (
  <>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 46V58.5M32 49Q24 51 17.5 57.5M32 49Q40 51 46.5 57.5M32 53Q27.5 55 25 58.5M32 53Q36.5 55 39 58.5M24.5 52Q21 52.5 18.5 54" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M32 46C32 34 30.5 21 32 12" fill="none" style={{ stroke: 'var(--pla-1)' }} strokeWidth="3" strokeLinecap="round" />
      <path d="M32 41Q19 42 12 31Q27 27.5 32 41Z" style={{ fill: 'var(--pla-1)' }} />
      <path d="M32 34Q45 35 52 25Q37 21 32 34Z" style={{ fill: 'var(--pla-2)' }} />
      <path d="M32 27Q22 28 16 19Q28 16 32 27Z" style={{ fill: 'var(--pla-1)' }} />
      <path d="M32 20Q41 20.5 46 13Q36 10 32 20Z" style={{ fill: 'var(--pla-2)' }} />
      <path d="M32 13.5C27.5 11.5 28 4.5 32 2.5C36 4.5 36.5 11.5 32 13.5Z" style={{ fill: 'var(--pla-3)' }} />
      <path d="M28.5 11.5Q32 15.5 35.5 11.5Q32 13.5 28.5 11.5Z" style={{ fill: 'var(--pla-1)' }} />
    </g>
  </>
);

/** plante 1, stade 5 — la plante déployée, deux branches, une fleur ouverte. */
const PLANTE_1_S5 = (
  <>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 46V58.5M32 49Q23 51 15.5 57.5M32 49Q41 51 48.5 57.5M32 53Q27 55 24 58.5M32 53Q37 55 40 58.5M23.5 52Q19.5 52.5 16 54.5M40.5 52Q44.5 52.5 48 54.5" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M32 46C32 34 31 24 32 13" fill="none" style={{ stroke: 'var(--pla-1)' }} strokeWidth="3" strokeLinecap="round" />
      <path d="M32 34Q25 30 21 22.5M32 30Q39 26 43 18.5" fill="none" style={{ stroke: 'var(--pla-1)' }} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M32 42Q19 43 11 33Q27 29 32 42Z" style={{ fill: 'var(--pla-1)' }} />
      <path d="M32 39Q45 40 53 31Q38 26 32 39Z" style={{ fill: 'var(--pla-2)' }} />
      <path d="M21 23Q13 23 8.5 16Q18 13.5 21 23Z" style={{ fill: 'var(--pla-2)' }} />
      <path d="M43 19Q51 19 55.5 12Q46 9.5 43 19Z" style={{ fill: 'var(--pla-1)' }} />
      <g style={{ fill: 'var(--pla-3)' }}>
        <ellipse cx="32" cy="4.8" rx="3" ry="4.2" />
        <ellipse cx="32" cy="4.8" rx="3" ry="4.2" transform="rotate(72 32 9.5)" />
        <ellipse cx="32" cy="4.8" rx="3" ry="4.2" transform="rotate(144 32 9.5)" />
        <ellipse cx="32" cy="4.8" rx="3" ry="4.2" transform="rotate(216 32 9.5)" />
        <ellipse cx="32" cy="4.8" rx="3" ry="4.2" transform="rotate(288 32 9.5)" />
      </g>
      <circle cx="32" cy="9.5" r="2.6" style={{ fill: 'var(--pla-2)' }} />
    </g>
  </>
);

/** plante 2, stade 1 — un gland coiffé de sa cupule, une racine en terre, une pousse à deux feuilles. */
const PLANTE_2_S1 = (
  <>
    <g className={styles.planteTige}>
      <path d="M32 21C39.5 21 43.5 29 43.5 37C43.5 45.5 38.5 51 32 51C25.5 51 20.5 45.5 20.5 37C20.5 29 24.5 21 32 21Z" style={{ fill: 'var(--pla-3)' }} />
      <path d="M18.5 29.5C18.5 21.5 24.5 17 32 17C39.5 17 45.5 21.5 45.5 29.5Z" style={{ fill: 'var(--cmp-racine)' }} />
      <g style={{ fill: 'var(--cmp-terre)' }} opacity="0.7">
        <circle cx="25" cy="25.5" r="1.3" /><circle cx="31" cy="23.5" r="1.3" /><circle cx="37" cy="24" r="1.3" />
        <circle cx="28" cy="27.8" r="1.3" /><circle cx="34" cy="27.8" r="1.3" /><circle cx="40" cy="27.5" r="1.3" />
        <circle cx="22" cy="28" r="1.3" />
      </g>
    </g>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 50Q33.5 54 31.5 58M32 53Q35.5 55 37 57.5" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M32 17.5V11" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="27" cy="9.5" rx="5" ry="3" transform="rotate(20 27 9.5)" style={{ fill: 'var(--pla-1)' }} />
      <ellipse cx="37" cy="9.5" rx="5" ry="3" transform="rotate(-20 37 9.5)" style={{ fill: 'var(--pla-2)' }} />
    </g>
  </>
);

/** plante 2, stade 2 — une jeune tige de bois, trois feuilles rondes, des racines qui s'étendent. */
const PLANTE_2_S2 = (
  <>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 46V57M32 49Q26 51 21 56M32 49Q38 51 43 56" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M32 46V20M32 34L41 26M32 39L23 31" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="15" r="8" style={{ fill: 'var(--pla-1)' }} />
      <circle cx="44" cy="22" r="6.5" style={{ fill: 'var(--pla-2)' }} />
      <circle cx="20" cy="27" r="6.5" style={{ fill: 'var(--pla-2)' }} />
    </g>
  </>
);

/** plante 2, stade 3 — un petit arbre, une couronne ronde. */
const PLANTE_2_S3 = (
  <>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 46V58M32 49Q25 51 19.5 57M32 49Q39 51 44.5 57M32 53Q28.5 55 27 58.5M32 53Q35.5 55 37 58.5" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M29.5 46L30.5 30H33.5L34.5 46Z" style={{ fill: 'var(--cmp-racine)' }} />
      <circle cx="32" cy="22" r="16" style={{ fill: 'var(--pla-1)' }} />
      <circle cx="26" cy="17" r="8" style={{ fill: 'var(--pla-2)' }} />
    </g>
  </>
);

/** plante 2, stade 4 — le tronc s'épaissit, deux branches portent une couronne en trois masses. */
const PLANTE_2_S4 = (
  <>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 46V58.5M32 49Q24 51 17.5 57.5M32 49Q40 51 46.5 57.5M32 53Q27.5 55 25 58.5M32 53Q36.5 55 39 58.5" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M28.5 46L30 28H34L35.5 46Z" style={{ fill: 'var(--cmp-racine)' }} />
      <path d="M32 35L22 27M32 32L42 25" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="19" cy="24" r="11" style={{ fill: 'var(--pla-1)' }} />
      <circle cx="45" cy="22" r="11" style={{ fill: 'var(--pla-1)' }} />
      <circle cx="32" cy="15" r="12.5" style={{ fill: 'var(--pla-2)' }} />
    </g>
  </>
);

/** plante 2, stade 5 — une couronne pleine et ronde, piquée de fleurs. */
const PLANTE_2_S5 = (
  <>
    <path d="M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z" style={{ fill: 'var(--cmp-terre)' }} />
    <path d="M32 46V58.5M32 49Q23 51 15.5 57.5M32 49Q41 51 48.5 57.5M32 53Q27 55 24 58.5M32 53Q37 55 40 58.5M23.5 52Q19.5 52.5 16 54.5M40.5 52Q44.5 52.5 48 54.5" fill="none" style={{ stroke: 'var(--cmp-racine)' }} strokeWidth="1.8" strokeLinecap="round" />
    <g className={styles.planteTige}>
      <path d="M27.5 46Q29.5 38 30 28H34Q34.5 38 36.5 46Z" style={{ fill: 'var(--cmp-racine)' }} />
      <circle cx="17" cy="27" r="10" style={{ fill: 'var(--pla-1)' }} />
      <circle cx="47" cy="27" r="10" style={{ fill: 'var(--pla-1)' }} />
      <circle cx="24" cy="14" r="11" style={{ fill: 'var(--pla-2)' }} />
      <circle cx="40" cy="13" r="11" style={{ fill: 'var(--pla-2)' }} />
      <circle cx="32" cy="24" r="12" style={{ fill: 'var(--pla-1)' }} />
      <g style={{ fill: 'var(--pla-3)' }}>
        <circle cx="19" cy="24" r="2.2" />
        <circle cx="28" cy="10" r="2.2" />
        <circle cx="43" cy="11" r="2.2" />
        <circle cx="37" cy="27" r="2.2" />
        <circle cx="46" cy="30" r="2.2" />
        <circle cx="25" cy="30" r="2.2" />
      </g>
    </g>
  </>
);

/** abstrait 1, stade 1 — fermée sur elle-même, trois pétales repliés en bouton autour du cœur. */
const ABSTRAIT_1_S1 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <g transform="translate(32 34)" opacity="0.88">
      <ellipse cx="-3" cy="0" rx="13" ry="21" transform="rotate(-24)" style={{ fill: 'var(--abs-1)' }} />
      <ellipse cx="3" cy="0" rx="13" ry="21" transform="rotate(24)" style={{ fill: 'var(--abs-3)' }} />
      <ellipse cx="0" cy="2" rx="10" ry="19" style={{ fill: 'var(--abs-2)' }} />
    </g>
    <circle cx="32" cy="38" r="3.6" style={{ fill: 'var(--cmp-encre)' }} />
  </>
);

/** abstrait 1, stade 2 — les couches glissent et se desserrent. */
const ABSTRAIT_1_S2 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <g opacity="0.88">
      <ellipse cx="25" cy="34" rx="14" ry="19" transform="rotate(-22 25 34)" style={{ fill: 'var(--abs-1)' }} />
      <ellipse cx="40" cy="30" rx="12.5" ry="17" transform="rotate(28 40 30)" style={{ fill: 'var(--abs-3)' }} />
      <circle cx="33" cy="44" r="10" style={{ fill: 'var(--abs-2)' }} />
    </g>
    <circle cx="32.5" cy="35" r="3.8" style={{ fill: 'var(--cmp-encre)' }} />
  </>
);

/** abstrait 1, stade 3 — trois pétales ouverts, en trèfle. */
const ABSTRAIT_1_S3 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <g transform="translate(32 33)" opacity="0.88">
      <ellipse cx="0" cy="-11" rx="9.5" ry="14.5" style={{ fill: 'var(--abs-1)' }} />
      <ellipse cx="0" cy="-11" rx="9.5" ry="14.5" transform="rotate(120)" style={{ fill: 'var(--abs-2)' }} />
      <ellipse cx="0" cy="-11" rx="9.5" ry="14.5" transform="rotate(240)" style={{ fill: 'var(--abs-3)' }} />
    </g>
    <circle cx="32" cy="33" r="4" style={{ fill: 'var(--cmp-encre)' }} />
  </>
);

/** abstrait 1, stade 4 — les pétales se détachent du cœur et s'écartent ; trois graines entre eux. */
const ABSTRAIT_1_S4 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <g transform="translate(32 33)">
      <ellipse cx="0" cy="-15" rx="8" ry="11.5" style={{ fill: 'var(--abs-1)' }} />
      <ellipse cx="0" cy="-15" rx="8" ry="11.5" transform="rotate(120)" style={{ fill: 'var(--abs-2)' }} />
      <ellipse cx="0" cy="-15" rx="8" ry="11.5" transform="rotate(240)" style={{ fill: 'var(--abs-3)' }} />
      <circle cx="0" cy="-15" r="2.6" transform="rotate(60)" style={{ fill: 'var(--abs-1)' }} />
      <circle cx="0" cy="-15" r="2.6" transform="rotate(180)" style={{ fill: 'var(--abs-2)' }} />
      <circle cx="0" cy="-15" r="2.6" transform="rotate(300)" style={{ fill: 'var(--abs-3)' }} />
    </g>
    <circle cx="32" cy="33" r="4.5" style={{ fill: 'var(--cmp-encre)' }} />
  </>
);

/** abstrait 1, stade 5 — une rosette de six pétales grande ouverte, des éclats tout autour. */
const ABSTRAIT_1_S5 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <g transform="translate(32 32)">
      <g opacity="0.9">
        <ellipse cx="0" cy="-13" rx="6.5" ry="11" style={{ fill: 'var(--abs-1)' }} />
        <ellipse cx="0" cy="-13" rx="6.5" ry="11" transform="rotate(60)" style={{ fill: 'var(--abs-2)' }} />
        <ellipse cx="0" cy="-13" rx="6.5" ry="11" transform="rotate(120)" style={{ fill: 'var(--abs-3)' }} />
        <ellipse cx="0" cy="-13" rx="6.5" ry="11" transform="rotate(180)" style={{ fill: 'var(--abs-1)' }} />
        <ellipse cx="0" cy="-13" rx="6.5" ry="11" transform="rotate(240)" style={{ fill: 'var(--abs-2)' }} />
        <ellipse cx="0" cy="-13" rx="6.5" ry="11" transform="rotate(300)" style={{ fill: 'var(--abs-3)' }} />
      </g>
      <circle cx="0" cy="-27.5" r="2" transform="rotate(30)" style={{ fill: 'var(--abs-1)' }} />
      <circle cx="0" cy="-27.5" r="2" transform="rotate(150)" style={{ fill: 'var(--abs-3)' }} />
      <circle cx="0" cy="-27.5" r="2" transform="rotate(270)" style={{ fill: 'var(--abs-2)' }} />
    </g>
    <circle cx="32" cy="32" r="5" style={{ fill: 'var(--cmp-encre)' }} />
  </>
);

/** abstrait 2, stade 1 — trois points serrés les uns contre les autres. */
const ABSTRAIT_2_S1 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <circle cx="23" cy="44" r="11" style={{ fill: 'var(--abs-1)' }} />
    <circle cx="41" cy="44" r="11" style={{ fill: 'var(--abs-3)' }} />
    <circle cx="32" cy="28" r="11" style={{ fill: 'var(--abs-2)' }} />
  </>
);

/** abstrait 2, stade 2 — ils s'écartent, un premier lien les tient ensemble. */
const ABSTRAIT_2_S2 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M15 46L32 26L49 46" fill="none" style={{ stroke: 'var(--abs-1)' }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
    <circle cx="15" cy="46" r="8.5" style={{ fill: 'var(--abs-1)' }} />
    <circle cx="49" cy="46" r="8.5" style={{ fill: 'var(--abs-3)' }} />
    <circle cx="32" cy="26" r="9.5" style={{ fill: 'var(--abs-2)' }} />
  </>
);

/** abstrait 2, stade 3 — un chemin de quatre points qui monte, un pas après l'autre. */
const ABSTRAIT_2_S3 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M12 49L25 37L37 43L49 22" fill="none" style={{ stroke: 'var(--abs-1)' }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
    <circle cx="12" cy="49" r="6.5" style={{ fill: 'var(--abs-1)' }} />
    <circle cx="25" cy="37" r="6.5" style={{ fill: 'var(--abs-3)' }} />
    <circle cx="37" cy="43" r="5.5" style={{ fill: 'var(--abs-2)' }} />
    <circle cx="49" cy="22" r="7.5" style={{ fill: 'var(--abs-1)' }} />
  </>
);

/** abstrait 2, stade 4 — le chemin s'allonge et prend une branche. */
const ABSTRAIT_2_S4 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M10 51L22 40L34 46L44 30L53 14M44 30L28 22" fill="none" style={{ stroke: 'var(--abs-1)' }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
    <circle cx="10" cy="51" r="5.5" style={{ fill: 'var(--abs-1)' }} />
    <circle cx="22" cy="40" r="5.5" style={{ fill: 'var(--abs-3)' }} />
    <circle cx="34" cy="46" r="4.5" style={{ fill: 'var(--abs-2)' }} />
    <circle cx="44" cy="30" r="6.5" style={{ fill: 'var(--abs-1)' }} />
    <circle cx="28" cy="22" r="5" style={{ fill: 'var(--abs-2)' }} />
    <circle cx="53" cy="14" r="5.5" style={{ fill: 'var(--abs-3)' }} />
  </>
);

/** abstrait 2, stade 5 — la constellation entière, une étoile à son sommet. */
const ABSTRAIT_2_S5 = (
  <>
    <ellipse cx="32" cy="58" rx="16" ry="2.4" style={{ fill: 'var(--cmp-sol)' }} />
    <path d="M10 51L21 41L33 46L43 32L50 15M43 32L27 25L16 28M27 25L33 12" fill="none" style={{ stroke: 'var(--abs-1)' }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
    <circle cx="10" cy="51" r="5" style={{ fill: 'var(--abs-1)' }} />
    <circle cx="21" cy="41" r="5" style={{ fill: 'var(--abs-3)' }} />
    <circle cx="33" cy="46" r="4.5" style={{ fill: 'var(--abs-2)' }} />
    <circle cx="43" cy="32" r="6" style={{ fill: 'var(--abs-1)' }} />
    <circle cx="27" cy="25" r="5" style={{ fill: 'var(--abs-2)' }} />
    <circle cx="16" cy="28" r="4" style={{ fill: 'var(--abs-3)' }} />
    <circle cx="33" cy="12" r="4" style={{ fill: 'var(--abs-3)' }} />
    <path d="M50 3Q51.2 13.8 62 15Q51.2 16.2 50 27Q48.8 16.2 38 15Q48.8 13.8 50 3Z" style={{ fill: 'var(--abs-2)' }} />
  </>
);

/** Les formes, par famille, variante (1 = premier compagnon, 2 = second) et stade. */
export const FORMES: Record<FamilleDessin, Record<VarianteDessin, Record<StadeDessin, ReactElement>>> = {
  vivant: {
    1: { 1: VIVANT_1_S1, 2: VIVANT_1_S2, 3: VIVANT_1_S3, 4: VIVANT_1_S4, 5: VIVANT_1_S5 },
    2: { 1: VIVANT_2_S1, 2: VIVANT_2_S2, 3: VIVANT_2_S3, 4: VIVANT_2_S4, 5: VIVANT_2_S5 },
  },
  plante: {
    1: { 1: PLANTE_1_S1, 2: PLANTE_1_S2, 3: PLANTE_1_S3, 4: PLANTE_1_S4, 5: PLANTE_1_S5 },
    2: { 1: PLANTE_2_S1, 2: PLANTE_2_S2, 3: PLANTE_2_S3, 4: PLANTE_2_S4, 5: PLANTE_2_S5 },
  },
  abstrait: {
    1: { 1: ABSTRAIT_1_S1, 2: ABSTRAIT_1_S2, 3: ABSTRAIT_1_S3, 4: ABSTRAIT_1_S4, 5: ABSTRAIT_1_S5 },
    2: { 1: ABSTRAIT_2_S1, 2: ABSTRAIT_2_S2, 3: ABSTRAIT_2_S3, 4: ABSTRAIT_2_S4, 5: ABSTRAIT_2_S5 },
  },
};
