import { describe, expect, it } from 'vitest';
import {
  BAS,
  COTES,
  COTE_MAX,
  COTE_MIN,
  COTE_TUILES,
  DROITE,
  GAUCHE,
  HAUT,
  arbreCouvrant,
  estResolu,
  formeDe,
  genererMotif,
  melanger,
  ouvertures,
  pivoter,
  voisine,
  type Masque,
} from './motif';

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

const TAILLES = [4, 5, 6];
const GRAINES = Array.from({ length: 200 }, (_, k) => k + 1);

/** Les nombres de quarts de tour qui amènent la tuile `de` sur le masque `vers` (vide : aucun). */
function quartsVers(de: Masque, vers: Masque): number[] {
  return [0, 1, 2, 3].filter((k) => pivoter(de, k) === vers);
}

describe('les tailles du jeu', () => {
  it('le jeu joue du 5 × 5 (Forme arrêtée, planche 4-B) ; le générateur refuse les autres côtés', () => {
    expect(COTE_TUILES).toBe(5);
    expect(COTE_MIN).toBeLessThanOrEqual(COTE_TUILES);
    expect(COTE_MAX).toBeGreaterThanOrEqual(COTE_TUILES);
    expect(() => genererMotif(COTE_MIN - 1, graine(1))).toThrow(RangeError);
    expect(() => genererMotif(COTE_MAX + 1, graine(1))).toThrow(RangeError);
    expect(() => genererMotif(4.5, graine(1))).toThrow(RangeError);
  });
});

describe('un quart de tour', () => {
  it('toujours dans le même sens : haut → droite → bas → gauche → haut', () => {
    expect(pivoter(HAUT)).toBe(DROITE);
    expect(pivoter(DROITE)).toBe(BAS);
    expect(pivoter(BAS)).toBe(GAUCHE);
    expect(pivoter(GAUCHE)).toBe(HAUT);
    expect(pivoter(HAUT | DROITE)).toBe(DROITE | BAS);
    expect(pivoter(HAUT | DROITE | BAS | GAUCHE)).toBe(15);
  });

  it('quatre quarts de tour ramènent la tuile ; le nombre d\'ouvertures ne change pas', () => {
    for (let m = 0; m < 16; m++) {
      expect(pivoter(m, 4)).toBe(m);
      expect(pivoter(pivoter(m), 3)).toBe(m);
      expect(ouvertures(pivoter(m))).toBe(ouvertures(m));
    }
  });

  it('les symétries : la droite se confond avec elle-même à 180°, la croix à tout quart de tour', () => {
    expect(pivoter(HAUT | BAS, 2)).toBe(HAUT | BAS);
    expect(pivoter(DROITE | GAUCHE, 2)).toBe(DROITE | GAUCHE);
    expect(pivoter(HAUT | BAS, 1)).toBe(DROITE | GAUCHE);
    for (const k of [1, 2, 3]) expect(pivoter(15, k)).toBe(15);
    expect(formeDe(0)).toBe('vide');
    expect(formeDe(HAUT)).toBe('bout');
    expect(formeDe(HAUT | DROITE)).toBe('coude');
    expect(formeDe(HAUT | BAS)).toBe('droite');
    expect(formeDe(HAUT | DROITE | BAS)).toBe('te');
    expect(formeDe(15)).toBe('croix');
  });
});

describe('le générateur', () => {
  it.each(TAILLES)('côté %i, 200 graines : l\'état d\'avant mélange est résolu, l\'état mélangé ne l\'est pas', (cote) => {
    for (const g of GRAINES) {
      const motif = genererMotif(cote, graine(g));
      expect(motif.cote).toBe(cote);
      expect(motif.solution, `graine ${g}`).toHaveLength(cote * cote);
      expect(motif.melange, `graine ${g}`).toHaveLength(cote * cote);
      expect(estResolu(motif.solution, cote), `graine ${g} : solution`).toBe(true);
      expect(estResolu(motif.melange, cote), `graine ${g} : mélange`).toBe(false);
    }
  });

  it.each(TAILLES)('côté %i : un arbre couvrant (chaque case reliée, aucune boucle), des tuiles de 1 à 4 ouvertures', (cote) => {
    for (const g of GRAINES) {
      const masques = arbreCouvrant(cote, graine(g));
      const liaisons = masques.reduce((s, m) => s + ouvertures(m), 0) / 2;
      expect(liaisons, `graine ${g}`).toBe(cote * cote - 1);
      for (const m of masques) {
        expect(ouvertures(m), `graine ${g}`).toBeGreaterThanOrEqual(1);
        expect(ouvertures(m), `graine ${g}`).toBeLessThanOrEqual(4);
      }
    }
  });

  it('le mélange ne change que l\'orientation : mêmes formes, tuile pour tuile', () => {
    for (const g of GRAINES) {
      const { solution, melange } = genererMotif(COTE_TUILES, graine(g));
      melange.forEach((m, i) => expect(quartsVers(m, solution[i]).length, `graine ${g}, tuile ${i}`).toBeGreaterThan(0));
    }
  });

  it('toutes les formes se rencontrent : bout, coude, droite, té, croix', () => {
    const vues = new Set<string>();
    for (const g of GRAINES) for (const m of genererMotif(COTE_TUILES, graine(g)).solution) vues.add(formeDe(m));
    expect([...vues].sort()).toEqual(['bout', 'coude', 'croix', 'droite', 'te']);
  });

  it('même graine, même motif ; une autre graine, en général un autre', () => {
    const a = genererMotif(COTE_TUILES, graine(42));
    const b = genererMotif(COTE_TUILES, graine(42));
    expect(b).toEqual(a);
    const distincts = new Set(GRAINES.map((g) => genererMotif(COTE_TUILES, graine(g)).melange.join()));
    expect(distincts.size).toBeGreaterThan(190);
  });

  it('le mélange retire un tirage qui resterait résolu', () => {
    // Un hasard qui ne tourne aucune tuile : le tirage rendrait la solution telle quelle.
    const solution = arbreCouvrant(COTE_TUILES, graine(7));
    const melange = melanger(solution, COTE_TUILES, () => 0);
    expect(estResolu(solution, COTE_TUILES)).toBe(true);
    expect(estResolu(melange, COTE_TUILES)).toBe(false);
  });
});

describe('la règle de fin : un prédicat sur l\'état', () => {
  it('un état résolu dont les rotations diffèrent de la solution (droite à 180°, croix tournée) est accepté', () => {
    let motifsAvecSymetrie = 0;
    for (const cote of TAILLES) {
      for (const g of GRAINES) {
        const { solution, melange } = genererMotif(cote, graine(g));
        // Pour chaque tuile, tous les nombres de quarts de tour qui la remettent sur sa forme.
        const choix = melange.map((m, i) => quartsVers(m, solution[i]));
        // Le plus petit, puis le plus grand : deux états d'écran identiques, des rotations différentes.
        const petit = melange.map((m, i) => pivoter(m, Math.min(...choix[i])));
        const grand = melange.map((m, i) => pivoter(m, Math.max(...choix[i])));
        expect(estResolu(petit, cote), `graine ${g}`).toBe(true);
        expect(estResolu(grand, cote), `graine ${g}`).toBe(true);
        if (choix.some((c) => c.length > 1)) {
          motifsAvecSymetrie++;
          const tuile = choix.findIndex((c) => c.length > 1);
          expect(Math.min(...choix[tuile])).not.toBe(Math.max(...choix[tuile]));
        }
      }
    }
    // La situation n'est pas rare : la plupart des motifs ont une droite ou une croix.
    expect(motifsAvecSymetrie).toBeGreaterThan(TAILLES.length * GRAINES.length * 0.9);
  });

  it('une droite tournée de 180° et une croix tournée, dans un motif fait à la main', () => {
    // Un motif du générateur où l'on tourne explicitement une droite de 180° et une croix de 90°.
    for (const g of GRAINES) {
      const { solution } = genererMotif(COTE_TUILES, graine(g));
      const droite = solution.findIndex((m) => formeDe(m) === 'droite');
      const croix = solution.findIndex((m) => formeDe(m) === 'croix');
      if (droite < 0 || croix < 0) continue;
      const etat = [...solution];
      etat[droite] = pivoter(etat[droite], 2);
      etat[croix] = pivoter(etat[croix], 1);
      expect(etat).toEqual(solution);
      expect(estResolu(etat, COTE_TUILES)).toBe(true);
      return;
    }
    throw new Error('aucune graine ne donne une droite et une croix');
  });

  it('un état où une seule tuile est mal tournée est refusé', () => {
    for (const cote of TAILLES) {
      for (const g of GRAINES.slice(0, 60)) {
        const { solution } = genererMotif(cote, graine(g));
        solution.forEach((m, i) => {
          if (pivoter(m) === m) return; // la croix : un quart de tour ne la change pas
          for (const k of [1, 2, 3]) {
            const faux = pivoter(m, k);
            if (faux === m) continue; // la droite à 180° est la même tuile
            const etat = [...solution];
            etat[i] = faux;
            expect(estResolu(etat, cote), `côté ${cote}, graine ${g}, tuile ${i}, ${k} quarts`).toBe(false);
          }
        });
      }
    }
  });

  it('deux boucles fermées séparées sont refusées (connexité)', () => {
    // 4 × 4 : un anneau sur les colonnes 0-1 et un autre sur les colonnes 2-3. Chaque ouverture a sa
    // voisine, aucune ne donne sur le bord : seule la connexité refuse l'état.
    const droit = HAUT | BAS;
    const gauche: Masque[][] = [
      [DROITE | BAS, GAUCHE | BAS],
      [droit, droit],
      [droit, droit],
      [HAUT | DROITE, HAUT | GAUCHE],
    ];
    const etat: Masque[] = [];
    for (let l = 0; l < 4; l++) etat.push(...gauche[l], ...gauche[l]);
    for (let i = 0; i < 16; i++) {
      for (const cote of COTES) {
        if (!(etat[i] & cote)) continue;
        const v = voisine(i, cote, 4);
        expect(v, `tuile ${i}`).not.toBeNull();
        expect(etat[v!] & pivoter(cote, 2), `tuile ${i}`).toBeTruthy();
      }
    }
    expect(estResolu(etat, 4)).toBe(false);
  });

  it('quatre petites boucles de 2 × 2 : toutes les ouvertures se rencontrent, mais rien n\'est relié', () => {
    const p = [
      DROITE | BAS, GAUCHE | BAS,
      HAUT | DROITE, HAUT | GAUCHE,
    ];
    const etat: Masque[] = [];
    for (let l = 0; l < 4; l++) for (let c = 0; c < 4; c++) etat.push(p[(l % 2) * 2 + (c % 2)]);
    // Chaque ouverture a sa voisine : le test de connexité est le seul à refuser.
    for (let i = 0; i < 16; i++) {
      for (const cote of COTES) {
        if (!(etat[i] & cote)) continue;
        const v = voisine(i, cote, 4);
        expect(v).not.toBeNull();
        expect(etat[v!] & pivoter(cote, 2)).toBeTruthy();
      }
    }
    expect(estResolu(etat, 4)).toBe(false);
  });

  it('une ouverture sur le bord, une ouverture sans vis-à-vis, une tuile vide, une taille fausse : refusés', () => {
    const { solution } = genererMotif(COTE_TUILES, graine(5));
    // Une ouverture qui donne sur le bord : la tuile du coin haut-gauche ouverte vers le haut.
    const bord = [...solution];
    bord[0] |= HAUT;
    expect(estResolu(bord, COTE_TUILES)).toBe(false);
    // Une ouverture sans vis-à-vis : on retire un bout de bande à une tuile, sa voisine reste ouverte.
    const sansVis = [...solution];
    const i = sansVis.findIndex((m) => ouvertures(m) >= 2);
    sansVis[i] &= ~(sansVis[i] & -sansVis[i]);
    expect(estResolu(sansVis, COTE_TUILES)).toBe(false);
    // Une tuile vide.
    const vide = [...solution];
    vide[3] = 0;
    expect(estResolu(vide, COTE_TUILES)).toBe(false);
    // Une taille qui ne correspond pas.
    expect(estResolu(solution, COTE_TUILES + 1)).toBe(false);
    expect(estResolu(solution.slice(1), COTE_TUILES)).toBe(false);
  });

  it('la règle ne lit que l\'état : elle accepte un serpent fait à la main, et les droites à 180°', () => {
    const serpent: Masque[] = [
      DROITE, DROITE | GAUCHE, DROITE | GAUCHE, GAUCHE | BAS,
      DROITE | BAS, DROITE | GAUCHE, DROITE | GAUCHE, HAUT | GAUCHE,
      HAUT | DROITE, DROITE | GAUCHE, DROITE | GAUCHE, GAUCHE | BAS,
      DROITE, DROITE | GAUCHE, DROITE | GAUCHE, HAUT | GAUCHE,
    ];
    expect(estResolu(serpent, 4)).toBe(true);
    // Une droite tournée de 180° est la même tuile à l'écran.
    const demiTour = serpent.map((m) => (formeDe(m) === 'droite' ? pivoter(m, 2) : m));
    expect(demiTour).toEqual(serpent);
    expect(estResolu(demiTour, 4)).toBe(true);
    // Une seule droite tournée d'un quart de tour : refusé.
    const une = [...serpent];
    une[1] = pivoter(une[1]);
    expect(estResolu(une, 4)).toBe(false);
  });
});
