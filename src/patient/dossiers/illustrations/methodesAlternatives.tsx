import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';

/**
 * Illustrations du dossier 7, « Hypnose, acupuncture et autres » (plan P12, S17). Une par écran,
 * d'après l'« idée de l'illustration » du doc (`docs/patient/L4-apprendre-suite.md`, §C), dans le style
 * des dossiers précédents : aplats doux, quelques formes, un mouvement lent qui montre l'idée.
 *
 * Ce que les dessins ne montrent jamais : une cigarette, un paquet, une marque, un corps malade, un
 * mot, un chiffre (le 39 89 de C7 est le seul, celui du texte de l'écran) ; une aiguille plantée dans
 * un corps (l'acupuncture se dit par l'oreille et ses points, jamais par une piqûre) ; une promesse
 * (l'étiquette de C6 est vierge, elle tombe) ; un point d'interrogation écrit en lettre (il est tracé).
 *
 * Défauts relevés par Thibault sur les dessins des premiers dossiers (`docs/patient/BRIEF.md`,
 * « Animations à reprendre »), évités ici : aucune forme longue et claire qui ressemble à une
 * cigarette (l'aiguille de C1 est un trait fin et sombre, de la taille d'un doigt, jamais un cylindre
 * clair) ; aucun objet abstrait qui se ferme ou se range sans qu'on comprenne pourquoi (C4 montre
 * l'enfant sous l'étagère haute ; la fermeture est la croix de pharmacie qui s'allume) ; une icône de
 * moins plutôt qu'une icône obscure.
 *
 * Boîte commune : 320 × 196. La base de chaque élément est son état final (l'image fixe, sous
 * « réduire les animations ») ; les mouvements sont dans `illustrations.module.css`, sous `.anime`,
 * préfixe `alt`.
 */

const VUE = '0 0 320 196';

/** Une aiguille fine, une goutte, une spirale : les trois petits objets du dossier, centrés sur (0, 0). */
function Aiguille() {
  return (
    <g>
      <path className={styles.altFin} d="M-11 12 L11 -12" />
      <circle className={styles.cOr} cx="12" cy="-13" r="3.6" />
    </g>
  );
}
function Goutte() {
  return <path className={styles.cVert} d="M0 -15 C8 -3 12 3 12 8 A12 12 0 0 1 -12 8 C-12 3 -8 -3 0 -15 Z" />;
}
function Spirale() {
  return <path className={styles.altSpirale} d="M0 0 a2 2 0 0 1 4 0 a5 5 0 0 1 -10 0 a8 8 0 0 1 16 0 a11 11 0 0 1 -22 0" />;
}

/** Un point d'interrogation tracé, centré sur (x, y), à l'échelle `echelle`. */
function Interrogation({ x, y, echelle = 1, cls = '' }: { x: number; y: number; echelle?: number; cls?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${echelle})`}>
      <g className={cls}>
        <path className={styles.altInterro} d="M-6 -8 a6 6 0 1 1 9 5 c-3 2 -3 4 -3 7" />
        <circle className={styles.cEncre} cx="0" cy="12" r="2.2" />
      </g>
    </g>
  );
}

// --- C2 : un pendule oscille lentement, puis ralentit et s'arrête au-dessus d'un point d'interrogation

function C2() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un pendule oscille lentement, de plus en plus doucement, puis s'arrête à la verticale au-dessus d'un point d'interrogation."
    >
      <rect className={styles.cSol} x="104" y="22" width="112" height="8" rx="4" />
      <g className={styles.altC2Pendule}>
        <path className={styles.altFin} d="M160 30 V112" />
        <circle className={styles.cOr} cx="160" cy="126" r="15" />
        <circle className={styles.cFond} cx="155" cy="121" r="4" opacity="0.7" />
      </g>
      <Interrogation x={160} y={166} echelle={1.5} cls={styles.altC2Q} />
    </svg>
  );
}

// --- Vignette de la tuile : trois petits objets (une aiguille fine, une goutte, une spirale) devant une
//     loupe (fixe, comme toute vignette : la loupe ne passe pas hors d'un écran de dossier).

function Vignette() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect className={styles.altVignetteFond} width="48" height="48" rx="12" />
      <g transform="translate(12 30) scale(0.7)">
        <Aiguille />
      </g>
      <g transform="translate(24 31) scale(0.7)">
        <Goutte />
      </g>
      <g transform="translate(36 30) scale(0.6)">
        <Spirale />
      </g>
      <circle className={styles.altVignetteLoupe} cx="24" cy="21" r="10" />
      <path className={styles.altVignetteLoupe} d="M31 28 L37 34" />
    </svg>
  );
}

export const ILLUSTRATIONS_METHODES_ALTERNATIVES: Readonly<Record<IdIllustration, () => ReactElement>> = {
  'alt-m2': C2,
  'alt-vignette': Vignette,
};
