import type { ImagesFixes } from '../types';

/**
 * Le modèle de « Les ronds dans l'eau » (P15/S11) : tout ce que la scène peint, calculé sans toile ni
 * horloge. Porté de la maquette (`design/maquettes/regarder.html`, l. 920-1010, reprise de
 * `animations-envie.html`) ; `Ronds.tsx` ne fait que peindre ce que ce module rend.
 *
 * Ce qui bouge ici garde une mémoire (un poisson avance, une libellule vise un point, un rond naît et
 * s'élargit) : le modèle est donc un petit **simulateur** à pas fixe (`PAS_S`), pas une fonction
 * fermée du temps comme « La vague ». Il reste pur et rejouable :
 *  - il n'avance que vers le temps qu'on lui donne (`avancer`) : en pause, le temps ne bouge pas et
 *    rien ne change ;
 *  - tous ses tirages viennent d'une graine (le `hasard` injecté de la scène, tiré une fois) : la même
 *    graine, les mêmes appels, la même image — et, le pas étant fixe, la même image quelle que soit la
 *    cadence d'affichage ;
 *  - il n'y a ni fin ni décor qui s'éteint : au-delà de la durée de la séquence, les ronds continuent
 *    de naître seuls (planche 5, « l'animation continue »).
 * Le toucher n'est jamais nécessaire : les ronds naissent seuls, au rythme de la maquette.
 */

/** Le repère de la scène (celui de la maquette), en px. */
export const W = 280;
export const H = 330;

/** État de repos (vignette, image fixe) : la maquette fige la scène à 3,2 s, progression 0,30. */
export const T_REPOS_S = 3.2;
export const P_REPOS = 0.3;

/** Mouvement réduit (planche 6) : une seule image pour toute la séquence. */
export const FIXE_RONDS: ImagesFixes = { bornes: [], images: [P_REPOS] };

/** Les six notes du carillon (Hz), tirées au hasard à chaque rond (maquette). */
export const GAMME: readonly number[] = [392, 440, 523.25, 587.33, 659.25, 783.99];
/** Force (0 à 1) et durée (s) d'une note de carillon (maquette). */
export const FORCE_NOTE = 0.12;
export const DUREE_NOTE_S = 2.4;

/** Pas du simulateur (s) : fixe, pour que le résultat ne dépende pas de la cadence d'affichage. */
export const PAS_S = 1 / 60;
/** Retard maximal rattrapé en une fois (s) ; au-delà, le simulateur saute le surplus. */
export const SAUT_MAX_S = 20;
/** Durée de vie d'un rond (s), et nombre maximal à l'écran (le plus ancien s'efface d'abord). */
export const VIE_ROND_S = 4.5;
export const MAX_RONDS = 40;
/** Le premier rond naît seul à 0,3 s ; ensuite un rond toutes les 1,8 à 3,6 s (maquette). */
export const PREMIER_ROND_S = 0.3;
export const INTERVALLE_MIN_S = 1.8;
export const INTERVALLE_ALEA_S = 1.8;

/** Un poisson à moins de 75 × 60 px d'un rond né se sauve (maquette). */
const PORTEE_FUITE = { x: 75, y: 60 };

const MODULO = 2147483647;

/** Une graine entière valide pour `tirer`, d'après un nombre de [0, 1[ (le `hasard` de la scène). */
export function graineDe(x: number): number {
  const v = Number.isFinite(x) ? Math.min(Math.max(x, 0), 0.999999999) : 0;
  return 1 + Math.floor(v * (MODULO - 2));
}

export interface Rond {
  x: number;
  y: number;
  /** Instant de naissance (s). */
  t: number;
}

export interface Poisson {
  x: number;
  y: number;
  dir: 1 | -1;
  /** Vitesse de nage (px/s). */
  v: number;
  ph: number;
  /** Robe : 0 orange, 1 blanc à tache orange, 2 sombre. */
  k: number;
  /** Échelle. */
  s: number;
  /** Peur (1 juste après un rond proche, décroît vite) : il nage jusqu'à huit fois plus vite. */
  fuite: number;
}

export interface Libellule {
  x: number;
  y: number;
  /** Le point visé. */
  cx: number;
  cy: number;
  /** Temps d'arrêt restant (s) avant de repartir. */
  pause: number;
  /** Cap (radians). */
  a: number;
}

export interface EtatRonds {
  /** Instant atteint (s) ; multiple du pas, jamais en avance sur ce qu'on a demandé. */
  t: number;
  /** Instant du prochain rond né seul. */
  prochain: number;
  /** État du tirage (suite de la maquette, `graine(s)`). */
  rng: number;
  ronds: Rond[];
  poissons: Poisson[];
  lib: Libellule;
  feuille: { x: number; y: number };
  /** Les hauteurs (Hz) des notes nées depuis le dernier `prendreNotes`. */
  notes: number[];
  /** Combien de ronds sont nés seuls, sous le doigt, de la libellule (ceux-ci ne sonnent pas). */
  compteurs: { seuls: number; doigt: number; libellule: number };
}

/** Tire un nombre dans ]0, 1[ et avance l'état du tirage. */
function tirer(e: EtatRonds): number {
  e.rng = (e.rng * 16807) % MODULO;
  return e.rng / MODULO;
}

/**
 * L'état de départ. `repos` : l'état de la vignette et de l'image fixe (trois ronds déjà posés sur
 * l'eau, `t` = `T_REPOS_S`) ; sinon le début de la séquence (aucun rond, `t` = 0).
 */
export function creerEtat(graine: number, repos: boolean): EtatRonds {
  const g = Number.isFinite(graine) ? Math.floor(graine) : 1;
  return {
    t: repos ? T_REPOS_S : 0,
    prochain: PREMIER_ROND_S,
    rng: Math.min(Math.max(1, g), MODULO - 1),
    ronds: repos
      ? [
          { x: 96, y: 150, t: 1.2 },
          { x: 190, y: 214, t: 2.6 },
          { x: 130, y: 268, t: 0.2 },
        ]
      : [],
    poissons: [
      { x: 78, y: 206, dir: 1, v: 16, ph: 0, k: 0, s: 1, fuite: 0 },
      { x: 196, y: 128, dir: -1, v: 12, ph: 2, k: 1, s: 0.82, fuite: 0 },
      { x: 150, y: 292, dir: 1, v: 20, ph: 4, k: 2, s: 0.66, fuite: 0 },
    ],
    lib: { x: 182, y: 84, cx: 182, cy: 84, pause: 1.2, a: -0.4 },
    feuille: { x: 60, y: 246 },
    notes: [],
    compteurs: { seuls: 0, doigt: 0, libellule: 0 },
  };
}

function poserRond(e: EtatRonds, x: number, y: number): void {
  e.ronds.push({ x, y, t: e.t });
  if (e.ronds.length > MAX_RONDS) e.ronds.splice(0, e.ronds.length - MAX_RONDS);
}

/** Un rond qui sonne (né seul ou sous le doigt) : il pose sa note et fait fuir les poissons proches. */
function naitreEtSonner(e: EtatRonds, x: number, y: number): void {
  poserRond(e, x, y);
  e.notes.push(GAMME[Math.floor(tirer(e) * GAMME.length)]);
  for (const f of e.poissons) {
    if (Math.abs(f.x - x) < PORTEE_FUITE.x && Math.abs(f.y - y) < PORTEE_FUITE.y) {
      f.fuite = 1;
      f.dir = f.x < x ? -1 : 1;
    }
  }
}

/** Un pas (`PAS_S`) de la maquette. */
function unPas(e: EtatRonds): void {
  const dt = PAS_S;
  e.t += dt;
  const t = e.t;

  for (const f of e.poissons) {
    f.fuite *= Math.pow(0.25, dt);
    f.x += f.dir * f.v * (1 + f.fuite * 7) * dt;
    f.y += Math.sin(t * 0.5 + f.ph) * 5 * dt;
    if (f.x < -50 || f.x > W + 50) {
      f.dir = tirer(e) < 0.5 ? 1 : -1;
      f.x = f.dir > 0 ? -45 : W + 45;
      f.y = 60 + tirer(e) * (H - 100);
      f.fuite = 0;
    }
  }

  // Une feuille dérive d'un bord à l'autre.
  e.feuille.x += 7 * dt;
  if (e.feuille.x > W + 30) {
    e.feuille.x = -30;
    e.feuille.y = 150 + tirer(e) * 130;
  }

  // Des gouttes tombent seules : un rond, et sa note.
  if (t >= e.prochain) {
    naitreEtSonner(e, 40 + tirer(e) * (W - 80), 60 + tirer(e) * (H - 110));
    e.compteurs.seuls += 1;
    e.prochain = t + INTERVALLE_MIN_S + tirer(e) * INTERVALLE_ALEA_S;
  }
  e.ronds = e.ronds.filter((r) => t - r.t < VIE_ROND_S);

  // La libellule file d'un point à l'autre, s'arrête, effleure parfois l'eau (sans note).
  const L = e.lib;
  const dx = L.cx - L.x;
  const dy = L.cy - L.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist > 2) {
    const pas = Math.min(dist, 170 * dt);
    L.x += (dx / dist) * pas;
    L.y += (dy / dist) * pas;
    L.a = Math.atan2(dy, dx);
  } else {
    L.pause -= dt;
    if (L.pause <= 0) {
      if (tirer(e) < 0.35) {
        poserRond(e, L.x, L.y + 10);
        e.compteurs.libellule += 1;
      }
      L.cx = 24 + tirer(e) * (W - 48);
      L.cy = 44 + tirer(e) * (H - 100);
      L.pause = 0.6 + tirer(e) * 1.8;
    }
  }
}

/**
 * Avance le simulateur jusqu'au temps `t` (s). Un temps qui n'avance pas (pause) ou qui recule ne
 * change rien. Un retard de plus de `SAUT_MAX_S` est sauté (l'écran n'a rien montré pendant ce temps).
 */
export function avancer(e: EtatRonds, t: number): void {
  if (!Number.isFinite(t) || !(t > e.t)) return;
  if (t - e.t > SAUT_MAX_S) e.t = t - SAUT_MAX_S;
  while (e.t + PAS_S <= t + 1e-9) unPas(e);
}

/**
 * Un toucher en (`x`, `y`), dans le repère de la scène : un rond naît là, avec sa note, et les poissons
 * proches s'écartent. À appeler après `avancer` jusqu'au temps du toucher.
 */
export function toucher(e: EtatRonds, x: number, y: number): void {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  naitreEtSonner(e, Math.min(Math.max(x, 0), W), Math.min(Math.max(y, 0), H));
  e.compteurs.doigt += 1;
}

/** Les notes nées depuis le dernier appel (le tableau est vidé) : la scène les joue. */
export function prendreNotes(e: EtatRonds): number[] {
  return e.notes.splice(0, e.notes.length);
}

/* ---------- L'image ---------- */

export interface Anneau {
  x: number;
  y: number;
  /** Rayon horizontal ; le rayon vertical en est les 45 % (on voit l'eau en perspective). */
  ray: number;
  alpha: number;
}

/** Les trois anneaux d'un rond, à l'instant `t` : ils partent l'un après l'autre, 0,45 s d'écart. */
export function anneauxDe(r: Rond, t: number): Anneau[] {
  const age = t - r.t;
  const liste: Anneau[] = [];
  for (let j = 0; j < 3; j++) {
    const ray = (age - j * 0.45) * 36;
    if (ray <= 0) continue;
    liste.push({ x: r.x, y: r.y, ray, alpha: Math.max(0, 0.6 - age * 0.14 - j * 0.1) });
  }
  return liste;
}

/** Les trois nénuphars (x, y, rayon) ; le deuxième est en fleur. */
export const NENUPHARS: readonly (readonly [number, number, number])[] = [
  [50, 62, 27],
  [230, 252, 31],
  [236, 96, 19],
];

export interface ImageRonds {
  /** Les trois reflets de lumière, qui se déplacent lentement. */
  reflets: { x: number; y: number }[];
  poissons: { x: number; y: number; dir: 1 | -1; echelle: number; robe: number; queue: number }[];
  nenuphars: { x: number; y: number; r: number; fleur: boolean }[];
  feuille: { x: number; y: number; angle: number };
  anneaux: Anneau[];
  libellule: { x: number; y: number; angle: number; vol: number; tangage: number };
}

/** Tout ce qu'il y a à peindre à l'instant atteint par le simulateur. */
export function imageRonds(e: EtatRonds): ImageRonds {
  const t = e.t;
  return {
    reflets: [0, 1, 2].map((i) => ({
      x: W / 2 + Math.sin(t * 0.13 + i * 2.1) * 110,
      y: 70 + i * 100 + Math.cos(t * 0.17 + i) * 24,
    })),
    poissons: e.poissons.map((f) => ({
      x: f.x,
      y: f.y,
      dir: f.dir,
      echelle: f.s,
      robe: f.k,
      queue: Math.sin(t * (4 + f.fuite * 12) + f.ph),
    })),
    nenuphars: NENUPHARS.map(([x, y, r], j) => ({ x, y: y + Math.sin(t * 0.8 + j * 2) * 1.6, r, fleur: j === 1 })),
    feuille: { x: e.feuille.x, y: e.feuille.y + Math.sin(t * 0.9) * 2, angle: 0.4 + Math.sin(t * 0.5) * 0.5 },
    anneaux: e.ronds.flatMap((r) => anneauxDe(r, t)),
    libellule: {
      x: e.lib.x,
      y: e.lib.y,
      angle: e.lib.a,
      vol: 0.45 + 0.55 * Math.abs(Math.sin(t * 38)),
      tangage: Math.sin(t * 6) * 1.2,
    },
  };
}

/** Les robes des poissons (maquette). */
export const ROBES: readonly string[] = ['rgba(232,120,60,0.78)', 'rgba(246,240,228,0.72)', 'rgba(26,46,66,0.5)'];
