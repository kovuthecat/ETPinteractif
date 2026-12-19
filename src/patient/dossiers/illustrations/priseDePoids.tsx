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
  'pdp-p1': P1,
  'pdp-p2': P2,
  'pdp-p5': P5,
  'pdp-vignette': Vignette,
};
