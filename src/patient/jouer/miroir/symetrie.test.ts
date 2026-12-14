/** La géométrie de « Dessin en miroir » (P13/S6, T3) : les images d'un point par n axes. */
import { describe, expect, it } from 'vitest';
import type { Point } from '../geste';
import { AXES_MIROIR, anglesAxes, cheminSvg, imagesPoint, imagesTrait } from './symetrie';

const C: Point = { x: 150, y: 150 };
const d = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Deux points égaux au millième. */
function egal(a: Point, b: Point): boolean {
  return Math.abs(a.x - b.x) < 1e-6 && Math.abs(a.y - b.y) < 1e-6;
}

describe('imagesPoint', () => {
  it.each([
    [2, 4],
    [4, 8],
    [6, 12],
  ])('%i axes : %i images', (axes, attendues) => {
    expect(imagesPoint({ x: 200, y: 170 }, axes, C)).toHaveLength(attendues);
  });

  it('le jeu en retient quatre : le trait se répète 8 fois', () => {
    expect(AXES_MIROIR).toBe(4);
    expect(imagesPoint({ x: 10, y: 20 }, AXES_MIROIR, C)).toHaveLength(8);
  });

  it('la première image est le point lui-même', () => {
    expect(egal(imagesPoint({ x: 201, y: 133 }, 4, C)[0], { x: 201, y: 133 })).toBe(true);
  });

  it('le centre : toutes ses images sont le centre', () => {
    for (const p of imagesPoint(C, 4, C)) expect(egal(p, C)).toBe(true);
  });

  it('toutes les images sont à la même distance du centre', () => {
    for (const axes of [2, 4, 6]) {
      const p = { x: 230, y: 95 };
      for (const q of imagesPoint(p, axes, C)) expect(d(q, C)).toBeCloseTo(d(p, C), 9);
    }
  });

  it('quatre axes : les huit images attendues d\'un point (rotations d\'un quart de tour, reflets)', () => {
    const images = imagesPoint({ x: 200, y: 170 }, 4, C); // (dx, dy) = (50, 20)
    const attendues = [
      { x: 200, y: 170 }, // (50, 20)
      { x: 130, y: 200 }, // (-20, 50)
      { x: 100, y: 130 }, // (-50, -20)
      { x: 170, y: 100 }, // (20, -50)
      { x: 200, y: 130 }, // (50, -20)
      { x: 170, y: 200 }, // (20, 50)
      { x: 100, y: 170 }, // (-50, 20)
      { x: 130, y: 100 }, // (-20, -50)
    ];
    images.forEach((p, i) => expect(egal(p, attendues[i]), `image ${i}`).toBe(true));
  });

  it('deux axes : le point, son opposé, ses reflets horizontal et vertical', () => {
    const images = imagesPoint({ x: 200, y: 170 }, 2, C);
    const attendues = [
      { x: 200, y: 170 },
      { x: 100, y: 130 },
      { x: 200, y: 130 },
      { x: 100, y: 170 },
    ];
    images.forEach((p, i) => expect(egal(p, attendues[i]), `image ${i}`).toBe(true));
  });

  it('un point au bord de la surface (sur un axe diagonal) : ses images restent dans le carré', () => {
    for (const bord of [{ x: 300, y: 300 }, { x: 0, y: 150 }, { x: 300, y: 40 }]) {
      for (const q of imagesPoint(bord, 4, C)) {
        expect(q.x).toBeGreaterThanOrEqual(-1e-9);
        expect(q.x).toBeLessThanOrEqual(300 + 1e-9);
        expect(q.y).toBeGreaterThanOrEqual(-1e-9);
        expect(q.y).toBeLessThanOrEqual(300 + 1e-9);
      }
    }
  });

  it('un point sur un axe se confond avec son reflet par cet axe (4 images distinctes, non 8)', () => {
    const images = imagesPoint({ x: 250, y: 150 }, 4, C);
    const distinctes = images.filter((p, i) => images.findIndex((q) => egal(p, q)) === i);
    expect(distinctes).toHaveLength(4);
  });

  it('nombre d\'axes invalide : le point seul', () => {
    expect(imagesPoint({ x: 1, y: 2 }, 0, C)).toEqual([{ x: 1, y: 2 }]);
    expect(imagesPoint({ x: 1, y: 2 }, 2.5, C)).toEqual([{ x: 1, y: 2 }]);
  });
});

describe('imagesTrait', () => {
  it('2 n copies, chacune de la longueur du trait, et la copie 0 est le trait', () => {
    const trait = [{ x: 160, y: 150 }, { x: 180, y: 140 }, { x: 200, y: 120 }];
    const copies = imagesTrait(trait, 4, C);
    expect(copies).toHaveLength(8);
    for (const copie of copies) expect(copie).toHaveLength(3);
    copies[0].forEach((p, i) => expect(egal(p, trait[i])).toBe(true));
    // Chaque copie garde les longueurs du trait (isométrie).
    for (const copie of copies) {
      expect(d(copie[0], copie[1])).toBeCloseTo(d(trait[0], trait[1]), 9);
      expect(d(copie[1], copie[2])).toBeCloseTo(d(trait[1], trait[2]), 9);
    }
  });

  it('un trait vide n\'a pas de copie', () => {
    expect(imagesTrait([], 4, C)).toEqual([]);
  });
});

describe('anglesAxes', () => {
  it('quatre axes : 0, 45, 90 et 135 degrés', () => {
    expect(anglesAxes(4)).toEqual([0, 45, 90, 135]);
    expect(anglesAxes(2)).toEqual([0, 90]);
    expect(anglesAxes(0)).toEqual([]);
  });
});

describe('cheminSvg', () => {
  it('une suite de points, arrondie au dixième', () => {
    expect(cheminSvg([{ x: 1.04, y: 2 }, { x: 3.26, y: -0.01 }])).toBe('M 1 2 L 3.3 0');
  });

  it('un point seul (un toucher) trace un point', () => {
    expect(cheminSvg([{ x: 5, y: 6 }])).toBe('M 5 6 L 5 6');
  });

  it('rien : chemin vide', () => {
    expect(cheminSvg([])).toBe('');
  });
});
