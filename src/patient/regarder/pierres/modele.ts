import { borner, type ImagesFixes } from '../types';

/**
 * Le modèle de « Les pierres » (P15/S12) : tout ce que la scène peint, calculé sans toile ni
 * horloge — à partir du temps de la séquence (`t`, en secondes), de sa progression (`p`, 0 à 1) et
 * du dernier toucher. Porté de la maquette (`design/maquettes/regarder.html`, animation `cairn`,
 * l. 1011-1083, reprise de `animations-envie.html`, l. 768-839) ; `Pierres.tsx` ne fait que peindre
 * ce que ce module rend.
 *
 * Sept pierres inégales se posent l'une sur l'autre, seules, au fil de la séquence (la pierre `i`
 * paraît à la progression i / 7, arrive du côté, hésite au-dessus de la pile, se pose en 1,5 s). La
 * pile penche sous un souffle de vent continu, et se balance, amortie, après chaque pose ou chaque
 * toucher. Des nuages passent, les herbes bougent, un papillon tourne autour de la pile et s'y pose
 * à la fin.
 *
 * Écarts à la maquette, voulus :
 *  - ce que la maquette retenait image par image (l'instant où chaque pierre paraît, le dernier
 *    choc) est ici une **fonction du temps** : la pierre `i` paraît à i / 7 de la durée, et le
 *    dernier choc est le plus récent des poses et des touchers passés. En pause la scène se fige ; la
 *    même entrée donne la même image ;
 *  - rien n'est tiré au hasard dans cette scène (la maquette non plus) : aucune graine.
 *
 * **Aucune chute** (doc L3-regarder, C18) : l'inclinaison est bornée (`INCLINAISON_MAX`), un
 * toucher ne s'ajoute pas au précédent — il le remplace —, et chaque pierre posée reste au-dessus de
 * celle qui la porte, quel que soit le nombre de touchers (testé).
 */

/** Le repère de la scène (celui de la maquette), en px. */
export const W = 280;
export const H = 330;

/** Le sol, où repose la première pierre. */
export const SOL = H * 0.86;

/** État de repos (vignette, images fixes) : la maquette fige la scène à 30 s, la vignette à 0,62. */
export const T_REPOS_S = 30;
export const P_REPOS = 0.62;

const PI = Math.PI;

/** Une pierre de la pile, telle que la maquette la décrit. */
export interface Pierre {
  largeur: number;
  hauteur: number;
  /** Décalage le long de la pierre du dessous (px). */
  decalage: number;
  /** Indice dans `TONS`. */
  teinte: 0 | 1 | 2;
}

/** Les sept pierres de la maquette, de bas en haut : inégales, dont une posée debout. */
export const PIERRES: readonly Pierre[] = [
  { largeur: 122, hauteur: 30, decalage: -6, teinte: 0 },
  { largeur: 98, hauteur: 24, decalage: 9, teinte: 1 },
  { largeur: 110, hauteur: 27, decalage: -10, teinte: 2 },
  { largeur: 76, hauteur: 21, decalage: 8, teinte: 0 },
  { largeur: 88, hauteur: 23, decalage: -7, teinte: 1 },
  { largeur: 32, hauteur: 44, decalage: 3, teinte: 2 },
  { largeur: 58, hauteur: 15, decalage: -2, teinte: 0 },
];

/** Nombre de pierres. */
export const N = PIERRES.length;

/** Les trois teintes de pierre (RVB). */
export const TONS: readonly (readonly [number, number, number])[] = [
  [168, 160, 150],
  [132, 140, 146],
  [196, 180, 158],
];

/** Mouvement réduit (planche 6) : une pierre de plus à chaque étape, déjà posée (sept images). */
export const FIXE_PIERRES: ImagesFixes = {
  bornes: [1, 2, 3, 4, 5, 6].map((i) => i / N),
  images: [...[1, 2, 3, 4, 5, 6].map((i) => i / N - 0.0001), 1],
};

/** Durée de l'arrivée d'une pierre, du côté jusqu'à la pile (s). */
export const ARRIVEE_S = 1.5;

/** Le souffle de vent continu : amplitude (rad) et pulsation (rad/s). */
export const VENT = 0.01;
const PULSATION_VENT = 0.9;

/** Le balancement après un choc : amortissement (1/s), pulsation (rad/s), durée (s). */
const AMORTI = 0.9;
const PULSATION_BALANCE = 5.2;
export const DUREE_BALANCE_S = 7;

/** Force d'un toucher (maquette) ; celle d'une pose va de 0,03 à 0,066. */
export const FORCE_TOUCHER = 0.07;

/**
 * La borne de l'inclinaison de la pile (rad) : le vent plus le plus fort des chocs. Jamais dépassée,
 * quel que soit le nombre de touchers.
 */
export const INCLINAISON_MAX = VENT + FORCE_TOUCHER;

/** Les notes des pierres posées (planche 3) : 196 × 2^(k/12) Hz, 1,2 s, force 0,16. */
export const DEMI_TONS = [0, 2, 4, 7, 9, 12, 14] as const;
export const DUREE_NOTE_S = 1.2;
export const FORCE_NOTE = 0.16;

export function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

/** Montée douce de 0 à 1 (maquette : `doux`). */
export function doux(u: number): number {
  return 0.5 - 0.5 * Math.cos(PI * borner(u));
}

/** L'instant (s) où la pierre `i` paraît : à la progression i / 7. */
export function naissance(i: number, dureeS: number): number {
  return (i / N) * dureeS;
}

/** L'instant (s) où la pierre `i` se pose sur la pile. */
export function instantPose(i: number, dureeS: number): number {
  return naissance(i, dureeS) + ARRIVEE_S;
}

/** Un choc qui fait balancer la pile : une pose, ou un toucher. */
export interface Choc {
  /** Instant du choc (s, temps de la séquence). */
  t: number;
  /** Sens du balancement. */
  sens: 1 | -1;
  force: number;
}

/** Le choc d'une pose (maquette) : de plus en plus fort vers le haut de la pile, sens alterné. */
export function chocDePose(i: number, dureeS: number): Choc {
  return { t: instantPose(i, dureeS), sens: i % 2 ? 1 : -1, force: 0.03 + i * 0.006 };
}

/** Le choc d'un toucher à l'abscisse `x` de la scène : la pile part de l'autre côté. */
export function chocDeToucher(t: number, x: number): Choc {
  return { t, sens: x < W / 2 ? 1 : -1, force: FORCE_TOUCHER };
}

/**
 * Le dernier choc passé à l'instant `t` : la plus récente des poses (en mouvement seulement) et des
 * touchers. Un choc remplace le précédent, il ne s'y ajoute jamais.
 */
export function dernierChoc(t: number, dureeS: number, touchers: readonly Choc[], actif: boolean): Choc | null {
  const candidats = actif ? [...PIERRES.map((_, i) => chocDePose(i, dureeS)), ...touchers] : [...touchers];
  let dernier: Choc | null = null;
  for (const c of candidats) {
    if (Number.isFinite(c.t) && c.t <= t && (dernier === null || c.t >= dernier.t)) dernier = c;
  }
  return dernier;
}

/**
 * L'inclinaison de la pile (rad) à l'instant `t` : le souffle de vent, plus le balancement amorti du
 * dernier choc pendant 7 s. Toujours dans [−INCLINAISON_MAX, INCLINAISON_MAX].
 */
export function inclinaison(t: number, choc: Choc | null): number {
  let th = VENT * Math.sin(t * PULSATION_VENT);
  if (choc) {
    const dc = t - choc.t;
    if (dc >= 0 && dc < DUREE_BALANCE_S) {
      const force = Math.min(FORCE_TOUCHER, Math.max(0, choc.force));
      th += choc.sens * force * Math.exp(-dc * AMORTI) * Math.sin(dc * PULSATION_BALANCE);
    }
  }
  return th;
}

/** Une pierre à peindre : centre, angle, demi-dimensions, couleur. */
export interface PierreDessinee {
  i: number;
  x: number;
  y: number;
  angle: number;
  demiLargeur: number;
  demiHauteur: number;
  /** Bosse du dessus (px). */
  bosse: number;
  couleur: string;
  /** Une veine claire (teinte 1). */
  veine: boolean;
  /** Arrivée terminée : la pierre est sur la pile. */
  posee: boolean;
}

/**
 * La pile à l'instant `t` : les pierres parues (progression ≥ i / 7), chacune à sa place, celles qui
 * arrivent encore en chemin. `actif` faux (vignette, images fixes) : les pierres parues sont déjà
 * posées. Rend aussi le nombre de pierres posées et le sommet de la dernière posée.
 */
export function pile(
  t: number,
  p: number,
  dureeS: number,
  th: number,
  actif: boolean,
): { pierres: PierreDessinee[]; posees: number; sommet: { x: number; y: number } } {
  const pierres: PierreDessinee[] = [];
  let x = W / 2;
  let y = SOL;
  let posees = 0;
  let sommet = { x: W / 2, y: H / 2 };
  for (let i = 0; i < N; i++) {
    if (p < i / N) break;
    const s = PIERRES[i];
    const u = actif ? borner((t - naissance(i, dureeS)) / ARRIVEE_S) : 1;
    const ai = (th * (i + 1)) / 2;
    x += (Math.sin(ai) * s.hauteur) / 2;
    y -= (Math.cos(ai) * s.hauteur) / 2;
    // Arrivée : la pierre vient du côté, hésite au-dessus de la pile, puis se pose.
    const cote = i % 2 ? 1 : -1;
    const ox = cote * (1 - doux(u / 0.6)) * 200;
    const oy = -46 * (1 - doux((u - 0.6) / 0.4)) - Math.sin(u * PI) * 6;
    const h2 = s.hauteur / 2;
    pierres.push({
      i,
      x: x + Math.cos(ai) * s.decalage + ox,
      y: y + Math.sin(ai) * s.decalage + oy,
      angle: ai + Math.sin(t * 5 + i) * 0.07 * (1 - u) + ((i % 3) - 1) * 0.03,
      demiLargeur: s.largeur / 2,
      demiHauteur: h2,
      bosse: (i % 3) * 2,
      couleur: `rgba(${TONS[s.teinte].join(',')},1)`,
      veine: s.teinte === 1,
      posee: u >= 1,
    });
    x += Math.sin(ai) * (h2 - 2);
    y -= Math.cos(ai) * (h2 - 2);
    if (u >= 1) {
      posees = i + 1;
      sommet = { x, y };
    }
  }
  return { pierres, posees, sommet };
}

/** Les deux nuages qui passent, lentement (maquette). */
export function nuages(t: number): { x: number; y: number }[] {
  return [0, 1].map((i) => ({ x: ((60 + i * 170 + t * (5 + i * 3)) % (W + 160)) - 80, y: H * (0.12 + i * 0.13) }));
}

/** Un brin d'herbe : pied, hauteur, et son écart au vent. */
export interface Brin {
  x: number;
  hauteur: number;
  vent: number;
}

/** Les herbes de part et d'autre de la pile, qui bougent avec le vent (maquette). */
export function herbes(t: number): Brin[] {
  const brins: Brin[] = [];
  [16, 30, 44, 236, 250, 266].forEach((hx, j) => {
    for (let b = 0; b < 4; b++) {
      brins.push({ x: hx + b * 3, hauteur: 16 + ((b * 7 + j * 5) % 16), vent: Math.sin(t * 1.4 + hx * 0.1 + b) * 5 });
    }
  });
  return brins;
}

/** Le papillon : il tourne autour de la pile, et s'y pose à la fin (progression 0,93 à 0,98). */
export function papillon(t: number, p: number, sommet: { x: number; y: number }): { x: number; y: number; aile: number } {
  const k = doux((p - 0.93) / 0.05);
  const px = W / 2 + Math.sin(t * 0.7) * 96 + Math.sin(t * 1.9) * 18;
  const py = H * 0.34 + Math.sin(t * 1.1 + 1) * 58 + Math.sin(t * 3.1) * 8;
  return { x: lerp(px, sommet.x, k), y: lerp(py, sommet.y - 6, k), aile: Math.abs(Math.sin(t * (9 - 7 * k))) };
}

/** Une note de pierre posée : ce que la scène passe à `son.note`. */
export interface NotePierre {
  i: number;
  hauteur: number;
  force: number;
  dureeS: number;
}

/** La hauteur (Hz) de la note de la pierre `i` : sept notes qui montent. */
export function hauteurNote(i: number): number {
  return 196 * 2 ** (DEMI_TONS[i] / 12);
}

/**
 * Les notes à jouer entre deux images (`avant` exclu, `maintenant` compris) : une par pierre qui se
 * pose dans l'intervalle — seulement pendant la séquence, et seulement si la pose est récente (moins
 * de 1,5 s, comme la maquette : pas de rafale après un saut). Un toucher ne sonne jamais.
 */
export function notesEntre(avant: number, maintenant: number, dureeS: number): NotePierre[] {
  const notes: NotePierre[] = [];
  for (let i = 0; i < N; i++) {
    const tp = instantPose(i, dureeS);
    if (tp > avant && tp <= maintenant && tp <= dureeS && maintenant - tp < ARRIVEE_S) {
      notes.push({ i, hauteur: hauteurNote(i), force: FORCE_NOTE, dureeS: DUREE_NOTE_S });
    }
  }
  return notes;
}

/* ---------- L'image entière ---------- */

/** Ce que la scène reçoit pour peindre une image. */
export interface EntreePierres {
  /** Secondes écoulées dans la séquence. */
  t: number;
  /** Progression montrée (0 à 1). */
  p: number;
  dureeS: number;
  /** Faux : image fixe (vignette, mouvement réduit) — pierres parues déjà posées, aucun choc. */
  actif: boolean;
  /** Les touchers de la pile (le dernier suffit) ; ignorés en image fixe. */
  touchers: readonly Choc[];
}

/** Tout ce qu'il y a à peindre à un instant donné. */
export interface ImagePierres {
  inclinaison: number;
  nuages: { x: number; y: number }[];
  herbes: Brin[];
  pierres: PierreDessinee[];
  posees: number;
  sommet: { x: number; y: number };
  papillon: { x: number; y: number; aile: number };
}

export function imagePierres({ t, p, dureeS, actif, touchers }: EntreePierres): ImagePierres {
  const pb = borner(p);
  const th = inclinaison(t, dernierChoc(t, dureeS, actif ? touchers : [], actif));
  const { pierres, posees, sommet } = pile(t, pb, dureeS, th, actif);
  return {
    inclinaison: th,
    nuages: nuages(t),
    herbes: herbes(t),
    pierres,
    posees,
    sommet,
    papillon: papillon(t, pb, sommet),
  };
}
