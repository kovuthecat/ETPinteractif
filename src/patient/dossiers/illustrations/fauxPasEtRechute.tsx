import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';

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
 * 39 89 de F7, qui est celui du texte de l'écran.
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

// --- F1 : une ligne de pas réguliers ; l'un est gris ; la ligne continue après lui ----------------------

const PAS_F1 = [0, 1, 2, 3, 4, 5, 6].map((i) => ({ x: 34 + i * 42, y: i % 2 === 0 ? 94 : 106, gris: i === 3 }));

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
      role="img"
      aria-label="Une ligne de pas réguliers qui apparaissent l'un après l'autre ; l'un d'eux est gris, et la ligne continue après lui."
    >
      <path className={styles.tSentier} d="M14 100 H306" />
      {PAS_F1.map(({ x, y, gris }, i) => (
        <ellipse key={x} className={`${gris ? styles.cGris : styles.cVert} ${apparitions[i]}`} cx={x} cy={y} rx="14" ry="9" />
      ))}
    </svg>
  );
}

// --- F2 : deux plateaux côte à côte, sans balance : les pas déjà faits restent allumés ; une cigarette seule, barrée d'un trait fin

const PAS_F2 = [
  { x: 52, y: 128 },
  { x: 92, y: 106 },
  { x: 62, y: 84 },
  { x: 108, y: 62 },
];

function F2() {
  const apparitions = [styles.fprApp1, styles.fprApp2, styles.fprApp3, styles.fprApp4];
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Deux plateaux côte à côte, sans balance entre eux : à gauche, les pas déjà faits restent allumés ; à droite, une cigarette seule, barrée d'un trait fin."
    >
      <rect className={styles.cSol} x="20" y="40" width="130" height="124" rx="16" />
      <rect className={styles.cSol} x="170" y="40" width="130" height="124" rx="16" />
      {PAS_F2.map(({ x, y }, i) => (
        <ellipse key={y} className={`${styles.cVert} ${apparitions[i]}`} cx={x} cy={y} rx="15" ry="9" />
      ))}
      <g className={styles.fprApp5}>
        <rect className={styles.cFond} x="196" y="94" width="78" height="14" rx="4" />
        <rect className={styles.cOr} x="196" y="94" width="22" height="14" rx="4" />
        <rect className={styles.cFlamme} x="270" y="94" width="7" height="14" rx="2.5" />
      </g>
      <path className={`${styles.tBarre} ${styles.fprApp6}`} d="M206 134 L270 68" />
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

function F4() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un patch reste en place sur un bras pendant qu'une petite flamme d'envie se calme ; une bulle de dialogue s'ouvre vers une croix de pharmacie."
    >
      <rect className={styles.cRose} x="20" y="104" width="136" height="42" rx="21" />
      <rect className={styles.cEau} x="68" y="108" width="34" height="34" rx="8" />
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

const CHEMINS_F6 = [46, 96, 146];
const PIERRES_F6 = [
  { x: 250, y: 98, cls: styles.fprF6S1 },
  { x: 268, y: 92, cls: styles.fprF6S2 },
  { x: 286, y: 100, cls: styles.fprF6S3 },
];

function F6() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Trois petits chemins côte à côte, de même longueur ; au bout de chacun, une pierre claire part rejoindre les autres dans un même sac."
    >
      {CHEMINS_F6.map((y) => (
        <path key={y} className={styles.tSentier} d={`M20 ${y} H170`} />
      ))}
      {PIERRES_F6.map(({ x, y, cls }) => (
        <circle key={x} className={`${styles.cOr} ${cls}`} cx={x} cy={y} r="8" />
      ))}
      <path
        className={styles.cTirelire}
        d="M240 104 C236 130 232 156 246 170 C262 180 282 180 296 170 C310 156 306 130 296 104 Q268 114 240 104 Z"
      />
      <path className={styles.tSillon} d="M242 105 Q268 115 294 105" />
    </svg>
  );
}

// --- F7 : un téléphone dont l'écran affiche 39 89 ; une main se tend depuis l'écran --------------------

function F7() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un téléphone dont l'écran affiche 39 89 ; une main se tend depuis l'écran, vers vous."
    >
      <rect className={styles.cEncre} x="104" y="16" width="92" height="164" rx="16" />
      <rect className={styles.cSol} x="112" y="30" width="76" height="136" rx="8" />
      <text className={styles.chiffre} x="150" y="76">
        39 89
      </text>
      <g className={styles.fprF7Main}>
        <rect className={styles.cRose} x="140" y="108" width="112" height="20" rx="10" />
        <ellipse className={styles.cRose} cx="262" cy="118" rx="18" ry="15" />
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
