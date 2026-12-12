import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  COMPAGNONS,
  DESCRIPTIONS_DETAILS,
  NOMBRE_DETAILS,
  SORTE_DETAIL,
  descriptionImage,
  type IdCompagnon,
} from './catalogue';
import { choisirCompagnon, choisirDetail, etatCompagnonVide, marquerEpuisementDit, reporterChoix, type EtatCompagnon } from './etat';
import {
  annonceCompagnon,
  couleurAffichee,
  detailsAffiches,
  detailsDus,
  detailsProposes,
  emplacements,
  stadePour,
  vueCompagnon,
} from './regles';

afterEach(() => {
  vi.restoreAllMocks();
});

/** Choisit, un par un, les numéros donnés pour `id`, au niveau `niveau` (chacun doit être proposé). */
function choisirTous(etat: EtatCompagnon, id: IdCompagnon, numeros: number[], niveau: number): EtatCompagnon {
  return numeros.reduce((e, n) => choisirDetail(e, id, n, niveau), etat);
}

describe('catalogue', () => {
  it('six compagnons, deux par famille ; huit détails par famille : couleur 1 et 5, accessoire 2, 3, 6, décor 4, 7, 8', () => {
    expect(COMPAGNONS.map((c) => c.id)).toEqual(['vivant-1', 'plante-1', 'abstrait-1', 'vivant-2', 'plante-2', 'abstrait-2']);
    expect(SORTE_DETAIL).toHaveLength(NOMBRE_DETAILS);
    const numerosDeLaSorte = (s: string) => SORTE_DETAIL.flatMap((x, i) => (x === s ? [i + 1] : []));
    expect(numerosDeLaSorte('couleur')).toEqual([1, 5]);
    expect(numerosDeLaSorte('accessoire')).toEqual([2, 3, 6]);
    expect(numerosDeLaSorte('decor')).toEqual([4, 7, 8]);
    for (const descriptions of Object.values(DESCRIPTIONS_DETAILS)) expect(descriptions).toHaveLength(NOMBRE_DETAILS);
  });

  it("la description lue ne contient aucun chiffre et suit l'ordre des détails", () => {
    expect(descriptionImage('vivant-1', [])).toBe('Votre compagnon, un petit être');
    expect(descriptionImage('vivant-2', [1, 2])).toBe('Votre compagnon, un oiseau, une autre couleur, avec une écharpe');
    for (const c of COMPAGNONS) {
      const toutes = descriptionImage(c.id, [1, 2, 3, 4, 5, 6, 7, 8]);
      expect(toutes).not.toMatch(/\d/);
    }
    // Numéro inconnu : ignoré, jamais d'exception.
    expect(descriptionImage('plante-1', [0, 9, 3])).toBe('Votre compagnon, une pousse, un papillon');
  });
});

describe('stade, emplacements, dus', () => {
  it('stade = min(niveau, 5)', () => {
    expect([1, 5, 6, 40].map(stadePour)).toEqual([1, 5, 5, 5]);
    expect(stadePour(0)).toBe(1);
    expect(stadePour(Number.NaN)).toBe(1);
  });

  it('emplacements = min(8, max(0, niveau − 5)) ; dus aux niveaux 5, 6, 9, 13, 14, 30', () => {
    const attendu: Record<number, number> = { 1: 0, 5: 0, 6: 1, 9: 4, 13: 8, 14: 8, 30: 8 };
    for (const [niveau, n] of Object.entries(attendu)) {
      expect(emplacements(Number(niveau))).toBe(n);
      expect(detailsDus(Number(niveau), [])).toBe(n);
    }
    // Jamais négatif.
    expect(detailsDus(6, [1, 2, 3])).toBe(0);
  });

  it('rattrapage : un compagnon choisi au niveau 9 a quatre détails dus', () => {
    const e = choisirCompagnon(etatCompagnonVide(), 'plante-1');
    expect(vueCompagnon(e, 9).dus).toBe(4);
    expect(vueCompagnon(e, 9).proposes).toEqual([1, 2, 4]);
  });

  it("changer de compagnon puis revenir : les détails de l'ancien sont intacts, ceux du nouveau comptés à part", () => {
    let e = choisirCompagnon(etatCompagnonVide(), 'vivant-1');
    e = choisirTous(e, 'vivant-1', [1, 2, 4], 9); // niveau 9 : 4 dus, 3 choisis
    expect(vueCompagnon(e, 9).dus).toBe(1);

    e = choisirCompagnon(e, 'abstrait-2');
    const nouveau = vueCompagnon(e, 9);
    expect(nouveau.dus).toBe(4); // rien n'a été compté pour lui
    expect(nouveau.details).toEqual([]);
    expect(nouveau.proposes).toEqual([1, 2, 4]);

    e = choisirDetail(e, 'abstrait-2', 5, 9); // 5 n'est pas proposé (1 l'est pour la couleur) : refusé
    expect(e.details['abstrait-2']).toBeUndefined();
    e = choisirDetail(e, 'abstrait-2', 1, 9);
    expect(vueCompagnon(e, 9).dus).toBe(3);

    e = choisirCompagnon(e, 'vivant-1');
    const retour = vueCompagnon(e, 9);
    expect(retour.dus).toBe(1);
    expect(retour.couleur).toBe(1);
    expect(retour.details).toEqual([2, 4]);
    expect(e.details['vivant-1']).toEqual([1, 2, 4]);
    expect(e.details['abstrait-2']).toEqual([1]);
  });
});

describe('détails proposés', () => {
  it('au départ : [1, 2, 4] (premier de chaque sorte)', () => {
    expect(detailsProposes(30, [])).toEqual([1, 2, 4]);
  });

  it('rien tant que rien n\'est dû', () => {
    expect(detailsProposes(5, [])).toEqual([]);
    expect(detailsProposes(6, [1])).toEqual([]);
    expect(detailsProposes(30, [1, 2, 3, 4, 5, 6, 7, 8])).toEqual([]);
  });

  it('séquence 1, 5, 2, 3, 6 → [4, 7, 8] ; puis deux options, puis une', () => {
    const suite = [1, 5, 2, 3, 6];
    const proposes: number[][] = [];
    const choisis: number[] = [];
    for (const n of suite) {
      choisis.push(n);
      proposes.push(detailsProposes(30, choisis));
    }
    expect(proposes[4]).toEqual([4, 7, 8]); // après le 5ᵉ choix, avant le 6ᵉ
    choisis.push(4);
    expect(detailsProposes(30, choisis)).toEqual([7, 8]);
    choisis.push(7);
    expect(detailsProposes(30, choisis)).toEqual([8]);
    choisis.push(8);
    expect(detailsProposes(30, choisis)).toEqual([]);
  });

  it('un détail proposé est toujours un numéro 1-8 non encore choisi, sans doublon, trois au plus', () => {
    const sequences = [[], [1], [5, 1], [2, 3, 6], [1, 5, 2, 3], [4, 7, 8, 1]];
    for (const choisis of sequences) {
      const p = detailsProposes(30, choisis);
      expect(p.length).toBeLessThanOrEqual(3);
      expect(new Set(p).size).toBe(p.length);
      for (const n of p) {
        expect(n).toBeGreaterThanOrEqual(1);
        expect(n).toBeLessThanOrEqual(8);
        expect(choisis).not.toContain(n);
      }
    }
  });

  it("les options s'arrêtent au nombre dû : niveau 6, un seul détail est dû mais plusieurs sont proposés", () => {
    expect(detailsDus(6, [])).toBe(1);
    expect(detailsProposes(6, [])).toEqual([1, 2, 4]);
  });
});

describe('couleur et détails affichés', () => {
  it('couleur affichée : la dernière couleur choisie, sinon aucune', () => {
    expect(couleurAffichee([])).toBeNull();
    expect(couleurAffichee([2, 4])).toBeNull();
    expect(couleurAffichee([1])).toBe(1);
    expect(couleurAffichee([1, 2, 5])).toBe(5);
    expect(couleurAffichee([5, 2, 1])).toBe(1);
  });

  it('détails affichés : accessoires et décors, dans l\'ordre de choix', () => {
    expect(detailsAffiches([3, 1, 4, 5, 2])).toEqual([3, 4, 2]);
    expect(detailsAffiches([1, 5])).toEqual([]);
  });

  it('vue : après 1 puis 5 la couleur est 5, et la description la nomme', () => {
    let e = choisirCompagnon(etatCompagnonVide(), 'vivant-1');
    e = choisirTous(e, 'vivant-1', [1, 5], 20);
    const vue = vueCompagnon(e, 20);
    expect(vue.couleur).toBe(5);
    expect(vue.details).toEqual([]);
    expect(vue.description).toBe('Votre compagnon, un petit être, une seconde couleur');
  });
});

describe('annonceCompagnon', () => {
  it("sans compagnon choisi : aucune annonce, quel que soit le niveau", () => {
    expect(annonceCompagnon(etatCompagnonVide(), 30)).toBe('aucun');
  });

  it("'choixDetail' quand un compagnon est choisi et qu'il lui reste des détails dus", () => {
    const e = choisirCompagnon(etatCompagnonVide(), 'plante-2');
    expect(annonceCompagnon(e, 5)).toBe('aucun');
    expect(annonceCompagnon(e, 6)).toBe('choixDetail');
    expect(annonceCompagnon(e, 30)).toBe('choixDetail');
  });

  it("jamais 'epuisement' au niveau 13 (8ᵉ détail choisi à ce niveau), 'epuisement' au niveau 14, puis plus une fois marqué", () => {
    let e = choisirCompagnon(etatCompagnonVide(), 'abstrait-1');
    e = choisirTous(e, 'abstrait-1', [1, 5, 2, 3, 6, 4, 7, 8], 13);
    expect(e.details['abstrait-1']).toHaveLength(8);
    expect(vueCompagnon(e, 13).epuise).toBe(true);
    expect(annonceCompagnon(e, 13)).toBe('aucun');
    expect(annonceCompagnon(e, 14)).toBe('epuisement');
    expect(annonceCompagnon(e, 40)).toBe('epuisement');

    e = marquerEpuisementDit(e, 'abstrait-1');
    expect(annonceCompagnon(e, 14)).toBe('aucun');
    expect(annonceCompagnon(e, 40)).toBe('aucun');
  });

  it("le message d'épuisement se dit une fois PAR compagnon", () => {
    let e = choisirCompagnon(etatCompagnonVide(), 'vivant-1');
    e = choisirTous(e, 'vivant-1', [1, 5, 2, 3, 6, 4, 7, 8], 30);
    e = marquerEpuisementDit(e, 'vivant-1');
    e = choisirCompagnon(e, 'vivant-2');
    e = choisirTous(e, 'vivant-2', [1, 5, 2, 3, 6, 4, 7, 8], 30);
    expect(annonceCompagnon(e, 30)).toBe('epuisement');
    e = choisirCompagnon(e, 'vivant-1');
    expect(annonceCompagnon(e, 30)).toBe('aucun');
  });
});

describe('vue', () => {
  it('sans compagnon : carte de choix proposée, sauf après « Plus tard »', () => {
    const vide = vueCompagnon(etatCompagnonVide(), 3);
    expect(vide.compagnon).toBeNull();
    expect(vide.famille).toBeNull();
    expect(vide.variante).toBeNull();
    expect(vide.stade).toBe(3);
    expect(vide.choixAProposer).toBe(true);
    expect(vide.description).toBeNull();
    expect(vide.proposes).toEqual([]);

    const plusTard = reporterChoix(etatCompagnonVide());
    expect(vueCompagnon(plusTard, 3).choixAProposer).toBe(false);

    // Choisir efface « Plus tard » ; la carte n'est plus proposée puisqu'un compagnon est choisi.
    const choisi = choisirCompagnon(plusTard, 'vivant-2');
    expect(choisi.plusTard).toBe(false);
    expect(vueCompagnon(choisi, 3).choixAProposer).toBe(false);
  });

  it('avec compagnon : famille, variante, stade', () => {
    const e = choisirCompagnon(etatCompagnonVide(), 'plante-2');
    const vue = vueCompagnon(e, 40);
    expect(vue.compagnon?.id).toBe('plante-2');
    expect(vue.famille).toBe('plante');
    expect(vue.variante).toBe(2);
    expect(vue.stade).toBe(5);
    expect(vue.annonce).toBe('choixDetail');
    expect(vue.description).toBe('Votre compagnon, un jeune arbre');
  });

  it("aucune règle ne lit l'heure ni le hasard : mêmes entrées, mêmes sorties", () => {
    let e = choisirCompagnon(etatCompagnonVide(), 'abstrait-2');
    e = choisirTous(e, 'abstrait-2', [1, 2], 12);
    const niveaux = [1, 5, 6, 9, 13, 14, 30];
    const calculer = () =>
      niveaux.map((niveau) => ({
        vue: vueCompagnon(e, niveau),
        proposes: detailsProposes(niveau, [1, 2]),
        annonce: annonceCompagnon(e, niveau),
      }));

    // Premier passage avec le hasard et l'horloge qui lèvent : une règle qui les lirait échouerait.
    vi.spyOn(Math, 'random').mockImplementation(() => {
      throw new Error('Math.random lu');
    });
    vi.spyOn(Date, 'now').mockImplementation(() => {
      throw new Error('Date.now lu');
    });
    const premier = calculer();
    vi.restoreAllMocks();

    expect(calculer()).toEqual(premier);
  });
});
