import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';
import { Cigarette, Eclat, Sol } from './pourquoiSiDur';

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

/**
 * Une flamme d'envie (maquette, planche 2), la pointe en haut, posée sur son point d'appui (x, y), à
 * l'échelle `echelle`. Le mouvement (`cls`) se pose sur le groupe intérieur, qui porte aussi
 * l'épaisseur du trait : 2 à l'écran quelle que soit l'échelle (helper `flamme` de build.py, P20/S5).
 */
export function Flamme({
  x,
  y,
  echelle = 1,
  cls,
  douce = false,
}: {
  x: number;
  y: number;
  echelle?: number;
  cls?: string;
  douce?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${echelle})`}>
      <g className={`${styles.flamme} ${cls ?? ''}`} strokeWidth={(2 / echelle).toFixed(2)}>
        <path
          className={douce ? styles.cFlammeDouce : styles.cFlamme}
          d="M0 -18 C5 -12 8 -7 7 -2 C6 2 -6 2 -7 -2 C-8 -7 -4 -10 0 -18 Z"
        />
        <path className={styles.cFlammeInt} stroke="none" d="M0 -10 C3 -7 4 -4 3 -1 C2 1 -2 1 -3 -1 C-4 -4 -2 -6 0 -10 Z" />
      </g>
    </g>
  );
}

/** Des points sans contour (fumée, monoxyde), d'une même teinte. */
export function Points({ liste, cls, r = 2.2 }: { liste: Array<[number, number]>; cls: string; r?: number }) {
  return (
    <>
      {liste.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} className={cls} stroke="none" cx={cx} cy={cy} r={r} />
      ))}
    </>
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

// --- B1 : la cigarette se dédouble ; une clé file vers le cerveau, un nuage gris vers les poumons et le cœur, qu'il voile de gris
//
// Reprise P12/S15 (remarque de Thibault : « le cerveau ne ressemble pas à un cerveau ; effet délétère
// de la fumée sur le cœur pas compris ») : le cerveau, vu de profil, a ses lobes, ses sillons, son
// cervelet et son tronc ; les poumons ont leur trachée et le cœur se lit entre eux. Arrivée la fumée,
// un voile gris se pose sur les poumons et le cœur, et y reste (le code du gris est celui du dossier
// 3) ; le cerveau, lui, reste rose : la nicotine rend dépendant, c'est la fumée qui rend malade.

/** Les lobes du cerveau, de profil (l'avant à gauche). */
const LOBES: Array<[number, number, number]> = [
  [50, 54, 17],
  [70, 40, 20],
  [94, 44, 18],
  [108, 60, 14],
  [88, 64, 18],
  [62, 68, 16],
  [42, 66, 13],
];

const POUMON_G = { cx: 226, cy: 70, rx: 16, ry: 26 };
const POUMON_D = { cx: 268, cy: 70, rx: 16, ry: 26 };
const COEUR_B1 = cheminCoeur(247, 88, 13);

function B1() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une cigarette se dédouble : une petite clé, la nicotine, file vers le cerveau ; un nuage gris, la fumée, descend vers les poumons et le cœur, et les voile de gris."
    >
      {/* cerveau : lobes, cervelet, tronc, sillons */}
      <rect className={styles.cTirelireFonce} x="88" y="76" width="9" height="16" rx="4.5" />
      <ellipse className={styles.cTirelireFonce} cx="104" cy="78" rx="12" ry="8" />
      {LOBES.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} className={styles.cRose} cx={cx} cy={cy} r={r} />
      ))}
      <path className={styles.tSillon} d="M44 58 q6 -8 14 -2 t14 -4" />
      <path className={styles.tSillon} d="M66 30 q8 6 2 16 t6 14" />
      <path className={styles.tSillon} d="M88 34 q-4 10 6 14 t2 14" />
      <path className={styles.tSillon} d="M54 72 q8 -6 16 0 t14 0" />
      <path className={styles.tSillon} d="M100 56 q6 2 8 10" />
      {/* poumons, trachée, cœur */}
      <path className={styles.tTrachee} d="M247 34 V50 M247 50 L236 58 M247 50 L258 58" />
      <ellipse className={styles.cRose} {...POUMON_G} />
      <ellipse className={styles.cRose} {...POUMON_D} />
      <path className={styles.cCoeur} d={COEUR_B1} />
      {/* le voile gris de la fumée, posé sur l'image fixe */}
      <g className={`${styles.cVoileFumee} ${styles.nefB1Voile}`}>
        <ellipse {...POUMON_G} />
        <ellipse {...POUMON_D} />
        <path d={COEUR_B1} />
      </g>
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
//
// Au trait d'encre (P20/S5) : globules au trait, corail doux plutôt que rouge ; parois du vaisseau à l'encre.

const GLOBULES: Array<{ cx: number; cy: number; prise: boolean }> = [
  { cx: 70, cy: 96, prise: false },
  { cx: 130, cy: 112, prise: true },
  { cx: 196, cy: 92, prise: false },
  { cx: 256, cy: 110, prise: true },
];

const FUMEE: Array<[number, number]> = [
  [38, 70],
  [104, 134],
  [160, 70],
  [226, 136],
  [290, 76],
  [176, 128],
  [28, 128],
];

function B2() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Un vaisseau sanguin : des globules rouges portent des bulles d'oxygène ; la fumée arrive, et des points gris prennent la place de certaines bulles."
    >
      <rect className={styles.cSang} stroke="none" x="-4" y="44" width="328" height="108" />
      <path fill="none" d="M-4 44 C80 40 240 48 324 44" />
      <path fill="none" d="M-4 152 C80 156 240 148 324 152" />
      <g className={styles.nefB2Flux}>
        {GLOBULES.map(({ cx, cy, prise }) => (
          <g key={cx}>
            <ellipse className={styles.cCorail} cx={cx} cy={cy} rx="19" ry="17" />
            <ellipse className={styles.cCorailClair} stroke="none" cx={cx} cy={cy} rx="8" ry="7" />
            {/* la bulle d'oxygène ; sur les globules « pris », le monoxyde la remplace sur l'image fixe */}
            <circle className={`${styles.cEau} ${prise ? styles.nefB2BullePrise : ''}`} cx={cx + 16} cy={cy - 14} r="6" />
            {prise && <circle className={`${styles.cCo} ${styles.nefB2Co}`} cx={cx + 16} cy={cy - 14} r="6" />}
          </g>
        ))}
      </g>
      <g className={styles.nefB2Fumee}>
        <Points liste={FUMEE} cls={styles.cCo} r={2.6} />
      </g>
    </svg>
  );
}

// --- B3 : le cœur bat un peu plus vite à l'arrivée d'une clé ; puis la boîte des patchs et des gommes se ferme et monte hors de portée d'un enfant
//
// Reprise P12/S15 (remarque de Thibault : « boîte qui se ferme et se range pas comprise ») : la boîte
// porte sur sa face un patch et une gomme, et un enfant, sous l'étagère, lève le bras sans l'atteindre
// — la dernière phrase de l'écran (« hors de portée des enfants »). La boîte part de sa hauteur, se
// ferme, puis monte ; l'enfant est là dès le début.

function B3() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un cœur bat un peu plus vite à l'arrivée d'une clé de nicotine ; puis une boîte de patchs et de gommes se ferme et monte sur une étagère haute, hors de portée d'un enfant qui lève le bras."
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
      {/* le sol, l'étagère haute, le chemin de la boîte */}
      <rect className={styles.cSol} x="196" y="176" width="112" height="3" rx="1.5" />
      <rect className={styles.cEncre} x="232" y="72" width="76" height="6" rx="3" />
      <path className={styles.tTirets} d="M276 144 V90" />
      {/* l'enfant, sous l'étagère, le bras levé : sa main reste loin de la boîte */}
      <circle className={styles.cEncre} cx="220" cy="134" r="7" />
      <rect className={styles.cEncre} x="213" y="143" width="14" height="33" rx="6" />
      <path className={styles.tBras} d="M224 148 L238 118" />
      {/* la boîte rangée : un patch et une gomme sur sa face */}
      <g className={styles.nefB3Boite}>
        <rect className={styles.cBleu} x="248" y="42" width="56" height="30" rx="5" />
        <rect className={styles.cEau} x="256" y="49" width="16" height="16" rx="3" />
        <path className={styles.cFond} d="M267 49 H269 a3 3 0 0 1 3 3 V54 Z" />
        <rect className={styles.cFond} x="279" y="52" width="18" height="10" rx="5" />
        <rect className={`${styles.cBleuFonce} ${styles.nefB3Couvercle}`} x="245" y="36" width="62" height="9" rx="3" />
      </g>
    </svg>
  );
}

// --- B4 : des clés arrivent par salves sur une rangée de serrures ; de nouvelles serrures apparaissent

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
      aria-label="Des clés arrivent par salves sur une rangée de serrures ; au fil des salves, une nouvelle serrure apparaît au bout de la rangée."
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
//
// Au trait d'encre (P20/S5) : une petite cigarette grise et un petit patch à côté des deux mots.

/** Pics de la cigarette : cinq dents serrées, de x = 20 à x = 140. */
const PICS_B5 = [0, 1, 2, 3, 4].map((i) => `L${20 + i * 24 + 10} 82 L${20 + i * 24 + 20} 170 `).join('');
const COLLINE_B5 = 'M176 170 C204 170 216 136 246 134 L304 133';

function B5() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Deux courbes côte à côte : la cigarette en pics serrés, le substitut en une colline lente et basse."
    >
      <Mot x={20} y={32}>
        Cigarette
      </Mot>
      <Cigarette x={96} y={22} l={34} h={8} />
      <Mot x={176} y={32}>
        Substitut
      </Mot>
      <rect className={styles.cAmbreClair} x="250" y="18" width="16" height="16" rx="4" />
      <path className={styles.cCorailClair} d={`M20 170 ${PICS_B5}Z`} />
      <path className={styles.cVertClair} stroke="none" d={`${COLLINE_B5} L304 170 Z`} />
      <path fill="none" d={COLLINE_B5} />
      <Voile y={40} hauteur={129} />
      <Sol y={170} x0={16} x1={146} />
      <Sol y={170} x0={172} x1={306} />
    </svg>
  );
}

// --- B6 : à-coups contre continu — dents de scie et une flamme à chaque creux ; ligne douce et flammes plus petites, plus rares
//
// Au trait d'encre (P20/S5) : cinq dents, une flamme cernée à chacun de leurs creux ; deux, plus
// petites et douces, sur la ligne du patch.

const HAUT_B6 =
  'M18 84 ' +
  [0, 1, 2, 3, 4].map((i) => `C${18 + i * 56 + 20} 74 ${18 + i * 56 + 40} 52 ${18 + i * 56 + 52} 30 L${18 + i * 56 + 55} 84 `).join('');
const BAS_B6 = 'M18 176 C60 176 74 142 108 140 S 230 136 302 136';

function B6() {
  const flammes = [styles.nefB6F1, styles.nefB6F2, styles.nefB6F3, styles.nefB6F4, styles.nefB6F5];
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="Deux tracés. La cigarette, en dents de scie : une flamme d'envie s'allume à chaque creux. Le patch, en ligne douce : des flammes plus petites et plus rares."
    >
      <Mot x={18} y={18}>
        Cigarette
      </Mot>
      <Cigarette x={90} y={8} l={30} h={7} />
      <path className={styles.cCorailClair} stroke="none" d={`${HAUT_B6} L301 84 L18 84 Z`} />
      <path fill="none" d={HAUT_B6} />
      <Voile y={22} hauteur={61} />
      <Sol y={84} x0={14} x1={306} />
      {flammes.map((cls, i) => (
        <Flamme key={i} x={18 + (i + 1) * 56 - 3} y={84} echelle={1.1} cls={cls} />
      ))}
      <Mot x={18} y={110}>
        Patch
      </Mot>
      <rect className={styles.cAmbreClair} x="64" y="99" width="13" height="13" rx="3.5" />
      <path className={styles.cVertClair} stroke="none" d={`${BAS_B6} L302 178 L18 178 Z`} />
      <path fill="none" d={BAS_B6} />
      <Voile y={116} hauteur={61} />
      <Sol y={178} x0={14} x1={306} />
      {/* Sous le patch : plus petites, plus rares, jamais absentes. */}
      <Flamme x={150} y={138} echelle={0.8} cls={styles.nefB6G1} douce />
      <Flamme x={258} y={136} echelle={0.8} cls={styles.nefB6G2} douce />
    </svg>
  );
}

// --- B7 : la ligne douce du patch ; une flamme d'envie surgit, une petite pastille vient la calmer
//
// Au trait d'encre (P20/S5) : la pastille, illisible en rond bleu, devient le disque crème du picto
// « Pastille », avec sa tranche ; les trois traits verts arrivent avec elle.

const LIGNE_B7 = 'M16 168 C52 168 62 128 104 126 S 230 122 306 122';

function B7() {
  return (
    <svg
      viewBox={VUE}
      className={styles.encre}
      role="img"
      aria-label="La ligne douce du patch ; au moment où une flamme d'envie surgit, une petite pastille arrive et la calme."
    >
      <Mot x={16} y={30}>
        Patch
      </Mot>
      <rect className={styles.cAmbreClair} x="62" y="19" width="14" height="14" rx="3.5" />
      <path className={styles.cVertClair} stroke="none" d={`${LIGNE_B7} L306 172 L16 172 Z`} />
      <path fill="none" d={LIGNE_B7} />
      <Sol y={172} x0={12} x1={308} />
      <Flamme x={192} y={123} echelle={1.15} cls={styles.nefB7Flamme} douce />
      <g className={styles.nefB7Pastille}>
        <ellipse className={styles.cPastille} cx="232" cy="102" rx="15" ry="6" />
        <path className={styles.cPastille} d="M217 96 v6 a15 6 0 0 0 30 0 v-6" />
        <ellipse className={styles.cPapier} cx="232" cy="96" rx="15" ry="6" />
        <Eclat x={254} y={84} />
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
