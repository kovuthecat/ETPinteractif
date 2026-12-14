import type { Point } from '../geste';

/**
 * La géométrie de « Dessin en miroir » (P13/S6, T3), pure : un point et un nombre d'axes rendent
 * ses images. Avec `n` axes de symétrie passant par le centre, régulièrement espacés (le premier
 * horizontal), un point a `2 n` images : `n` rotations d'un `n`-ième de tour, et leurs `n` reflets
 * (groupe diédral). Forme arrêtée, planche 2-B : quatre axes, le trait se répète 8 fois.
 */

/** Le nombre d'axes retenu (planche 2-B). */
export const AXES_MIROIR = 4;

/**
 * Les `2 n` images d'un point autour de `centre` : d'abord les `n` rotations (la première est le
 * point lui-même), puis les `n` reflets par l'axe horizontal tournés de même. `n` < 1 : le point seul.
 */
export function imagesPoint(point: Point, axes: number, centre: Point): Point[] {
  if (!Number.isInteger(axes) || axes < 1) return [{ ...point }];
  const dx = point.x - centre.x;
  const dy = point.y - centre.y;
  const rotations: Point[] = [];
  const reflets: Point[] = [];
  for (let k = 0; k < axes; k++) {
    const angle = (2 * Math.PI * k) / axes;
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    rotations.push({ x: centre.x + dx * c - dy * s, y: centre.y + dx * s + dy * c });
    // Reflet par l'axe horizontal (dx, -dy), puis la même rotation.
    reflets.push({ x: centre.x + dx * c + dy * s, y: centre.y + dx * s - dy * c });
  }
  return [...rotations, ...reflets];
}

/** Les `2 n` copies d'un trait : la copie `i` est faite des images `i` de chacun de ses points. */
export function imagesTrait(points: readonly Point[], axes: number, centre: Point): Point[][] {
  const parPoint = points.map((p) => imagesPoint(p, axes, centre));
  const copies = parPoint[0]?.length ?? 0;
  return Array.from({ length: copies }, (_, i) => parPoint.map((images) => images[i]));
}

/** Les angles des axes (degrés, de 0 à 180 exclu), pour les dessiner en repère pâle. */
export function anglesAxes(axes: number): number[] {
  if (!Number.isInteger(axes) || axes < 1) return [];
  return Array.from({ length: axes }, (_, k) => (180 * k) / axes);
}

/** Une coordonnée au dixième, sans « -0 ». */
function arrondi(v: number): string {
  const r = Math.round(v * 10) / 10;
  return String(Object.is(r, -0) ? 0 : r);
}

/** Le chemin SVG d'une suite de points ; un point seul (un toucher) trace un point rond. */
export function cheminSvg(points: readonly Point[]): string {
  if (points.length === 0) return '';
  const [premier, ...suite] = points;
  const depart = `M ${arrondi(premier.x)} ${arrondi(premier.y)}`;
  if (suite.length === 0) return `${depart} L ${arrondi(premier.x)} ${arrondi(premier.y)}`;
  return `${depart} ${suite.map((p) => `L ${arrondi(p.x)} ${arrondi(p.y)}`).join(' ')}`;
}
