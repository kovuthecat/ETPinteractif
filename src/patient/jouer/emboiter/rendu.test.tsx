/**
 * « Emboîter » joué sans navigateur (P13/S9, T2) : des événements de pointeur simulés passent par les
 * gestionnaires de `geste.ts`, branchés sur le moteur de la partie (`partie.ts`) exactement comme le
 * composant les branche (`useGeste(VUE_EMBOITER, moteur.rappels)`) ; le chemin sans glisser passe par
 * les `onClick` des boutons, lus dans l'arbre de la vue sans état. Le hasard est fixé. L'écran est
 * joué par S10.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { gestionnairesGeste, type EvenementPointeur, type Point } from '../geste';
import { JEUX, jeuxDisponibles } from '../jeux';
import { HAUTEUR_JOUABLE, LARGEUR_JOUABLE } from '../types';
import { TEXTES } from '../textes';
import Emboiter, { VignetteEmboiter, VueEmboiter } from './Emboiter';
import emboiter from './index';
import {
  BAC_Y,
  CASE,
  DECALAGE,
  EMPLACEMENT_HAUTEUR,
  EMPLACEMENT_LARGEUR,
  GRILLE_X,
  GRILLE_Y,
  TAILLE_GRILLE,
  VUE_EMBOITER,
  emplacementX,
  etatInitial,
  moteurEmboiter,
  type EtatEmboiter,
} from './partie';
import { COTE_EMBOITER, FORMES, bacJouable, placesDe, type Grille, type Piece, type Place } from './regles';

const rien = () => {};
const N = COTE_EMBOITER;

/** Un tirage reproductible (mulberry32). */
function graine(n: number): () => number {
  let a = n >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Une grille écrite à la main : « # » pleine (teinte 2), « . » vide. */
function grille(...lignes: string[]): Grille {
  return lignes.join('').split('').map((c) => (c === '#' ? 2 : 0));
}

const forme = (id: string) => FORMES.find((f) => f.id === id)!;
const piece = (id: string, teinte: 1 | 2 | 3 = 1): Piece => ({ forme: forme(id), teinte });

/** Un état de départ choisi : une grille et un bac écrits à la main. */
function etatAvec(g: Grille, bac: Piece[]): EtatEmboiter {
  return { grille: g, bac, choisie: null, prise: null, touche: null, effacees: [], coups: 0 };
}

/** La surface du jeu posée en (16, 100), à l'échelle 1 (328 × 362 px, comme à 360 px de large). */
const SURFACE = { left: 16, top: 100, width: 328, height: 362 };

/** Une partie jouée « au doigt » et au clavier. */
function partie(depart: EtatEmboiter, hasard = graine(1)) {
  const publies: EtatEmboiter[] = [];
  const moteur = moteurEmboiter(depart, hasard, (e) => publies.push(e));
  const g = gestionnairesGeste(VUE_EMBOITER, moteur.rappels);
  const cible = { getBoundingClientRect: () => SURFACE, setPointerCapture: rien };
  const ev = (p: Point, pointerId = 1): EvenementPointeur => ({
    pointerId,
    clientX: SURFACE.left + p.x,
    clientY: SURFACE.top + p.y,
    currentTarget: cible,
  });
  return {
    moteur,
    publies,
    g,
    ev,
    get etat() {
      return moteur.etat();
    },
    /** Un toucher : le doigt posé et levé au même endroit. */
    toucher(p: Point) {
      g.onPointerDown(ev(p));
      g.onPointerUp(ev(p));
    },
    /** Poser le doigt en `de`, glisser par `par`, lever au dernier point. */
    glisser(de: Point, ...par: Point[]) {
      g.onPointerDown(ev(de));
      for (const p of par) g.onPointerMove(ev(p));
      g.onPointerUp(ev(par[par.length - 1] ?? de));
    },
  };
}

/** Le centre de l'emplacement `k` du bac. */
const centreEmplacement = (k: number): Point => ({
  x: emplacementX(k) + EMPLACEMENT_LARGEUR / 2,
  y: BAC_Y + EMPLACEMENT_HAUTEUR / 2,
});

/** Le centre de la case `i` de la grille. */
const centreCase = (i: number): Point => ({
  x: GRILLE_X + (i % N) * CASE + CASE / 2,
  y: GRILLE_Y + Math.floor(i / N) * CASE + CASE / 2,
});

/** Où mettre le doigt pour que la pièce, qui flotte au-dessus de lui, tombe en `place`. */
function doigtPour(p: Piece, place: Place): Point {
  return {
    x: GRILLE_X + place.colonne * CASE + (p.forme.largeur * CASE) / 2,
    y: GRILLE_Y + place.ligne * CASE + p.forme.hauteur * CASE + DECALAGE,
  };
}

function rendre(etat: EtatEmboiter, mouvementReduit = false): string {
  return renderToStaticMarkup(
    createElement(VueEmboiter, { etat, mouvementReduit, geste: {}, onChoisir: rien, onToucherCase: rien }),
  );
}

/** Le texte visible d'un rendu (hors attributs). */
function texte(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Les cases pleines, lues dans le rendu. */
function pleinesRendues(html: string): number[] {
  return [...html.matchAll(/data-case="(\d+)" data-teinte="([1-3])"/g)].map((m) => Number(m[1]));
}

const pleines = (g: Grille) => g.flatMap((v, i) => (v ? [i] : []));

/** Un élément React, tel que le rend un composant sans état (sans le monter). */
interface ElementReact {
  type: unknown;
  props: { children?: unknown; [cle: string]: unknown };
}

function elements(x: unknown): ElementReact[] {
  if (Array.isArray(x)) return x.flatMap(elements);
  if (typeof x !== 'object' || x === null || !('props' in x)) return [];
  const e = x as ElementReact;
  return [e, ...elements(e.props.children)];
}

/** Le bouton d'une vue sans état dont l'attribut `attr` vaut `valeur`. */
function bouton(arbre: unknown, attr: string, valeur: number): ElementReact {
  const b = elements(arbre).find((e) => e.type === 'button' && e.props[attr] === valeur);
  if (!b) throw new Error(`bouton ${attr}=${valeur} introuvable`);
  return b;
}

const clic = (b: ElementReact, detail: number) => (b.props.onClick as (e: { detail: number }) => void)({ detail });

const BAC = [piece('trio-1', 1), piece('coude-1', 2), piece('point-1', 3)];

describe('le jeu entre dans la liste', () => {
  it('disponible, avec son nom, sa ligne, son aperçu et une vraie partie', () => {
    expect(emboiter.disponible).toBe(true);
    expect(jeuxDisponibles().map((j) => j.id)).toContain('emboiter');
    expect(JEUX[3]).toBe(emboiter);
    expect(emboiter.nom).toBe(TEXTES['nom-emboiter']);
    expect(emboiter.ligne).toBe(TEXTES['ligne-emboiter']);
    expect(emboiter.Partie).toBe(Emboiter);
    expect(emboiter.Vignette).toBe(VignetteEmboiter);
  });

  it('l\'aperçu : un SVG décoratif, une grille à moitié pleine, sans mot ni bouton', () => {
    const html = renderToStaticMarkup(createElement(VignetteEmboiter));
    expect(html).toMatch(/^<svg viewBox="0 0 264 264" aria-hidden="true" focusable="false">/);
    expect(html).not.toContain('<button');
    expect(html.match(/data-case=/g)).toHaveLength(36);
    expect(pleinesRendues(html).length).toBe(14);
    expect(texte(html)).toBe('');
  });
});

describe('la partie à l\'ouverture', () => {
  it('le composant montre une grille vide et le bac tiré par son hasard ; le doigt n\'est retenu que sur la surface du jeu', () => {
    const html = renderToStaticMarkup(createElement(Emboiter, { hasard: graine(3), mouvementReduit: false, surFin: rien }));
    const attendu = etatInitial(graine(3));
    expect(html).toMatch(/<div class="_jeu_[0-9a-z]+" data-emboiter="jeu" style="touch-action:none">/);
    expect(html.match(/touch-action/g)).toHaveLength(1);
    expect(html).toContain('viewBox="0 0 328 362"');
    expect(html.match(/data-case=/g)).toHaveLength(36);
    expect(pleinesRendues(html)).toEqual([]);
    const formes = [...html.matchAll(/data-emplacement="(\d)" data-forme="([a-z]+-\d)"/g)].map((m) => m[2]);
    expect(formes).toEqual(attendu.bac.map((p) => p.forme.id));
    // Les noms lus par un lecteur d'écran : la grille et le bac (doc), un bouton par case et par pièce.
    expect(html).toContain(`role="group" aria-label="${TEXTES['nom-surface-emboiter'].replace(/'/g, '&#x27;')}"`);
    expect(html).toContain(`role="group" aria-label="${TEXTES['nom-bac']}"`);
    expect(html.match(/data-bouton-case=/g)).toHaveLength(36);
    expect(html.match(/data-bouton-piece=/g)).toHaveLength(3);
  });

  it('chaque partie (un hasard neuf) tire un autre bac', () => {
    const bacs = new Set([1, 2, 3, 4, 5, 6, 7, 8].map((n) => etatInitial(graine(n)).bac.map((p) => p.forme.id).join(' ')));
    expect(bacs.size).toBeGreaterThan(5);
  });

  it('dimensions : cases de 44 px (≥ 32), pièces saisissables sur 96 × 84 (≥ 44), tout dans 328 × 371', () => {
    expect(CASE).toBe(44);
    expect(CASE).toBeGreaterThanOrEqual(32);
    expect(TAILLE_GRILLE).toBe(264);
    expect(GRILLE_X + TAILLE_GRILLE).toBeLessThanOrEqual(VUE_EMBOITER.largeur);
    expect(GRILLE_Y + TAILLE_GRILLE).toBeLessThan(BAC_Y);
    expect(EMPLACEMENT_LARGEUR).toBeGreaterThanOrEqual(44);
    expect(EMPLACEMENT_HAUTEUR).toBeGreaterThanOrEqual(44);
    expect(emplacementX(0)).toBeGreaterThanOrEqual(0);
    expect(emplacementX(2) + EMPLACEMENT_LARGEUR).toBeLessThanOrEqual(VUE_EMBOITER.largeur);
    expect(VUE_EMBOITER.largeur).toBeLessThanOrEqual(LARGEUR_JOUABLE);
    expect(VUE_EMBOITER.hauteur).toBe(362);
    expect(VUE_EMBOITER.hauteur).toBeLessThanOrEqual(HAUTEUR_JOUABLE);
    // Une pièce de trois cases tient dans un emplacement, réduite.
    for (const f of FORMES) {
      expect(f.largeur * 20).toBeLessThanOrEqual(EMPLACEMENT_LARGEUR - 8);
      expect(f.hauteur * 20).toBeLessThanOrEqual(EMPLACEMENT_HAUTEUR - 8);
    }
  });
});

describe('poser une pièce en la touchant, puis en touchant la case', () => {
  it('au doigt : la pièce touchée est entourée, la case touchée la reçoit, sa place dans le bac est remplie', () => {
    const p = partie(etatAvec(grille('......', '......', '......', '......', '......', '......'), [...BAC]));
    p.toucher(centreEmplacement(1));
    expect(p.etat.choisie).toBe(1);
    const choisie = rendre(p.etat);
    expect(choisie).toMatch(/data-emplacement="1" data-forme="coude-1" data-choisie="true"/);
    expect(choisie).toMatch(/aria-label="2" aria-pressed="true" data-bouton-piece="1"/);
    expect(choisie).toMatch(/<rect class="_emplacement_[0-9a-z]+ _choisie_[0-9a-z]+"/);
    // Le coude 1 : (0,0) (0,1) (1,1) ; touché en case 14 (ligne 2, colonne 2), son coin s'y pose.
    p.toucher(centreCase(14));
    expect(pleines(p.etat.grille)).toEqual([14, 20, 21]);
    expect(p.etat.choisie).toBeNull();
    expect(p.etat.bac[0]).toBe(BAC[0]);
    expect(p.etat.bac[2]).toBe(BAC[2]);
    expect(p.etat.bac).toHaveLength(3);
    expect(pleinesRendues(rendre(p.etat))).toEqual([14, 20, 21]);
  });

  it('toucher une seconde fois la pièce la relâche ; toucher une case sans pièce choisie ne fait rien', () => {
    const depart = etatAvec(grille('......', '......', '......', '......', '......', '......'), [...BAC]);
    const p = partie(depart);
    p.toucher(centreEmplacement(0));
    p.toucher(centreEmplacement(0));
    expect(p.etat.choisie).toBeNull();
    p.toucher(centreCase(3));
    expect(p.etat.grille).toBe(depart.grille);
  });

  it('la case touchée n\'a pas la place : rien ne se passe, aucun signal ; une case voisine qui l\'a, si', () => {
    const g = grille('......', '......', '......', '......', '......', '##.#..');
    const p = partie(etatAvec(g, [...BAC]));
    p.toucher(centreEmplacement(0)); // le trio couché
    p.toucher(centreCase(32)); // ligne 5, colonne 2 : entre deux cases pleines
    expect(p.etat.grille).toBe(g);
    expect(p.etat.choisie).toBe(0);
    expect(texte(rendre(p.etat))).toBe('');
    // La case touchée est couverte par la pièce, même si son coin n'y tient pas : case 4 (ligne 0,
    // colonne 4) → le trio en colonnes 3 à 5.
    p.toucher(centreCase(4));
    expect(pleines(p.etat.grille)).toEqual([3, 4, 5, 30, 31, 33]);
  });

  it('au clavier (Entrée ou Espace : un clic sans pointeur) : la pièce, puis la case', () => {
    const p = partie(etatAvec(grille('......', '......', '......', '......', '......', '......'), [...BAC]));
    const vue = () =>
      VueEmboiter({ etat: p.etat, mouvementReduit: false, geste: {}, onChoisir: p.moteur.choisir, onToucherCase: p.moteur.toucherCase });
    // Un clic qui vient du doigt (detail ≥ 1) est déjà compté par le geste : le bouton l'ignore.
    clic(bouton(vue(), 'data-bouton-piece', 2), 1);
    expect(p.etat.choisie).toBeNull();
    clic(bouton(vue(), 'data-bouton-piece', 2), 0);
    expect(p.etat.choisie).toBe(2);
    expect(bouton(vue(), 'data-bouton-piece', 2).props['aria-pressed']).toBe(true);
    clic(bouton(vue(), 'data-bouton-case', 35), 1);
    expect(pleines(p.etat.grille)).toEqual([]);
    clic(bouton(vue(), 'data-bouton-case', 35), 0);
    expect(pleines(p.etat.grille)).toEqual([35]);
    expect(p.etat.choisie).toBeNull();
  });
});

describe('poser une pièce en la glissant', () => {
  it('la pièce soulevée flotte au-dessus du doigt, l\'endroit visé est surligné ; lâchée, elle s\'y pose', () => {
    const p = partie(etatAvec(grille('......', '......', '......', '......', '......', '......'), [...BAC]));
    const place = { ligne: 1, colonne: 3 };
    const doigt = doigtPour(BAC[0], place);
    p.g.onPointerDown(p.ev(centreEmplacement(0)));
    p.g.onPointerMove(p.ev({ x: 150, y: 250 }));
    p.g.onPointerMove(p.ev(doigt));
    const enVol = rendre(p.etat);
    expect(enVol).toMatch(/data-emplacement="0" data-forme="trio-1" data-soulevee="true"/);
    expect(enVol).toContain('data-flottante="trio-1"');
    expect(enVol).toContain('data-visee="1,3"');
    // La pièce est au-dessus du doigt, pas dessous : il ne la cache pas.
    const y = Number(/data-flottante="trio-1" data-x="[-\d.]+" data-y="([-\d.]+)"/.exec(enVol)![1]);
    expect(y + CASE).toBe(doigt.y - DECALAGE);
    p.g.onPointerUp(p.ev(doigt));
    expect(pleines(p.etat.grille)).toEqual([9, 10, 11]);
    expect(p.etat.prise).toBeNull();
    expect(p.etat.bac[1]).toBe(BAC[1]);
    const pose = rendre(p.etat);
    expect(pose).not.toContain('data-flottante');
    expect(pose).not.toContain('data-visee');
    expect(pleinesRendues(pose)).toEqual([9, 10, 11]);
  });

  it('la pièce se pose à la place la plus proche, le doigt un peu de travers', () => {
    const p = partie(etatAvec(grille('......', '......', '......', '......', '......', '......'), [...BAC]));
    const doigt = doigtPour(BAC[1], { ligne: 3, colonne: 0 });
    p.glisser(centreEmplacement(1), { x: doigt.x + 18, y: doigt.y - 17 });
    expect(pleines(p.etat.grille)).toEqual([18, 24, 25]);
  });

  it('lâchée hors de la grille, elle revient au bac, sans rien perdre ni rien signaler', () => {
    const depart = etatAvec(grille('......', '......', '......', '......', '......', '......'), [...BAC]);
    const p = partie(depart);
    // Vers le bas : la pièce flotte à hauteur du bac, hors de la grille.
    p.glisser(centreEmplacement(2), { x: 300, y: 340 });
    expect(p.etat.grille).toBe(depart.grille);
    expect(p.etat.bac).toEqual(depart.bac);
    expect(p.etat.prise).toBeNull();
    // Au-dessus de la surface, le doigt sorti (capturé, il est encore suivi).
    p.glisser(centreEmplacement(0), { x: 160, y: -200 });
    expect(p.etat.grille).toBe(depart.grille);
    expect(p.etat.bac).toEqual(depart.bac);
    const html = rendre(p.etat);
    expect(html).not.toContain('data-soulevee');
    expect(html).not.toContain('data-flottante');
    expect(texte(html)).toBe('');
  });

  it('lâchée sur des cases pleines, elle revient au bac ; rien n\'est surligné pendant le geste', () => {
    const g = grille('......', '......', '......', '..#...', '......', '......');
    const p = partie(etatAvec(g, [...BAC]));
    const doigt = doigtPour(BAC[0], { ligne: 3, colonne: 1 });
    p.g.onPointerDown(p.ev(centreEmplacement(0)));
    p.g.onPointerMove(p.ev(doigt));
    expect(rendre(p.etat)).not.toContain('data-visee');
    p.g.onPointerUp(p.ev(doigt));
    expect(p.etat.grille).toBe(g);
    expect(p.etat.bac).toEqual(BAC);
  });

  it('un doigt qui bouge à peine sur une pièce la touche (il ne la soulève pas)', () => {
    const p = partie(etatAvec(grille('......', '......', '......', '......', '......', '......'), [...BAC]));
    const c = centreEmplacement(1);
    p.glisser(c, { x: c.x + 4, y: c.y - 4 });
    expect(p.etat.choisie).toBe(1);
    expect(pleines(p.etat.grille)).toEqual([]);
  });

  it('un second doigt ne soulève rien', () => {
    const p = partie(etatAvec(grille('......', '......', '......', '......', '......', '......'), [...BAC]));
    p.g.onPointerDown(p.ev(centreEmplacement(0), 1));
    p.g.onPointerDown(p.ev(centreEmplacement(2), 2));
    p.g.onPointerMove(p.ev(doigtPour(BAC[2], { ligne: 0, colonne: 0 }), 2));
    p.g.onPointerUp(p.ev(doigtPour(BAC[2], { ligne: 0, colonne: 0 }), 2));
    expect(p.etat.prise?.k).toBe(0);
    p.g.onPointerMove(p.ev(doigtPour(BAC[0], { ligne: 5, colonne: 0 }), 1));
    p.g.onPointerUp(p.ev(doigtPour(BAC[0], { ligne: 5, colonne: 0 }), 1));
    expect(pleines(p.etat.grille)).toEqual([30, 31, 32]);
  });
});

describe('une ligne ou une colonne pleine s\'efface', () => {
  it('compléter une ligne en glissant : elle s\'efface, doucement à l\'écran', () => {
    const g = grille('......', '......', '......', '#.....', '......', '###...');
    const p = partie(etatAvec(g, [...BAC]));
    p.glisser(centreEmplacement(0), doigtPour(BAC[0], { ligne: 5, colonne: 3 }));
    expect(pleines(p.etat.grille)).toEqual([18]);
    expect(p.etat.effacees.map((c) => c.i)).toEqual([30, 31, 32, 33, 34, 35]);
    const html = rendre(p.etat);
    expect(pleinesRendues(html)).toEqual([18]);
    expect(html).toMatch(/<g class="_effacement_[0-9a-z]+" data-effacement="6">/);
    expect(html.match(/data-efface=/g)).toHaveLength(6);
  });

  it('une ligne et une colonne ensemble, au toucher ; sous « réduire les animations », elles disparaissent d\'un coup', () => {
    const g = grille('.....#', '.....#', '#####.', '.....#', '.....#', '.....#');
    const p = partie(etatAvec(g, [...BAC]));
    p.toucher(centreEmplacement(2)); // le point
    p.toucher(centreCase(17)); // ligne 2, colonne 5 : complète la ligne 2 et la colonne 5
    expect(pleines(p.etat.grille)).toEqual([]);
    expect(p.etat.effacees).toHaveLength(11);
    expect(rendre(p.etat, false)).toContain('data-effacement="11"');
    const reduit = rendre(p.etat, true);
    expect(reduit).not.toContain('data-effacement');
    expect(reduit).not.toContain('data-efface=');
    expect(pleinesRendues(reduit)).toEqual([]);
  });

  it('le coup suivant sans ligne pleine : plus rien ne s\'efface à l\'écran', () => {
    const g = grille('......', '......', '......', '......', '......', '###...');
    const p = partie(etatAvec(g, [...BAC]));
    p.glisser(centreEmplacement(0), doigtPour(BAC[0], { ligne: 5, colonne: 3 }));
    expect(p.etat.effacees).toHaveLength(6);
    p.toucher(centreEmplacement(1));
    p.toucher(centreCase(0));
    expect(p.etat.effacees).toEqual([]);
    expect(rendre(p.etat)).not.toContain('data-effacement');
  });
});

describe('ni mot, ni chiffre, ni défaite', () => {
  const BANNIS = /perdu|bloqué|erreur|impossible|bravo|gagné|réussi|score|record|niveau|essai|échec|fin de partie/i;

  it('à aucun moment le jeu n\'écrit un mot ni un chiffre ; seuls ses noms, pour un lecteur d\'écran', () => {
    const g = grille('......', '......', '......', '#.....', '......', '###...');
    const p = partie(etatAvec(g, [...BAC]));
    const etats: EtatEmboiter[] = [p.etat];
    p.toucher(centreEmplacement(1));
    etats.push(p.etat);
    p.g.onPointerDown(p.ev(centreEmplacement(0)));
    p.g.onPointerMove(p.ev(doigtPour(BAC[0], { ligne: 5, colonne: 3 })));
    etats.push(p.etat);
    p.g.onPointerUp(p.ev(doigtPour(BAC[0], { ligne: 5, colonne: 3 })));
    etats.push(p.etat);
    for (const etat of etats) {
      for (const reduit of [false, true]) {
        const html = rendre(etat, reduit);
        expect(texte(html)).toBe('');
        expect(html).not.toMatch(BANNIS);
        const noms = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1].replace(/&#x27;/g, "'"));
        // Le bac d'abord (ordre du clavier : la pièce, puis la case), puis la grille.
        expect(noms.filter((n) => !/^\d(, \d)?$/.test(n))).toEqual([TEXTES['nom-bac'], TEXTES['nom-surface-emboiter']]);
        expect(noms.filter((n) => /^\d(, \d)?$/.test(n))).toHaveLength(3 + 36);
      }
    }
  });

  it('jamais bloqué à l\'écran non plus : 300 coups au clavier, chacun à la première place libre', () => {
    const h = graine(21);
    const p = partie(etatInitial(h), h);
    for (let coup = 1; coup <= 300; coup++) {
      const { grille: g, bac } = p.etat;
      expect(bacJouable(g, N, bac), `coup ${coup}`).toBe(true);
      const k = bac.findIndex((x) => placesDe(g, N, x.forme).length > 0);
      const place = placesDe(g, N, bac[k].forme)[0];
      const [c, l] = bac[k].forme.cases[0];
      p.moteur.choisir(k);
      p.moteur.toucherCase((place.ligne + l) * N + place.colonne + c);
      expect(p.etat.coups, `coup ${coup}`).toBe(coup);
    }
    expect(texte(rendre(p.etat))).toBe('');
  });
});

describe('rien n\'est gardé, aucune fin', () => {
  it('jouer et rendre une partie ne touche aucun stockage', () => {
    const acces: string[] = [];
    const espion = new Proxy({}, { get: (_c, k) => (acces.push(String(k)), () => null) });
    (globalThis as { localStorage?: unknown }).localStorage = espion;
    (globalThis as { sessionStorage?: unknown }).sessionStorage = espion;
    try {
      const p = partie(etatInitial(graine(5)), graine(5));
      p.glisser(centreEmplacement(0), doigtPour(p.etat.bac[0], { ligne: 0, colonne: 0 }));
      p.toucher(centreEmplacement(1));
      p.toucher(centreCase(35));
      rendre(p.etat);
      renderToStaticMarkup(createElement(Emboiter, { hasard: graine(8), mouvementReduit: true, surFin: rien }));
      renderToStaticMarkup(createElement(VignetteEmboiter));
      expect(acces).toEqual([]);
    } finally {
      delete (globalThis as { localStorage?: unknown }).localStorage;
      delete (globalThis as { sessionStorage?: unknown }).sessionStorage;
    }
  });

  it('les sources du jeu : ni stockage, ni appel à la fin de partie', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/jouer/emboiter/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([c]) => !/\.test\.tsx?$/.test(c));
    expect(sources.map(([c]) => c).sort()).toEqual(
      ['Emboiter.tsx', 'index.ts', 'partie.ts', 'regles.ts'].map((f) => `/src/patient/jouer/emboiter/${f}`).sort(),
    );
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/localStorage|sessionStorage|indexedDB|document\.cookie|Math\.random/);
      const code = source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
      expect(code, chemin).not.toMatch(/surFin/);
    }
  });
});
