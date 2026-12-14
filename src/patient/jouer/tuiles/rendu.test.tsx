/**
 * « Tuiles à pivoter » joué sans navigateur (P13/S8, T2) : les boutons de la vue sont touchés un à un
 * (leur `onClick`, tel que le composant le branche sur le moteur de la partie, `partie.ts`), et l'on
 * lit l'état et le rendu. Le hasard est fixé. L'écran est joué par S10.
 */
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { JEUX, jeuxDisponibles } from '../jeux';
import { TEXTES } from '../textes';
import { HAUTEUR_JOUABLE, LARGEUR_JOUABLE } from '../types';
import tuiles from './index';
import { COTE_TUILES, estResolu, genererMotif, pivoter, type Motif } from './motif';
import { COTE_TUILE, masquesDe, moteurTuiles, nomTuile, tailleGrille, type EtatTuiles } from './partie';
import Tuiles, { VignetteTuiles, VueTuiles } from './Tuiles';

const rien = () => {};

/** La feuille de style, lue sur disque : `?raw` ne s'applique pas aux CSS sous Vitest. */
const css = (() => {
  const fs = (globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }).process?.getBuiltinModule?.(
    'node:fs',
  ) as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL('./tuiles.module.css', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
})();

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

/** Tous les éléments d'un arbre React, les composants fonctions (sans état) étant déroulés. */
function elements(noeud: ReactNode): ReactElement<Record<string, unknown>>[] {
  const sortie: ReactElement<Record<string, unknown>>[] = [];
  const visiter = (n: ReactNode): void => {
    if (Array.isArray(n)) {
      n.forEach(visiter);
      return;
    }
    if (!isValidElement(n)) return;
    const el = n as ReactElement<Record<string, unknown>>;
    if (typeof el.type === 'function') {
      visiter((el.type as (props: unknown) => ReactNode)(el.props));
      return;
    }
    sortie.push(el);
    visiter(el.props.children as ReactNode);
  };
  visiter(noeud);
  return sortie;
}

/**
 * Une partie jouée « au doigt » : la vue est rendue à chaque toucher depuis l'état du moteur, ses
 * boutons sont retrouvés dans l'arbre, et leur `onClick` est appelé — comme le composant les branche.
 */
function partie(motif: Pick<Motif, 'cote' | 'melange'>, mouvementReduit = false) {
  const fins: number[] = [];
  const publies: EtatTuiles[] = [];
  const moteur = moteurTuiles(motif, () => fins.push(1), (e) => publies.push(e));
  const vue = () => createElement(VueTuiles, { motif, etat: moteur.etat(), mouvementReduit, onTourner: moteur.tourner });
  const boutons = () => elements(VueTuiles({ motif, etat: moteur.etat(), mouvementReduit, onTourner: moteur.tourner })).filter((e) => e.type === 'button');
  return {
    fins,
    publies,
    vue,
    boutons,
    get etat() {
      return moteur.etat();
    },
    html: () => renderToStaticMarkup(vue()),
    /** Un toucher sur la tuile `i`. */
    toucher(i: number, fois = 1) {
      for (let k = 0; k < fois; k++) (boutons()[i].props.onClick as () => void)();
    },
  };
}

/** Le texte visible d'un rendu (hors attributs). */
function texte(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

const MOTIF = genererMotif(COTE_TUILES, graine(3));

/** Les quarts de tour qui amènent chaque tuile du mélange sur sa forme d'origine. */
function quartsRequis(motif: Motif): number[][] {
  return motif.melange.map((m, i) => [0, 1, 2, 3].filter((k) => pivoter(m, k) === motif.solution[i]));
}

describe('le jeu entre dans la liste', () => {
  it('disponible, avec son nom, sa ligne, son aperçu et sa partie', () => {
    expect(tuiles.disponible).toBe(true);
    expect(jeuxDisponibles().map((j) => j.id)).toContain('tuiles');
    expect(JEUX[2]).toBe(tuiles);
    expect(tuiles.nom).toBe(TEXTES['nom-tuiles']);
    expect(tuiles.ligne).toBe(TEXTES['ligne-tuiles']);
    expect(tuiles.Partie).toBe(Tuiles);
    expect(tuiles.Vignette).toBe(VignetteTuiles);
  });

  it('l\'aperçu : un SVG décoratif, un motif de 4 × 4 toujours le même, sans mot ni bouton', () => {
    const html = renderToStaticMarkup(createElement(VignetteTuiles));
    expect(html).toMatch(/^<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">/);
    expect(html).not.toContain('<button');
    expect(html.match(/<path /g)).toHaveLength(16);
    expect(texte(html)).toBe('');
    expect(renderToStaticMarkup(createElement(VignetteTuiles))).toBe(html);
  });
});

describe('la grille à l\'ouverture', () => {
  it('le composant montre le motif tiré par son hasard : 5 × 5, aucune tuile tournée, rien d\'achevé', () => {
    const html = renderToStaticMarkup(createElement(Tuiles, { hasard: graine(3), mouvementReduit: false, surFin: rien }));
    const attendu = partie(MOTIF).html();
    expect(html).toBe(attendu);
    expect(html).toContain(`role="group" aria-label="${TEXTES['nom-surface-tuiles']}"`);
    expect(html).toContain('data-fini="false"');
    expect(html).toContain('viewBox="0 0 300 300"');
    expect(html.match(/data-quarts="0"/g)).toHaveLength(25);
    expect(html.match(/<button /g)).toHaveLength(25);
    expect(html).not.toMatch(/_fini_/);
  });

  it('chaque partie (un hasard neuf) donne un autre motif', () => {
    const rendus = new Set(
      [1, 2, 3, 4, 5].map((n) => renderToStaticMarkup(createElement(Tuiles, { hasard: graine(n), mouvementReduit: false, surFin: rien }))),
    );
    expect(rendus.size).toBe(5);
  });

  it('rien avant la fin : aucune tuile ne se distingue, qu\'elle soit bien placée ou non', () => {
    const p = partie(MOTIF);
    const avant = p.html();
    // Remettre une tuile sur sa forme d'origine ne change que son angle : ni teinte, ni classe, ni attribut en plus.
    const requis = quartsRequis(MOTIF);
    p.toucher(0, requis[0][0] === 0 ? 4 : requis[0][0]);
    const apres = p.html().replace(/data-quarts="\d+"/g, '').replace(/rotate\(\d+deg\)/g, '');
    expect(apres).toBe(avant.replace(/data-quarts="\d+"/g, '').replace(/rotate\(\d+deg\)/g, ''));
  });

  it('tuiles de 60 px, grille de 300 px : de quoi tenir dans la largeur (328) et la hauteur jouables (371, moins « Une autre grille »)', () => {
    expect(COTE_TUILE).toBe(60);
    expect(COTE_TUILE).toBeGreaterThanOrEqual(44);
    expect(tailleGrille(COTE_TUILES)).toBe(300);
    expect(tailleGrille(COTE_TUILES)).toBeLessThanOrEqual(LARGEUR_JOUABLE);
    expect(tailleGrille(COTE_TUILES) + 44 + 12).toBeLessThanOrEqual(HAUTEUR_JOUABLE);
  });

  it('la feuille de style : grille de 300 px au plus, boutons d\'au moins 44 px', () => {
    expect(css).toMatch(/max-width:\s*300px/);
    expect(css).toMatch(/min-width:\s*44px/);
    expect(css).toMatch(/min-height:\s*44px/);
  });
});

describe('les tuiles au clavier et au lecteur d\'écran', () => {
  it('chaque tuile est un vrai bouton, atteignable au clavier, avec un nom qui dit sa position', () => {
    const p = partie(MOTIF);
    const boutons = p.boutons();
    expect(boutons).toHaveLength(25);
    const noms = new Set<string>();
    boutons.forEach((b, i) => {
      expect(b.type).toBe('button');
      expect(b.props.type).toBe('button');
      expect(b.props.tabIndex, `tuile ${i}`).toBeUndefined();
      expect(b.props.disabled, `tuile ${i}`).toBeUndefined();
      expect(typeof b.props.onClick).toBe('function');
      expect(b.props['aria-label']).toBe(nomTuile(i, 5));
      noms.add(String(b.props['aria-label']));
    });
    expect(noms.size).toBe(25);
    expect(nomTuile(0, 5)).toBe(`${TEXTES['nom-tuile']} 1, 1`);
    expect(nomTuile(7, 5)).toBe(`${TEXTES['nom-tuile']} 2, 3`);
    expect(nomTuile(24, 5)).toBe(`${TEXTES['nom-tuile']} 5, 5`);
    const html = p.html();
    expect(html.match(/<button type="button"/g)).toHaveLength(25);
    expect(html).not.toMatch(/tabindex|disabled/i);
  });
});

describe('jouer au toucher', () => {
  it('un toucher = un quart de tour, toujours dans le même sens, sans revenir à zéro', () => {
    const p = partie(MOTIF);
    for (let k = 1; k <= 6; k++) {
      p.toucher(12);
      expect(p.etat.quarts[12]).toBe(k);
      expect(p.html()).toContain(`data-tuile="12" data-quarts="${k}"`);
      expect(p.html()).toContain(`style="transform:rotate(${k * 90}deg)" data-tuile="12"`);
      expect(masquesDe(MOTIF, p.etat)[12]).toBe(pivoter(MOTIF.melange[12], k));
    }
    // Les autres tuiles n'ont pas bougé.
    expect(p.etat.quarts.filter((q, i) => i !== 12 && q !== 0)).toEqual([]);
  });

  it('toucher les tuiles jusqu\'à la solution : `surFin` une fois, le motif refermé et vert', () => {
    const p = partie(MOTIF);
    const requis = quartsRequis(MOTIF);
    requis.forEach((ks, i) => p.toucher(i, Math.min(...ks)));
    expect(p.fins).toEqual([1]);
    expect(p.etat.fini).toBe(true);
    expect(estResolu(masquesDe(MOTIF, p.etat), 5)).toBe(true);
    const html = p.html();
    expect(html).toContain('data-fini="true"');
    expect(html).toMatch(/_fini_[0-9a-z]+/);
    // Après la fin, plus rien ne bouge ni ne refinit.
    const figee = p.etat;
    for (let i = 0; i < 25; i++) p.toucher(i);
    expect(p.etat).toBe(figee);
    expect(p.fins).toEqual([1]);
  });

  it('la fin arrive au toucher qui referme le motif, pas avant', () => {
    const p = partie(MOTIF);
    const requis = quartsRequis(MOTIF);
    const a = requis.map((ks) => Math.min(...ks));
    const dernier = a.map((k, i) => (k > 0 ? i : -1)).filter((i) => i >= 0).pop()!;
    a.forEach((k, i) => {
      if (i !== dernier) p.toucher(i, k);
    });
    expect(p.fins).toEqual([]);
    p.toucher(dernier, a[dernier] - 1);
    expect(p.fins).toEqual([]);
    p.toucher(dernier);
    expect(p.fins).toEqual([1]);
  });

  it('atteindre un état résolu autre que la solution générée : `surFin` aussi', () => {
    // Un motif où une tuile droite ou une croix admet plusieurs orientations qui se confondent à l'écran.
    let motif: Motif | null = null;
    let tuile = -1;
    for (let g = 1; g < 200 && tuile < 0; g++) {
      motif = genererMotif(COTE_TUILES, graine(g));
      tuile = quartsRequis(motif).findIndex((ks) => ks.length > 1);
    }
    expect(tuile).toBeGreaterThanOrEqual(0);
    const m = motif!;
    const requis = quartsRequis(m);
    const finales: number[][] = [];
    // Deux parties : la tuile symétrique est amenée sur sa plus petite, puis sur sa plus grande orientation
    // valable — on la touche d'abord, les autres ensuite.
    for (const choisir of [Math.min, Math.max]) {
      const p = partie(m);
      p.toucher(tuile, choisir(...requis[tuile]));
      requis.forEach((ks, i) => {
        if (i !== tuile) p.toucher(i, Math.min(...ks));
      });
      expect(p.fins, `${choisir.name}`).toEqual([1]);
      expect(p.etat.fini).toBe(true);
      expect(estResolu(masquesDe(m, p.etat), COTE_TUILES)).toBe(true);
      finales.push([...p.etat.quarts]);
    }
    // Deux états d'écran résolus, des rotations différentes : l'un d'eux n'est pas celui du générateur.
    expect(finales[0]).not.toEqual(finales[1]);
    expect(masquesDe(m, { quarts: finales[0], fini: true })).toEqual(masquesDe(m, { quarts: finales[1], fini: true }));
  });

  it('une seule tuile mal tournée : pas de fin', () => {
    const p = partie(MOTIF);
    const requis = quartsRequis(MOTIF);
    // Toutes remises en place, sauf une tuile qui change à l'écran quand on la tourne.
    const laissee = MOTIF.melange.findIndex((m, i) => pivoter(m) !== m && !requis[i].includes(1));
    expect(laissee).toBeGreaterThanOrEqual(0);
    // Elle n'est pas la dernière à toucher : on la laisse à 1 quart de tour de sa place si possible.
    requis.forEach((ks, i) => {
      if (i !== laissee) p.toucher(i, Math.min(...ks));
    });
    p.toucher(laissee, 1);
    expect(p.etat.fini).toBe(false);
    expect(p.fins).toEqual([]);
  });

  it('un toucher hors de la grille ne fait rien', () => {
    const p = partie(MOTIF);
    const avant = p.etat;
    const moteur = moteurTuiles(MOTIF, rien, rien);
    moteur.tourner(-1);
    moteur.tourner(25);
    moteur.tourner(1.5);
    expect(moteur.etat().quarts.every((q) => q === 0)).toBe(true);
    expect(p.etat).toBe(avant);
  });
});

describe('ni mot ni défaite', () => {
  const BANNIS = /perdu|bloqué|erreur|impossible|bravo|gagné|réussi|score|record|niveau|essai|échec|faux|faute/i;

  it('à aucun moment la grille n\'écrit un mot ; seuls des noms pour un lecteur d\'écran', () => {
    let p = partie(MOTIF);
    const requis = quartsRequis(MOTIF);
    const verifier = () => {
      const html = p.html();
      expect(texte(html)).toBe('');
      expect(html).not.toMatch(BANNIS);
      const noms = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]);
      expect(noms).toEqual([TEXTES['nom-surface-tuiles'], ...Array.from({ length: 25 }, (_, i) => nomTuile(i, 5))]);
    };
    verifier();
    p.toucher(4, 3);
    verifier();
    // Une partie neuve, jouée jusqu'à la fin.
    p = partie(MOTIF);
    requis.forEach((ks, i) => p.toucher(i, Math.min(...ks)));
    expect(p.etat.fini).toBe(true);
    verifier();
  });
});

describe('mouvement réduit', () => {
  it('sans « réduire les animations », les quarts de tour et le vert sont animés ; sous le réglage, tout change d\'un coup', () => {
    expect(partie(MOTIF, false).html()).toMatch(/_anime_[0-9a-z]+/);
    const reduit = partie(MOTIF, true);
    expect(reduit.html()).not.toMatch(/_anime_/);
    // La tuile change d'orientation, le motif refermé verdit : même rendu, sans la classe d'animation.
    reduit.toucher(0);
    expect(reduit.html()).toContain('data-tuile="0" data-quarts="1"');
    expect(reduit.html()).not.toMatch(/_anime_/);
  });
});

describe('rien n\'est gardé', () => {
  it('jouer et rendre une partie ne touche aucun stockage', () => {
    const acces: string[] = [];
    const espion = new Proxy({}, { get: (_c, k) => (acces.push(String(k)), () => null) });
    (globalThis as { localStorage?: unknown }).localStorage = espion;
    (globalThis as { sessionStorage?: unknown }).sessionStorage = espion;
    try {
      const p = partie(MOTIF);
      quartsRequis(MOTIF).forEach((ks, i) => p.toucher(i, Math.min(...ks)));
      p.html();
      renderToStaticMarkup(createElement(Tuiles, { hasard: graine(8), mouvementReduit: false, surFin: rien }));
      renderToStaticMarkup(createElement(VignetteTuiles));
      expect(acces).toEqual([]);
    } finally {
      delete (globalThis as { localStorage?: unknown }).localStorage;
      delete (globalThis as { sessionStorage?: unknown }).sessionStorage;
    }
  });

  it('les sources du jeu : ni stockage, ni fin décidée par le motif généré', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/jouer/tuiles/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([c]) => !/\.test\.tsx?$/.test(c));
    expect(sources.map(([c]) => c).sort()).toEqual(
      ['index.ts', 'motif.ts', 'partie.ts', 'Tuiles.tsx'].map((f) => `/src/patient/jouer/tuiles/${f}`).sort(),
    );
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/localStorage|sessionStorage|indexedDB|document\.cookie|Math\.random/);
      // `solution` n'est lue que par les tests : ni la partie, ni la vue, ni la règle de fin ne la connaissent.
      if (!chemin.endsWith('motif.ts')) expect(source, chemin).not.toMatch(/\.solution\b/);
    }
    const motif = sources.find(([c]) => c.endsWith('motif.ts'))![1];
    const regle = motif.slice(motif.indexOf('export function estResolu'), motif.indexOf('export function melanger'));
    expect(regle).not.toMatch(/solution|melange/);
  });
});
