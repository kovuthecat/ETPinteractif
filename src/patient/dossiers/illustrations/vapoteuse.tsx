import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';

/**
 * Illustrations du dossier 6, « La vapoteuse pour arrêter » (plan P12, S17). Une par écran, d'après
 * l'« idée de l'illustration » du doc (`docs/patient/L4-apprendre-suite.md`, §B), dans le style des
 * dossiers précédents : aplats doux, quelques formes, un mouvement lent qui montre l'idée. B8 reprend
 * le dessin de L4 A7 (`psd-a7`), comme le doc le dit : il n'a donc pas de dessin ici.
 *
 * Ce que les dessins ne montrent jamais : une cigarette valorisée (les rares cigarettes sont grises,
 * sans braise, et le dessin dit toujours « grise »), un paquet, une marque, un corps malade, un chiffre
 * (aucun dans ce dossier, le 39 89 de B8 est dans le dessin de A7 qui n'en porte pas), un mot.
 *
 * Défauts relevés par Thibault sur les dessins des premiers dossiers (`docs/patient/BRIEF.md`,
 * « Animations à reprendre »), évités ici : la vapoteuse est un boîtier debout, arrondi, à fenêtre —
 * jamais une forme longue et claire qui ressemble à une cigarette ; aucun objet qui se range ou se
 * ferme sans qu'on comprenne pourquoi (B6 montre l'enfant sous l'étagère haute, le cadenas) ; une
 * icône de moins plutôt qu'une icône obscure.
 *
 * Boîte commune : 320 × 196. La base de chaque élément est son état final (l'image fixe, sous
 * « réduire les animations ») ; les mouvements sont dans `illustrations.module.css`, sous `.anime`,
 * préfixe `vap`.
 */

const VUE = '0 0 320 196';

/** Une personne debout, ses pieds en (x, y), à l'échelle `echelle` (tête et corps en aplats). */
function Personne({ x, y, echelle = 1, cls = styles.cEncre }: { x: number; y: number; echelle?: number; cls?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${echelle})`}>
      <circle className={cls} cx="0" cy="-26" r="8" />
      <rect className={cls} x="-7" y="-18" width="14" height="18" rx="6" />
    </g>
  );
}

/**
 * La vapoteuse : un boîtier debout, arrondi, avec sa fenêtre et son embout ; posée sur le point
 * (x, y) = le milieu de sa base. `led` : le petit voyant allumé.
 */
function Vapoteuse({ x, y, echelle = 1, led = false }: { x: number; y: number; echelle?: number; led?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${echelle})`}>
      <rect className={styles.cBleuFonce} x="-4" y="-72" width="8" height="12" rx="3" />
      <rect className={styles.cBleu} x="-11" y="-64" width="22" height="64" rx="8" />
      <rect className={styles.cFond} x="-5" y="-54" width="10" height="22" rx="4" />
      <circle className={led ? styles.cOr : styles.cBleuFonce} cx="0" cy="-14" r="3.2" />
    </g>
  );
}

/** Une volute de vapeur claire, de bas en haut, au-dessus de (x, y) ; `points` : combien de points sombres. */
function Volute({ x, y, points }: { x: number; y: number; points: number }) {
  return (
    <>
      <circle className={styles.cEau} cx={x} cy={y} r="9" opacity="0.8" />
      <circle className={styles.cEau} cx={x + 6} cy={y - 16} r="12" opacity="0.65" />
      <circle className={styles.cEau} cx={x - 2} cy={y - 34} r="15" opacity="0.5" />
      {points >= 1 && <circle className={styles.cEncre} cx={x + 8} cy={y - 18} r="2" />}
      {points >= 2 && <circle className={styles.cEncre} cx={x - 6} cy={y - 36} r="2" />}
    </>
  );
}

// --- B1 : deux personnes ; devant celle qui tient une cigarette, une vapoteuse s'allume ; devant
//     l'autre, rien ne s'allume.

function V1() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Deux personnes debout. L'une tient une cigarette grise, et devant elle une vapoteuse s'allume ; devant l'autre, rien ne s'allume."
    >
      <rect className={styles.cSol} x="14" y="168" width="292" height="3" rx="1.5" />
      <Personne x={70} y={168} echelle={2.2} />
      {/* le bras tendu, la cigarette grise au bout (sans braise) */}
      <path className={styles.tBras} d="M82 142 L104 150" />
      <rect className={styles.cGris} x="102" y="146" width="24" height="6" rx="2.5" transform="rotate(14 102 149)" />
      {/* la vapoteuse, devant elle : son halo s'allume, son voyant aussi */}
      <circle className={`${styles.cHalo} ${styles.vapV1Halo}`} cx="170" cy="134" r="40" />
      <Vapoteuse x={170} y={168} echelle={0.9} led />
      <Personne x={252} y={168} echelle={2.2} cls={styles.cBleuFonce} />
    </svg>
  );
}

// --- B2 : à gauche, une cigarette grise d'où sort une fumée chargée de points sombres ; à droite, une
//     volute claire avec quelques points seulement — jamais aucun.

const POINTS_FUMEE = [
  [66, 108],
  [84, 98],
  [58, 84],
  [78, 76],
  [64, 62],
  [90, 60],
  [72, 46],
];

function V2() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="À gauche, une cigarette grise d'où monte une fumée grise chargée de nombreux points sombres ; à droite, une vapoteuse d'où monte une volute claire, avec seulement quelques points."
    >
      <rect className={styles.cSol} x="14" y="168" width="292" height="3" rx="1.5" />
      {/* la cigarette, posée, sans braise ; sa fumée */}
      <rect className={styles.cGris} x="34" y="150" width="68" height="12" rx="4" />
      <rect className={styles.cOr} x="34" y="150" width="20" height="12" rx="4" />
      <g className={styles.vapV2Fumee}>
        <circle className={styles.cCoFumee} cx="72" cy="128" r="12" />
        <circle className={styles.cCoFumee} cx="80" cy="104" r="18" />
        <circle className={styles.cCoFumee} cx="68" cy="78" r="22" />
        <circle className={styles.cCoFumee} cx="82" cy="52" r="20" />
        {POINTS_FUMEE.map(([x, y]) => (
          <circle key={`${x}-${y}`} className={styles.cEncre} cx={x} cy={y} r="2.6" />
        ))}
      </g>
      <rect className={styles.cSol} x="156" y="40" width="3" height="124" rx="1.5" />
      {/* la vapoteuse et sa volute claire */}
      <Vapoteuse x={236} y={168} />
      <g className={styles.vapV2Vapeur}>
        <Volute x={236} y={86} points={2} />
      </g>
    </svg>
  );
}

// --- B3 : deux chemins qui montent côte à côte, l'un balisé de patchs, l'autre de vapoteuses ; sur
//     chacun, une main tendue accompagne la silhouette.

/** Un patch, posé sur le chemin. */
function Patch({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-8)`}>
      <rect className={styles.cEau} x="-8" y="-7" width="16" height="14" rx="4" />
      <rect className={styles.cSol} x="2" y="-7" width="6" height="6" rx="2" />
    </g>
  );
}

/** Une petite vapoteuse, posée sur le chemin. */
function PetiteVape({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={styles.cBleuFonce} x="-2" y="-12" width="4" height="4" rx="1.5" />
      <rect className={styles.cBleu} x="-5.5" y="-9" width="11" height="14" rx="4" />
    </g>
  );
}

/** Un chemin qui monte vers la droite, ses balises, la personne qui le gravit et celle qui l'accompagne. */
function Chemin({ dx, balise, cls }: { dx: number; balise: 'patch' | 'vapoteuse'; cls: string }) {
  return (
    <g transform={`translate(${dx} 0)`}>
      <path className={styles.tSente} d="M22 180 L132 70" />
      {[
        [58, 144],
        [84, 118],
      ].map(([x, y]) => (balise === 'patch' ? <Patch key={x} x={x} y={y} /> : <PetiteVape key={x} x={x} y={y} />))}
      <g className={cls}>
        {/* celle qui accompagne, un pas derrière, la main tendue vers l'autre */}
        <Personne x={102} y={102} echelle={1.3} cls={styles.cBleuFonce} />
        <path className={styles.tBras} d="M108 82 L121 66" />
        <Personne x={128} y={74} echelle={1.3} />
      </g>
    </g>
  );
}

function V3() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Deux chemins montent côte à côte : l'un est balisé de patchs, l'autre de vapoteuses. Sur chacun, une personne en accompagne une autre, la main tendue."
    >
      <Chemin dx={0} balise="patch" cls={styles.vapV3A} />
      <Chemin dx={158} balise="vapoteuse" cls={styles.vapV3B} />
    </svg>
  );
}

// --- B4 : une cigarette et une vapoteuse côte à côte ; la cigarette rapetisse peu à peu jusqu'à
//     s'éteindre ; la volute claire reste seule.

function V4() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une cigarette grise et une vapoteuse côte à côte ; la cigarette rapetisse peu à peu jusqu'à s'éteindre, et seule la volute claire de la vapoteuse reste."
    >
      <rect className={styles.cSol} x="14" y="168" width="292" height="3" rx="1.5" />
      {/* la cigarette : fumée qui s'éteint, puis corps qui rapetisse ; sur l'image fixe, elle est courte et sans fumée */}
      <g className={styles.vapV4Fumee}>
        <circle className={styles.cCoFumee} cx="52" cy="128" r="9" />
        <circle className={styles.cCoFumee} cx="58" cy="108" r="13" />
        <circle className={styles.cCoFumee} cx="50" cy="86" r="16" />
      </g>
      <g className={styles.vapV4Cigarette}>
        <rect className={styles.cGris} x="40" y="148" width="90" height="14" rx="5" />
        <rect className={styles.cOr} x="106" y="148" width="24" height="14" rx="5" />
      </g>
      <Vapoteuse x={232} y={168} led />
      <Volute x={232} y={86} points={0} />
    </svg>
  );
}

// --- B5 : une flamme d'envie apparaît ; une bouffée de vapeur l'enveloppe et elle baisse ; entre deux
//     envies, la vapoteuse reste posée.

const BOUFFEE = [
  { x: 236, y: 94, r: 8 },
  { x: 210, y: 104, r: 11 },
  { x: 182, y: 116, r: 14 },
  { x: 150, y: 128, r: 18 },
  { x: 118, y: 134, r: 22 },
];

function V5() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une flamme d'envie apparaît ; une bouffée de vapeur partie de la vapoteuse l'enveloppe, et la flamme baisse. La vapoteuse reste posée sur son support."
    >
      <rect className={styles.cSol} x="14" y="168" width="292" height="3" rx="1.5" />
      <g className={styles.vapV5Bouffee}>
        {BOUFFEE.map(({ x, y, r }) => (
          <circle key={x} className={styles.cEau} cx={x} cy={y} r={r} opacity="0.55" />
        ))}
      </g>
      <g transform="translate(112 156)">
        <g className={styles.vapV5Flamme}>
          <path className={styles.cFlamme} d="M0 -22 C6 -14 12 -8 12 0 A12 12 0 0 1 -12 0 C-12 -8 -5 -13 0 -22 Z" />
          <path className={styles.cFlammeInt} d="M0 -8 C3 -4 5 -2 5 1 A5 5 0 0 1 -5 1 C-5 -2 -2 -4 0 -8 Z" />
        </g>
      </g>
      {/* la vapoteuse, posée sur son support */}
      <rect className={styles.cSol} x="222" y="164" width="30" height="6" rx="3" />
      <Vapoteuse x={237} y={164} />
    </svg>
  );
}

// --- B6 : un flacon monte sur une étagère haute d'un placard, hors de portée d'un enfant qui lève la
//     tête ; la porte se ferme et un cadenas se pose dessus.

function V6() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une grande personne lève un flacon jusqu'à une étagère haute d'un placard, hors de portée d'un enfant qui regarde en l'air ; la porte du placard se ferme et un cadenas se pose dessus."
    >
      <rect className={styles.cSol} x="14" y="172" width="292" height="3" rx="1.5" />
      {/* le placard, haut sur le mur ; l'étagère et le flacon, qu'on voit tant que la porte est ouverte */}
      <rect className={styles.cSol} x="186" y="22" width="116" height="78" rx="6" />
      <rect className={styles.cFond} x="194" y="30" width="100" height="62" rx="3" />
      <rect className={styles.cSacFonce} x="194" y="80" width="100" height="5" rx="2" />
      <g className={styles.vapV6Flacon}>
        <rect className={styles.cVert} x="236" y="58" width="22" height="22" rx="6" />
        <rect className={styles.cVertFonce} x="242" y="50" width="10" height="9" rx="3" />
      </g>
      <g className={styles.vapV6Porte}>
        <rect className={styles.cBleu} x="194" y="30" width="100" height="62" rx="3" />
        <rect className={styles.cBleuFonce} x="204" y="40" width="80" height="42" rx="2" />
      </g>
      <g className={styles.vapV6Cadenas}>
        <path className={styles.vapAnse} d="M238 56 v-6 a7 7 0 0 1 14 0 v6" />
        <rect className={styles.cOr} x="232" y="56" width="26" height="20" rx="4" />
        <circle className={styles.cEncre} cx="245" cy="65" r="2.6" />
      </g>
      {/* la grande personne, le bras levé ; l'enfant, bien plus petit, la tête levée */}
      <Personne x={60} y={172} echelle={2.2} />
      <path className={styles.tBras} d="M74 136 L96 96" />
      <Personne x={128} y={172} echelle={1.1} cls={styles.cBleuFonce} />
    </svg>
  );
}

// --- B7 : un escalier qui descend marche par marche (comme en L4 B8), la vapoteuse posée sur la
//     dernière marche.

/** Hauteur de la rampe à l'abscisse `x` : parallèle aux nez des marches. */
function rampe(x: number): number {
  return 50 + 0.4375 * (x - 52);
}

function V7() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un escalier qui descend marche par marche ; une silhouette le descend à son rythme, une main posée sur la rampe, vers une vapoteuse posée sur la dernière marche."
    >
      <path className={styles.cVert} d="M20 64 H84 V92 H148 V120 H212 V148 H304 V176 H20 Z" />
      <path className={styles.tRampeEscalier} d={`M28 ${rampe(28).toFixed(1)} L276 ${rampe(276).toFixed(1)}`} />
      {[60, 124, 188].map((x) => (
        <path key={x} className={styles.tPoteauEscalier} d={`M${x} ${64 + 28 * Math.floor((x - 20) / 64)} V${rampe(x).toFixed(1)}`} />
      ))}
      <Vapoteuse x={286} y={148} echelle={0.6} />
      <g className={styles.vapV7Marcheur}>
        <circle className={styles.cEncre} cx="244" cy="118" r="8" />
        <rect className={styles.cEncre} x="237" y="127" width="14" height="21" rx="6" />
        <path className={styles.tBras} d={`M247 133 L256 ${rampe(256).toFixed(1)}`} />
      </g>
    </svg>
  );
}

// --- Vignette de la tuile : une vapoteuse d'où monte une volute claire, à côté d'une cigarette éteinte
//     dont la fumée grise s'est arrêtée (fixe, comme toute vignette).

function Vignette() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect className={styles.vapVignetteFond} width="48" height="48" rx="12" />
      <circle className={styles.cEau} cx="17" cy="14" r="4" opacity="0.7" />
      <circle className={styles.cEau} cx="19" cy="21" r="3" opacity="0.8" />
      <rect className={styles.cBleuFonce} x="14.5" y="26" width="5" height="3" rx="1" />
      <rect className={styles.cBleu} x="11" y="28" width="12" height="14" rx="4" />
      <rect className={styles.cFond} x="15" y="31" width="4" height="5" rx="1.5" />
      <rect className={styles.cGris} x="27" y="37" width="14" height="4" rx="1.5" />
      <rect className={styles.cOr} x="36" y="37" width="5" height="4" rx="1.5" />
      <circle className={styles.cGris} cx="31" cy="31" r="2.2" opacity="0.6" />
    </svg>
  );
}

export const ILLUSTRATIONS_VAPOTEUSE: Readonly<Record<IdIllustration, () => ReactElement>> = {
  'vap-v1': V1,
  'vap-v2': V2,
  'vap-v3': V3,
  'vap-v4': V4,
  'vap-v5': V5,
  'vap-v6': V6,
  'vap-v7': V7,
  'vap-vignette': Vignette,
};
