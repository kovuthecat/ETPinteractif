import type { ReactElement } from 'react';
import type { FamilleDessin } from './formes';

/**
 * Les vingt-quatre détails, portés de `design/maquettes/compagnon.html` : huit par famille, dessinés
 * dans la boîte 64 × 64 du stade 5 pour s'y superposer, quel que soit le compagnon de la famille.
 * Leurs couleurs sont écrites en dur (elles ne suivent pas la teinte du compagnon), comme dans la maquette.
 *
 * Sortes : 1 et 5 couleur · 2, 3 et 6 accessoire · 4, 7 et 8 décor.
 * Les couleurs (1, 5) ne redessinent rien : elles changent les teintes de la famille (classes
 * `teinte*` de dessins.module.css) ; leur dessin ici est la pastille qui les montre dans un choix.
 */

/** Numéros des accessoires, dans l'ordre de peinture (au-dessus des décors). */
export const ACCESSOIRES = [2, 3, 6] as const;
/** Numéros des décors, peints avant les accessoires. */
export const DECORS = [4, 7, 8] as const;

/** vivant : 2 écharpe · 3 sacoche en bandoulière · 4 herbes et fleurs · 6 lunettes rondes · 7 étoiles · 8 feuilles portées par le vent */
const VIVANT: Record<number, ReactElement> = {
  2: (
    <>
      <path d="M16.5 39.5Q32 46.5 47.5 39.5L48 44Q32 51.5 16 44Z" fill="oklch(64% 0.15 25)" />
      <path d="M37.5 45.5L39.5 55.5L44.5 54.5L42.5 45Z" fill="oklch(72% 0.13 25)" />
    </>
  ),
  3: (
    <>
      <path d="M44 34.5L21 47" fill="none" stroke="oklch(52% 0.07 55)" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="11" y="44" width="13" height="10" rx="3" fill="oklch(74% 0.08 60)" />
      <path d="M11 47.5V47Q11 44 14 44H21Q24 44 24 47V47.5Z" fill="oklch(60% 0.08 55)" />
    </>
  ),
  4: (
    <>
      <g fill="oklch(68% 0.1 140)">
        <path d="M5 59L7 51L9 59ZM9 59L11.5 49.5L14 59ZM50 59L52.5 50L55 59ZM55 59L57 52L59 59Z" />
        <path d="M3.5 59V52H5V59ZM59.5 59V51H61V59Z" />
      </g>
      <circle cx="4.2" cy="49.5" r="2.6" fill="oklch(74% 0.13 25)" />
      <circle cx="60.2" cy="48.5" r="2.6" fill="oklch(85% 0.12 90)" />
    </>
  ),
  6: (
    <>
      <g fill="none" stroke="oklch(38% 0.04 250)" strokeWidth="1.9" strokeLinecap="round">
        <circle cx="26" cy="30" r="4.8" />
        <circle cx="38" cy="30" r="4.8" />
        <path d="M30.8 30H33.2M21.2 29L17.5 27.5M42.8 29L46.5 27.5" />
      </g>
    </>
  ),
  7: (
    <>
      <g fill="oklch(80% 0.13 85)">
        <path d="M8 1Q8.6 5.4 13 6Q8.6 6.6 8 11Q7.4 6.6 3 6Q7.4 5.4 8 1Z" />
        <path d="M56 1.5Q56.5 5 60 5.5Q56.5 6 56 9.5Q55.5 6 52 5.5Q55.5 5 56 1.5Z" />
        <path d="M19 1Q19.4 3.6 22 4Q19.4 4.4 19 7Q18.6 4.4 16 4Q18.6 3.6 19 1Z" />
        <path d="M46 52Q46.4 54.6 49 55Q46.4 55.4 46 58Q45.6 55.4 43 55Q45.6 54.6 46 52Z" />
      </g>
    </>
  ),
  8: (
    <>
      <g fill="oklch(76% 0.1 135)">
        <path d="M0 0Q4.5 -4 9 0Q4.5 4 0 0Z" transform="translate(1 50) rotate(-20)" />
        <path d="M0 0Q4.5 -4 9 0Q4.5 4 0 0Z" transform="translate(53 48) rotate(25)" />
        <path d="M0 0Q4 -3.5 8 0Q4 3.5 0 0Z" transform="translate(45 3) rotate(10)" />
      </g>
    </>
  ),
};

/** plante : 2 ruban noué · 3 papillon · 4 cailloux et herbe · 6 coccinelle · 7 soleil · 8 petite barrière */
const PLANTE: Record<number, ReactElement> = {
  2: (
    <>
      <g fill="oklch(64% 0.15 20)">
        <path d="M32 42C28 38 23 39.5 24 43C25 46 29.5 45 32 42Z" />
        <path d="M32 42C36 38 41 39.5 40 43C39 46 34.5 45 32 42Z" />
        <path d="M31 43L28 49.5L30.5 50L32.5 44ZM33 43L36 49.5L33.5 50L31.5 44Z" />
      </g>
      <circle cx="32" cy="42" r="2" fill="oklch(54% 0.15 20)" />
    </>
  ),
  3: (
    <>
      <ellipse cx="52.5" cy="4.5" rx="4" ry="3.2" transform="rotate(-25 52.5 4.5)" fill="oklch(78% 0.1 290)" />
      <ellipse cx="59.5" cy="4.5" rx="4" ry="3.2" transform="rotate(25 59.5 4.5)" fill="oklch(78% 0.1 290)" />
      <ellipse cx="53.5" cy="9" rx="2.8" ry="2.2" fill="oklch(68% 0.12 300)" />
      <ellipse cx="58.5" cy="9" rx="2.8" ry="2.2" fill="oklch(68% 0.12 300)" />
      <rect x="55.2" y="2.5" width="1.6" height="9" rx="0.8" fill="oklch(32% 0.03 50)" />
    </>
  ),
  4: (
    <>
      <g fill="oklch(72% 0.02 60)">
        <ellipse cx="9" cy="46.5" rx="4" ry="2.4" />
        <ellipse cx="53" cy="46.3" rx="4.2" ry="2.5" />
        <ellipse cx="59" cy="47.2" rx="2.4" ry="1.6" />
      </g>
      <path d="M14 47L15.5 41.5L17 47ZM17 47L18.2 43L19.4 47ZM45 47L46.5 41L48 47Z" fill="oklch(66% 0.11 140)" />
    </>
  ),
  6: (
    <>
      <path d="M10.5 43.5A3.5 3.5 0 0 1 17.5 43.5Z" fill="oklch(32% 0.03 50)" />
      <circle cx="14" cy="46" r="3.6" fill="oklch(62% 0.18 28)" />
      <circle cx="12.6" cy="45.4" r="0.9" fill="oklch(32% 0.03 50)" />
      <circle cx="15.4" cy="45.4" r="0.9" fill="oklch(32% 0.03 50)" />
      <circle cx="14" cy="47.8" r="0.9" fill="oklch(32% 0.03 50)" />
    </>
  ),
  7: (
    <>
      <circle cx="7" cy="7" r="7" fill="oklch(88% 0.11 90)" opacity="0.5" />
      <circle cx="7" cy="7" r="4.4" fill="oklch(84% 0.13 85)" />
    </>
  ),
  8: (
    <>
      <g fill="oklch(76% 0.06 60)">
        <path d="M2.5 47V40.5L4 39L5.5 40.5V47ZM7.5 47V40L9 38.5L10.5 40V47ZM12.5 47V40.5L14 39L15.5 40.5V47Z" />
        <path d="M48.5 47V40.5L50 39L51.5 40.5V47ZM53.5 47V40L55 38.5L56.5 40V47ZM58.5 47V40.5L60 39L61.5 40.5V47Z" />
        <path d="M2 42H16V43.6H2ZM48 42H62V43.6H48Z" />
      </g>
    </>
  ),
};

/** abstrait : 2 petite lune · 3 anneau · 4 collines · 6 éclats · 7 cadre rond · 8 vagues */
const ABSTRAIT: Record<number, ReactElement> = {
  2: (
    <>
      <path d="M10 3A7 7 0 1 0 15 15A5.5 5.5 0 1 1 10 3Z" fill="oklch(86% 0.09 85)" />
    </>
  ),
  3: (
    <>
      <ellipse cx="32" cy="33" rx="30" ry="8.5" transform="rotate(-20 32 33)" fill="none" stroke="oklch(72% 0.12 60)" strokeWidth="2.2" opacity="0.85" />
    </>
  ),
  4: (
    <>
      <path d="M0 64V60Q10 55 22 59Q34 54 46 58.5Q55 55.5 64 58V64Z" fill="oklch(86% 0.05 165)" />
    </>
  ),
  6: (
    <>
      <g fill="oklch(80% 0.13 85)">
        <path d="M58 45Q58.5 49.5 63 50Q58.5 50.5 58 55Q57.5 50.5 53 50Q57.5 49.5 58 45Z" />
        <path d="M6 14Q6.4 17.6 10 18Q6.4 18.4 6 22Q5.6 18.4 2 18Q5.6 17.6 6 14Z" />
        <path d="M22 1Q22.3 3.7 25 4Q22.3 4.3 22 7Q21.7 4.3 19 4Q21.7 3.7 22 1Z" />
      </g>
    </>
  ),
  7: (
    <>
      <circle cx="32" cy="32" r="30.5" fill="none" stroke="oklch(80% 0.06 250)" strokeWidth="2.4" opacity="0.7" />
    </>
  ),
  8: (
    <>
      <path d="M0 64V60Q4 57 8 60T16 60T24 60T32 60T40 60T48 60T56 60T64 60V64Z" fill="oklch(82% 0.06 220)" />
    </>
  ),
};

/** Les accessoires et décors, par famille puis par numéro (2, 3, 4, 6, 7, 8). */
export const DETAILS: Record<FamilleDessin, Record<number, ReactElement>> = {
  vivant: VIVANT,
  plante: PLANTE,
  abstrait: ABSTRAIT,
};

/** Détails posés sur la tige d'une plante : ils bougent avec elle (maquette l. 1338, le ruban). */
export const SUR_TIGE: Record<FamilleDessin, readonly number[]> = {
  vivant: [],
  plante: [2],
  abstrait: [],
};

/** Pastilles des deux couleurs de chaque famille : à changer en même temps que les classes `teinte*` du CSS. */
export const PASTILLES: Record<FamilleDessin, Record<1 | 5, ReactElement>> = {
  vivant: {
    1: (
      <>
        <circle cx="32" cy="32" r="28" fill="oklch(74% 0.07 55)" /><path d="M32 4A28 28 0 0 1 32 60Z" fill="oklch(56% 0.08 45)" />
      </>
    ),
    5: (
      <>
        <circle cx="32" cy="32" r="28" fill="oklch(79% 0.06 215)" /><path d="M32 4A28 28 0 0 1 32 60Z" fill="oklch(60% 0.08 225)" />
      </>
    ),
  },
  plante: {
    1: (
      <>
        <circle cx="32" cy="32" r="28" fill="oklch(78% 0.12 85)" /><path d="M32 4A28 28 0 0 1 32 60Z" fill="oklch(66% 0.16 30)" />
      </>
    ),
    5: (
      <>
        <circle cx="32" cy="32" r="28" fill="oklch(74% 0.08 175)" /><path d="M32 4A28 28 0 0 1 32 60Z" fill="oklch(70% 0.12 330)" />
      </>
    ),
  },
  abstrait: {
    1: (
      <>
        <circle cx="32" cy="32" r="28" fill="oklch(80% 0.09 320)" /><path d="M32 4A28 28 0 0 1 32 60Z" fill="oklch(62% 0.12 290)" />
      </>
    ),
    5: (
      <>
        <circle cx="32" cy="32" r="28" fill="oklch(86% 0.1 95)" /><path d="M32 4A28 28 0 0 1 32 60Z" fill="oklch(70% 0.13 35)" />
      </>
    ),
  },
};
