import type { ReactElement } from 'react';
import type { IdIllustration } from '../../../content/tabac/dossiers';
import styles from './illustrations.module.css';

/**
 * Illustrations du dossier 7, « Hypnose, acupuncture et autres » (plan P12, S17). Une par écran,
 * d'après l'« idée de l'illustration » du doc (`docs/patient/L4-apprendre-suite.md`, §C), dans le style
 * des dossiers précédents : aplats doux, quelques formes, un mouvement lent qui montre l'idée.
 *
 * Ce que les dessins ne montrent jamais : une cigarette, un paquet, une marque, un corps malade, un
 * mot, un chiffre (le 39 89 de C7 est le seul, celui du texte de l'écran) ; une aiguille plantée dans
 * un corps (l'acupuncture se dit par l'oreille et ses points, jamais par une piqûre) ; une promesse
 * (l'étiquette de C6 est vierge, elle tombe) ; un point d'interrogation écrit en lettre (il est tracé).
 *
 * Défauts relevés par Thibault sur les dessins des premiers dossiers (`docs/patient/BRIEF.md`,
 * « Animations à reprendre »), évités ici : aucune forme longue et claire qui ressemble à une
 * cigarette (l'aiguille de C1 est un trait fin et sombre, de la taille d'un doigt, jamais un cylindre
 * clair) ; aucun objet abstrait qui se ferme ou se range sans qu'on comprenne pourquoi (C4 montre
 * l'enfant sous l'étagère haute ; la fermeture est la croix de pharmacie qui s'allume) ; une icône de
 * moins plutôt qu'une icône obscure.
 *
 * Boîte commune : 320 × 196. La base de chaque élément est son état final (l'image fixe, sous
 * « réduire les animations ») ; les mouvements sont dans `illustrations.module.css`, sous `.anime`,
 * préfixe `alt`.
 */

const VUE = '0 0 320 196';

/** Une personne debout, ses pieds en (x, y), à l'échelle `echelle`. */
function Personne({ x, y, echelle = 1, cls = styles.cEncre }: { x: number; y: number; echelle?: number; cls?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${echelle})`}>
      <circle className={cls} cx="0" cy="-26" r="8" />
      <rect className={cls} x="-7" y="-18" width="14" height="18" rx="6" />
    </g>
  );
}

/** Une aiguille fine, une goutte, une spirale : les trois petits objets du dossier, centrés sur (0, 0). */
function Aiguille() {
  return (
    <g>
      <path className={styles.altFin} d="M-11 12 L11 -12" />
      <circle className={styles.cOr} cx="12" cy="-13" r="3.6" />
    </g>
  );
}
function Goutte() {
  return <path className={styles.cVert} d="M0 -15 C8 -3 12 3 12 8 A12 12 0 0 1 -12 8 C-12 3 -8 -3 0 -15 Z" />;
}
function Spirale() {
  return <path className={styles.altSpirale} d="M0 0 a2 2 0 0 1 4 0 a5 5 0 0 1 -10 0 a8 8 0 0 1 16 0 a11 11 0 0 1 -22 0" />;
}

/** Un point d'interrogation tracé, centré sur (x, y), à l'échelle `echelle`. */
function Interrogation({ x, y, echelle = 1, cls = '' }: { x: number; y: number; echelle?: number; cls?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${echelle})`}>
      <g className={cls}>
        <path className={styles.altInterro} d="M-6 -8 a6 6 0 1 1 9 5 c-3 2 -3 4 -3 7" />
        <circle className={styles.cEncre} cx="0" cy="12" r="2.2" />
      </g>
    </g>
  );
}

// --- C1 : une loupe passe sur une rangée de petits objets ; sous chacun, un point d'interrogation clignote

const OBJETS_C1 = [
  { x: 70, Objet: Aiguille, cls: styles.altC1Q1 },
  { x: 160, Objet: Goutte, cls: styles.altC1Q2 },
  { x: 250, Objet: Spirale, cls: styles.altC1Q3 },
];

function C1() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une loupe passe lentement sur une rangée de trois petits objets : une aiguille fine, une goutte, une spirale. Sous chacun, un point d'interrogation clignote doucement."
    >
      <rect className={styles.cSol} x="14" y="168" width="292" height="3" rx="1.5" />
      {OBJETS_C1.map(({ x, Objet, cls }) => (
        <g key={x}>
          <g transform={`translate(${x} 92) scale(1.9)`}>
            <Objet />
          </g>
          <Interrogation x={x} y={140} echelle={1.1} cls={cls} />
        </g>
      ))}
      {/* la loupe : sur l'image fixe, au-dessus de l'objet du milieu */}
      <g className={styles.altC1Loupe}>
        <circle className={styles.tLoupe} cx="160" cy="84" r="34" />
        <path className={styles.tLoupe} d="M184 108 L206 130" />
      </g>
    </svg>
  );
}

// --- C2 : un pendule oscille lentement, puis ralentit et s'arrête au-dessus d'un point d'interrogation

function C2() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un pendule oscille lentement, de plus en plus doucement, puis s'arrête à la verticale au-dessus d'un point d'interrogation."
    >
      <rect className={styles.cSol} x="104" y="22" width="112" height="8" rx="4" />
      <g className={styles.altC2Pendule}>
        <path className={styles.altFin} d="M160 30 V112" />
        <circle className={styles.cOr} cx="160" cy="126" r="15" />
        <circle className={styles.cFond} cx="155" cy="121" r="4" opacity="0.7" />
      </g>
      <Interrogation x={160} y={166} echelle={1.5} cls={styles.altC2Q} />
    </svg>
  );
}

// --- C3 : une oreille stylisée sur laquelle de petits points s'allument puis s'éteignent ; un fin
//     rayon passe et s'efface

const POINTS_OREILLE = [
  { x: 186, y: 38, cls: styles.altC3P1 },
  { x: 214, y: 62, cls: styles.altC3P2 },
  { x: 222, y: 96, cls: styles.altC3P3 },
  { x: 206, y: 126, cls: styles.altC3P4 },
  { x: 188, y: 150, cls: styles.altC3P5 },
];

function C3() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une oreille stylisée, avec de petits points sur son bord qui s'allument puis s'éteignent l'un après l'autre ; un fin rayon la traverse puis s'efface."
    >
      <path
        className={styles.cRose}
        d="M158 26 C206 22 238 60 230 104 C224 138 200 146 196 168 C193 186 170 192 162 176 C154 160 168 150 160 134 C122 140 96 112 102 76 C106 44 132 28 158 26 Z"
      />
      <path className={styles.altHelix} d="M158 50 C190 48 208 78 200 104 C194 124 174 126 172 108" />
      {POINTS_OREILLE.map(({ x, y, cls }) => (
        <g key={x}>
          {/* le point éteint, là sur l'image fixe ; le point allumé, qui ne paraît que pendant le mouvement */}
          <circle className={styles.cGris} cx={x} cy={y} r="5" />
          <circle className={`${styles.cOr} ${cls}`} cx={x} cy={y} r="7" />
        </g>
      ))}
      <path className={`${styles.altRayon} ${styles.altC3Rayon}`} d="M70 30 L130 160" />
    </svg>
  );
}

// --- C4 : un petit flacon et une feuille ; le flacon monte sur une étagère haute, hors de portée d'un
//     enfant ; à côté, une croix verte de pharmacie s'allume

function C4() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Une feuille posée au sol ; un petit flacon monte sur une étagère haute, hors de portée d'un enfant qui lève la tête ; à côté, une croix verte de pharmacie s'allume."
    >
      <rect className={styles.cSol} x="14" y="172" width="292" height="3" rx="1.5" />
      {/* la feuille, restée au sol */}
      <g transform="translate(66 170)">
        <path className={styles.cVertFonce} d="M0 0 C-22 -10 -20 -36 0 -48 C20 -36 22 -10 0 0 Z" />
        <path className={styles.altNervure} d="M0 -2 V-36" />
      </g>
      {/* l'étagère haute et son flacon : sur l'image fixe, il y est posé */}
      <rect className={styles.cSacFonce} x="196" y="58" width="96" height="6" rx="3" />
      <rect className={styles.cSacFonce} x="206" y="64" width="6" height="14" rx="2" />
      <rect className={styles.cSacFonce} x="276" y="64" width="6" height="14" rx="2" />
      <g className={styles.altC4Flacon}>
        <rect className={styles.cVert} x="228" y="30" width="22" height="28" rx="7" />
        <rect className={styles.cVertFonce} x="234" y="22" width="10" height="9" rx="3" />
      </g>
      {/* l'enfant, bien plus bas que l'étagère, la tête levée */}
      <Personne x={246} y={172} echelle={1.1} cls={styles.cBleuFonce} />
      {/* la croix de pharmacie, qui s'allume */}
      <g className={styles.altC4Croix}>
        <rect className={styles.cVertFonce} x="112" y="46" width="14" height="44" rx="3" />
        <rect className={styles.cVertFonce} x="97" y="61" width="44" height="14" rx="3" />
      </g>
    </svg>
  );
}

// --- C5 : un chemin en montée avec deux rampes (comme en L4 A7) ; sur le bas-côté, une silhouette qui
//     marche et une vague qui retombe

/** Hauteur de la pente à l'abscisse `x` (du bas à gauche vers le haut à droite). */
function pente(x: number): number {
  return 180 - 0.375 * (x - 16);
}

function Rampe({ ecart, cls }: { ecart: number; cls: string }) {
  const y = (x: number) => (pente(x) - ecart).toFixed(1);
  return (
    <g>
      <path className={`${styles.tRampe} ${cls}`} d={`M28 ${y(28)} L300 ${y(300)}`} />
      {[60, 150, 240].map((x) => (
        <path key={x} className={`${styles.tPoteau} ${cls}`} d={`M${x} ${pente(x).toFixed(1)} V${y(x)}`} />
      ))}
    </g>
  );
}

function C5() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un chemin en montée, avec deux rampes le long du chemin ; sur le bas-côté, une silhouette marche d'un pas régulier, et plus loin une vague se lève puis retombe."
    >
      <path className={styles.cVert} d={`M16 ${pente(16)} L304 ${pente(304)} L304 196 L16 196 Z`} />
      <Rampe ecart={58} cls={styles.tRampeAccompagnement} />
      <Rampe ecart={36} cls={styles.tRampeManque} />
      <g className={styles.altC5Marcheur}>
        <Personne x={92} y={186} echelle={1.15} />
      </g>
      <path className={`${styles.cEau} ${styles.altC5Vague}`} d="M214 192 C214 156 238 134 264 142 C252 148 250 160 256 168 C264 178 286 178 298 192 Z" />
    </svg>
  );
}

// --- C6 : deux chemins se rejoignent en un seul ; une étiquette vierge se décroche d'un panneau et tombe

function C6() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Deux chemins se rejoignent en un seul, sur lequel une personne avance ; à droite, une étiquette vierge se décroche d'un panneau et tombe."
    >
      <path className={styles.tSente} d="M30 184 C70 154 110 124 150 112" />
      <path className={`${styles.tSente} ${styles.altC6Droite}`} d="M244 184 C214 154 190 124 168 112" />
      <path className={styles.tSente} d="M160 116 V34" />
      <Personne x={160} y={92} echelle={1.2} />
      {/* le panneau et son poteau */}
      <rect className={styles.cSacFonce} x="284" y="52" width="6" height="86" rx="3" />
      <rect className={styles.cSac} x="250" y="40" width="64" height="26" rx="5" />
      {/* l'étiquette : accrochée sur le panneau pendant le mouvement, tombée sur l'image fixe */}
      <g className={styles.altC6Etiquette}>
        <path className={styles.altCordon} d="M268 66 V74" />
        <rect className={styles.cOr} x="256" y="74" width="24" height="30" rx="5" />
        <circle className={styles.cFond} cx="268" cy="82" r="2.6" />
        <rect className={styles.cFond} x="261" y="90" width="14" height="3" rx="1.5" />
        <rect className={styles.cFond} x="261" y="96" width="9" height="3" rx="1.5" />
      </g>
    </svg>
  );
}

// --- C7 : un combiné affiche « 39 89 » ; à côté, une ordonnance se plie et entre dans une enveloppe

function C7() {
  return (
    <svg
      viewBox={VUE}
      role="img"
      aria-label="Un téléphone dont l'écran affiche 39 89 ; à côté, une ordonnance se plie et entre dans une enveloppe."
    >
      {/* l'ordonnance, pliée sur l'image fixe : on n'en voit que le haut, au-dessus de l'enveloppe */}
      <g className={styles.altC7Feuille}>
        <rect className={styles.cSol} x="52" y="96" width="68" height="60" rx="5" />
        <rect className={styles.cGris} x="62" y="106" width="34" height="3.5" rx="1.75" />
        <rect className={styles.cGris} x="62" y="116" width="46" height="3.5" rx="1.75" />
      </g>
      {/* l'enveloppe */}
      <rect className={styles.cOr} x="36" y="120" width="100" height="62" rx="7" />
      <path className={styles.cTirelireFonce} d="M36 127 a7 7 0 0 1 7 -7 H129 a7 7 0 0 1 7 7 L86 158 Z" />
      {/* le téléphone */}
      <rect className={`${styles.cHalo} ${styles.altC7Halo}`} x="180" y="26" width="116" height="164" rx="22" />
      <rect className={styles.cEncre} x="192" y="38" width="92" height="140" rx="16" />
      <rect className={styles.cSol} x="200" y="52" width="76" height="112" rx="8" />
      <text className={styles.chiffre} x="238" y="116">
        39 89
      </text>
    </svg>
  );
}

// --- Vignette de la tuile : trois petits objets (une aiguille fine, une goutte, une spirale) devant une
//     loupe (fixe, comme toute vignette : la loupe ne passe pas hors d'un écran de dossier).

function Vignette() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect className={styles.altVignetteFond} width="48" height="48" rx="12" />
      <g transform="translate(12 30) scale(0.7)">
        <Aiguille />
      </g>
      <g transform="translate(24 31) scale(0.7)">
        <Goutte />
      </g>
      <g transform="translate(36 30) scale(0.6)">
        <Spirale />
      </g>
      <circle className={styles.altVignetteLoupe} cx="24" cy="21" r="10" />
      <path className={styles.altVignetteLoupe} d="M31 28 L37 34" />
    </svg>
  );
}

export const ILLUSTRATIONS_METHODES_ALTERNATIVES: Readonly<Record<IdIllustration, () => ReactElement>> = {
  'alt-m1': C1,
  'alt-m2': C2,
  'alt-m3': C3,
  'alt-m4': C4,
  'alt-m5': C5,
  'alt-m6': C6,
  'alt-m7': C7,
  'alt-vignette': Vignette,
};
