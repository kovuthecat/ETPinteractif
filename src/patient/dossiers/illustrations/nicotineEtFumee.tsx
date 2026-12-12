import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';

/**
 * Illustrations du dossier 2, « Nicotine et fumée » (plan P11, S13). Une par écran, d'après l'« idée
 * d'illustration » du doc (`docs/patient/L4-apprendre.md`, §B) ; B2 et B6 partent des deux dessins
 * animés de la maquette (`design/maquettes/L4-dossiers.html`, planche 2, variante B retenue), les
 * autres de ses esquisses fixes, animées de la même façon. Même style que le dossier 1 : aplats doux,
 * quelques formes, un mouvement qui montre l'idée. Aucun chiffre ; les seuls mots dessinés sont ceux
 * de la maquette, repris du texte de l'écran (« Cigarette », « Patch », « Substitut »).
 *
 * Deux garde-fous de la session :
 *  - **B6 montre ce que dit sa phrase, rien de plus** : la nicotine par à-coups (dents de scie, une
 *    flamme d'envie à chaque creux) contre une arrivée lente et continue (ligne douce, flammes plus
 *    petites et plus rares, jamais absentes). Aucun récepteur, aucune saturation, aucun mécanisme.
 *  - **La nicotine n'est jamais dessinée inoffensive** (pas de coche, pas de bouclier) : en B3, le
 *    cœur accélère à l'arrivée de la clé.
 *
 * Boîte commune : 320 × 196. La base de chaque élément est son état final (l'image fixe, sous
 * « réduire les animations ») ; les mouvements sont dans `illustrations.module.css`, sous `.anime`.
 */

const VUE = '0 0 320 196';

/** Rideau de la couleur du fond, qui se retire de gauche à droite : la courbe « se dessine ». */
function Voile({ y, hauteur }: { y: number; hauteur: number }) {
  return <rect className={styles.voile} x="0" y={y} width="320" height={hauteur} />;
}

/** Mot repris du texte de l'écran (maquette, planche 2). */
function Mot({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text className={styles.mot} x={x} y={y}>
      {children}
    </text>
  );
}

/** Une flamme d'envie (maquette, planche 2), la pointe en haut, posée sur son point d'appui. */
function Flamme({ cls, douce = false }: { cls?: string; douce?: boolean }) {
  return (
    <g className={`${styles.flamme} ${cls ?? ''}`}>
      <path
        className={douce ? styles.cFlammeDouce : styles.cFlamme}
        d="M0 -18 C5 -12 8 -7 7 -2 C6 2 -6 2 -7 -2 C-8 -7 -4 -10 0 -18 Z"
      />
      <path className={styles.cFlammeInt} d="M0 -10 C3 -7 4 -4 3 -1 C2 1 -2 1 -3 -1 C-4 -4 -2 -6 0 -10 Z" />
    </g>
  );
}

/** Une petite clé (la nicotine) : l'anneau à gauche, la tige vers la droite. */
function Cle({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle className={styles.cOr} cx={x} cy={y} r="7" />
      <circle className={styles.cFond} cx={x} cy={y} r="2.5" />
      <rect className={styles.cOr} x={x + 5} y={y - 3} width="20" height="6" rx="2" />
      <rect className={styles.cOr} x={x + 18} y={y + 2} width="4" height="6" rx="1" />
    </g>
  );
}

/** Un nuage gris (la fumée). */
function Nuage({ x, y }: { x: number; y: number }) {
  return (
    <g className={styles.cGris}>
      <circle cx={x} cy={y} r="10" />
      <circle cx={x + 14} cy={y - 8} r="12" />
      <circle cx={x + 28} cy={y + 2} r="9" />
    </g>
  );
}

/** Un cœur, centré en (x, y), de demi-largeur `t`. */
function cheminCoeur(x: number, y: number, t: number): string {
  const k = t / 31;
  const p = (dx: number, dy: number) => `${(x + dx * k).toFixed(1)} ${(y + dy * k).toFixed(1)}`;
  return `M${p(0, 37)} C${p(-42, 7)} ${p(-52, -23)} ${p(-31, -38)} C${p(-14, -49)} ${p(0, -36)} ${p(0, -25)} C${p(0, -36)} ${p(14, -49)} ${p(31, -38)} C${p(52, -23)} ${p(42, 7)} ${p(0, 37)} Z`;
}

// --- B1 : la cigarette se dédouble ; une clé file vers le cerveau, un nuage gris vers les poumons et le cœur

function B1() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une cigarette se dédouble : une petite clé, la nicotine, file vers le cerveau ; un nuage gris, la fumée, descend vers les poumons et le cœur."
    >
      {/* cerveau */}
      <ellipse className={styles.cRose} cx="74" cy="58" rx="44" ry="32" />
      <path className={styles.tSillon} d="M74 30 C66 44 82 52 74 66 C68 76 78 82 74 88" />
      {/* poumons et cœur */}
      <ellipse className={styles.cRose} cx="228" cy="66" rx="15" ry="24" />
      <ellipse className={styles.cRose} cx="266" cy="66" rx="15" ry="24" />
      <path className={styles.cCoeur} d={cheminCoeur(247, 80, 13)} />
      {/* chemins */}
      <path className={styles.tTirets} d="M146 148 Q128 122 118 116" />
      <path className={styles.tTirets} d="M190 148 Q205 128 212 118" />
      {/* la clé et le nuage, partis de la cigarette */}
      <g className={styles.nefB1Cle}>
        <Cle x={96} y={108} />
      </g>
      <g className={styles.nefB1Nuage}>
        <Nuage x={206} y={114} />
      </g>
      {/* cigarette */}
      <rect className={styles.cSol} x="112" y="152" width="88" height="15" rx="3" />
      <rect className={styles.cOr} x="112" y="152" width="26" height="15" rx="3" />
      <rect className={styles.cFlamme} x="198" y="152" width="7" height="15" rx="2" />
    </svg>
  );
}

// --- B2 : dans un vaisseau, des globules portent de l'oxygène ; la fumée arrive, des points gris prennent la place de bulles

const GLOBULES: Array<{ cx: number; cy: number; prise: boolean }> = [
  { cx: 56, cy: 92, prise: false },
  { cx: 128, cy: 110, prise: true },
  { cx: 198, cy: 90, prise: false },
  { cx: 268, cy: 108, prise: true },
];

const FUMEE: Array<[number, number, number]> = [
  [96, 70, 4],
  [104, 128, 3.5],
  [170, 64, 4],
  [176, 134, 3],
  [236, 74, 3.5],
  [248, 128, 4],
  [30, 124, 3],
  [20, 70, 3.5],
];

function B2() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un vaisseau sanguin : des globules rouges portent des bulles d'oxygène ; la fumée arrive, et des points gris prennent la place de certaines bulles."
    >
      <rect className={styles.cSang} x="0" y="44" width="320" height="108" />
      <rect className={styles.cParoi} x="0" y="42" width="320" height="4" />
      <rect className={styles.cParoi} x="0" y="150" width="320" height="4" />
      <g className={styles.nefB2Flux}>
        {GLOBULES.map(({ cx, cy, prise }) => (
          <g key={cx}>
            <circle className={styles.cRouge} cx={cx} cy={cy} r="20" />
            <circle className={styles.cGlobuleCreux} cx={cx} cy={cy} r="8" />
            <circle className={`${styles.cEau} ${prise ? styles.nefB2BullePrise : ''}`} cx={cx + 14} cy={cy - 16} r="7" />
            {prise && <circle className={`${styles.cCo} ${styles.nefB2Co}`} cx={cx + 14} cy={cy - 16} r="6" />}
          </g>
        ))}
      </g>
      <g className={styles.nefB2Fumee}>
        {FUMEE.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} className={styles.cCoFumee} cx={cx} cy={cy} r={r} />
        ))}
      </g>
    </svg>
  );
}

// --- B3 : le cœur bat un peu plus vite à l'arrivée d'une clé ; puis une boîte se ferme et monte sur une étagère haute

function B3() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un cœur bat un peu plus vite à l'arrivée d'une clé de nicotine ; puis une boîte se ferme et monte sur une étagère haute."
    >
      <g className={styles.nefB3Cle}>
        <Cle x={26} y={56} />
      </g>
      <path className={`${styles.cCoeur} ${styles.nefB3Coeur}`} d={cheminCoeur(110, 112, 31)} />
      {/* battements */}
      <g className={styles.nefB3Battements}>
        <path className={styles.tBattement} d="M162 98 q10 10 0 20" />
        <path className={styles.tBattement} d="M174 90 q16 18 0 36" />
      </g>
      {/* étagère haute, le chemin de la boîte, la boîte rangée */}
      <rect className={styles.cEncre} x="208" y="72" width="96" height="6" rx="3" />
      <path className={styles.tTirets} d="M258 168 V88" />
      <g className={styles.nefB3Boite}>
        <rect className={styles.cBleu} x="234" y="44" width="48" height="28" rx="5" />
        <rect className={`${styles.cBleuFonce} ${styles.nefB3Couvercle}`} x="231" y="38" width="54" height="9" rx="3" />
      </g>
    </svg>
  );
}

// --- B4 : des clés arrivent par salves rapides sur une rangée de serrures ; de nouvelles serrures apparaissent

const SERRURES = [36, 92, 148, 204];

function Serrure({ x, neuve = false }: { x: number; neuve?: boolean }) {
  return (
    <g className={neuve ? styles.nefB4Neuve : undefined}>
      <path className={neuve ? styles.tAnseNeuve : styles.tAnseSerrure} d={`M${x + 6} 128 v-10 a12 12 0 0 1 24 0 v10`} />
      <rect className={neuve ? styles.cSol : styles.cGris} x={x} y="126" width="36" height="30" rx="6" />
      {!neuve && <circle className={styles.cEncre} cx={x + 18} cy="139" r="3.5" />}
    </g>
  );
}

function B4() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Des clés arrivent par salves rapides sur une rangée de serrures ; au fil des salves, une nouvelle serrure apparaît au bout de la rangée."
    >
      {[
        { x: 46, y: 62, delai: '0s' },
        { x: 110, y: 52, delai: '0.2s' },
        { x: 174, y: 64, delai: '0.4s' },
      ].map(({ x, y, delai }) => (
        <g key={x} className={styles.nefB4Cle} style={{ animationDelay: delai }}>
          <Cle x={x} y={y} />
        </g>
      ))}
      {SERRURES.map((x) => (
        <Serrure key={x} x={x} />
      ))}
      <Serrure x={260} neuve />
    </svg>
  );
}

// --- B5 : deux courbes côte à côte, la cigarette en pics serrés, le substitut en une colline lente et basse

function B5() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Deux courbes côte à côte : la cigarette en pics serrés, le substitut en une colline lente et basse."
    >
      <Mot x={14} y={28}>
        Cigarette
      </Mot>
      <Mot x={172} y={28}>
        Substitut
      </Mot>
      <path className={styles.cCig} d="M14 160 L24 56 L40 150 L50 56 L66 150 L76 56 L92 150 L102 56 L118 150 L128 56 L144 156 L144 160 Z" />
      <path className={styles.cVert} d="M172 160 C200 160 210 124 240 122 S 290 120 308 120 L308 160 Z" />
      <Voile y={36} hauteur={123} />
      <rect className={styles.cSol} x="12" y="160" width="136" height="3" rx="1.5" />
      <rect className={styles.cSol} x="170" y="160" width="140" height="3" rx="1.5" />
    </svg>
  );
}

// --- B6 : à-coups contre continu — dents de scie et une flamme à chaque creux ; ligne douce et flammes plus petites, plus rares

function B6() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Deux tracés. La cigarette, en dents de scie : une flamme d'envie s'allume à chaque creux. Le patch, en ligne douce : des flammes plus petites et plus rares."
    >
      <Mot x={14} y={18}>
        Cigarette
      </Mot>
      <path
        className={styles.cCig}
        d="M16 88 L30 30 Q48 62 84 84 L96 30 Q114 62 150 84 L162 30 Q180 62 216 84 L228 30 Q246 62 282 84 L294 30 Q299 38 306 46 L306 92 L16 92 Z"
      />
      <rect className={styles.cSol} x="14" y="91" width="292" height="3" rx="1.5" />
      <Voile y={24} hauteur={67} />
      {[
        { x: 76, cls: styles.nefB6F1 },
        { x: 142, cls: styles.nefB6F2 },
        { x: 208, cls: styles.nefB6F3 },
        { x: 274, cls: styles.nefB6F4 },
      ].map(({ x, cls }) => (
        <g key={x} transform={`translate(${x} 78)`}>
          <Flamme cls={cls} />
        </g>
      ))}
      <Mot x={14} y={116}>
        Patch
      </Mot>
      <path className={styles.cVert} d="M16 180 C52 180 62 144 104 142 S 230 138 306 138 L306 184 L16 184 Z" />
      <rect className={styles.cSol} x="14" y="183" width="292" height="3" rx="1.5" />
      <Voile y={120} hauteur={63} />
      {/* Sous le patch : plus petites, plus rares, jamais absentes. */}
      <g transform="translate(152 134) scale(0.62)">
        <Flamme cls={styles.nefB6G1} douce />
      </g>
      <g transform="translate(262 132) scale(0.62)">
        <Flamme cls={styles.nefB6G2} douce />
      </g>
    </svg>
  );
}

// --- B7 : la ligne douce du patch ; une flamme d'envie surgit, une petite pastille vient la calmer

function B7() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="La ligne douce du patch ; au moment où une flamme d'envie surgit, une petite pastille arrive et la calme."
    >
      <Mot x={14} y={30}>
        Patch
      </Mot>
      <path className={styles.cVert} d="M16 168 C52 168 62 128 104 126 S 230 122 306 122 L306 172 L16 172 Z" />
      <rect className={styles.cSol} x="14" y="171" width="292" height="3" rx="1.5" />
      <g transform="translate(196 122) scale(1.5)">
        <Flamme cls={styles.nefB7Flamme} />
      </g>
      <g className={styles.nefB7Pastille}>
        <circle className={styles.cBleu} cx="226" cy="92" r="12" />
        <circle className={styles.cFond} cx="226" cy="92" r="4.5" />
      </g>
    </svg>
  );
}

// --- B8 : un escalier qui descend marche par marche, à son rythme, une main posée sur la rampe

/** Hauteur de la rampe à l'abscisse `x` : parallèle aux nez des marches. */
function rampe(x: number): number {
  return 50 + 0.4375 * (x - 52);
}

function B8() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un escalier qui descend marche par marche ; une silhouette le descend à son rythme, une main posée sur la rampe."
    >
      <path className={styles.cVert} d="M20 64 H84 V92 H148 V120 H212 V148 H304 V176 H20 Z" />
      <path className={styles.tRampeEscalier} d={`M28 ${rampe(28).toFixed(1)} L276 ${rampe(276).toFixed(1)}`} />
      {[60, 124, 188].map((x) => (
        <path key={x} className={styles.tPoteauEscalier} d={`M${x} ${64 + 28 * Math.floor((x - 20) / 64)} V${rampe(x).toFixed(1)}`} />
      ))}
      <g className={styles.nefB8Marcheur}>
        <circle className={styles.cEncre} cx="244" cy="118" r="8" />
        <rect className={styles.cEncre} x="237" y="127" width="14" height="21" rx="6" />
        <path className={styles.tBras} d={`M247 133 L256 ${rampe(256).toFixed(1)}`} />
      </g>
    </svg>
  );
}

// --- Vignette de la tuile : une clé et un nuage gris (piste de la maquette, planche 5) ----------------

function Vignette() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect className={styles.vignetteFondCig} width="48" height="48" rx="12" />
      <circle className={styles.cOr} cx="15" cy="18" r="5" />
      <rect className={styles.cOr} x="18" y="16" width="13" height="4" rx="1.5" />
      <circle className={styles.cGris} cx="26" cy="33" r="6" />
      <circle className={styles.cGris} cx="34" cy="31" r="7" />
    </svg>
  );
}

export const ILLUSTRATIONS_NICOTINE_ET_FUMEE: Readonly<Record<IdIllustration, () => ReactElement>> = {
  'nef-b1': B1,
  'nef-b2': B2,
  'nef-b3': B3,
  'nef-b4': B4,
  'nef-b5': B5,
  'nef-b6': B6,
  'nef-b7': B7,
  'nef-b8': B8,
  'nef-vignette': Vignette,
};
