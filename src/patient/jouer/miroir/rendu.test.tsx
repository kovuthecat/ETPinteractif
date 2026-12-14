/**
 * « Dessin en miroir » joué sans navigateur (P13/S6, T3) : des événements de pointeur simulés
 * passent par les gestionnaires de `geste.ts`, nourrissent l'état du dessin (`dessin.ts`), et l'on
 * lit les chemins rendus par la vue. L'écran est joué par S10.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { gestionnairesGeste, type EvenementPointeur } from '../geste';
import { JEUX, jeuxDisponibles } from '../jeux';
import { TEXTES } from '../textes';
import {
  DESSIN_VIDE,
  PAS_MIN,
  POINTS_MAX_PAR_TRAIT,
  TEINTES,
  VUE_MIROIR,
  rappelsDessin,
  reduireDessin,
  type ActionDessin,
  type EtatDessin,
} from './dessin';
import miroir from './index';
import Miroir, { VignetteMiroir, VueMiroir } from './Miroir';
import { cheminSvg, imagesTrait } from './symetrie';

const rien = () => {};

/** Une partie jouée « au doigt » : surface de 300 px posée en (30, 200), à l'échelle 1. */
function partie() {
  let etat: EtatDessin = DESSIN_VIDE;
  const envoyer = (a: ActionDessin) => {
    etat = reduireDessin(etat, a);
  };
  const g = gestionnairesGeste(VUE_MIROIR, rappelsDessin(envoyer));
  const cible = { getBoundingClientRect: () => ({ left: 30, top: 200, width: 300, height: 300 }), setPointerCapture: rien };
  const ev = (x: number, y: number, pointerId = 1): EvenementPointeur => ({
    pointerId,
    clientX: 30 + x,
    clientY: 200 + y,
    currentTarget: cible,
  });
  return {
    get etat() {
      return etat;
    },
    envoyer,
    g,
    ev,
    tracer(points: [number, number][], pointerId = 1) {
      const [premier, ...suite] = points;
      g.onPointerDown(ev(premier[0], premier[1], pointerId));
      for (const [x, y] of suite) g.onPointerMove(ev(x, y, pointerId));
      g.onPointerUp(ev(points[points.length - 1][0], points[points.length - 1][1], pointerId));
    },
  };
}

function rendre(etat: EtatDessin): string {
  return renderToStaticMarkup(createElement(VueMiroir, { etat, geste: {}, onTeinte: rien, onEffacer: rien }));
}

/** Les chemins d'un rendu, groupés par trait. */
function cheminsParTrait(html: string): string[][] {
  return [...html.matchAll(/<g class="_(bleu|vert|ocre)_[0-9a-z]+" data-miroir="trait">(.*?)<\/g>/g)].map((m) =>
    [...m[2].matchAll(/<path d="([^"]*)"/g)].map((p) => p[1]),
  );
}

describe('le jeu entre dans la liste', () => {
  it('disponible, avec son nom, sa ligne, son aperçu et sa partie', () => {
    expect(miroir.disponible).toBe(true);
    expect(jeuxDisponibles().map((j) => j.id)).toContain('miroir');
    expect(JEUX[0]).toBe(miroir);
    expect(miroir.Partie).toBe(Miroir);
    expect(miroir.Vignette).toBe(VignetteMiroir);
  });

  it('l\'aperçu : un SVG décoratif, le trait répété en trois teintes, sans surface ni bouton', () => {
    const html = renderToStaticMarkup(createElement(VignetteMiroir));
    expect(html).toMatch(/^<svg viewBox="0 0 300 300" aria-hidden="true" focusable="false">/);
    expect(html).not.toContain('<button');
    expect(cheminsParTrait(html).map((t) => t.length)).toEqual([8, 8, 8]);
  });
});

describe('tracer au doigt : le trait se répète par quatre axes (8 copies)', () => {
  it('un trait tracé : 8 chemins, le premier est le trait du doigt, les autres ses images', () => {
    const p = partie();
    p.tracer([
      [160, 150],
      [180, 140],
      [200, 120],
    ]);
    expect(p.etat.traits).toHaveLength(1);
    expect(p.etat.traits[0].points).toEqual([
      { x: 160, y: 150 },
      { x: 180, y: 140 },
      { x: 200, y: 120 },
    ]);
    expect(p.etat.enCours).toBe(false);
    const [chemins] = cheminsParTrait(rendre(p.etat));
    expect(chemins).toHaveLength(8);
    expect(chemins[0]).toBe('M 160 150 L 180 140 L 200 120');
    // La rotation d'un quart de tour : (dx, dy) → (-dy, dx) autour de (150, 150).
    expect(chemins[1]).toBe('M 150 160 L 160 180 L 180 200');
    expect(chemins).toEqual(imagesTrait(p.etat.traits[0].points, 4, { x: 150, y: 150 }).map(cheminSvg));
  });

  it('deux traits : seize chemins ; chacun garde sa teinte', () => {
    const p = partie();
    p.tracer([[160, 150], [200, 150]]);
    p.envoyer({ type: 'teinte', teinte: 'ocre' });
    p.tracer([[100, 60], [120, 40]]);
    const html = rendre(p.etat);
    expect(cheminsParTrait(html).map((t) => t.length)).toEqual([8, 8]);
    expect(p.etat.traits.map((t) => t.teinte)).toEqual(['bleu', 'ocre']);
    expect(html).toMatch(/<g class="_bleu_[0-9a-z]+" data-miroir="trait">.*<g class="_ocre_[0-9a-z]+" data-miroir="trait">/);
  });

  it('un toucher sans glisser laisse un point (répété aussi)', () => {
    const p = partie();
    p.tracer([[170, 120]]);
    const [chemins] = cheminsParTrait(rendre(p.etat));
    expect(chemins[0]).toBe('M 170 120 L 170 120');
    expect(chemins).toHaveLength(8);
  });

  it('les mouvements trop petits ne s\'ajoutent pas ; le doigt sorti de la surface est ramené au bord', () => {
    const p = partie();
    p.tracer([
      [160, 150],
      [160 + PAS_MIN / 2, 150],
      [400, -50],
    ]);
    expect(p.etat.traits[0].points).toEqual([
      { x: 160, y: 150 },
      { x: 300, y: 0 },
    ]);
  });

  it('un second doigt ne trace pas', () => {
    const p = partie();
    p.g.onPointerDown(p.ev(160, 150, 1));
    p.g.onPointerDown(p.ev(100, 100, 2));
    p.g.onPointerMove(p.ev(50, 50, 2));
    p.g.onPointerMove(p.ev(200, 150, 1));
    p.g.onPointerUp(p.ev(50, 50, 2));
    p.g.onPointerUp(p.ev(200, 150, 1));
    expect(p.etat.traits).toHaveLength(1);
    expect(p.etat.traits[0].points).toEqual([
      { x: 160, y: 150 },
      { x: 200, y: 150 },
    ]);
    // Glissé sans être posé : rien.
    p.envoyer({ type: 'tracer', point: { x: 10, y: 10 } });
    expect(p.etat.traits).toHaveLength(1);
  });

  it('un très long trait continue dans un nouveau, sans coupure (le dernier point est repris)', () => {
    const p = partie();
    const points: [number, number][] = Array.from({ length: POINTS_MAX_PAR_TRAIT + 5 }, (_, i) => [
      150 + 100 * Math.cos(i / 20),
      150 + 100 * Math.sin(i / 20),
    ]);
    p.tracer(points);
    const [premier, second] = p.etat.traits;
    expect(premier.points).toHaveLength(POINTS_MAX_PAR_TRAIT);
    expect(second.points[0]).toEqual(premier.points[premier.points.length - 1]);
    expect(second.teinte).toBe(premier.teinte);
  });
});

describe('les pastilles et « Effacer »', () => {
  function arbre(etat: EtatDessin, teintes: string[] = [], effaces: number[] = []) {
    return VueMiroir({ etat, geste: {}, onTeinte: (t) => teintes.push(t), onEffacer: () => effaces.push(1) });
  }

  interface El {
    type: unknown;
    props: { children?: unknown; [k: string]: unknown };
  }
  const estEl = (x: unknown): x is El => typeof x === 'object' && x !== null && 'props' in x && 'type' in x;
  const tous = (x: unknown): El[] => (Array.isArray(x) ? x.flatMap(tous) : estEl(x) ? [x, ...tous(x.props.children)] : []);

  it('trois pastilles de 44 px nommées, la choisie seule en `aria-pressed`', () => {
    for (const teinte of TEINTES) {
      const html = rendre({ ...DESSIN_VIDE, teinte });
      const pastilles = [...html.matchAll(/<button type="button" class="_pastille_[0-9a-z]+" aria-label="([^"]+)" aria-pressed="(true|false)" data-teinte="([a-z]+)">/g)];
      expect(pastilles.map((m) => m[3])).toEqual(['bleu', 'vert', 'ocre']);
      expect(pastilles.map((m) => m[1])).toEqual([TEXTES['nom-teinte-bleu'], TEXTES['nom-teinte-vert'], TEXTES['nom-teinte-ocre']]);
      expect(pastilles.filter((m) => m[2] === 'true').map((m) => m[3])).toEqual([teinte]);
    }
  });

  it('toucher une pastille change la teinte des traits suivants, pas des traits faits', () => {
    const teintes: string[] = [];
    const boutons = tous(arbre(DESSIN_VIDE, teintes)).filter((e) => e.type === 'button' && e.props['data-teinte']);
    (boutons[1].props.onClick as () => void)();
    expect(teintes).toEqual(['vert']);

    const p = partie();
    p.tracer([[160, 150], [200, 150]]);
    p.envoyer({ type: 'teinte', teinte: 'vert' });
    expect(p.etat.traits[0].teinte).toBe('bleu');
    expect(p.etat.teinte).toBe('vert');
    expect(reduireDessin(p.etat, { type: 'teinte', teinte: 'vert' })).toBe(p.etat);
  });

  it('« Effacer » : un bouton contour, à droite des pastilles ; il vide la surface, la teinte reste', () => {
    const effaces: number[] = [];
    const bouton = tous(arbre(DESSIN_VIDE, [], effaces)).find((e) => e.type === 'button' && !e.props['data-teinte'])!;
    expect(String(bouton.props.className)).toMatch(/^btn _boutonContour_/);
    (bouton.props.onClick as () => void)();
    expect(effaces).toEqual([1]);

    const p = partie();
    p.tracer([[160, 150], [200, 150]]);
    p.envoyer({ type: 'teinte', teinte: 'ocre' });
    p.tracer([[100, 60], [120, 40]]);
    p.envoyer({ type: 'effacer' });
    expect(p.etat.traits).toEqual([]);
    expect(p.etat.teinte).toBe('ocre');
    expect(cheminsParTrait(rendre(p.etat))).toEqual([]);
    const html = rendre(p.etat);
    expect(html.indexOf('data-teinte="ocre"')).toBeLessThan(html.indexOf(TEXTES.effacer));
  });
});

describe('la surface et la partie', () => {
  it('une surface nommée, carrée, axes pâles décoratifs ; le geste et `touch-action: none` posés sur elle seule', () => {
    const html = renderToStaticMarkup(createElement(Miroir, { hasard: Math.random, mouvementReduit: false, surFin: rien }));
    expect(html).toMatch(
      new RegExp(`<svg class="_surface_[0-9a-z]+" viewBox="0 0 300 300" role="img" aria-label="${TEXTES['nom-surface-miroir']}" data-miroir="surface" style="touch-action:none">`),
    );
    expect(html.match(/touch-action/g)).toHaveLength(1);
    expect(html).toMatch(/<g class="_axes_[0-9a-z]+" aria-hidden="true">(<line [^>]+><\/line>){4}<\/g>/);
    // Au départ : rien de dessiné, la première teinte choisie.
    expect(cheminsParTrait(html)).toEqual([]);
    expect(html).toContain('aria-pressed="true" data-teinte="bleu"');
  });

  it('ni but ni fin : aucun dessin n\'appelle `surFin`, aucun mot de fin', () => {
    const fins: number[] = [];
    const p = partie();
    p.tracer([[160, 150], [200, 150], [220, 100]]);
    p.envoyer({ type: 'effacer' });
    renderToStaticMarkup(createElement(Miroir, { hasard: Math.random, mouvementReduit: false, surFin: () => fins.push(1) }));
    expect(fins).toEqual([]);
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/jouer/miroir/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([c]) => !/\.test\.tsx?$/.test(c));
    expect(sources.length).toBeGreaterThanOrEqual(4);
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/surFin\(/);
      expect(source, chemin).not.toMatch(/localStorage|sessionStorage|indexedDB/);
    }
  });

  it('le dessin ne se garde pas : chaque partie repart d\'une surface vide', () => {
    const acces: string[] = [];
    const espion = new Proxy({}, { get: (_c, k) => (acces.push(String(k)), () => null) });
    (globalThis as { localStorage?: unknown }).localStorage = espion;
    try {
      const p = partie();
      p.tracer([[160, 150], [200, 150]]);
      const neuve = renderToStaticMarkup(createElement(Miroir, { hasard: Math.random, mouvementReduit: false, surFin: rien }));
      expect(cheminsParTrait(neuve)).toEqual([]);
      expect(acces).toEqual([]);
    } finally {
      delete (globalThis as { localStorage?: unknown }).localStorage;
    }
  });
});
