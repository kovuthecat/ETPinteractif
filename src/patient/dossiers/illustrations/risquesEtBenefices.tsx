import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';

/**
 * Illustrations du dossier 3, « Ce que l'arrêt répare » (plan P11, S13). Une par écran codé, d'après
 * l'« idée d'illustration » du doc (`docs/patient/L4-apprendre.md`, §D), dans le style des dossiers 1
 * et 2 : aplats doux, quelques formes, un mouvement qui montre l'idée.
 *
 * Le dossier qui peut faire fuir : **rien d'alarmant**. Aucun organe malade, aucune tête de mort,
 * aucun rouge d'alerte (le cœur est d'un corail doux, `--ill-coeur`) ; un voile gris passe, et
 * l'image fixe est toujours celle d'après — les organes en couleur, la tirelire qui se remplit, l'air
 * clair, les repères allumés. Les bénéfices se montrent au moins autant que les risques : seul D1
 * fait passer le gris, et il le retire aussitôt. Aucun chiffre, aucune date, aucune heure.
 *
 * D7 reprend le dessin de A7 (« le chemin à deux rampes du dossier 1, en écho », doc) : le dossier
 * cite `psd-a7`, il n'y a rien à redessiner ici.
 *
 * Boîte commune : 320 × 196. La base de chaque élément est son état final (l'image fixe, sous
 * « réduire les animations ») ; les mouvements sont dans `illustrations.module.css`, sous `.anime`.
 */

const VUE = '0 0 320 196';

// --- D5 : un chemin dont les repères s'allument l'un après l'autre, sans heure ni date ----------------

/** Point du chemin (courbe de Bézier cubique) au paramètre `t` ∈ [0, 1]. */
function pointChemin(t: number): { x: number; y: number } {
  const p = [
    { x: 16, y: 160 },
    { x: 120, y: 160 },
    { x: 200, y: 52 },
    { x: 304, y: 52 },
  ];
  const u = 1 - t;
  const b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return {
    x: b.reduce((s, c, i) => s + c * p[i].x, 0),
    y: b.reduce((s, c, i) => s + c * p[i].y, 0),
  };
}

const REPERES = [0.08, 0.3, 0.5, 0.7, 0.92].map(pointChemin);

function D5() {
  const allumages = [styles.rebD5R1, styles.rebD5R2, styles.rebD5R3, styles.rebD5R4, styles.rebD5R5];
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un chemin dont les repères s'allument l'un après l'autre, sans heure ni date écrite."
    >
      <path className={styles.tSentier} d="M16 160 C120 160 200 52 304 52" />
      {REPERES.map(({ x, y }, i) => (
        <g key={i}>
          <circle className={styles.cOr} cx={x.toFixed(1)} cy={y.toFixed(1)} r="11" />
          <circle className={`${styles.cGris} ${allumages[i]}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r="11" />
        </g>
      ))}
    </svg>
  );
}

// --- Vignette de la tuile : un cœur (piste de la maquette, planche 5) --------------------------------

function Vignette() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect className={styles.vignetteFondVert} width="48" height="48" rx="12" />
      <path className={styles.cCoeur} d="M24 36 C14 29 11 22 16 18 C20 15 24 18 24 21 C24 18 28 15 32 18 C37 22 34 29 24 36 Z" />
    </svg>
  );
}

export const ILLUSTRATIONS_RISQUES_ET_BENEFICES: Readonly<Record<IdIllustration, () => ReactElement>> = {
  'reb-d5': D5,
  'reb-vignette': Vignette,
};
