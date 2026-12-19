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

/** Une silhouette debout : tête et corps, posée sur le point (x, y) = ses pieds. */
function Silhouette({ x, y, cls = styles.cEncre }: { x: number; y: number; cls?: string }) {
  return (
    <>
      <circle className={cls} cx={x} cy={y - 26} r="8" />
      <rect className={cls} x={x - 7} y={y - 18} width="14" height="18" rx="6" />
    </>
  );
}

// --- F0 : l'escalier du dossier 3, vu de loin, une porte au bout ; la silhouette le descend, marche par marche

function F0() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un escalier vu de loin, avec une porte tout au bout ; une silhouette descend les marches, une à une, vers la porte."
    >
      <path className={styles.cVert} d="M16 60 H72 V84 H128 V108 H184 V132 H304 V176 H16 Z" />
      <path className={styles.cBleu} d="M254 132 V104 a17 17 0 0 1 34 0 V132 Z" />
      <circle className={styles.cFond} cx="282" cy="118" r="2.5" />
      <g className={styles.fprF0Marcheur}>
        <Silhouette x={214} y={132} />
      </g>
    </svg>
  );
}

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

// --- F3 : une silhouette rate une marche, se rattrape, et continue de monter l'escalier ----------------

function F3() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une silhouette monte un escalier, rate une marche, se rattrape aussitôt et continue de monter."
    >
      <path className={styles.cVert} d="M16 150 H70 V128 H124 V106 H178 V84 H232 V62 H304 V196 H16 Z" />
      <g className={styles.fprF3Marcheur}>
        <Silhouette x={268} y={62} />
      </g>
    </svg>
  );
}

// --- F4 : un patch reste en place sur un bras, la flamme d'envie se calme ; une bulle s'ouvre vers une croix de pharmacie

// Reprise P12/S15 (remarque de Thibault : « le patch ressemble à un pansement ») : le patch n'est plus
// un petit carré au milieu d'une bande, mais un carré plein, posé de biais, un coin décollé (le dos,
// plus clair), et nommé dessous du mot « Patch » — le mot que les dessins du dossier 2 emploient déjà.

function F4() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un patch, collé de biais sur un bras, reste en place pendant qu'une petite flamme d'envie se calme ; une bulle de dialogue s'ouvre vers une croix de pharmacie."
    >
      <rect className={styles.cRose} x="16" y="100" width="140" height="50" rx="25" />
      <g transform="rotate(-8 80 125)">
        <path className={styles.cEau} d="M67 106 H88 L99 117 V138 a6 6 0 0 1 -6 6 H67 a6 6 0 0 1 -6 -6 V112 a6 6 0 0 1 6 -6 Z" />
        <path className={styles.cSol} d="M88 106 L99 117 H92 a4 4 0 0 1 -4 -4 Z" />
      </g>
      <text className={styles.mot} x="62" y="170">
        Patch
      </text>
      {/* Sur l'image fixe, la flamme est petite et calme (jamais absente : le patch diminue l'envie, il ne la supprime pas). */}
      <g transform="translate(112 102) scale(0.6)">
        <g className={styles.fprF4Flamme}>
          <path className={styles.cFlamme} d="M0 -22 C6 -14 12 -8 12 0 A12 12 0 0 1 -12 0 C-12 -8 -5 -13 0 -22 Z" />
          <path className={styles.cFlammeInt} d="M0 -8 C3 -4 5 -2 5 1 A5 5 0 0 1 -5 1 C-5 -2 -2 -4 0 -8 Z" />
        </g>
      </g>
      <g className={styles.fprF4Bulle}>
        <path className={styles.cSol} d="M176 36 H296 a12 12 0 0 1 12 12 V108 a12 12 0 0 1 -12 12 H214 L188 148 L190 120 H176 a12 12 0 0 1 -12 -12 V48 a12 12 0 0 1 12 -12 Z" />
        <rect className={styles.cVertFonce} x="228" y="54" width="16" height="48" rx="3" />
        <rect className={styles.cVertFonce} x="212" y="70" width="48" height="16" rx="3" />
      </g>
    </svg>
  );
}

// --- F5 : une loupe passe sur une petite scène (une tasse, des amis, une heure tardive), puis une carte « si… alors… » se pose

function F5() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une loupe passe sur une petite scène : une tasse, deux amis, une horloge qui indique une heure tardive ; puis une carte se pose à côté, deux lignes reliées par une flèche : si, alors."
    >
      {/* la scène */}
      <rect className={styles.cCig} x="28" y="116" width="30" height="26" rx="5" />
      <path className={styles.tAnse} d="M58 122 h4 a6 6 0 0 1 0 12 h-4" />
      <Silhouette x={104} y={142} />
      <Silhouette x={132} y={142} cls={styles.cBleu} />
      <circle className={styles.cSol} cx="186" cy="112" r="20" />
      <path className={styles.tAiguille} d="M186 112 V98 M186 112 L196 118" />
      <rect className={styles.cSol} x="20" y="142" width="190" height="3" rx="1.5" />
      {/* la loupe */}
      <g className={styles.fprF5Loupe}>
        <circle className={styles.tLoupe} cx="186" cy="112" r="28" />
        <path className={styles.tLoupe} d="M206 132 L224 150" />
      </g>
      {/* la carte « si… alors… » : deux lignes, une flèche entre elles */}
      <g className={styles.fprF5Carte}>
        <rect className={styles.cSol} x="238" y="48" width="70" height="78" rx="10" />
        <rect className={styles.cBleu} x="250" y="60" width="38" height="8" rx="4" />
        <path className={styles.tFlecheCarte} d="M269 76 V96 M262 90 L269 97 L276 90" />
        <rect className={styles.cOr} x="250" y="104" width="46" height="8" rx="4" />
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

// --- F7 : un téléphone dont l'écran affiche 39 89 ; une main se tend depuis l'écran --------------------
//
// Reprise P12/S15 (remarque de Thibault : « la main pas comprise ») : la barre terminée d'une ellipse
// devient une main ouverte, tendue comme pour aider à se relever — une manche qui sort de l'écran,
// un poignet, la paume, quatre doigts serrés et le pouce levé. Elle glisse hors de l'écran au lieu de
// s'étirer (un étirement déformait la main).

const DOIGTS_F7: Array<[number, number]> = [
  [106, 26],
  [113.5, 29],
  [121, 27],
  [128.5, 22],
];

function F7() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un téléphone dont l'écran affiche 39 89 ; une main ouverte sort de l'écran et se tend vers vous."
    >
      <rect className={styles.cEncre} x="104" y="16" width="92" height="164" rx="16" />
      <rect className={styles.cSol} x="112" y="30" width="76" height="136" rx="8" />
      <text className={styles.chiffre} x="150" y="76">
        39 89
      </text>
      <g className={styles.fprF7Main}>
        {/* la manche, depuis l'écran, et son poignet */}
        <rect className={styles.cBleu} x="150" y="104" width="72" height="32" rx="10" />
        <rect className={styles.cBleuFonce} x="214" y="102" width="10" height="36" rx="4" />
        {/* le pouce, levé, puis la paume et les doigts serrés */}
        <rect className={styles.cRose} x="232" y="82" width="11" height="30" rx="5.5" transform="rotate(28 237.5 108)" />
        <rect className={styles.cRose} x="222" y="104" width="30" height="32" rx="10" />
        {DOIGTS_F7.map(([y, longueur]) => (
          <rect key={y} className={styles.cRose} x="240" y={y} width={longueur + 10} height="6.5" rx="3.25" />
        ))}
      </g>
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
  'fpr-f0': F0,
  'fpr-f1': F1,
  'fpr-f2': F2,
  'fpr-f3': F3,
  'fpr-f4': F4,
  'fpr-f5': F5,
  'fpr-f6': F6,
  'fpr-f7': F7,
  'fpr-vignette': Vignette,
};
