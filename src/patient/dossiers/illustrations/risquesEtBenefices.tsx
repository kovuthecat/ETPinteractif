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

/** Un cœur, centré en (x, y), de demi-largeur `t` (même tracé que le dossier 2). */
function cheminCoeur(x: number, y: number, t: number): string {
  const k = t / 31;
  const p = (dx: number, dy: number) => `${(x + dx * k).toFixed(1)} ${(y + dy * k).toFixed(1)}`;
  return `M${p(0, 37)} C${p(-42, 7)} ${p(-52, -23)} ${p(-31, -38)} C${p(-14, -49)} ${p(0, -36)} ${p(0, -25)} C${p(0, -36)} ${p(14, -49)} ${p(31, -38)} C${p(52, -23)} ${p(42, 7)} ${p(0, 37)} Z`;
}

const COEUR = cheminCoeur(166, 116, 12);
const VAISSEAUX = 'M160 130 V172 M160 148 L142 174 M160 148 L178 174';

/**
 * Une silhouette, ses poumons, son cœur et ses vaisseaux, en couleur. Par-dessus chaque organe, un
 * voile gris, invisible sur l'image fixe, que le dessin de l'écran fait passer (classes `voiles`).
 *
 * Reprise P12/S15 (remarque de Thibault sur D1 et D3 : « silhouette du corps à refaire ») : le dôme
 * d'avant, qui se lisait comme une cloche, devient un buste — une tête, un cou, des épaules, deux bras
 * le long du corps, séparés du torse par une ligne de la couleur du fond ; la trachée relie les
 * poumons au cou. Les organes, leurs places et les voiles ne changent pas.
 */
function Silhouette({ voiles }: { voiles: { coeur?: string; poumons?: string; vaisseaux?: string } }) {
  return (
    <g>
      <circle className={styles.cCorps} cx="160" cy="24" r="17" />
      <rect className={styles.cCorps} x="151" y="36" width="18" height="24" rx="6" />
      <path className={styles.cCorps} d="M96 196 V92 C96 70 116 58 144 56 H176 C204 58 224 70 224 92 V196 Z" />
      <path className={styles.tSeparation} d="M118 100 V196 M202 100 V196" />
      <path className={styles.tTrachee} d="M160 52 V70 M160 70 L150 78 M160 70 L170 78" />
      {/* organes en couleur */}
      <ellipse className={styles.cRose} cx="142" cy="102" rx="15" ry="27" />
      <ellipse className={styles.cRose} cx="178" cy="102" rx="15" ry="27" />
      <path className={styles.tVaisseau} d={VAISSEAUX} />
      <path className={styles.cCoeur} d={COEUR} />
      {/* voiles gris */}
      {voiles.poumons !== undefined && (
        <g className={`${styles.cVoileGris} ${voiles.poumons}`}>
          <ellipse cx="142" cy="102" rx="15" ry="27" />
          <ellipse cx="178" cy="102" rx="15" ry="27" />
        </g>
      )}
      {voiles.vaisseaux !== undefined && <path className={`${styles.tVaisseauVoile} ${voiles.vaisseaux}`} d={VAISSEAUX} />}
      {voiles.coeur !== undefined && <path className={`${styles.cVoileGris} ${voiles.coeur}`} d={COEUR} />}
    </g>
  );
}

// --- D1 : le cœur, les vaisseaux et les poumons se voilent de gris l'un après l'autre ; la couleur revient, organe par organe

function D1() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une silhouette : son cœur, ses vaisseaux et ses poumons se voilent de gris l'un après l'autre ; puis la couleur revient doucement, organe par organe."
    >
      <Silhouette voiles={{ coeur: styles.rebD1Coeur, vaisseaux: styles.rebD1Vaisseaux, poumons: styles.rebD1Poumons }} />
    </svg>
  );
}

// --- D3 : le cœur reprend ses couleurs le premier, puis les poumons, plus lentement -------------------

function D3() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une silhouette : son cœur reprend ses couleurs le premier, puis ses poumons, plus lentement."
    >
      <Silhouette voiles={{ coeur: styles.rebD3Coeur, poumons: styles.rebD3Poumons }} />
    </svg>
  );
}

// --- D4 : une respiration qui s'élargit, une pièce qui tombe dans une tirelire, une pièce où l'air s'éclaircit

const BRUME: Array<[number, number, number]> = [
  [246, 132, 6],
  [262, 150, 7],
  [282, 136, 6],
  [292, 158, 5],
  [252, 164, 5],
];

function D4() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Trois images : une respiration qui s'élargit ; une pièce qui tombe dans une tirelire ; une pièce de maison où l'air s'éclaircit."
    >
      {/* le souffle */}
      <g className={styles.rebD4Souffle}>
        <path className={styles.tTrachee} d="M56 58 V80 M56 80 L46 88 M56 80 L66 88" />
        <ellipse className={styles.cRose} cx="40" cy="108" rx="15" ry="27" />
        <ellipse className={styles.cRose} cx="72" cy="108" rx="15" ry="27" />
      </g>
      {/* la tirelire : la pièce passe derrière le corps, sa moitié haute dépasse de la fente */}
      <circle className={`${styles.cOr} ${styles.rebD4Piece}`} cx="160" cy="80" r="10" />
      <ellipse className={styles.cTirelire} cx="160" cy="114" rx="40" ry="30" />
      <ellipse className={styles.cTirelireFonce} cx="200" cy="110" rx="8" ry="10" />
      <path className={styles.cTirelireFonce} d="M132 90 L138 76 L148 88 Z" />
      <rect className={styles.cTirelireFonce} x="136" y="138" width="10" height="14" rx="3" />
      <rect className={styles.cTirelireFonce} x="172" y="138" width="10" height="14" rx="3" />
      <rect className={styles.cEncre} x="149" y="84" width="22" height="4" rx="2" />
      {/* la maison : l'air s'éclaircit */}
      <path className={styles.cSol} d="M232 110 L268 80 L304 110 V176 H232 Z" />
      <rect className={styles.cEau} x="248" y="120" width="22" height="20" rx="3" />
      <g className={`${styles.cGris} ${styles.rebD4Air}`}>
        {BRUME.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>
    </svg>
  );
}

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
  'reb-d1': D1,
  'reb-d3': D3,
  'reb-d4': D4,
  'reb-d5': D5,
  'reb-vignette': Vignette,
};
