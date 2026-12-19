import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';

/**
 * Illustrations du dossier 1, « Pourquoi c'est si dur » (plan P11, S12). Une par écran, d'après
 * l'« idée d'illustration » du doc (`docs/patient/L4-apprendre.md`, §A), dans le style retenu :
 * aplats doux, quelques formes, un mouvement qui montre l'idée, pas de décor. Aucun mot, aucun
 * chiffre, aucune graduation de temps : le dessin ne dit rien que le texte ne dit pas.
 *
 * Boîte commune : 320 × 196. La base de chaque élément est son état final (l'image fixe, sous
 * « réduire les animations ») ; les mouvements sont dans `illustrations.module.css`, sous `.anime`.
 */

const VUE = '0 0 320 196';

/** Rideau de la couleur du fond, qui se retire de gauche à droite : la courbe « se dessine ». */
function Voile({ y, hauteur }: { y: number; hauteur: number }) {
  return <rect className={styles.voile} x="0" y={y} width="320" height={hauteur} />;
}

// --- A2 : trois fils se tressent en une corde ; une lueur passe d'un fil à l'autre aux croisements --

const TRESSE = { depart: 20, fin: 300, debutTresse: 84, centre: 98, amplitude: 24, periode: 104, ecart: 46 };

/** Hauteur du fil `i` (0, 1, 2) à l'abscisse `x` : séparés à gauche, puis tressés. */
function hauteurFil(i: number, x: number): number {
  const { depart, debutTresse, centre, amplitude, periode, ecart } = TRESSE;
  const tresse = (xx: number) => centre + amplitude * Math.sin(((2 * Math.PI) / periode) * (xx - debutTresse) + (i * 2 * Math.PI) / 3);
  if (x >= debutTresse) return tresse(x);
  const t = (x - depart) / (debutTresse - depart);
  const doux = t * t * (3 - 2 * t);
  const separe = centre + (i - 1) * ecart;
  return (1 - doux) * separe + doux * tresse(x);
}

function cheminFil(i: number): string {
  const points: string[] = [];
  for (let x = TRESSE.depart; x <= TRESSE.fin; x += 4) points.push(`${x} ${hauteurFil(i, x).toFixed(1)}`);
  return `M${points.join(' L')}`;
}

/** Croisements des trois fils dans la tresse, de gauche à droite. */
function croisements(): Array<{ x: number; y: number }> {
  const sortie: Array<{ x: number; y: number }> = [];
  for (const [i, j] of [
    [0, 1],
    [0, 2],
    [1, 2],
  ]) {
    for (let x = TRESSE.debutTresse; x < TRESSE.fin - 6; x += 1) {
      const a = hauteurFil(i, x) - hauteurFil(j, x);
      const b = hauteurFil(i, x + 1) - hauteurFil(j, x + 1);
      if (a === 0 || a * b < 0) sortie.push({ x: x + 0.5, y: (hauteurFil(i, x) + hauteurFil(i, x + 1)) / 2 });
    }
  }
  return sortie.sort((p, q) => p.x - q.x);
}

const FILS = [cheminFil(0), cheminFil(1), cheminFil(2)];
const CROISEMENTS = croisements();

function A2() {
  const couleurs = [styles.tFilCorps, styles.tFilHabitudes, styles.tFilEmotions];
  return (
    <svg viewBox={VUE} role="img" aria-label="Trois fils de couleur se tressent en une seule corde ; une lueur passe d'un fil à l'autre à chaque croisement.">
      {FILS.map((d, i) => (
        <path key={i} className={`${styles.tFil} ${couleurs[i]}`} d={d} />
      ))}
      <Voile y={0} hauteur={196} />
      {CROISEMENTS.map(({ x, y }, k) => (
        <circle
          key={k}
          className={`${styles.cHalo} ${styles.psdA2Lueur}`}
          cx={x.toFixed(1)}
          cy={y.toFixed(1)}
          r="7"
          // Une lueur après l'autre, de gauche à droite, une fois la tresse dessinée.
          style={{ animationDelay: `${(4.2 + (k * 4.2) / CROISEMENTS.length).toFixed(2)}s` }}
        />
      ))}
    </svg>
  );
}

// --- A4 : des vagues, hautes au départ, puis plus basses et plus espacées ; aucune graduation -----

function cheminVagues(): string {
  const base = 172;
  const vagues = [
    // Largeurs + écarts = 272 : la dernière vague finit à x = 288, dans le cadre.
    { largeur: 32, hauteur: 118, ecart: 0 },
    { largeur: 36, hauteur: 86, ecart: 6 },
    { largeur: 40, hauteur: 62, ecart: 12 },
    { largeur: 46, hauteur: 44, ecart: 20 },
    { largeur: 50, hauteur: 30, ecart: 30 },
  ];
  let x = 16;
  let d = `M16 ${base}`;
  for (const { largeur, hauteur, ecart } of vagues) {
    x += ecart;
    d += ` L${x} ${base} Q${x + largeur / 2} ${base - 2 * hauteur} ${x + largeur} ${base}`;
    x += largeur;
  }
  return `${d} L304 ${base} Z`;
}

const VAGUES = cheminVagues();

function A4() {
  return (
    <svg viewBox={VUE} role="img" aria-label="Une ligne de vagues : hautes au départ, puis de plus en plus basses et espacées.">
      <path className={styles.cVague} d={VAGUES} />
      <rect className={styles.cSol} x="14" y="172" width="292" height="3" rx="1.5" />
      <Voile y={0} hauteur={171} />
    </svg>
  );
}

// --- Au trait d'encre (P20/S5) : les helpers de `design/maquettes/schemas-vecteurs/build.py`, partagés
//     par les schémas retouchés des autres dossiers. Le <svg> porte `styles.encre` (palette, trait).

/** Cigarette grise, sans braise : jamais valorisée. Filtre à gauche ; `barree` : un trait fin la barre. */
export function Cigarette({
  x,
  y,
  l = 70,
  h = 10,
  barree = false,
  clsBarre,
}: {
  x: number;
  y: number;
  l?: number;
  h?: number;
  barree?: boolean;
  clsBarre?: string;
}) {
  return (
    <>
      <rect className={styles.cGrisClair} x={x} y={y} width={l} height={h} rx="3" />
      <rect className={styles.cGris} x={x} y={y} width={Math.round(l * 0.28)} height={h} rx="3" />
      {barree && <line className={clsBarre} x1={x + l * 0.2} y1={y + h + 12} x2={x + l * 0.8} y2={y - 12} strokeWidth="2.2" />}
    </>
  );
}

/** Les trois petits traits verts des images (« c'est bien »). */
export function Eclat({ x, y }: { x: number; y: number }) {
  return (
    <g className={styles.tEclat}>
      <line x1={x} y1={y} x2={x + 6} y2={y - 8} />
      <line x1={x + 9} y1={y + 3} x2={x + 18} y2={y - 2} />
      <line x1={x + 9} y1={y + 11} x2={x + 19} y2={y + 11} />
    </g>
  );
}

/** Le sol : un trait d'encre horizontal. */
export function Sol({ y = 172, x0 = 16, x1 = 304 }: { y?: number; x0?: number; x1?: number }) {
  return <line x1={x0} y1={y} x2={x1} y2={y} />;
}

// --- A5 : la tasse, le verre, la pause, chacun relié à la cigarette ; un lien se détourne vers l'eau
//
// Au trait d'encre (P20/S5) : objets dessinés comme les images, cigarette grise sans braise ; le
// verre d'eau, où finit le lien de la pause, est souligné des trois traits verts.

function A5() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Une tasse, un verre et une horloge de pause s'allument tour à tour, chacun relié à une cigarette par un pointillé ; à la fin, un pointillé se détourne vers un verre d'eau."
    >
      {/* halos : chaque moment « s'allume » à son tour */}
      <circle className={`${styles.cHalo} ${styles.psdA5Halo1}`} cx="66" cy="50" r="28" />
      <circle className={`${styles.cHalo} ${styles.psdA5Halo2}`} cx="66" cy="96" r="28" />
      <circle className={`${styles.cHalo} ${styles.psdA5Halo3}`} cx="66" cy="148" r="28" />
      {/* pointillés ; celui de la pause vers la cigarette (L3) n'est pas sur l'image fixe */}
      <path className={`${styles.tTirets} ${styles.psdA5L1}`} d="M92 50 C150 50 170 88 200 91" />
      <path className={`${styles.tTirets} ${styles.psdA5L2}`} d="M92 96 L200 96" />
      <path className={`${styles.tTirets} ${styles.psdA5L3}`} d="M92 148 C150 148 170 104 200 101" />
      <path className={`${styles.tTirets} ${styles.psdA5L4}`} d="M92 148 C150 148 190 150 236 150" />
      {/* tasse */}
      <path className={styles.cCorailClair} d="M50 36 h32 v20 a10 10 0 0 1 -10 10 h-12 a10 10 0 0 1 -10 -10 Z" />
      <path fill="none" d="M82 41 h4 a6 6 0 0 1 0 12 h-4" />
      {/* verre à pied */}
      <path className={styles.cVin} d="M54 82 h24 c0 12 -5 18 -12 18 c-7 0 -12 -6 -12 -18 Z" />
      <line x1="66" y1="100" x2="66" y2="112" />
      <line x1="58" y1="113" x2="74" y2="113" />
      {/* horloge de pause */}
      <circle className={styles.cPapier} cx="66" cy="148" r="16" />
      <path fill="none" d="M66 139 V148 L73 152" />
      {/* cigarette (grise, sans braise) */}
      <Cigarette x={204} y={86} l={80} h={11} />
      {/* verre d'eau, mis en avant */}
      <g className={styles.psdA5Eau}>
        <path className={styles.cPapier} d="M240 128 h34 l-4 40 h-26 Z" />
        <path className={styles.cEau} d="M242 142 h30 l-2.6 26 h-24.8 Z" />
        <Eclat x={282} y={128} />
      </g>
    </svg>
  );
}

// --- A6 : la tension en dents de scie entre deux cigarettes, puis, sans elles, une courbe qui s'aplatit
//
// Au trait d'encre (P20/S5) : la partie calme passe au vert ; les cigarettes sous chaque chute sont grises.

const DENTS_A6 = 'M24 168 L24 142 C40 128 60 100 76 72 L80 142 C96 128 112 100 126 72 L130 142 C146 128 162 100 176 72 L180 142';
const CALME_A6 = 'C200 132 214 112 236 114 C258 116 276 140 300 146 L300 168';

function A6() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Une courbe de tension en dents de scie : elle monte entre deux cigarettes et retombe à chacune ; puis, sans cigarettes, elle s'aplatit doucement."
    >
      <path className={styles.cCorailClair} stroke="none" d={`${DENTS_A6} L180 168 Z`} />
      <path className={styles.cVertClair} stroke="none" d={`M180 168 L180 142 ${CALME_A6} Z`} />
      <path fill="none" d={`${DENTS_A6} ${CALME_A6}`} />
      <Voile y={0} hauteur={167} />
      <Sol y={168} x0={20} x1={304} />
      {/* une petite cigarette sous chaque chute de la courbe */}
      {[66, 116, 166].map((x) => (
        <Cigarette key={x} x={x} y={178} l={26} h={7} />
      ))}
    </svg>
  );
}

// --- Vignette de la tuile : un fil qui boucle (piste de la maquette, planche 5) --------------------

function Vignette() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect className={styles.vignetteFond} width="48" height="48" rx="12" />
      <path className={styles.vignetteFil} d="M14 30 C14 18 30 16 30 24 C30 32 18 30 22 22 C26 14 36 20 34 30" />
    </svg>
  );
}

export const ILLUSTRATIONS_POURQUOI_SI_DUR: Readonly<Record<IdIllustration, () => ReactElement>> = {
  'psd-a2': A2,
  'psd-a4': A4,
  'psd-a5': A5,
  'psd-a6': A6,
  'psd-vignette': Vignette,
};
