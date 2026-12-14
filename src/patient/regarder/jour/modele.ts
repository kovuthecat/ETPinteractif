import { borner, progressionA, progressionAffichee, type ImagesFixes } from '../types';

/**
 * Le modèle du « Lever du jour » (P15/S10) : tout ce que la scène peint, calculé sans toile ni
 * horloge — à partir du temps de la séquence (`t`, en secondes) et de sa progression (`p`, 0 à 1).
 * Porté de la maquette (`design/maquettes/animations-envie.html`, l. 583-676, reprise telle quelle
 * par `regarder.html`, l. 826-918) : la nuit, les étoiles, la lune qui descend, les lucioles, les
 * nuages qui passent du sombre au rose puis au blanc, le soleil qui monte avec ses rayons, les
 * oiseaux, la brume du matin, le lac et ses reflets, les roseaux. `Jour.tsx` ne fait que peindre ce
 * que ce module rend.
 *
 * Tout est déjà, dans la maquette, une fonction de `t` et de `p` (aucun état accumulé image par
 * image) : en pause la scène se fige, et le même instant donne toujours la même image. Les étoiles,
 * les lucioles et les nuages sont ceux de la maquette (graine 7), les mêmes pour tout le monde.
 *
 * Deux écarts à la maquette, voulus :
 *  - le chant d'oiseau que la maquette déclenchait au hasard est laissé à la boucle enregistrée
 *    (`regarder.html` l'ignorait déjà) : le modèle ne tire rien au hasard ;
 *  - l'opacité des nuages ne saute plus de 0,7 à 0,8 à mi-séquence : elle y glisse (repère des
 *    sources, doc L3-regarder, « Ce que le code devra savoir » : lever du jour sans saut de lumière).
 */

/** Le repère de la scène (celui de la maquette), en px. */
export const W = 280;
export const H = 330;
/** La ligne d'horizon : collines au-dessus, lac au-dessous. */
export const HORIZON = H * 0.76;

/** État de repos (vignette, images fixes) : la maquette fige la scène à 20 s, la vignette à 0,55. */
export const T_REPOS_S = 20;
export const P_REPOS = 0.55;

/** Mouvement réduit (planche 6) : trois images, une par phrase. */
export const FIXE_JOUR: ImagesFixes = { bornes: [0.35, 0.85], images: [0.17, 0.6, 0.94] };

const PI = Math.PI;

function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

/** Montée douce de 0 à 1 (maquette : `doux`). */
export function doux(u: number): number {
  return 0.5 - 0.5 * Math.cos(PI * borner(u));
}

/** Mélange de deux couleurs RVB, en `rgba(…)` (maquette : `mix`). */
export function melange(a: readonly number[], b: readonly number[], k: number, alpha = 1): string {
  const m = borner(k);
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * m);
  return `rgba(${c(0)},${c(1)},${c(2)},${alpha})`;
}

/* ---------- Le son ---------- */

/** Planche 3 : les oiseaux arrivent avec le jour. */
export function niveauOiseaux(p: number): number {
  return 0.9 * borner((p - 0.35) * 2.2);
}

/** Planche 3 : la nappe douce s'éclaire avec la lumière. */
export function niveauNappe(p: number): number {
  return 0.25 + 0.75 * borner(p);
}

/**
 * Le niveau de la nappe à l'instant `tMs` de la séquence : celui de l'image montrée — en mouvement
 * réduit, celle de l'étape (« le son garde ses fonds, aux niveaux de l'image montrée », planche 6),
 * comme les fonds que règle le cadre.
 */
export function niveauNappeA(tMs: number, dureeMs: number, mouvementReduit: boolean): number {
  return niveauNappe(progressionAffichee(FIXE_JOUR, progressionA(tMs, dureeMs), mouvementReduit));
}

/* ---------- Les éléments tirés une fois pour toutes ---------- */

/** Le tirage de la maquette (`graine(s)`). */
export function suiteGraine(s: number): () => number {
  let e = s;
  return () => {
    e = (e * 16807) % 2147483647;
    return e / 2147483647;
  };
}

export interface Etoile {
  x: number;
  y: number;
  rayon: number;
  phase: number;
}

export interface Luciole {
  x: number;
  y: number;
  phase: number;
  vitesse: number;
}

export interface NuageJour {
  x0: number;
  y: number;
  echelle: number;
  vitesse: number;
}

export interface Elements {
  etoiles: Etoile[];
  lucioles: Luciole[];
  nuages: NuageJour[];
}

/** Les éléments d'une graine, tirés dans l'ordre de la maquette : 46 étoiles, 10 lucioles, 4 nuages. */
export function elementsDe(graine: number): Elements {
  const r = suiteGraine(graine);
  const etoiles = Array.from({ length: 46 }, () => ({ x: r() * W, y: r() * H * 0.55, rayon: 0.6 + r() * 1.1, phase: r() * 6 }));
  const lucioles = Array.from({ length: 10 }, () => ({ x: r() * W, y: H * (0.56 + r() * 0.3), phase: r() * 6, vitesse: 0.4 + r() * 0.6 }));
  const nuages = Array.from({ length: 4 }, () => ({ x0: r() * W, y: H * (0.1 + r() * 0.3), echelle: 0.7 + r() * 0.6, vitesse: 4 + r() * 5 }));
  return { etoiles, lucioles, nuages };
}

/** Ceux de la maquette (graine 7) : la même scène pour tout le monde. */
export const ELEMENTS: Elements = elementsDe(7);

/* ---------- Chaque élément, à l'instant t et à la progression p ---------- */

/** Le ciel, de la nuit au jour : du bleu nuit au bleu clair en haut, à une lueur dorée à l'horizon. */
export function ciel(p: number): { haut: string; bas: string } {
  return { haut: melange([22, 28, 58], [140, 190, 226], p), bas: melange([44, 52, 90], [250, 206, 150], p) };
}

/** Les étoiles, qui palpitent doucement et pâlissent avec le jour. */
export function etoiles(t: number, p: number): { x: number; y: number; rayon: number; alpha: number }[] {
  const a = borner(1 - p * 1.7);
  return ELEMENTS.etoiles.map((e) => ({ x: e.x, y: e.y, rayon: e.rayon, alpha: a * (0.6 + 0.4 * Math.sin(t * 1.5 + e.phase)) }));
}

/** La lune descend et s'efface ; un second disque, couleur du ciel, en fait un croissant. */
export function lune(p: number): { x: number; y: number; alpha: number; ombre: string } {
  const alpha = borner(1 - p * 2.2);
  return { x: W * 0.78, y: H * 0.14 + p * H * 0.3, alpha, ombre: melange([24, 30, 62], [150, 194, 224], p, alpha) };
}

/** Le soleil monte de derrière les collines ; son halo grandit, ses rayons tournent lentement. */
export function soleil(t: number, p: number): { x: number; y: number; halo: number; rayons: number; angle: number } {
  return {
    x: W / 2,
    y: lerp(HORIZON + 30, H * 0.3, doux(p)),
    halo: 0.25 + 0.45 * borner(p),
    rayons: 0.1 * borner((p - 0.35) * 3),
    angle: t * 0.05,
  };
}

/** Les nuages dérivent ; ils traversent et reviennent par la gauche. */
export function nuages(t: number): { x: number; y: number; echelle: number }[] {
  return ELEMENTS.nuages.map((n) => ({ x: ((n.x0 + t * n.vitesse) % (W + 160)) - 80, y: n.y, echelle: n.echelle }));
}

/** Leur teinte : sombres, puis roses, puis blancs — sans saut d'opacité à mi-chemin. */
export function couleurNuages(p: number): string {
  if (p < 0.5) return melange([52, 58, 96], [244, 170, 150], p * 2, 0.7);
  return melange([244, 170, 150], [255, 255, 255], (p - 0.5) * 2, Number((0.7 + 0.2 * borner(p - 0.5)).toFixed(3)));
}

export interface Oiseau {
  x: number;
  y: number;
  battement: number;
}

/** Les oiseaux arrivent avec le jour : cinq, en vol, qui battent des ailes. */
export function oiseaux(t: number, p: number): { alpha: number; liste: Oiseau[] } {
  const alpha = 0.8 * borner((p - 0.4) * 5);
  const liste = [0, 1, 2, 3, 4].map((i) => ({
    x: ((t * 22 + i * 24) % (W + 160)) - 80,
    y: H * 0.24 + (i % 2 ? 1 : -1) * i * 5 + Math.sin(t * 0.8 + i) * 4,
    battement: Math.sin(t * 7 + i) * 4,
  }));
  return { alpha, liste };
}

/** Les deux collines (la seconde porte l'arbre), de la nuit au vert du matin. */
export function collines(p: number): { loin: string; pres: string } {
  return { loin: melange([26, 32, 54], [104, 156, 124], p), pres: melange([16, 20, 38], [66, 118, 92], p) };
}

/** La brume du matin, qui passe puis se dissipe : trois bancs qui glissent au ras de l'horizon. */
export function brume(t: number, p: number): { alpha: number; bancs: { x: number; y: number }[] } {
  const br = 0.4 * Math.sin(PI * borner(p * 1.1));
  return {
    alpha: Math.max(0, br * 0.5),
    bancs: [0, 1, 2].map((i) => ({ x: ((i * 130 + t * 6) % (W + 200)) - 100, y: HORIZON - 8 - i * 9 })),
  };
}

/** Le lac reflète le ciel. */
export function lac(p: number): { haut: string; bas: string } {
  return { haut: melange([34, 42, 76], [248, 214, 172], p), bas: melange([16, 22, 44], [120, 170, 200], p) };
}

/** Le reflet du soleil sur le lac : dix traits qui ondulent lentement, plus vifs avec le jour. */
export function refletsSoleil(t: number, p: number): { x: number; y: number; largeur: number; alpha: number }[] {
  const rf = borner((p - 0.12) * 4);
  return Array.from({ length: 10 }, (_, i) => {
    const largeur = (10 + i * 6) * (0.6 + 0.4 * Math.sin(t * 2 + i * 1.3));
    return { x: W / 2 - largeur / 2, y: HORIZON + 5 + i * 7, largeur, alpha: rf * (0.15 + 0.5 * borner(p)) * (1 - i / 11) };
  });
}

/** Les roseaux du premier plan, qui bougent avec le vent. */
export function roseaux(t: number, p: number): { couleur: string; tiges: { x: number; hauteur: number; pointe: number }[] } {
  return {
    couleur: melange([8, 12, 24], [36, 76, 56], p),
    tiges: Array.from({ length: 9 }, (_, i) => ({
      x: i < 5 ? 8 + i * 8 : W - 44 + (i - 5) * 9,
      hauteur: 34 + ((i * 37) % 26),
      pointe: Math.sin(t * 1.2 + i) * 5,
    })),
  };
}

/** Les lucioles de la nuit, qui flottent, luisent doucement et s'éteignent avec le jour. */
export function lucioles(t: number, p: number): { x: number; y: number; alpha: number }[] {
  const lu = borner(1 - p * 2.5);
  return ELEMENTS.lucioles.map((e) => ({
    x: e.x + Math.sin(t * e.vitesse + e.phase) * 14,
    y: e.y + Math.cos(t * e.vitesse * 0.8 + e.phase) * 9,
    alpha: lu * (0.3 + 0.7 * Math.sin(t * 1.1 + e.phase) ** 2),
  }));
}

/* ---------- L'image entière ---------- */

/** Ce que la scène reçoit pour peindre une image. */
export interface EntreeJour {
  /** Secondes écoulées dans la séquence (pour une image fixe : l'instant de repos). */
  t: number;
  /** Progression montrée (0 à 1). */
  p: number;
}

/** Tout ce qu'il y a à peindre à un instant donné. */
export interface ImageJour {
  ciel: { haut: string; bas: string };
  etoiles: { x: number; y: number; rayon: number; alpha: number }[];
  lune: { x: number; y: number; alpha: number; ombre: string };
  soleil: { x: number; y: number; halo: number; rayons: number; angle: number };
  nuages: { x: number; y: number; echelle: number }[];
  couleurNuages: string;
  oiseaux: { alpha: number; liste: Oiseau[] };
  collines: { loin: string; pres: string };
  brume: { alpha: number; bancs: { x: number; y: number }[] };
  lac: { haut: string; bas: string };
  reflets: { x: number; y: number; largeur: number; alpha: number }[];
  roseaux: { couleur: string; tiges: { x: number; hauteur: number; pointe: number }[] };
  lucioles: { x: number; y: number; alpha: number }[];
}

export function imageJour({ t, p }: EntreeJour): ImageJour {
  const pb = borner(p);
  const tt = Math.max(0, t);
  return {
    ciel: ciel(pb),
    etoiles: etoiles(tt, pb),
    lune: lune(pb),
    soleil: soleil(tt, pb),
    nuages: nuages(tt),
    couleurNuages: couleurNuages(pb),
    oiseaux: oiseaux(tt, pb),
    collines: collines(pb),
    brume: brume(tt, pb),
    lac: lac(pb),
    reflets: refletsSoleil(tt, pb),
    roseaux: roseaux(tt, pb),
    lucioles: lucioles(tt, pb),
  };
}
