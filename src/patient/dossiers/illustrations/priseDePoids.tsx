import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';
import { Cigarette, Sol } from './pourquoiSiDur';

/**
 * Illustrations du dossier 5, « Et le poids ? » (plan P12, S16). Une par écran, d'après
 * l'« idée de l'illustration » du doc (`docs/patient/L4-apprendre-suite.md`, §A), dans le style des
 * quatre premiers dossiers : aplats doux, quelques formes, un mouvement lent qui montre l'idée.
 *
 * Ce que les dessins ne montrent jamais : une balance de salle de bains, un mètre ruban, un chiffre
 * de kilos ou une graduation (ils fixent l'attention sur le chiffre) ; un corps gros ou maigre ; une
 * cigarette valorisée (la seule, en A5, est grise et barrée), un paquet, une marque. Aucun chiffre
 * sauf le 39 89 de A8, qui est celui du texte de l'écran ; un seul mot, « Patch », sous le patch de
 * A4 (comme en F4, reprise P12/S15 : « le patch ressemble à un pansement »).
 *
 * Défauts relevés par Thibault sur les dessins des quatre premiers dossiers (`docs/patient/BRIEF.md`,
 * « Animations à reprendre »), évités ici : aucune forme longue et claire qui ressemble à une
 * cigarette (ni jauge, ni chemin en barre : le chemin de A0 ondule, celui de A6 est le sentier des
 * pas) ; une main dessinée en entier (manche, poignet, paume, doigts, pouce), jamais une barre
 * terminée d'une ellipse ; aucun objet abstrait qui se ferme ou se range sans qu'on comprenne
 * pourquoi ; une icône de moins plutôt qu'une icône obscure.
 *
 * Boîte commune : 320 × 196. La base de chaque élément est son état final (l'image fixe, sous
 * « réduire les animations ») ; les mouvements sont dans `illustrations.module.css`, sous `.anime`,
 * préfixe `pdp`.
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

/** Une flamme d'envie, pointe en haut, posée sur son point (0, 0). */
const FLAMME = 'M0 -22 C6 -14 12 -8 12 0 A12 12 0 0 1 -12 0 C-12 -8 -5 -13 0 -22 Z';
/** Son cœur clair. */
const FLAMME_INT = 'M0 -8 C3 -4 5 -2 5 1 A5 5 0 0 1 -5 1 C-5 -2 -2 -4 0 -8 Z';

// --- A0 : un chemin qui ondule vers une porte lointaine (l'arrêt complet), l'assiette et la chaussure
//     posées près d'elle ; la silhouette avance, et s'arrête à mi-route.

function P0() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un chemin mène au loin vers une porte, près de laquelle sont posées une assiette et une chaussure de marche ; une silhouette avance sur le chemin et s'arrête à mi-route."
    >
      <path className={styles.tSente} d="M18 168 C90 168 110 120 170 116 C220 112 240 96 266 94" />
      {/* la porte, au bout */}
      <path className={styles.cBleu} d="M270 96 V62 a16 16 0 0 1 32 0 V96 Z" />
      <circle className={styles.cFond} cx="295" cy="80" r="2.5" />
      {/* l'assiette et la chaussure, petites, près de la porte */}
      <circle className={styles.cSol} cx="246" cy="74" r="10" />
      <circle className={styles.cFond} cx="246" cy="74" r="6" />
      <path className={styles.cVertFonce} d="M236 92 V84 q0 -2 2 -2 h4 q1 3 3 4 l4 1 q2 1 2 3 V92 Z" />
      <g className={styles.pdpP0Marcheur}>
        <Silhouette x={131} y={124} />
      </g>
    </svg>
  );
}

// --- A1 : une rangée de silhouettes, chacune avec sa flèche — un peu, beaucoup, ou qui redescend ;
//     aucune n'est pareille. Une flèche sur six descend, une seule monte haut.
//
// Au trait d'encre (P20/S5) : six personnes différentes (cheveux, peau, haut), toutes de même carrure —
// jamais un corps gros ou maigre ; toutes les flèches ont la même couleur (celle qui descend n'est pas
// « mieux »). Une flèche est positive si elle monte, négative si elle descend.

const PERSONNES_P1: Array<{ x: number; haut: string; peau: string; cheveux: string; fleche: number; cls: string }> = [
  { x: 45, haut: styles.cVertClair, peau: styles.pdpPeau1, cheveux: styles.pdpCheveux1, fleche: 26, cls: styles.pdpP1F1 },
  { x: 91, haut: styles.cEau, peau: styles.pdpPeau2, cheveux: styles.pdpCheveux2, fleche: 42, cls: styles.pdpP1F2 },
  { x: 137, haut: styles.cAmbreClair, peau: styles.pdpPeau3, cheveux: styles.pdpCheveux3, fleche: -26, cls: styles.pdpP1F3 },
  { x: 183, haut: styles.cCorailClair, peau: styles.pdpPeau4, cheveux: styles.pdpCheveux4, fleche: 18, cls: styles.pdpP1F4 },
  { x: 229, haut: styles.cGrisClair, peau: styles.pdpPeau5, cheveux: styles.pdpCheveux5, fleche: 62, cls: styles.pdpP1F5 },
  { x: 275, haut: styles.cVertClair, peau: styles.pdpPeau6, cheveux: styles.pdpCheveux6, fleche: 32, cls: styles.pdpP1F6 },
];

/** Pied des flèches (au-dessus des têtes). */
const PIED_P1 = 126;

function P1() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Une rangée de six silhouettes ; au-dessus de chacune, une flèche : la plupart montent un peu, une monte beaucoup, une redescend. Aucune n'est pareille."
    >
      <Sol y={176} x0={14} x1={306} />
      {PERSONNES_P1.map(({ x, haut, peau, cheveux, fleche, cls }) => {
        const monte = fleche > 0;
        // La flèche va de y1 à sa pointe ; une qui monte part du pied, une qui descend y arrive.
        const y1 = monte ? PIED_P1 : PIED_P1 + fleche;
        const pointe = monte ? PIED_P1 - fleche : PIED_P1;
        const d = monte ? -1 : 1;
        return (
          <g key={x}>
            <path className={haut} d={`M${x - 18} 176 C${x - 18} 156 ${x + 18} 156 ${x + 18} 176 Z`} />
            <circle className={peau} cx={x} cy="146" r="11" />
            <path className={cheveux} d={`M${x - 11} 145 C${x - 12} 132 ${x + 12} 130 ${x + 11} 145 C${x + 6} 139 ${x - 4} 138 ${x - 11} 145 Z`} />
            <path
              className={`${styles.pdpFleche} ${monte ? styles.pdpP1Monte : styles.pdpP1Descend} ${cls}`}
              d={`M${x} ${y1} L${x} ${pointe} M${x - 7} ${pointe - 7 * d} L${x} ${pointe} L${x + 7} ${pointe - 7 * d}`}
            />
          </g>
        );
      })}
    </svg>
  );
}

// --- A2 : une courbe qui monte au début puis s'adoucit en pente presque plate ; aucune graduation --

function P2() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une courbe qui monte vite au début, puis s'adoucit en une pente presque plate ; aucune graduation sous elle."
    >
      <path className={styles.cEau} d="M24 170 C60 170 72 82 130 68 C180 57 240 55 296 53 V170 Z" />
      <path className={styles.pdpCourbe} d="M24 170 C60 170 72 82 130 68 C180 57 240 55 296 53" />
      <rect className={styles.cSol} x="20" y="170" width="280" height="4" rx="2" />
      {/* le rideau qui découvre la courbe de gauche à droite, rangé hors du cadre sur l'image fixe */}
      <rect className={styles.voile} x="20" y="40" width="284" height="130" />
    </svg>
  );
}

// --- A3 : une main se tend vers un bol de grignotage ; le bol s'efface, un verre d'eau prend sa place

const DOIGTS_P3: Array<[number, number]> = [
  [96, 22],
  [103.5, 26],
  [111, 25],
  [118.5, 20],
];

function P3() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une main ouverte se tend vers un bol de grignotage posé sur une table ; le bol s'efface et laisse la place à un verre d'eau."
    >
      <rect className={styles.cSol} x="150" y="150" width="156" height="5" rx="2.5" />
      {/* le bol de grignotage : là pendant le mouvement, effacé sur l'image fixe */}
      <g className={styles.pdpP3Bol}>
        <circle className={styles.cOr} cx="214" cy="124" r="7" />
        <circle className={styles.cOr} cx="230" cy="121" r="7" />
        <circle className={styles.cOr} cx="246" cy="124" r="7" />
        <path className={styles.cCig} d="M196 128 H264 A34 22 0 0 1 196 128 Z" />
      </g>
      {/* le verre d'eau */}
      <g className={styles.pdpP3Verre}>
        <path className={styles.cSol} d="M210 86 H250 L244 150 H216 Z" />
        <path className={styles.cEau} d="M214 102 H246 L241 146 H219 Z" />
      </g>
      {/* la main : la manche, le poignet, le pouce levé, la paume et les doigts serrés */}
      <g className={styles.pdpP3Main}>
        <rect className={styles.cBleu} x="14" y="100" width="78" height="32" rx="10" />
        <rect className={styles.cBleuFonce} x="84" y="98" width="10" height="36" rx="4" />
        <rect className={styles.cRose} x="104" y="76" width="11" height="30" rx="5.5" transform="rotate(28 109.5 102)" />
        <rect className={styles.cRose} x="92" y="100" width="30" height="32" rx="10" />
        {DOIGTS_P3.map(([y, longueur]) => (
          <rect key={y} className={styles.cRose} x="110" y={y + 4} width={longueur + 10} height="6.5" rx="3.25" />
        ))}
      </g>
    </svg>
  );
}

// --- A4 : un patch se pose sur un bras ; la bulle de la faim (une assiette, une fourchette) rapetisse
//     sans disparaître (les substituts retardent un peu la prise de poids, ils ne l'empêchent pas).

function P4() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un patch se pose de biais sur un bras ; au-dessus, une bulle qui montre une assiette et une fourchette, la faim, rapetisse sans disparaître."
    >
      <rect className={styles.cRose} x="16" y="112" width="150" height="48" rx="24" />
      <g className={styles.pdpP4Patch}>
        <g transform="rotate(-8 84 136)">
          <path className={styles.cEau} d="M71 118 H92 L103 129 V150 a6 6 0 0 1 -6 6 H71 a6 6 0 0 1 -6 -6 V124 a6 6 0 0 1 6 -6 Z" />
          <path className={styles.cSol} d="M92 118 L103 129 H96 a4 4 0 0 1 -4 -4 Z" />
        </g>
      </g>
      <text className={styles.mot} x="66" y="180">
        Patch
      </text>
      {/* La bulle, à sa petite taille sur l'image fixe : jamais absente. */}
      <g className={styles.pdpP4Bulle}>
        <circle className={styles.cSol} cx="180" cy="126" r="5" />
        <circle className={styles.cSol} cx="196" cy="112" r="8" />
        <circle className={styles.cSol} cx="236" cy="78" r="34" />
        <circle className={styles.cFond} cx="230" cy="80" r="18" />
        <circle className={styles.cSol} cx="230" cy="80" r="11" />
        <rect className={styles.cEncre} x="254.5" y="62" width="4" height="34" rx="2" />
        <rect className={styles.cEncre} x="251" y="56" width="2.5" height="11" rx="1.25" />
        <rect className={styles.cEncre} x="255.25" y="56" width="2.5" height="11" rx="1.25" />
        <rect className={styles.cEncre} x="259.5" y="56" width="2.5" height="11" rx="1.25" />
        <rect className={styles.cEncre} x="251" y="64" width="11" height="3" rx="1.5" />
      </g>
    </svg>
  );
}

// --- A5 : un plateau porte une cigarette barrée et un carnet de régime, et il penche ; on retire le
//     carnet, il se redresse ; une assiette ordinaire paraît à côté. Un défi à la fois.
//
// Au trait d'encre (P20/S5) : sur l'image fixe, plateau droit, cigarette grise barrée, une assiette
// simple avec un peu de vert. Le carnet, absent de l'image fixe, est dessiné au même trait.

function P5() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Un plateau porte une cigarette grise, barrée, et un carnet de régime, et il penche ; le carnet s'en va, le plateau se redresse ; à côté paraît une assiette ordinaire."
    >
      {/* le pied */}
      <rect className={styles.cGris} x="178" y="112" width="10" height="56" rx="3" />
      <ellipse className={styles.cGrisClair} cx="183" cy="170" rx="30" ry="6" />
      <g className={styles.pdpP5Plateau}>
        <rect className={styles.cBleu} x="108" y="104" width="150" height="9" rx="4.5" />
        {/* la cigarette, grise et barrée : l'arrêt du tabac, le premier défi */}
        <Cigarette x={128} y={88} l={60} h={10} barree />
        {/* le carnet de régime : retiré, absent de l'image fixe */}
        <g className={styles.pdpP5Carnet}>
          <rect className={styles.cOr} x="198" y="76" width="44" height="28" rx="4" />
          <line x1="205" y1="85" x2="235" y2="85" strokeWidth="2" />
          <line x1="205" y1="93" x2="227" y2="93" strokeWidth="2" />
        </g>
      </g>
      {/* l'assiette ordinaire */}
      <g className={styles.pdpP5Assiette}>
        <ellipse className={styles.cPapier} cx="276" cy="174" rx="28" ry="9" />
        <ellipse className={styles.cGrisClair} cx="276" cy="172" rx="17" ry="5" strokeWidth="1.6" />
        <path className={styles.cVert} strokeWidth="1.6" d="M266 171 c3 -7 9 -7 11 -1 c3 -5 8 -4 9 1 Z" />
      </g>
    </svg>
  );
}

// --- A6 : une silhouette marche d'un pas régulier ; les flammes d'envie s'éteignent une à une sur son
//     passage (sur l'image fixe, elle est au bout du chemin, les flammes éteintes, grises et petites).

const FLAMMES_P6 = [
  { x: 100, cls: styles.pdpP6E1 },
  { x: 160, cls: styles.pdpP6E2 },
  { x: 220, cls: styles.pdpP6E3 },
  { x: 280, cls: styles.pdpP6E4 },
];

function P6() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une silhouette marche d'un pas régulier sur un chemin ; sur son passage, de petites flammes d'envie s'éteignent une à une."
    >
      <path className={styles.tSentier} d="M14 146 H306" />
      {FLAMMES_P6.map(({ x, cls }) => (
        <g key={x} transform={`translate(${x} 118)`}>
          {/* la flamme éteinte, grise et petite : là sur l'image fixe */}
          <path className={styles.cGris} d={FLAMME} transform="scale(0.6)" />
          {/* la flamme d'envie, allumée jusqu'au passage de la silhouette */}
          <g className={cls}>
            <path className={styles.cFlamme} d={FLAMME} />
            <path className={styles.cFlammeInt} d={FLAMME_INT} />
          </g>
        </g>
      ))}
      <g className={styles.pdpP6Marcheur}>
        <Silhouette x={300} y={142} />
      </g>
    </svg>
  );
}

// --- A7 : un cœur bat d'un rythme calme ; un petit poids se pose sur un plateau ; le cœur garde son rythme

function P7() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un cœur bat d'un rythme calme ; à côté, un petit poids se pose sur un plateau, et le cœur garde son rythme."
    >
      <g className={styles.pdpP7Coeur}>
        <path className={styles.cCoeur} d="M100 146 C58 116 50 86 68 71 C83 59 98 66 100 80 C102 66 117 59 132 71 C150 86 142 116 100 146 Z" />
      </g>
      {/* le plateau, sur son pied */}
      <rect className={styles.cGris} x="226" y="128" width="8" height="42" rx="3" />
      <rect className={styles.cSol} x="204" y="168" width="52" height="8" rx="4" />
      <rect className={styles.cBleu} x="186" y="120" width="88" height="8" rx="4" />
      {/* le petit poids, sans chiffre */}
      <g className={styles.pdpP7Poids}>
        <path className={styles.pdpAnse} d="M222 100 a8 8 0 0 1 16 0" />
        <path className={styles.cEncre} d="M214 120 L219 98 H241 L246 120 Z" />
      </g>
    </svg>
  );
}

// --- A8 : une porte s'entrouvre sur un cabinet (une croix de pharmacie) ; un téléphone affiche 39 89

function P8() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une porte s'entrouvre sur un cabinet éclairé, une croix de pharmacie au mur ; à côté, un téléphone dont l'écran affiche 39 89."
    >
      {/* l'encadrement, puis la pièce éclairée et sa croix */}
      <rect className={styles.cSol} x="30" y="28" width="110" height="152" rx="6" />
      <rect className={styles.pdpLumiere} x="40" y="38" width="90" height="142" />
      <rect className={styles.cVertFonce} x="88" y="70" width="12" height="40" rx="3" />
      <rect className={styles.cVertFonce} x="74" y="84" width="40" height="12" rx="3" />
      {/* le battant, entrouvert sur l'image fixe */}
      <rect className={`${styles.cBleu} ${styles.pdpP8Porte}`} x="40" y="38" width="90" height="142" />
      {/* le téléphone */}
      <rect className={`${styles.cHalo} ${styles.pdpP8Halo}`} x="180" y="26" width="116" height="164" rx="22" />
      <rect className={styles.cEncre} x="192" y="38" width="92" height="140" rx="16" />
      <rect className={styles.cSol} x="200" y="52" width="76" height="112" rx="8" />
      <text className={styles.chiffre} x="238" y="116">
        39 89
      </text>
    </svg>
  );
}

// --- Vignette de la tuile : une assiette et une chaussure de marche, côte à côte (fixe, comme toute
//     vignette : la chaussure ne se balance pas hors d'un écran de dossier).

function Vignette() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect className={styles.pdpVignetteFond} width="48" height="48" rx="12" />
      <circle className={styles.cFond} cx="16" cy="26" r="10.5" />
      <circle className={styles.cSol} cx="16" cy="26" r="6.5" />
      <path className={styles.cBleuFonce} d="M28 35 V24 q0 -2 2 -2 h4 q1 4 4 5 l4 1.5 q2 1 2 3.5 V35 Z" />
      <rect className={styles.cEncre} x="27" y="34" width="18" height="3.5" rx="1.75" />
    </svg>
  );
}

export const ILLUSTRATIONS_PRISE_DE_POIDS: Readonly<Record<IdIllustration, () => ReactElement>> = {
  'pdp-p0': P0,
  'pdp-p1': P1,
  'pdp-p2': P2,
  'pdp-p3': P3,
  'pdp-p4': P4,
  'pdp-p5': P5,
  'pdp-p6': P6,
  'pdp-p7': P7,
  'pdp-p8': P8,
  'pdp-vignette': Vignette,
};
