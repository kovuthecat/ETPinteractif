/**
 * Le geste au doigt de « Jouer » (P13/S6) : conversions pures, et gestionnaires de pointeur nourris
 * d'événements simulés (objets de la forme d'un `PointerEvent`, sans navigateur).
 */
import { describe, expect, it } from 'vitest';
import {
  STYLE_SURFACE,
  caseSous,
  distance,
  gestionnairesGeste,
  proprietesGeste,
  versRepere,
  type Boite,
  type EvenementPointeur,
  type Point,
  type Vue,
} from './geste';

const VUE: Vue = { x: 0, y: 0, largeur: 300, hauteur: 300 };

describe('versRepere : un point de l\'écran dans le repère du SVG', () => {
  it('surface à l\'échelle 1, posée en (20, 100)', () => {
    const boite: Boite = { left: 20, top: 100, width: 300, height: 300 };
    expect(versRepere(20, 100, boite, VUE)).toEqual({ x: 0, y: 0 });
    expect(versRepere(170, 250, boite, VUE)).toEqual({ x: 150, y: 150 });
    expect(versRepere(320, 400, boite, VUE)).toEqual({ x: 300, y: 300 });
  });

  it('surface réduite (280 px pour un repère de 300) : l\'échelle est appliquée', () => {
    const boite: Boite = { left: 40, top: 60, width: 280, height: 280 };
    const p = versRepere(40 + 140, 60 + 70, boite, VUE);
    expect(p.x).toBeCloseTo(150);
    expect(p.y).toBeCloseTo(75);
  });

  it('surface plus large que haute : le repère est centré (xMidYMid meet)', () => {
    // 400 × 200 pour un repère carré de 300 : échelle 2/3, 100 px de marge de chaque côté.
    const boite: Boite = { left: 0, top: 0, width: 400, height: 200 };
    expect(versRepere(100, 0, boite, VUE)).toEqual({ x: 0, y: 0 });
    const centre = versRepere(200, 100, boite, VUE);
    expect(centre.x).toBeCloseTo(150);
    expect(centre.y).toBeCloseTo(150);
  });

  it('un repère décalé (viewBox qui ne part pas de 0)', () => {
    const vue: Vue = { x: -150, y: -150, largeur: 300, hauteur: 300 };
    expect(versRepere(150, 150, { left: 0, top: 0, width: 300, height: 300 }, vue)).toEqual({ x: 0, y: 0 });
  });

  it('un point hors de la surface reste convertible (le doigt capturé peut en sortir)', () => {
    expect(versRepere(-10, 310, { left: 0, top: 0, width: 300, height: 300 }, VUE)).toEqual({ x: -10, y: 310 });
  });

  it('une boîte vide ne divise pas par zéro', () => {
    expect(versRepere(5, 5, { left: 0, top: 0, width: 0, height: 0 }, VUE)).toEqual({ x: 0, y: 0 });
  });
});

describe('caseSous : la case sous le doigt', () => {
  const grille = { colonnes: 6, lignes: 6, cote: 50 };

  it('coins, milieu, bords', () => {
    expect(caseSous({ x: 0, y: 0 }, grille)).toEqual({ colonne: 0, ligne: 0 });
    expect(caseSous({ x: 49.9, y: 49.9 }, grille)).toEqual({ colonne: 0, ligne: 0 });
    expect(caseSous({ x: 50, y: 0 }, grille)).toEqual({ colonne: 1, ligne: 0 });
    expect(caseSous({ x: 175, y: 260 }, grille)).toEqual({ colonne: 3, ligne: 5 });
    expect(caseSous({ x: 299.9, y: 299.9 }, grille)).toEqual({ colonne: 5, ligne: 5 });
  });

  it('hors de la grille : null (bord droit et bas compris)', () => {
    for (const p of [{ x: -0.1, y: 10 }, { x: 10, y: -1 }, { x: 300, y: 10 }, { x: 10, y: 300 }]) {
      expect(caseSous(p, grille), JSON.stringify(p)).toBeNull();
    }
  });

  it('une grille décalée par son origine, rectangulaire', () => {
    const g = { colonnes: 3, lignes: 2, cote: 44, origine: { x: 32, y: 10 } };
    expect(caseSous({ x: 32, y: 10 }, g)).toEqual({ colonne: 0, ligne: 0 });
    expect(caseSous({ x: 32 + 44 * 2 + 1, y: 10 + 44 + 1 }, g)).toEqual({ colonne: 2, ligne: 1 });
    expect(caseSous({ x: 31, y: 10 }, g)).toBeNull();
    expect(caseSous({ x: 40, y: 10 + 88 }, g)).toBeNull();
  });

  it('un côté nul ne rend aucune case', () => {
    expect(caseSous({ x: 1, y: 1 }, { colonnes: 2, lignes: 2, cote: 0 })).toBeNull();
  });
});

describe('distance', () => {
  it('euclidienne', () => {
    expect(distance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
  });
});

describe('gestionnairesGeste : du pointeur aux trois rappels', () => {
  /** Une surface de 300 px posée en (10, 20), qui note les captures. */
  function surface() {
    const captures: number[] = [];
    return {
      captures,
      cible: {
        getBoundingClientRect: () => ({ left: 10, top: 20, width: 300, height: 300 }),
        setPointerCapture: (id: number) => void captures.push(id),
      },
    };
  }

  function journal() {
    const evenements: string[] = [];
    const rappels = {
      debut: (p: Point) => void evenements.push(`debut ${p.x},${p.y}`),
      deplacement: (p: Point) => void evenements.push(`deplacement ${p.x},${p.y}`),
      fin: () => void evenements.push('fin'),
    };
    return { evenements, rappels };
  }

  const ev = (cible: EvenementPointeur['currentTarget'], pointerId: number, clientX: number, clientY: number, button?: number): EvenementPointeur => ({
    pointerId,
    clientX,
    clientY,
    button,
    currentTarget: cible,
  });

  it('poser, glisser, lever : coordonnées dans le repère du SVG, doigt capturé', () => {
    const { captures, cible } = surface();
    const { evenements, rappels } = journal();
    const g = gestionnairesGeste(VUE, rappels);
    g.onPointerDown(ev(cible, 1, 10, 20));
    g.onPointerMove(ev(cible, 1, 60, 70));
    g.onPointerMove(ev(cible, 1, 160, 170));
    g.onPointerUp(ev(cible, 1, 160, 170));
    expect(evenements).toEqual(['debut 0,0', 'deplacement 50,50', 'deplacement 150,150', 'fin']);
    expect(captures).toEqual([1]);
  });

  it('un déplacement sans doigt posé (survol de la souris) ne fait rien', () => {
    const { cible } = surface();
    const { evenements, rappels } = journal();
    gestionnairesGeste(VUE, rappels).onPointerMove(ev(cible, 1, 60, 70));
    expect(evenements).toEqual([]);
  });

  it('un second doigt posé pendant le premier est ignoré, jusqu\'au bout', () => {
    const { cible } = surface();
    const { evenements, rappels } = journal();
    const g = gestionnairesGeste(VUE, rappels);
    g.onPointerDown(ev(cible, 1, 10, 20));
    g.onPointerDown(ev(cible, 2, 110, 120));
    g.onPointerMove(ev(cible, 2, 120, 130));
    g.onPointerUp(ev(cible, 2, 120, 130));
    g.onPointerMove(ev(cible, 1, 20, 30));
    g.onPointerUp(ev(cible, 1, 20, 30));
    expect(evenements).toEqual(['debut 0,0', 'deplacement 10,10', 'fin']);
  });

  it('un geste interrompu (appel, notification) finit le trait ; le suivant repart', () => {
    const { cible } = surface();
    const { evenements, rappels } = journal();
    const g = gestionnairesGeste(VUE, rappels);
    g.onPointerDown(ev(cible, 1, 10, 20));
    g.onPointerCancel(ev(cible, 1, 10, 20));
    g.onPointerDown(ev(cible, 3, 60, 70));
    expect(evenements).toEqual(['debut 0,0', 'fin', 'debut 50,50']);
  });

  it('seul le bouton principal de la souris dessine', () => {
    const { cible } = surface();
    const { evenements, rappels } = journal();
    const g = gestionnairesGeste(VUE, rappels);
    g.onPointerDown(ev(cible, 1, 10, 20, 2));
    expect(evenements).toEqual([]);
    g.onPointerDown(ev(cible, 1, 10, 20, 0));
    expect(evenements).toEqual(['debut 0,0']);
  });

  it('une capture refusée n\'empêche pas le geste', () => {
    const { evenements, rappels } = journal();
    const cible = {
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 300, height: 300 }),
      setPointerCapture: () => {
        throw new Error('InvalidPointerId');
      },
    };
    gestionnairesGeste(VUE, rappels).onPointerDown(ev(cible, 1, 5, 5));
    expect(evenements).toEqual(['debut 5,5']);
  });

  it('`touch-action: none` est posé sur la surface seule, par ses propriétés', () => {
    const { rappels } = journal();
    expect(STYLE_SURFACE).toEqual({ touchAction: 'none' });
    expect(proprietesGeste(VUE, rappels).style).toEqual({ touchAction: 'none' });
  });
});
