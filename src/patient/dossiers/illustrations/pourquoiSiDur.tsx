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

// --- A1 : un nœud serré se desserre, boucle après boucle, sans jamais se rompre ---------------------

function A1() {
  return (
    <svg viewBox={VUE} role="img" aria-label="Un nœud serré se desserre lentement, boucle après boucle, sans jamais se rompre.">
      <g>
        <path className={styles.tCorde} d="M20 104 H300" />
        {[
          { cx: 100, cls: styles.psdA1B1 },
          { cx: 160, cls: styles.psdA1B2 },
          { cx: 220, cls: styles.psdA1B3 },
        ].map(({ cx, cls }) => (
          // Une boucle posée sur la corde : serrée, elle se ramasse sur son point d'attache.
          <circle key={cx} className={`${styles.tCorde} ${styles.boucle} ${cls}`} cx={cx} cy="78" r="26" vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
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

// --- A3 : l'aiguille de la jauge de nicotine descend ; de petits signes s'allument ; l'aide arrive en dernier
//
// Reprise P12/S15 (remarque de Thibault : « la jauge ressemble à une cigarette, icône rose en dernier
// pas clair ») : la jauge devient un cadran à aiguille, qui ne se lit plus comme un bâton ; la main
// rose, illisible, devient une bulle de conseil marquée d'une croix de pharmacie (le motif de F4),
// ce que dit la dernière phrase de l'écran (« un pharmacien ou un médecin peut vous conseiller »).

/** Pivot de l'aiguille du cadran. */
const CADRAN = { x: 48, y: 98, r: 34 };

function A3() {
  const { x, y, r } = CADRAN;
  // Sur l'image fixe, l'aiguille est basse, couchée vers la gauche (le taux a baissé).
  const angle = (200 * Math.PI) / 180;
  const pointe = { x: x + (r - 8) * Math.cos(angle), y: y + (r - 8) * Math.sin(angle) };
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="L'aiguille d'une jauge de nicotine descend ; autour d'une silhouette s'allument un à un de petits signes : un éclair, un nuage, une lune barrée, une assiette ; en dernier, une bulle de conseil marquée d'une croix de pharmacie apparaît."
    >
      {/* le cadran : un demi-disque, la zone haute à droite plus foncée */}
      <path className={styles.cSol} d={`M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y} Z`} />
      <path className={styles.cOr} d={`M${x} ${y} L${x + r * Math.cos(-Math.PI / 4)} ${y + r * Math.sin(-Math.PI / 4)} A${r} ${r} 0 0 1 ${x + r} ${y} Z`} />
      <path className={styles.cFond} d={`M${x - r + 12} ${y} A${r - 12} ${r - 12} 0 0 1 ${x + r - 12} ${y} Z`} />
      <rect className={styles.cSol} x={x - r - 4} y={y} width={2 * r + 8} height="4" rx="2" />
      {/* l'aiguille : le cercle invisible centre sa boîte sur le pivot, autour duquel elle tourne */}
      <g className={styles.psdA3Aiguille}>
        <circle cx={x} cy={y} r={r - 6} fill="none" />
        <path className={styles.tAiguilleCadran} d={`M${x} ${y} L${pointe.x.toFixed(1)} ${pointe.y.toFixed(1)}`} />
        <circle className={styles.cEncre} cx={x} cy={y} r="5" />
      </g>
      <circle className={styles.cEncre} cx="160" cy="76" r="20" />
      <path className={styles.cEncre} d="M126 166 C126 118 194 118 194 166 Z" />
      {/* éclair */}
      <path className={`${styles.cOr} ${styles.psdA3P1}`} d="M104 46 L94 66 H103 L97 84 L114 60 H105 L111 46 Z" />
      {/* nuage */}
      <g className={`${styles.cGris} ${styles.psdA3P2}`}>
        <circle cx="212" cy="50" r="9" />
        <circle cx="224" cy="44" r="11" />
        <circle cx="236" cy="52" r="8" />
      </g>
      {/* lune barrée */}
      <g className={styles.psdA3P3}>
        <path className={styles.cBleu} d="M226 104 a16 16 0 1 0 0 24 a12 12 0 1 1 0 -24 Z" />
        <path className={styles.tBarre} d="M208 132 L238 100" />
      </g>
      {/* assiette */}
      <g className={styles.psdA3P4}>
        <ellipse className={styles.cSol} cx="98" cy="122" rx="18" ry="7" />
        <ellipse className={styles.cGris} cx="98" cy="120" rx="9" ry="3" />
      </g>
      {/* en dernier, l'aide : une bulle de conseil, une croix de pharmacie ; sa pointe vers la silhouette */}
      <g className={styles.psdA3Aide}>
        <path className={styles.cSol} d="M260 138 H294 a10 10 0 0 1 10 10 V170 a10 10 0 0 1 -10 10 H252 L234 188 L240 176 V148 a10 10 0 0 1 10 -10 Z" />
        <rect className={styles.cVertFonce} x="266" y="144" width="12" height="32" rx="2.5" />
        <rect className={styles.cVertFonce} x="256" y="154" width="32" height="12" rx="2.5" />
      </g>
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

// --- A5 : la tasse, le verre, la pause, chacun relié à la cigarette ; un lien se détourne vers l'eau

function A5() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une tasse, un verre et une horloge de pause s'allument tour à tour, chacun relié à une cigarette par un pointillé ; à la fin, un pointillé se détourne vers un verre d'eau."
    >
      {/* halos : chaque moment « s'allume » à son tour */}
      <circle className={`${styles.cHalo} ${styles.psdA5Halo1}`} cx="56" cy="42" r="28" />
      <circle className={`${styles.cHalo} ${styles.psdA5Halo2}`} cx="56" cy="98" r="28" />
      <circle className={`${styles.cHalo} ${styles.psdA5Halo3}`} cx="56" cy="154" r="28" />
      {/* pointillés */}
      <path className={`${styles.tTirets} ${styles.psdA5L1}`} d="M86 44 Q170 50 228 92" />
      <path className={`${styles.tTirets} ${styles.psdA5L2}`} d="M86 98 H228" />
      <path className={`${styles.tTirets} ${styles.psdA5L3}`} d="M86 152 Q170 146 228 104" />
      <path className={`${styles.tTirets} ${styles.psdA5L4}`} d="M86 156 Q170 170 240 164" />
      {/* tasse */}
      <rect className={styles.cCig} x="40" y="30" width="30" height="26" rx="5" />
      <path className={styles.tAnse} d="M70 36 h4 a6 6 0 0 1 0 12 h-4" />
      {/* verre */}
      <path className={styles.cRouge} d="M44 82 H68 C68 96 62 102 56 102 C50 102 44 96 44 82 Z" />
      <rect className={styles.cEncre} x="54.5" y="102" width="3" height="10" />
      <rect className={styles.cEncre} x="48" y="111" width="16" height="3" rx="1.5" />
      {/* horloge de pause */}
      <circle className={styles.cSol} cx="56" cy="154" r="16" />
      <path className={styles.tAiguille} d="M56 154 V144 M56 154 L63 158" />
      {/* cigarette */}
      <rect className={styles.cSol} x="232" y="92" width="66" height="12" rx="3" />
      <rect className={styles.cOr} x="232" y="92" width="18" height="12" rx="3" />
      <rect className={styles.cFlamme} x="296" y="92" width="6" height="12" rx="2" />
      {/* verre d'eau */}
      <g className={styles.psdA5Eau}>
        <path className={styles.cSol} d="M244 146 H284 L280 184 H248 Z" />
        <path className={styles.cEau} d="M246.4 160 H281.6 L280 184 H248 Z" />
      </g>
    </svg>
  );
}

// --- A6 : la tension en dents de scie entre deux cigarettes, puis, sans elles, une courbe qui s'aplatit

function A6() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une courbe de tension en dents de scie : elle monte entre deux cigarettes et retombe à chacune ; puis, sans cigarettes, elle s'aplatit doucement."
    >
      <path
        className={styles.cTension}
        d="M16 172 L16 140 L64 66 L66 140 L114 66 L116 140 L162 66 L164 140 C176 128 186 118 200 122 C230 130 262 150 304 156 L304 172 Z"
      />
      <rect className={styles.cSol} x="14" y="172" width="292" height="3" rx="1.5" />
      <Voile y={0} hauteur={171} />
      {/* une petite cigarette sous chaque chute de la courbe */}
      {[65, 115, 163].map((x) => (
        <g key={x}>
          <rect className={styles.cSol} x={x - 13} y="180" width="26" height="7" rx="2" />
          <rect className={styles.cOr} x={x - 13} y="180" width="8" height="7" rx="2" />
        </g>
      ))}
    </svg>
  );
}

// --- A7 : un chemin en montée ; deux rampes apparaissent ; la silhouette avance d'un pas plus sûr ---

/** Hauteur de la pente à l'abscisse `x` (du bas à gauche vers le haut à droite). */
function pente(x: number): number {
  return 180 - 0.375 * (x - 16);
}

function Rampe({ ecart, cls }: { ecart: number; cls: string }) {
  const y = (x: number) => (pente(x) - ecart).toFixed(1);
  return (
    <g className={cls}>
      <path className={styles.tRampe} d={`M28 ${y(28)} L300 ${y(300)}`} />
      {[60, 150, 240].map((x) => (
        <path key={x} className={styles.tPoteau} d={`M${x} ${pente(x).toFixed(1)} V${y(x)}`} />
      ))}
    </g>
  );
}

function A7() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un chemin en montée ; deux rampes apparaissent le long du chemin, et la silhouette avance d'un pas plus sûr."
    >
      <path className={styles.cVert} d={`M16 ${pente(16)} L304 ${pente(304)} L304 196 L16 196 Z`} />
      <Rampe ecart={50} cls={`${styles.tRampeAccompagnement} ${styles.psdA7R1}`} />
      <Rampe ecart={28} cls={`${styles.tRampeManque} ${styles.psdA7R2}`} />
      <g className={styles.psdA7Marcheur}>
        <circle className={styles.cEncre} cx="220" cy="64" r="9" />
        <rect className={styles.cEncre} x="213" y="74" width="14" height={(pente(220) - 74).toFixed(1)} rx="6" />
      </g>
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
  'psd-a1': A1,
  'psd-a2': A2,
  'psd-a3': A3,
  'psd-a4': A4,
  'psd-a5': A5,
  'psd-a6': A6,
  'psd-a7': A7,
  'psd-vignette': Vignette,
};
