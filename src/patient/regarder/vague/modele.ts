import { borner, type ImagesFixes } from '../types';

/**
 * Le modèle de « La vague » (P15/S8, T3) : tout ce que la scène peint, calculé sans toile ni
 * horloge — à partir du temps de la séquence (`t`, en secondes), de sa progression (`p`, 0 à 1) et
 * d'une graine. Porté de la maquette (`design/maquettes/regarder.html`, l. 612-713, reprise de
 * `animations-envie.html`, version 3) ; `Vague.tsx` ne fait que peindre ce que ce module rend.
 *
 * Deux écarts à la maquette, voulus :
 *  - ce que la maquette accumulait image par image (le décalage des nuages, les embruns tirés au
 *    hasard) est ici une **fonction du temps** : en pause la scène se fige, et la même graine au
 *    même instant donne la même image ;
 *  - les repères des sources (doc L3-regarder, « Ce que le code devra savoir », C19) : les reflets du
 *    soleil ne scintillent plus (lueur lente au lieu d'un clignement), l'écume est plus douce.
 */

/** Le repère de la scène (celui de la maquette), en px. */
export const W = 280;
export const H = 330;

/** État de repos (vignette, images fixes) : la maquette fige la scène à 12 s, la vignette à 0,30. */
export const T_REPOS_S = 12;
export const P_REPOS = 0.3;

/** Mouvement réduit (planche 6) : quatre images, une par phrase. */
export const FIXE_VAGUE: ImagesFixes = { bornes: [0.28, 0.55, 0.88], images: [0.14, 0.42, 0.72, 0.95] };

const PI = Math.PI;

/** La hauteur de la vague (0 à 1) selon la progression : la mer monte, puis redescend. */
export function intensite(p: number): number {
  return Math.exp(-(((p - 0.42) / 0.24) ** 2));
}

/** Fonction d'erreur (Abramowitz et Stegun 7.1.26 ; écart < 1,5·10⁻⁷). */
export function erf(x: number): number {
  const s = x < 0 ? -1 : 1;
  const a = Math.abs(x);
  const k = 1 / (1 + 0.3275911 * a);
  const y = 1 - ((((1.061405429 * k - 1.453152027) * k + 1.421413741) * k - 0.284496736) * k + 0.254829592) * k * Math.exp(-a * a);
  return s * y;
}

/** ∫₀ᵖ intensite(u) du. */
function integraleIntensite(p: number): number {
  return ((0.24 * Math.sqrt(PI)) / 2) * (erf((p - 0.42) / 0.24) - erf(-0.42 / 0.24));
}

/**
 * Le décalage des nuages à `t` secondes (maquette : `vx += dt · (1 + 4 I)`, départ 20), sous forme
 * close : 20 + ∫₀ᵗ (1 + 4 I(s / D)) ds. Lents par temps calme, rapides au sommet ; au-delà de la
 * durée, la progression reste à 1 et les nuages continuent à la vitesse du calme.
 */
export function decalageNuages(t: number, dureeS: number): number {
  const tt = Math.max(0, t);
  if (!(dureeS > 0)) return 20 + tt * (1 + 4 * intensite(1));
  const avant = Math.min(tt, dureeS);
  let v = 20 + tt + 4 * dureeS * integraleIntensite(avant / dureeS);
  if (tt > dureeS) v += 4 * (tt - dureeS) * intensite(1);
  return v;
}

/** Le tirage de la maquette (`graine(s)`), pour que les nuages soient ceux qu'elle montre. */
export function suiteGraine(s: number): () => number {
  let e = s;
  return () => {
    e = (e * 16807) % 2147483647;
    return e / 2147483647;
  };
}

export interface Nuage {
  x0: number;
  y: number;
  echelle: number;
  vitesse: number;
}

/** Les quatre nuages de la maquette (graine 11) : fixes, la même scène pour tout le monde. */
export const NUAGES: readonly Nuage[] = (() => {
  const r = suiteGraine(11);
  return Array.from({ length: 4 }, () => ({
    x0: r() * (W + 160),
    y: H * (0.06 + r() * 0.2),
    echelle: 0.6 + r() * 0.6,
    vitesse: 3 + r() * 4,
  }));
})();

/** Abscisse d'un nuage pour un décalage donné : il traverse et revient par la gauche. */
export function xNuage(n: Nuage, decalage: number): number {
  return ((n.x0 + decalage * n.vitesse) % (W + 160)) - 80;
}

/** La surface de l'eau : hauteur du plan `k` (0 devant, 2 au loin) à l'abscisse `x`. */
export function hauteurEau(x: number, k: number, t: number, I: number): number {
  const amp = (5 + I * 30) * (1 - k * 0.25);
  const base = H * (0.68 + k * 0.07) - I * H * 0.22 * (1 - k * 0.3);
  return base + Math.sin(x * 0.022 * (1 + k * 0.3) + t * (1.1 - k * 0.2) + k * 2) * amp + Math.sin(x * 0.051 + t * 0.7 + k) * amp * 0.3;
}

/** Une mouette qui plane : position et battement d'ailes. */
export interface Mouette {
  x: number;
  y: number;
  battement: number;
}

export function mouettes(t: number): Mouette[] {
  return [0, 1, 2].map((i) => ({
    x: ((t * 13 * (1 + i * 0.3) + i * 95) % (W + 80)) - 40,
    y: H * 0.24 + i * 13 + Math.sin(t * 0.9 + i * 2) * 8,
    battement: Math.sin(t * 3 + i) * 3,
  }));
}

/** Le dauphin, par mer calmée : un saut toutes les 5 s, ou rien. */
export function dauphin(t: number, p: number, I: number): { x: number; y: number; angle: number } | null {
  if (p <= 0.66) return null;
  const u = (t % 5) / 1.3;
  if (u >= 1) return null;
  const x = 40 + ((Math.floor(t / 5) * 67) % 130) + u * 50;
  return { x, y: hauteurEau(x, 1, t, I) + 6 - Math.sin(u * PI) * 34, angle: -0.95 + 1.9 * u };
}

/** Le phare, à l'horizon : sa base suit l'eau du fond ; son feu s'allume quand la mer grossit. */
export function phare(t: number, I: number): { y: number; feu: number } {
  return { y: hauteurEau(44, 2, t, I) + 4, feu: borner((I - 0.3) * 2) * (0.5 + 0.5 * Math.sin(t * 2.2)) };
}

/** Le bateau, au milieu, posé sur l'eau du premier plan et penché selon sa pente. */
export function bateau(t: number, I: number): { x: number; y: number; pente: number } {
  const x = W / 2;
  return {
    x,
    y: hauteurEau(x, 0, t, I),
    pente: Math.atan((hauteurEau(x + 6, 0, t, I) - hauteurEau(x - 6, 0, t, I)) / 12),
  };
}

/**
 * Les reflets du soleil sur l'eau calme (plan 1). Maquette adoucie (C19, « aucun scintillement net
 * du soleil sur l'eau ») : une lueur qui varie lentement (période d'environ 12 s), jamais un
 * clignement, et deux fois moins vive.
 */
export function reflets(t: number, I: number): { x: number; y: number; alpha: number }[] {
  const calme = borner(1 - I * 2.4);
  return Array.from({ length: 14 }, (_, i) => {
    const x = (i * 53 + t * 8) % W;
    return {
      x,
      y: hauteurEau(x, 1, t, I) + 7 + (i % 4) * 6,
      alpha: calme * 0.3 * (0.6 + 0.4 * Math.sin(t * 0.5 + i * 1.7)),
    };
  });
}

/** L'écume des crêtes du plan `k` : opacité (adoucie, C19) et épaisseur. */
export function ecume(k: number, I: number): { alpha: number; largeur: number } {
  return { alpha: (0.18 + 0.34 * I) * (1 - k * 0.25), largeur: 1.5 + I * 2.5 * (1 - k * 0.3) };
}

/** Mélange de deux couleurs RVB, en `rgba(…)`. */
export function melange(a: readonly number[], b: readonly number[], k: number, alpha = 1): string {
  const m = borner(k);
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * m);
  return `rgba(${c(0)},${c(1)},${c(2)},${alpha})`;
}

/** Les teintes des trois plans d'eau, par temps calme ; elles foncent avec la vague. */
const TEINTES = [
  [59, 108, 140],
  [96, 150, 184],
  [150, 190, 214],
] as const;

export function teinteMer(k: number, I: number): string {
  return melange(TEINTES[k], [36 + k * 30, 74 + k * 26, 104 + k * 24], I * 0.7);
}

/* ---------- Les embruns : déterministes ---------- */

/** Pas de tirage des embruns (la maquette tirait à chaque image, à 60 images par seconde). */
export const PAS_EMBRUN_S = 1 / 60;
/** Durée de vie d'un embrun (s) et nombre maximal à l'écran (maquette). */
export const VIE_EMBRUN_S = 1.1;
export const MAX_EMBRUNS = 70;

/** Un tirage dans [0, 1[ propre à (graine, pas, canal) : la même entrée rend toujours la même valeur. */
export function tirage(graine: number, pas: number, canal: number): number {
  let h = (graine ^ Math.imul(pas + 1, 0x9e3779b1) ^ Math.imul(canal + 1, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** Une graine entière tirée d'un nombre de [0, 1[ (le `hasard` de la scène). */
export function graineDe(x: number): number {
  return Math.floor(borner(Number.isFinite(x) ? x : 0) * 0xfffffffe) >>> 0;
}

export interface Embrun {
  x: number;
  y: number;
  alpha: number;
}

/**
 * Les embruns présents à `t` : projetés quand la vague est haute (intensité > 0,45, probabilité
 * 0,7 · I par pas), lancés depuis la crête du premier plan, retombant sous la pesanteur de la
 * maquette (190 px/s²), effacés en 1,1 s. Fonction du temps et de la graine seulement.
 */
export function embruns(t: number, dureeS: number, graine: number): Embrun[] {
  const liste: Embrun[] = [];
  if (!(t > 0) || !(dureeS > 0)) return liste;
  const premier = Math.max(0, Math.ceil((t - VIE_EMBRUN_S) / PAS_EMBRUN_S));
  const dernier = Math.floor(t / PAS_EMBRUN_S);
  for (let j = premier; j <= dernier && liste.length < MAX_EMBRUNS; j++) {
    const tj = j * PAS_EMBRUN_S;
    const age = t - tj;
    if (age < 0 || age >= VIE_EMBRUN_S) continue;
    const I = intensite(borner(tj / dureeS));
    if (I <= 0.45 || tirage(graine, j, 0) >= I * 0.7) continue;
    const ex = tirage(graine, j, 1) * W;
    const vx = 10 + tirage(graine, j, 2) * 30;
    const vy = -30 - tirage(graine, j, 3) * 60;
    liste.push({
      x: ex + vx * age,
      y: hauteurEau(ex, 0, tj, I) + vy * age + 95 * age * age,
      alpha: 0.8 * (1 - age / VIE_EMBRUN_S),
    });
  }
  return liste;
}

/* ---------- L'image entière ---------- */

/** Ce que la scène reçoit pour peindre une image. */
export interface EntreeVague {
  /** Secondes écoulées dans la séquence. */
  t: number;
  /** Progression montrée (0 à 1). */
  p: number;
  dureeS: number;
  graine: number;
  /** Faux : image fixe (vignette, mouvement réduit) — nuages au repos, aucun embrun. */
  actif: boolean;
}

/** Tout ce qu'il y a à peindre à un instant donné. */
export interface ImageVague {
  I: number;
  ciel: { haut: string; bas: string };
  halo: number;
  soleil: number;
  nuages: { x: number; y: number; echelle: number }[];
  couleurNuage: string;
  mouettes: Mouette[];
  phare: { y: number; feu: number };
  dauphin: { x: number; y: number; angle: number } | null;
  bateau: { x: number; y: number; pente: number };
  embruns: Embrun[];
  reflets: { x: number; y: number; alpha: number }[];
}

export function imageVague({ t, p, dureeS, graine, actif }: EntreeVague): ImageVague {
  const pb = borner(p);
  const I = intensite(pb);
  const decalage = actif ? decalageNuages(t, dureeS) : 20;
  return {
    I,
    ciel: { haut: melange([150, 200, 232], [112, 136, 162], I), bas: melange([244, 236, 218], [190, 204, 216], I) },
    halo: 0.7 - 0.5 * I,
    soleil: 1 - 0.6 * I,
    nuages: NUAGES.map((n) => ({ x: xNuage(n, decalage), y: n.y, echelle: n.echelle })),
    couleurNuage: melange([255, 255, 255], [138, 150, 168], I, 0.88),
    mouettes: mouettes(t),
    phare: phare(t, I),
    dauphin: dauphin(t, pb, I),
    bateau: bateau(t, I),
    embruns: actif ? embruns(t, dureeS, graine) : [],
    reflets: reflets(t, I),
  };
}
