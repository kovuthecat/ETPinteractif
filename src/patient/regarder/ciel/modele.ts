import { borner, type ImagesFixes } from '../types';

/**
 * Le modèle du « Ciel qui se dégage » (P15/S9) : tout ce que la scène peint, calculé sans toile ni
 * horloge — à partir du temps de la séquence (`t`, en secondes) et de sa progression (`p`, 0 à 1).
 * Porté de la maquette (`design/maquettes/animations-envie.html`, l. 475-578, reprise telle quelle
 * dans `regarder.html`, l. 718-821) ; `Ciel.tsx` ne fait que peindre ce que ce module rend.
 *
 * Ce qu'on voit : une averse sur une prairie ; les nuages, sombres et bousculés par le vent,
 * s'éclaircissent et se défont un à un ; le soleil perce, des rais de lumière passent, un
 * arc-en-ciel paraît quand la pluie a cessé ; des feuilles passent tant que le vent souffle ; l'arbre
 * et les herbes, couchés par le vent, se redressent ; le moulinet ralentit ; les oiseaux reviennent
 * avec le bleu. Des nuages d'averse, pleins et rebondis : rien qui évoque autre chose que la météo
 * (« Forme arrêtée », planche 7 — le dessin de la maquette, sans retouche).
 *
 * Écarts à la maquette, voulus (comme pour la vague) :
 *  - ce que la maquette accumulait image par image (le décalage du vent `vx`, la rotation du
 *    moulinet) est ici une **fonction du temps**, sous forme close : en pause la scène se fige, et le
 *    même instant donne la même image ;
 *  - le chant d'oiseau que la maquette tirait au hasard n'est pas joué : la planche 3 ne fabrique
 *    aucun son pour le ciel, les oiseaux viennent de la boucle enregistrée (`regarder.html` le
 *    laissait déjà aux boucles).
 */

/** Le repère de la scène (celui de la maquette), en px. */
export const W = 280;
export const H = 330;
/** La ligne de la prairie. */
export const SOL = H * 0.8;

/** État de repos (vignette, images fixes) : la maquette fige la scène à 14 s, la vignette à 0,35. */
export const T_REPOS_S = 14;
export const P_REPOS = 0.35;

/** Mouvement réduit (planche 6) : quatre images, une par phrase. */
export const FIXE_CIEL: ImagesFixes = { bornes: [0.3, 0.62, 0.9], images: [0.15, 0.46, 0.76, 0.96] };

const PI = Math.PI;

/** Montée douce de 0 à 1 (maquette : `doux`). */
export function doux(u: number): number {
  return 0.5 - 0.5 * Math.cos(PI * borner(u));
}

/** L'agitation du ciel, de 1 (averse, vent fort) à 0 (ciel clair, air calme) : A = 1 − doux(p / 0,9). */
export function agitation(p: number): number {
  return 1 - doux(p / 0.9);
}

/** ∫₀ᴾ agitation(u) du (nulle au-delà de 0,9 : le ciel est clair). */
export function integraleAgitation(P: number): number {
  const q = Math.min(Math.max(0, P), 0.9);
  return 0.5 * q + (0.45 / PI) * Math.sin((PI * q) / 0.9);
}

/**
 * Le vent à `t` secondes, sous forme close (maquette : `vx += dt · (0,5 + 3,2 A)`, départ 30 ;
 * `rot += dt · (0,8 + 14 A)`, départ 0). `vx` pousse nuages et feuilles, `rot` fait tourner le
 * moulinet. Au-delà de la durée, l'air est calme : les deux continuent à leur vitesse la plus lente.
 */
export function vent(t: number, dureeS: number): { vx: number; rot: number } {
  const tt = Math.max(0, t);
  const souffle = dureeS > 0 ? dureeS * integraleAgitation(Math.min(1, tt / dureeS)) : 0;
  return { vx: 30 + 0.5 * tt + 3.2 * souffle, rot: 0.8 * tt + 14 * souffle };
}

/** Le tirage de la maquette (`graine(s)`), pour que les nuages soient ceux qu'elle montre. */
export function suiteGraine(s: number): () => number {
  let e = s;
  return () => {
    e = (e * 16807) % 2147483647;
    return e / 2147483647;
  };
}

export interface NuageCiel {
  x: number;
  y: number;
  /** Taille. */
  s: number;
  /** Vitesse dans le vent. */
  v: number;
  /** Teinte (0 : le plus sombre). */
  g: number;
  /** Clarté du ciel à laquelle ce nuage s'est défait. */
  seuil: number;
  /** Phase de son balancement. */
  ph: number;
}

export interface FeuilleCiel {
  x: number;
  y: number;
  ph: number;
  v: number;
}

/**
 * Les dix-sept nuages et les huit feuilles, tirés de la graine comme dans la maquette (même ordre
 * de tirage, nuages rangés du plus petit au plus grand, les petits derrière).
 */
export function elementsCiel(graine: number): { nuages: NuageCiel[]; feuilles: FeuilleCiel[] } {
  const r = suiteGraine(graine);
  const nuages: NuageCiel[] = [];
  for (let i = 0; i < 17; i++) {
    const x = r() * (W + 240);
    const y = H * (0.03 + r() * 0.5);
    const s = 0.75 + r() * 0.9;
    const v = 10 + r() * 16;
    const g = r();
    const ph = r() * 6;
    nuages.push({ x, y, s, v, g, seuil: 0.14 + (i / 17) * 0.8, ph });
  }
  nuages.sort((a, b) => a.s - b.s);
  const feuilles: FeuilleCiel[] = [];
  for (let i = 0; i < 8; i++) {
    const x = r() * W;
    const y = H * (0.15 + r() * 0.6);
    const ph = r() * 6;
    const v = 0.6 + r() * 0.8;
    feuilles.push({ x, y, ph, v });
  }
  return { nuages, feuilles };
}

/** Graine de la maquette : la même scène pour tout le monde. */
export const GRAINE_CIEL = 23;
const ELEMENTS = elementsCiel(GRAINE_CIEL);
export const NUAGES: readonly NuageCiel[] = ELEMENTS.nuages;
export const FEUILLES: readonly FeuilleCiel[] = ELEMENTS.feuilles;

/** Mélange de deux couleurs RVB, en `rgba(…)` (maquette : `mix`). */
export function melange(a: readonly number[], b: readonly number[], k: number, alpha = 1): string {
  const m = borner(k);
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * m);
  return `rgba(${c(0)},${c(1)},${c(2)},${alpha})`;
}

function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

/* ---------- Les éléments, un par un ---------- */

/** Les bosses d'un nuage (décalage x, décalage y, rayon x, rayon y), en unités de sa taille. */
export const BOSSES: readonly (readonly [number, number, number, number])[] = [
  [0, 0, 40, 13],
  [-26, -5, 22, 13],
  [-6, -13, 24, 15],
  [20, -9, 26, 14],
  [36, 2, 18, 9],
];

export interface NuagePeint {
  x: number;
  y: number;
  /** Taille montrée : le nuage s'étale un peu en se défaisant. */
  s: number;
  alpha: number;
  /** Le dessous du nuage, plus sombre. */
  dessous: string;
  dessus: string;
  /** Gonflement de chaque bosse (1 : au repos). */
  gonfle: number[];
}

/**
 * Un nuage à l'instant `t` : visible tant que le ciel n'a pas atteint sa clarté `seuil` ; sombre par
 * averse, blanc quand le ciel s'éclaircit ; balancé et gonflé par le vent. `null` : il s'est défait.
 */
export function nuagePeint(n: NuageCiel, t: number, A: number, vx: number): NuagePeint | null {
  const C = 1 - A;
  const al = borner((n.seuil - C) / 0.16);
  if (al <= 0) return null;
  const sombre = [lerp(66, 124, n.g), lerp(74, 132, n.g), lerp(94, 148, n.g)];
  return {
    x: ((n.x + vx * n.v * 0.4) % (W + 240)) - 120,
    y: n.y + Math.sin(t * (0.6 + A * 1.6) + n.ph) * (2 + A * 7),
    s: n.s * (1 + (1 - al) * 0.5),
    alpha: al * 0.92,
    dessous: melange([sombre[0] - 22, sombre[1] - 22, sombre[2] - 18], [226, 232, 240], C * 1.1),
    dessus: melange(sombre, [255, 255, 255], C * 1.1),
    gonfle: BOSSES.map((_, j) => 1 + A * 0.14 * Math.sin(t * 2.3 + j * 1.7 + n.ph)),
  };
}

/** Nombre de traits de pluie (maquette). */
export const GOUTTES = 46;

/** L'averse : forte au début, elle s'arrête quand l'agitation retombe sous 0,55. */
export function pluie(t: number, A: number): { alpha: number; gouttes: { x: number; y: number }[] } {
  const force = borner((A - 0.55) * 2.2);
  if (force <= 0) return { alpha: 0, gouttes: [] };
  return {
    alpha: force * 0.55,
    gouttes: Array.from({ length: GOUTTES }, (_, i) => ({
      x: ((i * 37 + t * 150) % (W + 60)) - 30,
      y: (i * 61 + t * 520) % SOL,
    })),
  };
}

/** Les oiseaux reviennent quand le ciel est dégagé (clarté > 0,7). */
export function oiseaux(t: number, A: number): { alpha: number; liste: { x: number; y: number; battement: number }[] } {
  const ob = borner((1 - A - 0.7) * 4);
  if (ob <= 0) return { alpha: 0, liste: [] };
  return {
    alpha: ob * 0.8,
    liste: [0, 1, 2, 3].map((i) => ({
      x: ((t * 20 + i * 26) % (W + 160)) - 80,
      y: H * 0.32 + (i % 2 ? 1 : -1) * i * 5 + Math.sin(t * 0.8 + i) * 4,
      battement: Math.sin(t * 7 + i) * 4,
    })),
  };
}

/** Nombre de brins d'herbe au premier plan (maquette). */
export const BRINS = 44;

/** Les herbes hautes : couchées par le vent, puis droites. */
export function herbes(t: number, A: number): { x: number; h: number; pli: number }[] {
  return Array.from({ length: BRINS }, (_, i) => ({
    x: i * 6.6 - 4,
    h: 20 + ((i * 29) % 22),
    pli: A * 15 + Math.sin(t * (1.5 + A * 3) + i * 0.5) * (2.5 + A * 8),
  }));
}

/** Les feuilles emportées tant que le vent souffle (agitation > 0,2). */
export function feuilles(t: number, A: number, vx: number): { alpha: number; liste: { x: number; y: number; angle: number }[] } {
  const fe = borner((A - 0.2) * 3);
  if (fe <= 0) return { alpha: 0, liste: [] };
  return {
    alpha: fe,
    liste: FEUILLES.map((f) => ({
      x: ((f.x + vx * 30 * f.v) % (W + 40)) - 20,
      y: f.y + Math.sin(t * 3 * f.v + f.ph) * 16,
      angle: t * 5 * f.v + f.ph,
    })),
  };
}

/** L'arbre de la prairie : penché par le vent, il se redresse. */
export function pencheArbre(t: number, A: number): number {
  return A * 0.2 + Math.sin(t * (1.2 + A * 2.6)) * (0.03 + A * 0.14);
}

/* ---------- L'image entière ---------- */

/** Ce que la scène reçoit pour peindre une image. */
export interface EntreeCiel {
  /** Secondes écoulées dans la séquence. */
  t: number;
  /** Progression montrée (0 à 1). */
  p: number;
  dureeS: number;
  /** Faux : image fixe (vignette, mouvement réduit) — le vent au repos de la maquette. */
  actif: boolean;
}

/** Tout ce qu'il y a à peindre à un instant donné. */
export interface ImageCiel {
  /** Agitation (1 : averse) et clarté (1 − A). */
  A: number;
  C: number;
  ciel: { haut: string; bas: string };
  halo: number;
  soleil: number;
  rais: { alpha: number; x: number[] };
  arcEnCiel: number;
  nuages: NuagePeint[];
  pluie: { alpha: number; gouttes: { x: number; y: number }[] };
  oiseaux: { alpha: number; liste: { x: number; y: number; battement: number }[] };
  prairie: string;
  bois: string;
  arbre: { penche: number; feuillage: string; branche: number };
  moulinet: number;
  herbes: { couleur: string; brins: { x: number; h: number; pli: number }[] };
  feuilles: { alpha: number; liste: { x: number; y: number; angle: number }[] };
}

/** Le soleil, dans le ciel (maquette). */
export const SOLEIL = { x: W * 0.68, y: H * 0.2 } as const;

export function imageCiel({ t, p, dureeS, actif }: EntreeCiel): ImageCiel {
  const A = agitation(borner(p));
  const C = 1 - A;
  const { vx, rot } = actif ? vent(t, dureeS) : { vx: 30, rot: 0 };
  const nuages: NuagePeint[] = [];
  for (const n of NUAGES) {
    const peint = nuagePeint(n, t, A, vx);
    if (peint) nuages.push(peint);
  }
  return {
    A,
    C,
    ciel: { haut: melange([88, 100, 122], [86, 158, 222], C), bas: melange([150, 156, 168], [216, 236, 246], C) },
    halo: 0.15 + 0.6 * C,
    soleil: borner((C - 0.2) * 1.6),
    rais: {
      alpha: 0.16 * Math.sin(PI * borner(C * 1.15)),
      x: [0, 1, 2, 3].map((i) => SOLEIL.x - 150 + i * 62 + Math.sin(t * 0.3 + i) * 8),
    },
    arcEnCiel: borner((C - 0.55) * 3) * 0.5,
    nuages,
    pluie: pluie(t, A),
    oiseaux: oiseaux(t, A),
    prairie: melange([58, 80, 68], [112, 176, 104], C),
    bois: melange([40, 34, 30], [92, 66, 44], C),
    arbre: { penche: pencheArbre(t, A), feuillage: melange([38, 66, 52], [72, 146, 84], C), branche: Math.sin(t * 3) * A * 2 },
    moulinet: rot,
    herbes: { couleur: melange([46, 74, 58], [92, 158, 84], C), brins: herbes(t, A) },
    feuilles: feuilles(t, A, vx),
  };
}
