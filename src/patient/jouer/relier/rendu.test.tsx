/**
 * « Relier d'un trait » joué sans navigateur (P13/S7, T2) : des événements de pointeur simulés
 * passent par les gestionnaires de `geste.ts`, branchés sur le moteur de la partie (`partie.ts`)
 * exactement comme le composant les branche (`useGeste(vueRelier(…), moteur.rappels)`) ; on lit
 * l'état et le rendu de la vue. Le hasard est fixé. L'écran est joué par S10.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { gestionnairesGeste, type EvenementPointeur } from '../geste';
import { JEUX, jeuxDisponibles } from '../jeux';
import { TEXTES } from '../textes';
import { COTE_RELIER, adjacentes, genererGrille, mordre, type GrilleRelier } from './grille';
import relier from './index';
import { centre, etatInitial, moteurRelier, vueRelier, type EtatRelier } from './partie';
import Relier, { VignetteRelier, VueRelier } from './Relier';

const rien = () => {};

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

/** Une partie jouée « au doigt » : grille de 300 px posée en (30, 200), à l'échelle 1. */
function partie(grille: GrilleRelier) {
  const fins: number[] = [];
  const publies: EtatRelier[] = [];
  const moteur = moteurRelier(grille, () => fins.push(1), (e) => publies.push(e));
  const g = gestionnairesGeste(vueRelier(grille.cote), moteur.rappels);
  const cible = { getBoundingClientRect: () => ({ left: 30, top: 200, width: 300, height: 300 }), setPointerCapture: rien };
  /** Un événement au centre de la case `i` (ou décalé de `dx`, `dy` dans la case). */
  const ev = (i: number, pointerId = 1, dx = 0, dy = 0): EvenementPointeur => {
    const p = centre(i, grille.cote);
    return { pointerId, clientX: 30 + p.x + dx, clientY: 200 + p.y + dy, currentTarget: cible };
  };
  return {
    fins,
    publies,
    g,
    ev,
    get etat() {
      return moteur.etat();
    },
    /** Poser le doigt sur la première case, glisser par les suivantes, lever. */
    tracer(cases: readonly number[], pointerId = 1) {
      const [premiere, ...suite] = cases;
      g.onPointerDown(ev(premiere, pointerId));
      for (const i of suite) g.onPointerMove(ev(i, pointerId));
      g.onPointerUp(ev(cases[cases.length - 1], pointerId));
    },
  };
}

function rendre(grille: GrilleRelier, etat: EtatRelier, mouvementReduit = false): string {
  return renderToStaticMarkup(createElement(VueRelier, { grille, etat, mouvementReduit, geste: {} }));
}

/** Le texte visible d'un rendu (hors attributs). */
function texte(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Un autre chemin depuis le même départ que la solution générée (retournements au seul bout libre). */
function autreChemin(g: ReturnType<typeof genererGrille>): number[] {
  const h = graine(99);
  let chemin = [...g.solution];
  for (let k = 0; k < 200 && chemin.join() === g.solution.join(); k++) {
    chemin = mordre(chemin, g.cote, (i) => !g.fermees.includes(i), h);
  }
  return chemin;
}

// Une grille 6 × 6 générée dont le bout libre n'est pas coincé (une autre solution existe).
const GRILLE = genererGrille(COTE_RELIER, graine(3));
const AUTRE = autreChemin(GRILLE);

describe('le jeu entre dans la liste', () => {
  it('disponible, avec son nom, sa ligne, son aperçu et sa partie', () => {
    expect(relier.disponible).toBe(true);
    expect(jeuxDisponibles().map((j) => j.id)).toContain('relier');
    expect(JEUX[1]).toBe(relier);
    expect(relier.Partie).toBe(Relier);
    expect(relier.Vignette).toBe(VignetteRelier);
  });

  it('l\'aperçu : un SVG décoratif, une grille à moitié reliée, sans mot ni bouton', () => {
    const html = renderToStaticMarkup(createElement(VignetteRelier));
    expect(html).toMatch(/^<svg viewBox="0 0 300 300" aria-hidden="true" focusable="false">/);
    expect(html).not.toContain('<button');
    expect(html.match(/data-case=/g)).toHaveLength(36);
    expect(html.match(/data-fermee="true"/g)).toHaveLength(2);
    expect(html).toContain('data-relier="trait"');
    expect(texte(html)).toBe('');
  });
});

describe('la grille à l\'ouverture', () => {
  it('le composant montre la grille tirée par son hasard : 6 × 6, les cases fermées, le départ seul', () => {
    const html = renderToStaticMarkup(createElement(Relier, { hasard: graine(3), mouvementReduit: false, surFin: rien }));
    expect(html).toMatch(
      new RegExp(
        `<svg class="_grille_[0-9a-z]+" viewBox="0 0 300 300" role="img" aria-label="${TEXTES['nom-surface-relier'].replace(/'/g, '&#x27;')}" data-relier="grille" data-fini="false" style="touch-action:none">`,
      ),
    );
    expect(html.match(/touch-action/g)).toHaveLength(1);
    expect(html.match(/data-case=/g)).toHaveLength(36);
    const fermees = [...html.matchAll(/data-case="(\d+)" data-fermee="true"/g)].map((m) => Number(m[1]));
    expect(fermees).toEqual([...GRILLE.fermees]);
    const d = centre(GRILLE.depart, 6);
    expect(html).toMatch(new RegExp(`<circle class="_depart_[0-9a-z]+" cx="${d.x}" cy="${d.y}" r="12" data-relier="depart">`));
    expect(html).not.toContain('data-relier="trait"');
    expect(html).not.toContain('data-relier="bout"');
  });

  it('chaque partie (un hasard neuf) donne une autre grille', () => {
    const rendus = new Set(
      [1, 2, 3, 4, 5].map((n) => renderToStaticMarkup(createElement(Relier, { hasard: graine(n), mouvementReduit: false, surFin: rien }))),
    );
    expect(rendus.size).toBe(5);
  });

  it('cases de 50 px et grille de 300 px : elle tient dans la largeur (328) et la hauteur jouables (371, moins « Une autre grille »)', () => {
    const v = vueRelier(COTE_RELIER);
    expect(v.largeur).toBe(300);
    expect(v.hauteur + 44 + 12).toBeLessThanOrEqual(371);
  });
});

describe('jouer au doigt', () => {
  it('jouer la solution générée : `surFin` une fois, le trait figé et vert', () => {
    const p = partie(GRILLE);
    p.tracer(GRILLE.solution);
    expect(p.fins).toEqual([1]);
    expect(p.etat.fini).toBe(true);
    expect(p.etat.trace).toEqual(GRILLE.solution);
    // Après la fin, plus rien ne bouge ni ne refinit.
    p.tracer([GRILLE.depart, GRILLE.solution[1]]);
    p.g.onPointerDown(p.ev(GRILLE.solution[5]));
    p.g.onPointerMove(p.ev(GRILLE.solution[4]));
    expect(p.etat.trace).toEqual(GRILLE.solution);
    expect(p.fins).toEqual([1]);

    const html = rendre(GRILLE, p.etat);
    expect(html).toContain('data-fini="true"');
    expect(html).toMatch(/<path class="_trait_[0-9a-z]+ _traitFini_[0-9a-z]+ _anime_[0-9a-z]+" d="M [^"]+" pathLength="1" data-relier="fini">/);
    expect(html).toMatch(/<circle class="_departFini_/);
    expect(html).not.toContain('data-relier="bout"');
  });

  it('jouer une autre solution que celle générée : la grille finit aussi', () => {
    expect(AUTRE.join()).not.toBe(GRILLE.solution.join());
    expect(AUTRE[0]).toBe(GRILLE.depart);
    const p = partie(GRILLE);
    p.tracer(AUTRE);
    expect(p.etat.trace).toEqual(AUTRE);
    expect(p.fins).toEqual([1]);
  });

  it('la fin arrive à la dernière case, doigt encore posé', () => {
    const p = partie(GRILLE);
    p.g.onPointerDown(p.ev(GRILLE.depart));
    for (const i of GRILLE.solution.slice(1, -1)) p.g.onPointerMove(p.ev(i));
    expect(p.fins).toEqual([]);
    p.g.onPointerMove(p.ev(GRILLE.solution[GRILLE.solution.length - 1]));
    expect(p.fins).toEqual([1]);
  });

  it('le doigt suit les cases, même posé près d\'un bord de case', () => {
    const p = partie(GRILLE);
    p.g.onPointerDown(p.ev(GRILLE.depart, 1, 20, -20));
    for (const i of GRILLE.solution.slice(1, 8)) p.g.onPointerMove(p.ev(i, 1, -22, 22));
    expect(p.etat.trace).toEqual(GRILLE.solution.slice(0, 8));
  });

  it('reculer : repasser sur son trait l\'efface pas à pas ; reprendre d\'une case reliée le raccourcit ; puis finir', () => {
    const s = GRILLE.solution;
    const p = partie(GRILLE);
    p.g.onPointerDown(p.ev(s[0]));
    for (const i of s.slice(1, 10)) p.g.onPointerMove(p.ev(i));
    expect(p.etat.trace).toEqual(s.slice(0, 10));
    // Repasser sur son trait : s[8], puis s[7].
    p.g.onPointerMove(p.ev(s[8]));
    expect(p.etat.trace).toEqual(s.slice(0, 9));
    p.g.onPointerMove(p.ev(s[7]));
    expect(p.etat.trace).toEqual(s.slice(0, 8));
    p.g.onPointerUp(p.ev(s[7]));
    // Reprendre d'une case reliée plus haut : le trait s'y raccourcit, et le doigt continue de là.
    p.g.onPointerDown(p.ev(s[3]));
    expect(p.etat.trace).toEqual(s.slice(0, 4));
    for (const i of s.slice(4)) p.g.onPointerMove(p.ev(i));
    p.g.onPointerUp(p.ev(s[s.length - 1]));
    expect(p.etat.trace).toEqual(s);
    expect(p.fins).toEqual([1]);
    // Revenu au départ en repassant sur tout son trait : il reste le départ, jamais moins.
    const q = partie(GRILLE);
    q.tracer(s.slice(0, 5));
    q.tracer([s[4], s[3], s[2], s[1], s[0], s[0]]);
    expect(q.etat.trace).toEqual([s[0]]);
    expect(q.fins).toEqual([]);
  });

  it('le doigt posé ailleurs que sur le trait n\'accroche rien : ses glissés ne tracent pas', () => {
    const p = partie(GRILLE);
    const k = GRILLE.solution.findIndex((i, n) => n > 5 && !adjacentes(i, GRILLE.depart, COTE_RELIER));
    p.g.onPointerDown(p.ev(GRILLE.solution[k]));
    for (const i of GRILLE.solution.slice(k + 1, k + 6)) p.g.onPointerMove(p.ev(i));
    p.g.onPointerUp(p.ev(GRILLE.solution[k + 5]));
    expect(p.etat.trace).toEqual([GRILLE.depart]);
    expect(p.publies).toEqual([]);
  });

  it('un second doigt ne trace pas', () => {
    const s = GRILLE.solution;
    const p = partie(GRILLE);
    p.g.onPointerDown(p.ev(s[0], 1));
    p.g.onPointerDown(p.ev(s[0], 2));
    p.g.onPointerMove(p.ev(s[1], 2));
    p.g.onPointerMove(p.ev(s[1], 1));
    p.g.onPointerUp(p.ev(s[1], 2));
    p.g.onPointerMove(p.ev(s[2], 1));
    expect(p.etat.trace).toEqual(s.slice(0, 3));
  });

  it('glissé qui saute des cases : alignées et libres, elles sont reliées ; sinon le saut est ignoré, sans rien afficher', () => {
    // Grille à la main, 6 × 6 : départ en 0 (coin haut-gauche), case 4 fermée.
    const g: GrilleRelier = { cote: 6, fermees: [4], depart: 0 };
    const p = partie(g);
    p.g.onPointerDown(p.ev(0));
    p.g.onPointerMove(p.ev(3)); // saute 1 et 2, sur la même ligne
    expect(p.etat.trace).toEqual([0, 1, 2, 3]);
    p.g.onPointerMove(p.ev(5)); // sauterait la case fermée 4 : ignoré
    expect(p.etat.trace).toEqual([0, 1, 2, 3]);
    p.g.onPointerMove(p.ev(16)); // ni même ligne ni même colonne : ignoré
    expect(p.etat.trace).toEqual([0, 1, 2, 3]);
    p.g.onPointerMove(p.ev(21)); // même colonne : 9, 15, 21
    expect(p.etat.trace).toEqual([0, 1, 2, 3, 9, 15, 21]);
    p.g.onPointerMove(p.ev(3)); // en arrière sur son trait, d'un coup : 15, 9, 3
    expect(p.etat.trace).toEqual([0, 1, 2, 3]);
    p.g.onPointerMove(p.ev(0)); // vers le départ, en sautant : 2, 1, 0
    expect(p.etat.trace).toEqual([0]);
    expect(p.fins).toEqual([]);
    // Le doigt sorti de la grille (capturé) : rien.
    p.g.onPointerMove({ ...p.ev(0), clientX: 10, clientY: 10 });
    expect(p.etat.trace).toEqual([0]);
    const html = rendre(g, p.etat);
    expect(texte(html)).toBe('');
  });
});

describe('ni mot ni défaite', () => {
  const BANNIS = /perdu|bloqué|erreur|impossible|bravo|gagné|réussi|score|record|niveau|essai|échec/i;

  it('à aucun moment la grille n\'écrit un mot ; seul son nom, pour un lecteur d\'écran', () => {
    const s = GRILLE.solution;
    const etats: EtatRelier[] = [
      etatInitial(GRILLE),
      { trace: s.slice(0, 12), accroche: true, fini: false },
      { trace: s, accroche: false, fini: true },
    ];
    for (const etat of etats) {
      for (const reduit of [false, true]) {
        const html = rendre(GRILLE, etat, reduit);
        expect(texte(html)).toBe('');
        expect(html).not.toMatch(BANNIS);
        expect([...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1].replace(/&#x27;/g, "'"))).toEqual([TEXTES['nom-surface-relier']]);
        expect(html).not.toContain('<button');
      }
    }
  });

  it('un tracé coincé (aucune case libre à côté du bout) ne montre rien de plus : on recule en repassant dessus', () => {
    // 6 × 6, case 2 fermée. 0 → 6 → 7 → 1 : au bout (1), 0 est relié, 2 fermé, 7 est la case d'avant.
    const g: GrilleRelier = { cote: 6, fermees: [2], depart: 0 };
    const p = partie(g);
    p.tracer([0, 6, 7, 1]);
    expect(p.etat.trace).toEqual([0, 6, 7, 1]);
    p.tracer([1, 2]);
    p.tracer([1, 8]);
    p.tracer([1, 14]); // ni même ligne ni même colonne : ignoré
    expect(p.etat.trace).toEqual([0, 6, 7, 1]);
    const html = rendre(g, p.etat);
    expect(texte(html)).toBe('');
    expect(html).not.toMatch(BANNIS);
    expect(html).toContain('data-fini="false"');
    // On en sort en repassant sur son trait.
    p.tracer([1, 7, 8]);
    expect(p.etat.trace).toEqual([0, 6, 7, 8]);
    expect(p.fins).toEqual([]);
  });
});

describe('mouvement réduit', () => {
  it('à la fin, le trait est vert d\'un coup : sans la classe d\'animation', () => {
    const fin: EtatRelier = { trace: GRILLE.solution, accroche: false, fini: true };
    expect(rendre(GRILLE, fin, false)).toMatch(/_anime_[0-9a-z]+/);
    const reduit = rendre(GRILLE, fin, true);
    expect(reduit).not.toMatch(/_anime_/);
    expect(reduit).toMatch(/<path class="_trait_[0-9a-z]+ _traitFini_[0-9a-z]+" d="M [^"]+" pathLength="1" data-relier="fini">/);
  });
});

describe('rien n\'est gardé', () => {
  it('jouer et rendre une partie ne touche aucun stockage', () => {
    const acces: string[] = [];
    const espion = new Proxy({}, { get: (_c, k) => (acces.push(String(k)), () => null) });
    (globalThis as { localStorage?: unknown }).localStorage = espion;
    (globalThis as { sessionStorage?: unknown }).sessionStorage = espion;
    try {
      const p = partie(GRILLE);
      p.tracer(GRILLE.solution);
      rendre(GRILLE, p.etat);
      renderToStaticMarkup(createElement(Relier, { hasard: graine(8), mouvementReduit: false, surFin: rien }));
      expect(acces).toEqual([]);
    } finally {
      delete (globalThis as { localStorage?: unknown }).localStorage;
      delete (globalThis as { sessionStorage?: unknown }).sessionStorage;
    }
  });

  it('les sources du jeu : ni stockage, ni fin décidée par le chemin généré', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/jouer/relier/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([c]) => !/\.test\.tsx?$/.test(c));
    expect(sources.map(([c]) => c).sort()).toEqual(
      ['grille.ts', 'index.ts', 'partie.ts', 'Relier.tsx'].map((f) => `/src/patient/jouer/relier/${f}`).sort(),
    );
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/localStorage|sessionStorage|indexedDB|document\.cookie/);
      // `solution` n'est lu que par les tests : la partie et la vue ne le connaissent pas.
      if (!chemin.endsWith('grille.ts')) expect(source, chemin).not.toMatch(/\.solution\b/);
    }
  });
});
