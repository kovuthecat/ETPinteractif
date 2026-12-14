/**
 * Les grilles de « Relier d'un trait » (P13/S7, T1) : toujours faisables, produites en un temps
 * borné, la fin décidée par une règle sur le tracé du joueur — jamais par comparaison au chemin
 * généré. Les vérifications de couverture et d'adjacence sont refaites ici à la main, sans passer
 * par `estComplet`.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  COTE_MAX,
  COTE_MIN,
  COTE_RELIER,
  FERMEES_PAR_COTE,
  adjacentes,
  avancer,
  estComplet,
  genererGrille,
  glisser,
  indiceCase,
  mordre,
  pas,
  poser,
  raccourcir,
  reculer,
  serpentin,
  traceInitiale,
  voisines,
  type GrilleGeneree,
  type GrilleRelier,
} from './grille';

/** Un tirage reproductible (mulberry32) : même graine, même suite. */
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

const GRAINES = 200;
const COTES = Array.from({ length: COTE_MAX - COTE_MIN + 1 }, (_, k) => COTE_MIN + k);

/** Contrôle indépendant d'`estComplet` : couverture, unicité, adjacence (calculée ici), départ. */
function verifierChemin(g: GrilleRelier, chemin: readonly number[]): string | null {
  const n = g.cote;
  const fermees = new Set(g.fermees);
  const ouvertes: number[] = [];
  for (let i = 0; i < n * n; i++) if (!fermees.has(i)) ouvertes.push(i);
  if (chemin[0] !== g.depart) return 'départ';
  if ([...chemin].sort((a, b) => a - b).join() !== ouvertes.join()) return 'couverture';
  for (let k = 1; k < chemin.length; k++) {
    const [a, b] = [chemin[k - 1], chemin[k]];
    const d = Math.abs((a % n) - (b % n)) + Math.abs(Math.floor(a / n) - Math.floor(b / n));
    if (d !== 1) return `pas ${k}`;
  }
  return null;
}

/**
 * Un autre chemin depuis le même départ : retournements d'extrémité au seul bout libre (le départ ne
 * bouge pas). Rend `null` si ce bout est coincé — un coin dont l'autre voisine est fermée : tout
 * chemin finit alors là, et ce procédé ne trouve pas d'autre chemin.
 */
function autreSolution(g: GrilleGeneree, n: number): number[] | null {
  const h = graine(10_000 + n);
  const ouverte = (i: number) => !g.fermees.includes(i);
  let chemin = [...g.solution];
  for (let k = 0; k < 200 && chemin.join() === g.solution.join(); k++) chemin = mordre(chemin, g.cote, ouverte, h);
  return chemin.join() === g.solution.join() ? null : chemin;
}

describe('le générateur (« backbite »)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('le serpentin passe par toutes les cases, pas à pas adjacents', () => {
    for (const cote of COTES) {
      const s = serpentin(cote);
      expect(verifierChemin({ cote, fermees: [], depart: 0 }, s), `côté ${cote}`).toBeNull();
    }
  });

  it('un retournement d\'extrémité garde un chemin couvrant et ne bouge pas son début', () => {
    const h = graine(7);
    let chemin = serpentin(6);
    for (let k = 0; k < 500; k++) {
      chemin = mordre(chemin, 6, () => true, h);
      expect(chemin[0]).toBe(0);
      expect(verifierChemin({ cote: 6, fermees: [], depart: 0 }, chemin)).toBeNull();
    }
    expect(chemin.join()).not.toBe(serpentin(6).join());
  });

  it.each(COTES)(`côté %i, ${GRAINES} graines : le chemin généré relie toutes les cases ouvertes depuis le départ, et estComplet l'accepte`, (cote) => {
    for (let n = 0; n < GRAINES; n++) {
      const g = genererGrille(cote, graine(n));
      expect(g.cote).toBe(cote);
      expect(g.fermees).toHaveLength(FERMEES_PAR_COTE[cote]);
      expect(new Set(g.fermees).size).toBe(g.fermees.length);
      expect(g.fermees.every((i) => i >= 0 && i < cote * cote)).toBe(true);
      expect(g.fermees).not.toContain(g.depart);
      expect(g.solution).toHaveLength(cote * cote - g.fermees.length);
      expect(verifierChemin(g, g.solution), `côté ${cote}, graine ${n}`).toBeNull();
      expect(estComplet(g.solution, g), `côté ${cote}, graine ${n}`).toBe(true);
    }
  });

  it('la génération des trois tailles × 200 graines tient dans une borne large', () => {
    const debut = performance.now();
    for (const cote of COTES) for (let n = 0; n < GRAINES; n++) genererGrille(cote, graine(n));
    // Lot entier (600 grilles, jusqu'à 7 × 7) : bien moins d'une seconde en pratique ; la borne est large.
    expect(performance.now() - debut).toBeLessThan(5000);
  });

  it('le nombre de tirages est borné (aucune recherche à l\'aveugle)', () => {
    for (const cote of COTES) {
      let tirages = 0;
      const h = graine(3);
      genererGrille(cote, () => (tirages++, h()));
      const fermees = FERMEES_PAR_COTE[cote];
      // Deux tirages par retournement, plus le choix du départ.
      expect(tirages).toBe(2 * (20 + 4 * fermees) * cote * cote + 1);
    }
  });

  it('même graine, même grille ; graines différentes, grilles variées', () => {
    expect(genererGrille(6, graine(42))).toEqual(genererGrille(6, graine(42)));
    const vues = new Set<string>();
    for (let n = 0; n < 50; n++) vues.add(JSON.stringify(genererGrille(6, graine(n))));
    expect(vues.size).toBe(50);
    // Le départ et les cases fermées varient aussi.
    const departs = new Set(Array.from({ length: 50 }, (_, n) => genererGrille(6, graine(n)).depart));
    const fermees = new Set(Array.from({ length: 50 }, (_, n) => genererGrille(6, graine(n)).fermees.join()));
    expect(departs.size).toBeGreaterThan(10);
    expect(fermees.size).toBeGreaterThan(30);
  });

  it('le hasard est celui qu\'on lui donne : jamais Math.random', () => {
    const espion = vi.spyOn(Math, 'random');
    genererGrille(6, graine(1));
    expect(espion).not.toHaveBeenCalled();
  });

  it('la grille jouée est 6 × 6 ; les côtés hors de 5 à 7 sont refusés', () => {
    expect(COTE_RELIER).toBe(6);
    expect(() => genererGrille(4, graine(1))).toThrow(RangeError);
    expect(() => genererGrille(8, graine(1))).toThrow(RangeError);
    expect(() => genererGrille(6, graine(1), -1)).toThrow(RangeError);
    const sans = genererGrille(6, graine(1), 0);
    expect(sans.fermees).toEqual([]);
    expect(estComplet(sans.solution, sans)).toBe(true);
  });
});

describe('la fin : une règle sur le tracé du joueur', () => {
  const g = genererGrille(6, graine(5));

  it('une solution différente de celle générée est acceptée (même départ, autre chemin)', () => {
    for (const cote of COTES) {
      let essayees = 0;
      for (let n = 0; n < GRAINES; n++) {
        const gg = genererGrille(cote, graine(n));
        const autre = autreSolution(gg, n);
        if (!autre) continue;
        essayees++;
        expect(autre.join()).not.toBe(gg.solution.join());
        expect(autre[0]).toBe(gg.depart);
        expect(verifierChemin(gg, autre), `côté ${cote}, graine ${n}`).toBeNull();
        expect(estComplet(autre, gg), `côté ${cote}, graine ${n}`).toBe(true);
      }
      // Le bout coincé est rare : l'épreuve porte sur presque toutes les grilles.
      expect(essayees, `côté ${cote}`).toBeGreaterThan(GRAINES * 0.8);
    }
  });

  it('sur une grille sans case fermée, le serpentin par lignes et le serpentin par colonnes finissent tous deux', () => {
    const grille: GrilleRelier = { cote: 6, fermees: [], depart: 0 };
    const parLignes = serpentin(6);
    const parColonnes = parLignes.map((i) => indiceCase(Math.floor(i / 6), i % 6, 6));
    expect(parColonnes.join()).not.toBe(parLignes.join());
    expect(estComplet(parLignes, grille)).toBe(true);
    expect(estComplet(parColonnes, grille)).toBe(true);
  });

  it('refusé : un tracé qui saute une case', () => {
    const saute = [...g.solution.slice(0, 10), ...g.solution.slice(11)];
    expect(estComplet(saute, g)).toBe(false);
  });

  it('refusé : un tracé qui repasse sur une case', () => {
    const repasse = [...g.solution.slice(0, -1), g.solution[g.solution.length - 3]];
    expect(repasse).toHaveLength(g.solution.length);
    expect(estComplet(repasse, g)).toBe(false);
  });

  it('refusé : un tracé qui part d\'ailleurs (le chemin retourné, qui part de l\'autre bout)', () => {
    expect(estComplet([...g.solution].reverse(), g)).toBe(false);
  });

  it('refusé : un tracé qui passe par une case fermée, ou inachevé, ou hors de la grille', () => {
    expect(estComplet(g.solution.slice(0, -1), g)).toBe(false);
    expect(estComplet([], g)).toBe(false);
    const sansFermee: GrilleRelier = { ...g, fermees: [] };
    expect(estComplet(g.solution, sansFermee)).toBe(false);
    const parFermee = [...g.solution.slice(0, -1), g.fermees[0]];
    expect(estComplet(parFermee, g)).toBe(false);
    expect(estComplet([...g.solution.slice(0, -1), 36], g)).toBe(false);
  });
});

describe('la règle du tracé', () => {
  // 5 × 5, départ au coin haut-gauche (0), case 12 (le centre) fermée.
  const g: GrilleRelier = { cote: 5, fermees: [12], depart: 0 };

  it('le tracé part du départ seul', () => {
    expect(traceInitiale(g)).toEqual([0]);
  });

  it('avancer : seulement dans une case ouverte, voisine du bout par un côté, pas encore reliée', () => {
    const t = traceInitiale(g);
    expect(avancer(t, 1, g)).toEqual([0, 1]);
    expect(avancer(t, 5, g)).toEqual([0, 5]);
    expect(avancer(t, 6, g)).toBe(t); // en diagonale
    expect(avancer(t, 2, g)).toBe(t); // trop loin
    const t2 = [0, 1, 6, 7];
    expect(avancer(t2, 12, g)).toBe(t2); // fermée
    expect(avancer(t2, 2, g)).toEqual([0, 1, 6, 7, 2]);
    expect(avancer([0, 1, 6, 5], 0, g)).toEqual([0, 1, 6, 5]); // déjà reliée
    // Pas de passage d'un bord à l'autre : 4 (fin de la première ligne) et 5 ne se touchent pas.
    expect(adjacentes(4, 5, 5)).toBe(false);
    expect(voisines(4, 5).sort((a, b) => a - b)).toEqual([3, 9]);
  });

  it('reculer : la dernière case part ; le départ reste', () => {
    expect(reculer([0, 1, 2])).toEqual([0, 1]);
    const seul = [0];
    expect(reculer(seul)).toBe(seul);
  });

  it('repasser sur l\'avant-dernière case recule d\'un pas', () => {
    expect(pas([0, 1, 2], 1, g)).toEqual([0, 1]);
    expect(pas([0, 1, 2], 3, g)).toEqual([0, 1, 2, 3]);
    const t = [0, 1, 6];
    expect(pas(t, 11, g)).toEqual([0, 1, 6, 11]);
    expect(pas(t, 0, g)).toBe(t); // reliée, pas l'avant-dernière : rien
  });

  it('reprendre d\'une case déjà reliée : le tracé s\'y raccourcit', () => {
    expect(raccourcir([0, 1, 2, 7, 6], 2)).toEqual([0, 1, 2]);
    expect(raccourcir([0, 1, 2, 7, 6], 0)).toEqual([0]);
    const t = [0, 1, 2];
    expect(raccourcir(t, 2)).toBe(t);
    expect(raccourcir(t, 9)).toBe(t);
    expect(poser([0, 1, 2, 7, 6], 1, g)).toEqual([0, 1]);
    expect(poser([0, 1, 2], 3, g)).toEqual([0, 1, 2, 3]);
    expect(poser([0, 1, 2], 20, g)).toBeNull();
  });

  it('glisser vite : les cases sautées sont reliées si elles sont alignées et libres', () => {
    expect(glisser([0], 3, g)).toEqual([0, 1, 2, 3]); // même ligne
    expect(glisser([0], 15, g)).toEqual([0, 5, 10, 15]); // même colonne
    expect(glisser([0, 1, 2, 3, 4], 1, g)).toEqual([0, 1]); // en arrière, sur son trait
  });

  it('glisser vite : le saut est ignoré s\'il n\'est pas aligné, ou bute sur une case reliée ou fermée', () => {
    const t = [0];
    expect(glisser(t, 7, g)).toBe(t); // ni même ligne ni même colonne
    const t2 = [0, 1, 6, 11, 10];
    expect(glisser(t2, 14, g)).toBe(t2); // passerait par 11 (reliée, pas l'avant-dernière) puis 12 (fermée)
    const t3 = [0, 5, 10, 11];
    expect(glisser(t3, 13, g)).toBe(t3); // 12 fermée
    const t4 = [2, 1, 0];
    expect(glisser(t4, 0, g)).toBe(t4); // le bout lui-même
  });
});
