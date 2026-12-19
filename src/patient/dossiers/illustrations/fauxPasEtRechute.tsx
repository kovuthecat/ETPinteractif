import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';
import { Cigarette, Eclat } from './pourquoiSiDur';

/**
 * Illustrations du dossier 4, « Un écart, et après ? » (plan P11, S14). Une par écran, d'après
 * l'« idée d'illustration » du doc (`docs/patient/L4-apprendre.md`, §F), dans le style des dossiers
 * précédents : aplats doux, quelques formes, un mouvement qui montre l'idée.
 *
 * Le dossier qu'on ouvre après avoir fumé : il dit qu'une cigarette n'efface pas le chemin fait, et
 * les dessins le montrent. **Rien ne retombe** (règle de L3 : rien ne baisse jamais) : aucun compteur
 * qui revient à zéro, aucune barre qui se vide, aucune flèche qui redescend. Un pas gris est un pas
 * comme les autres, et la ligne continue après lui ; ce qui a été déposé (pas allumés, pierres dans
 * le sac) reste. Aucun rouge d'alerte, aucune croix posée sur la personne. Aucun chiffre, sauf le
 * 39 89 de F7, qui est celui du texte de l'écran ; un seul mot, « Patch », sous le patch de F4 (P12/S15).
 *
 * Boîte commune : 320 × 196. La base de chaque élément est son état final (l'image fixe, sous
 * « réduire les animations ») ; les mouvements sont dans `illustrations.module.css`, sous `.anime`.
 */

const VUE = '0 0 320 196';

// --- Au trait d'encre (P20/S5) : F1, F2 et F6 sont les schémas retouchés de
//     `design/maquettes/schemas-vecteurs/build.py` ; leur <svg> porte `styles.encre`.

/** Une empreinte de pas, orientée vers la droite, posée en (x, y) ; `cls` : sa teinte et son apparition. */
function Pas({ x, y, cls }: { x: number; y: number; cls: string }) {
  return (
    <g className={cls} transform={`translate(${x} ${y})`}>
      <ellipse cx="5" cy="0" rx="9.5" ry="7" />
      <ellipse cx="-10" cy="0" rx="5.5" ry="5.5" />
    </g>
  );
}

// --- F1 : une ligne de pas réguliers ; l'un est gris ; la ligne continue après lui ----------------------
//
// Au trait d'encre : de vraies empreintes de pas sur un sentier, au lieu d'ovales posés sur une barre.

const PAS_F1 = [40, 78, 116, 154, 192, 230, 268].map((x, i) => ({ x, y: i % 2 === 0 ? 95 : 108, gris: i === 3 }));

function F1() {
  const apparitions = [
    styles.fprApp1,
    styles.fprApp2,
    styles.fprApp3,
    styles.fprApp4,
    styles.fprApp5,
    styles.fprApp6,
    styles.fprApp6,
  ];
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Une ligne de pas réguliers qui apparaissent l'un après l'autre ; l'un d'eux est gris, et la ligne continue après lui."
    >
      <path
        className={styles.cChemin}
        d="M26 86 C110 80 210 92 294 84 C312 84 312 116 294 116 C210 124 110 112 26 118 C8 118 8 86 26 86 Z"
      />
      {PAS_F1.map(({ x, y, gris }, i) => (
        <Pas key={x} x={x} y={y} cls={`${gris ? styles.cGris : styles.cVert} ${apparitions[i]}`} />
      ))}
    </svg>
  );
}

// --- F2 : deux plateaux côte à côte, sans balance : les pas déjà faits restent allumés ; une cigarette seule, barrée d'un trait fin
//
// Au trait d'encre : les empreintes de F1, la cigarette grise et barrée. Les pas paraissent du bas vers
// le haut ; les deux derniers, côte à côte, ensemble.

const PAS_F2: Array<{ x: number; y: number; app: string }> = [
  { x: 58, y: 74, app: styles.fprApp4 },
  { x: 104, y: 68, app: styles.fprApp4 },
  { x: 76, y: 104, app: styles.fprApp3 },
  { x: 54, y: 134, app: styles.fprApp1 },
  { x: 108, y: 126, app: styles.fprApp2 },
];

function F2() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Deux plateaux côte à côte, sans balance entre eux : à gauche, les pas déjà faits restent allumés ; à droite, une cigarette seule, barrée d'un trait fin."
    >
      <rect className={styles.cGrisClair} x="24" y="40" width="124" height="118" rx="16" />
      <rect className={styles.cGrisClair} x="172" y="40" width="124" height="118" rx="16" />
      {PAS_F2.map(({ x, y, app }) => (
        <Pas key={`${x}-${y}`} x={x} y={y} cls={`${styles.cVert} ${app}`} />
      ))}
      <g className={styles.fprApp5}>
        <Cigarette x={196} y={94} l={76} h={11} barree clsBarre={styles.fprApp6} />
      </g>
    </svg>
  );
}

// --- F6 : plusieurs petits chemins côte à côte, de même longueur ; chacun dépose une pierre claire dans un même sac

// Reprise P12/S15 (remarque de Thibault : « les chemins ressemblent à des cigarettes ; les pierres dans
// un sac pas claires ») : chaque chemin est une sente qui ondule, marquée de pas (ceux de F1), et non
// plus une barre claire ; les pierres sont des galets gris ; le sac est un sac ouvert, son col noué
// d'un lien, et les galets s'y posent par un bond, puis dépassent de son ouverture (le bord avant du
// sac passe devant eux). Les trois sentes ont toujours la même forme et la même longueur.
//
// Au trait d'encre (P20/S5) : trois sentiers de chemin, marqués de trois pas chacun ; un sac de toile,
// son ouverture, ses galets et sa corde au trait ; trois traits verts au-dessus du sac. Trois galets
// arrivent chacun du bout de son sentier (x = 172) ; le quatrième est déjà dans le sac.

const SENTES_F6 = [48, 98, 148];

/** Un sentier de même forme et de même longueur, centré sur la hauteur `y`. */
function cheminSente(y: number): string {
  return `M32 ${y - 12} C80 ${y - 17} 130 ${y - 6} 172 ${y - 12} C186 ${y - 12} 186 ${y + 12} 172 ${y + 12} C130 ${y + 17} 80 ${y + 6} 32 ${y + 12} C18 ${y + 12} 18 ${y - 12} 32 ${y - 12} Z`;
}

const GALETS_F6: Array<{ x: number; y: number; cls?: string }> = [
  { x: 232, y: 108 },
  { x: 250, y: 104, cls: styles.fprF6S1 },
  { x: 262, y: 110, cls: styles.fprF6S2 },
  { x: 244, y: 112, cls: styles.fprF6S3 },
];

function F6() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Trois petits sentiers côte à côte, de même longueur, marqués de pas ; au bout de chacun, un galet clair part d'un bond dans un même sac ouvert, où il rejoint les autres."
    >
      {SENTES_F6.map((y) => (
        <g key={y}>
          <path className={styles.cChemin} d={cheminSente(y)} />
          {[0, 1, 2].map((i) => (
            <Pas key={i} x={52 + i * 46} y={y + (i % 2 ? -3 : 3)} cls={styles.cVert} />
          ))}
        </g>
      ))}
      {/* le sac de toile, son ouverture, puis les galets posés dedans */}
      <path
        className={styles.cSac}
        d="M222 112 C206 130 208 176 240 182 C262 186 290 182 294 160 C298 136 282 116 268 112 Z"
      />
      <ellipse className={styles.cSacFonce} cx="245" cy="112" rx="26" ry="9" />
      {GALETS_F6.map(({ x, y, cls }) => (
        <ellipse key={x} className={`${styles.cGrisClair} ${cls ?? ''}`} cx={x} cy={y} rx="9" ry="6.5" />
      ))}
      {/* la corde */}
      <path fill="none" d="M270 120 C282 124 286 132 280 140" />
      <Eclat x={292} y={92} />
    </svg>
  );
}

// --- Vignette de la tuile : un escalier qu'on monte, une silhouette sur la dernière marche ----------------

function Vignette() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect className={styles.vignetteFondRose} width="48" height="48" rx="12" />
      <path className={styles.cVert} d="M10 38 V32 H17 V26 H24 V20 H31 V16 H38 V38 Z" />
      <circle className={styles.cEncre} cx="34.5" cy="10.5" r="3" />
    </svg>
  );
}

export const ILLUSTRATIONS_FAUX_PAS_ET_RECHUTE: Readonly<Record<IdIllustration, () => ReactElement>> = {
  'fpr-f1': F1,
  'fpr-f2': F2,
  'fpr-f6': F6,
  'fpr-vignette': Vignette,
};
