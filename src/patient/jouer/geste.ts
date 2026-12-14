import { useEffect, useMemo, useRef, type CSSProperties } from 'react';

/**
 * Le geste au doigt, commun aux jeux de « Jouer » (P13/S6). Modèle : la gestion du pointeur de
 * `src/features/tabac/motivation/Dial.tsx` (lue, pas importée) — *pointer events* et
 * `setPointerCapture`, pour que le doigt reste suivi même s'il sort de la surface.
 *
 * - Les calculs sont des fonctions pures, testées (`geste.test.ts`) : conversion d'un point de
 *   l'écran dans le repère du SVG, case sous le doigt.
 * - `gestionnairesGeste` transforme les événements du pointeur en trois rappels (début, déplacement,
 *   fin) exprimés dans le repère du SVG. Un seul doigt à la fois : un second contact est ignoré.
 * - `touch-action: none` n'est posé que sur la surface de jeu (`proprietesGeste`) : ailleurs, la
 *   page défile normalement.
 */

export interface Point {
  x: number;
  y: number;
}

/** Le `viewBox` d'un SVG. */
export interface Vue {
  x: number;
  y: number;
  largeur: number;
  hauteur: number;
}

/** La boîte d'un élément à l'écran (`getBoundingClientRect`). */
export interface Boite {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Un point de l'écran (`clientX`, `clientY`) dans le repère du SVG, pour un SVG au rapport
 * conservé, centré (`preserveAspectRatio` par défaut, `xMidYMid meet`). Une boîte vide rend le coin
 * de la vue (rien à diviser).
 */
export function versRepere(clientX: number, clientY: number, boite: Boite, vue: Vue): Point {
  if (boite.width <= 0 || boite.height <= 0 || vue.largeur <= 0 || vue.hauteur <= 0) return { x: vue.x, y: vue.y };
  const echelle = Math.min(boite.width / vue.largeur, boite.height / vue.hauteur);
  const marge = {
    x: (boite.width - vue.largeur * echelle) / 2,
    y: (boite.height - vue.hauteur * echelle) / 2,
  };
  return {
    x: vue.x + (clientX - boite.left - marge.x) / echelle,
    y: vue.y + (clientY - boite.top - marge.y) / echelle,
  };
}

/** Une grille de cases carrées dans le repère du SVG. */
export interface Grille {
  colonnes: number;
  lignes: number;
  /** Côté d'une case, dans le repère du SVG. */
  cote: number;
  /** Coin haut-gauche de la grille (0, 0 par défaut). */
  origine?: Point;
}

export interface Case {
  colonne: number;
  ligne: number;
}

/** La case sous un point, ou `null` hors de la grille (un bord droit ou bas est dehors). */
export function caseSous(point: Point, grille: Grille): Case | null {
  const ox = grille.origine?.x ?? 0;
  const oy = grille.origine?.y ?? 0;
  if (grille.cote <= 0) return null;
  const colonne = Math.floor((point.x - ox) / grille.cote);
  const ligne = Math.floor((point.y - oy) / grille.cote);
  if (colonne < 0 || ligne < 0 || colonne >= grille.colonnes || ligne >= grille.lignes) return null;
  return { colonne, ligne };
}

/** Distance entre deux points. */
export function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** Ce qu'un jeu reçoit d'un geste, dans le repère de son SVG. */
export interface RappelsGeste {
  debut: (point: Point) => void;
  deplacement: (point: Point) => void;
  fin: () => void;
}

/** Le strict nécessaire d'un événement de pointeur (un `PointerEvent` de React convient). */
export interface EvenementPointeur {
  pointerId: number;
  clientX: number;
  clientY: number;
  /** Bouton de la souris : seul le principal (0) dessine. Absent : contact du doigt. */
  button?: number;
  currentTarget: {
    getBoundingClientRect: () => Boite;
    setPointerCapture?: (pointerId: number) => void;
  };
}

export interface GestionnairesGeste {
  onPointerDown: (e: EvenementPointeur) => void;
  onPointerMove: (e: EvenementPointeur) => void;
  onPointerUp: (e: EvenementPointeur) => void;
  onPointerCancel: (e: EvenementPointeur) => void;
}

/**
 * Les gestionnaires de pointeur d'une surface : un doigt posé (`debut`), qui glisse (`deplacement`),
 * qui se lève ou est interrompu (`fin`). Le doigt est capturé (il reste suivi hors de la surface) ;
 * un second doigt posé pendant le premier est ignoré.
 */
export function gestionnairesGeste(vue: Vue, rappels: RappelsGeste): GestionnairesGeste {
  let actif: number | null = null;
  const point = (e: EvenementPointeur) => versRepere(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect(), vue);
  const lever = (e: EvenementPointeur) => {
    if (actif !== e.pointerId) return;
    actif = null;
    rappels.fin();
  };
  return {
    onPointerDown: (e) => {
      if (actif !== null || (e.button !== undefined && e.button !== 0)) return;
      actif = e.pointerId;
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } catch {
        // Pointeur déjà relâché (rare) : le geste continue sans capture.
      }
      rappels.debut(point(e));
    },
    onPointerMove: (e) => {
      if (actif !== e.pointerId) return;
      rappels.deplacement(point(e));
    },
    onPointerUp: lever,
    onPointerCancel: lever,
  };
}

/** Le style de la seule surface de jeu : le doigt y dessine, la page n'y défile pas. */
export const STYLE_SURFACE: CSSProperties = { touchAction: 'none' };

/** Gestionnaires et style, à étaler sur le SVG de la surface de jeu. */
export function proprietesGeste(vue: Vue, rappels: RappelsGeste): GestionnairesGeste & { style: CSSProperties } {
  return { ...gestionnairesGeste(vue, rappels), style: STYLE_SURFACE };
}

/**
 * Le geste dans un composant : mêmes gestionnaires d'un rendu à l'autre (le doigt suivi n'est pas
 * perdu quand le jeu se redessine), rappels toujours à jour.
 */
export function useGeste(vue: Vue, rappels: RappelsGeste): GestionnairesGeste & { style: CSSProperties } {
  const ref = useRef(rappels);
  useEffect(() => {
    ref.current = rappels;
  });
  const { x, y, largeur, hauteur } = vue;
  return useMemo(
    () =>
      proprietesGeste(
        { x, y, largeur, hauteur },
        {
          debut: (p) => ref.current.debut(p),
          deplacement: (p) => ref.current.deplacement(p),
          fin: () => ref.current.fin(),
        },
      ),
    [x, y, largeur, hauteur],
  );
}
