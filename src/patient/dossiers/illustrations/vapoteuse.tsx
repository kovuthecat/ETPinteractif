import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';
import { Flamme, Points } from './nicotineEtFumee';
import { Cigarette, Sol } from './pourquoiSiDur';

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

// --- Au trait d'encre (P20/S5) : V2 et V5 sont les schémas retouchés de
//     `design/maquettes/schemas-vecteurs/build.py` ; leur <svg> porte `styles.encre`.

/** La vapoteuse du picto produit : corps bleu, fenêtre ambre, voyant clair, embout sombre ; son embout en (x, y). */
function VapoteuseEncre({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <>
      <rect className={styles.cBleu} x={x - 10} y={y} width="20" height={h} rx="8" />
      <rect className={styles.cAmbreClair} x={x - 5.5} y={y + 10} width="11" height={Math.round(h * 0.3)} rx="3.5" />
      <circle className={styles.cEau} cx={x} cy={Math.round(y + h * 0.66)} r="4" />
      <rect className={styles.cEncre} x={x - 6} y={y - 13} width="12" height="14" rx="4" />
    </>
  );
}

/** Des cercles fondus en un seul nuage : contour d'encre dessous, aplat par-dessus. */
function Nuage({ cercles, cls }: { cercles: Array<[number, number, number]>; cls: string }) {
  return (
    <>
      {cercles.map(([cx, cy, r]) => (
        <circle key={`d${cx}-${cy}`} className={styles.cEncre} stroke="none" cx={cx} cy={cy} r={r + 1.2} />
      ))}
      {cercles.map(([cx, cy, r]) => (
        <circle key={`a${cx}-${cy}`} className={cls} stroke="none" cx={cx} cy={cy} r={r - 1.2} />
      ))}
    </>
  );
}

// --- B2 : à gauche, une cigarette grise d'où sort une fumée chargée de points sombres ; à droite, une
//     volute claire avec quelques points seulement — jamais aucun.
//
// Au trait d'encre : la vapoteuse est celle du picto produit ; la fumée et la volute sont des nuages au trait.

const FUMEE_V2: Array<[number, number, number]> = [
  [78, 112, 15],
  [92, 92, 17],
  [76, 72, 16],
  [94, 52, 15],
  [80, 36, 11],
];

const POINTS_FUMEE_V2: Array<[number, number]> = [
  [70, 108],
  [86, 96],
  [96, 86],
  [72, 74],
  [82, 64],
  [98, 52],
  [88, 40],
  [76, 118],
  [100, 100],
  [68, 88],
];

const VOLUTE_V2: Array<[number, number, number]> = [
  [236, 82, 9],
  [246, 64, 8],
  [238, 48, 6.5],
  [248, 34, 5],
];

function V2() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="À gauche, une cigarette grise d'où monte une fumée grise chargée de nombreux points sombres ; à droite, une vapoteuse d'où monte une volute claire, avec seulement quelques points."
    >
      {/* la cigarette, posée, sans braise ; sa fumée chargée */}
      <Cigarette x={48} y={162} l={70} h={11} />
      <g className={styles.vapV2Fumee}>
        <Nuage cercles={FUMEE_V2} cls={styles.cGris} />
        <Points liste={POINTS_FUMEE_V2} cls={styles.cCo} r={2.6} />
      </g>
      <line className={styles.vapV2Separation} x1="160" y1="30" x2="160" y2="176" />
      {/* la vapoteuse et sa volute claire, presque vide */}
      <VapoteuseEncre x={240} y={100} h={72} />
      <g className={styles.vapV2Vapeur}>
        <Nuage cercles={VOLUTE_V2} cls={styles.cEau} />
        <Points
          liste={[
            [244, 66],
            [236, 84],
          ]}
          cls={styles.cCo}
          r={2}
        />
      </g>
      <Sol y={176} x0={20} x1={300} />
    </svg>
  );
}

// --- B5 : une flamme d'envie apparaît ; une bouffée de vapeur l'enveloppe et elle baisse ; entre deux
//     envies, la vapoteuse reste posée.
//
// Au trait d'encre (P20/S5) : la vapoteuse de V2 ; la bouffée part de l'embout et enveloppe la
// flamme d'envie, cernée, devenue petite et douce sur l'image fixe.

const BOUFFEE_V5: Array<[number, number, number]> = [
  [198, 70, 7],
  [176, 84, 10],
  [152, 104, 14],
  [126, 140, 22],
  [154, 154, 16],
  [102, 158, 15],
];

function V5() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Une flamme d'envie apparaît ; une bouffée de vapeur partie de la vapoteuse l'enveloppe, et la flamme baisse. La vapoteuse reste posée sur son support."
    >
      <Sol y={176} x0={20} x1={300} />
      {/* la vapoteuse, posée sur son support */}
      <ellipse className={styles.cGrisClair} cx="234" cy="176" rx="20" ry="5" />
      <VapoteuseEncre x={234} y={86} h={86} />
      <g className={styles.vapV5Bouffee}>
        <g opacity="0.8">
          <Nuage cercles={BOUFFEE_V5} cls={styles.cEau} />
        </g>
      </g>
      <Flamme x={124} y={170} echelle={1.15} cls={styles.vapV5Flamme} douce />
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
  'vap-v2': V2,
  'vap-v5': V5,
  'vap-vignette': Vignette,
};
