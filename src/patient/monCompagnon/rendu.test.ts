/**
 * Rendu du compagnon dans les écrans (P10/S3), avec un stockage simulé et la date du jour fixée au
 * 11 décembre 2026 (même gabarit que `progression/renduAccueil.test.ts`) : la carte de choix, le
 * compagnon en tête d'Aujourd'hui, sa place dans la carte du niveau de Mon parcours, l'écran
 * « Choisir / Changer de compagnon », et aucun chiffre de niveau quand les points sont masqués.
 * L'ordre se vérifie par position dans le rendu : la seule présence passerait un compagnon rendu en
 * bas de page.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Aujourdhui from '../espaces/Aujourdhui';
import MonParcours from '../espaces/MonParcours';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import { CLE_PROGRESSION, etatVide, type EtatProgression } from '../progression/gestes';
import { COMPAGNONS, FAMILLES, IDS_COMPAGNONS, type Famille, type IdCompagnon } from './catalogue';
import { TITRES_FAMILLES } from './ChoixCompagnon';
import mouvements from './dessins/mouvements.module.css';
import ChoixDetail from './ChoixDetail';
import EcranCompagnon from './EcranCompagnon';
import { detailsProposes, STADE_MAX } from './regles';
import { CLE_COMPAGNON, etatCompagnonVide, type EtatCompagnon } from './etat';

const JOUR = new Date(2026, 11, 11, 10, 0);
const rien = () => {};

/** L'exemple de `renduAccueil.test.ts` : niveau 3, niveau déjà annoncé (aucune annonce ne s'intercale). */
const EXEMPLE: EtatProgression = {
  ...etatVide(),
  enviesTraversees: 9,
  enviesAyantRapporte: 9,
  outils: { a: 1, b: 1, c: 1, d: 1, e: 1, f: 1 },
  outilsHorsEnvie: 6,
  defisFaits: 3,
  pointsDuJour: 10,
  phrasesEcrites: 4,
  victoiresAnnoncees: ['envies-1', 'envies-5', 'outils-1', 'outils-differents-3', 'outils-differents-5', 'defis-1', 'defis-3'],
  dernierNiveauAnnonce: 3,
};

const ARRETE: EtatObjectif = {
  ...OBJECTIF_VIDE,
  journeesSansTabac: [],
  silences: {},
  objectif: 'arrete',
  choisiLe: '2026-11-28',
  dateArret: '2026-11-28',
  cigsParJourAvant: 15,
  prixPaquet: 12.5,
  cigsParPaquet: 20,
};

function compagnon(patch: Partial<EtatCompagnon>): EtatCompagnon {
  return { ...etatCompagnonVide(), ...patch };
}

function simulerStockage(prog: EtatProgression, obj: EtatObjectif | null, cmp: EtatCompagnon | null) {
  const m = new Map<string, string>([[CLE_CARNET, '[]']]);
  m.set(CLE_PROGRESSION, JSON.stringify(prog));
  if (obj) m.set(CLE_OBJECTIF, JSON.stringify(obj));
  if (cmp) m.set(CLE_COMPAGNON, JSON.stringify(cmp));
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
}

function accueil(): string {
  return renderToStaticMarkup(
    createElement(Aujourdhui, {
      onNoter: rien,
      onOuvrirFiche: rien,
      onOuvrirOutil: rien,
      onOuvrirParcours: rien,
      onOuvrirMonObjectif: rien,
      onOuvrirVictoires: rien,
    }),
  );
}

function parcours(): string {
  return renderToStaticMarkup(
    createElement(MonParcours, {
      onOuvrirMonObjectif: rien,
      onOuvrirOutil: rien,
      onOuvrirComprendre: rien,
      onOuvrirVictoires: rien,
      onOuvrirCompagnon: rien,
    }),
  );
}

function sousEcran(): string {
  return renderToStaticMarkup(createElement(EcranCompagnon, { onBack: rien }));
}

/** La carte « Choisir un compagnon », telle que rendue (elle ne contient aucune autre section). */
const CARTE = /<section[^>]*data-carte-compagnon[^>]*>[\s\S]*?<\/section>/;
/** Le compagnon de la personne : une image dont le libellé commence par « Votre compagnon ». */
const IMAGE = 'aria-label="Votre compagnon';
/** Un chiffre de niveau ou de stade, texte ou attribut, quelle que soit la casse. */
const CHIFFRE_NIVEAU = /niveau\s*\d|stade\s*\d/i;

/** Les classes de chaque dessin de compagnon du rendu (un `<svg>` qui porte `data-id`), dans l'ordre. */
function classesDesDessins(html: string): string[][] {
  return [...html.matchAll(/<svg\b[^>]*\sclass="([^"]*)"[^>]*\sdata-id="/g)].map((m) => m[1].split(/\s+/));
}

/** Un groupe de la grille de choix : son titre (celui qui le nomme) et les dessins qu'il contient, dans l'ordre. */
interface GroupeRendu {
  titre: string;
  ids: string[];
  pressed: number;
}

/**
 * Les groupes nommés d'un rendu (`role="group"` + `aria-labelledby` vers le titre). L'appartenance
 * d'une option à son groupe se lit dans la tranche du rendu qui suit son titre, jusqu'au groupe suivant.
 */
function groupes(html: string): GroupeRendu[] {
  const debuts = [...html.matchAll(/role="group" aria-labelledby="([^"]+)"[^>]*><span id="\1"[^>]*>([^<]*)<\/span>/g)];
  return debuts.map((m, i) => {
    const tranche = html.slice(m.index, debuts[i + 1]?.index ?? html.length);
    return {
      titre: m[2],
      ids: [...tranche.matchAll(/data-id="([\w-]+)"/g)].map((x) => x[1]),
      pressed: (tranche.match(/aria-pressed="/g) ?? []).length,
    };
  });
}

/** Les ids du catalogue d'une famille, dans l'ordre. */
function idsDeLaFamille(famille: Famille): IdCompagnon[] {
  return COMPAGNONS.filter((c) => c.famille === famille).map((c) => c.id);
}

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function aujourdhui() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(JOUR);
}

describe('Aujourd\'hui — rien de plus tant que le choix n\'est pas à proposer', () => {
  it('carte de l\'objectif due : l\'accueil est identique avec ou sans la clé du compagnon', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, null, null);
    const sansCle = accueil();
    expect(sansCle).toContain('Où en êtes-vous ?');
    expect(sansCle).not.toContain('data-carte-compagnon');
    expect(sansCle).not.toContain(IMAGE);
    simulerStockage(EXEMPLE, null, compagnon({ plusTard: true }));
    expect(accueil()).toBe(sansCle);
    simulerStockage(EXEMPLE, null, compagnon({}));
    expect(accueil()).toBe(sansCle);
  });

  it('« Plus tard » : la carte quitte l\'accueil, sans rien en tête ; le choix attend dans Mon parcours', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, null);
    const sansCle = accueil();
    expect(sansCle).toMatch(CARTE);
    simulerStockage(EXEMPLE, ARRETE, compagnon({ plusTard: true }));
    const plusTard = accueil();
    // Depuis P16/S1, une carte du moment : la suivante prend la place ; « Choisir un compagnon »
    // n'est ni montrée ni rangée sous « Ensuite ».
    expect(plusTard).not.toMatch(CARTE);
    expect(plusTard).not.toContain('Choisir un compagnon');
    expect(plusTard.toLowerCase()).not.toContain('choisir un compagnon');
    expect(plusTard).not.toContain(IMAGE);
    const p = parcours();
    expect(p).toContain('Choisir mon compagnon');
    expect(p).not.toContain(IMAGE);
  });
});

describe('Aujourd\'hui — la carte « Choisir un compagnon »', () => {
  it('pas de clé, carte de l\'objectif non due, rien de rang 2 ou 3 : elle est la carte du moment, rien en tête', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, null);
    const html = accueil();
    expect(html).not.toContain(IMAGE);
    const carte = html.indexOf('Choisir un compagnon');
    expect(carte).toBeGreaterThan(-1);
    // P18/S2 : les repères en tête (sans « Choisir mes repères »), la carte, puis « Noter une
    // cigarette » ; le point du jour est sous « Ensuite ».
    expect(html).not.toContain('Choisir mes repères');
    expect(carte).toBeLessThan(html.indexOf('Noter une cigarette'));
    expect(html).not.toContain('point-du-jour-titre');
    expect(html).toContain('Il grandit avec vos niveaux. Vous pourrez en changer sans rien perdre.');
    expect(html).toContain('Plus tard');
  });

  it('vingt-quatre options, rangées en quatre groupes nommés de six, au stade atteint, immobiles, sans libellé chiffré', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, null);
    const carte = accueil().match(CARTE)![0];
    expect(carte.match(/aria-pressed="false"/g)).toHaveLength(24);
    expect(carte.match(/data-stade="3"/g)).toHaveLength(24);
    // Ordre global : celui du catalogue, par famille puis par rang.
    const ordre = [...carte.matchAll(/data-id="([\w-]+)"/g)].map((m) => m[1]);
    expect(ordre).toEqual([...IDS_COMPAGNONS]);
    // Rangement : chaque option est dans le groupe de SA famille, pas seulement comptée au total.
    const g = groupes(carte);
    expect(g.map((x) => x.titre)).toEqual(FAMILLES.map((f) => TITRES_FAMILLES[f]));
    expect(g.map((x) => x.titre)).toEqual(['Êtres vivants', 'Plantes', 'Formes', 'Lieux']);
    FAMILLES.forEach((famille, i) => {
      expect(g[i].ids, TITRES_FAMILLES[famille]).toEqual(idsDeLaFamille(famille));
      expect(g[i].ids).toHaveLength(6);
      expect(g[i].pressed).toBe(6);
    });
    const classes = classesDesDessins(carte);
    expect(classes).toHaveLength(24);
    for (const c of classes) expect(c).not.toContain(mouvements.anime);
    expect(carte).not.toMatch(CHIFFRE_NIVEAU);
    expect(carte).toContain('aria-label="un oiseau"');
    expect(carte).toContain('aria-label="un voilier"');
  });
});

describe('Aujourd\'hui — le compagnon à l\'entrée du chemin, en haut à gauche de la bannière', () => {
  it('choisi au niveau 3 : dans la bannière d\'Aujourd\'hui, avant le texte, sans carte de choix ; dans Mon parcours, au stade 3, animé', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, compagnon({ choisi: 'plante-1' }));
    const html = accueil();
    expect(html).toContain(IMAGE);
    expect(html).toContain('data-id="plante-1"');
    expect(html.indexOf(IMAGE)).toBeLessThan(html.indexOf('<h1'));
    expect(html).not.toContain('data-carte-compagnon');
    const p = parcours();
    expect(p).toContain(IMAGE);
    expect(p).toContain('data-id="plante-1" data-famille="plante"');
    expect(classesDesDessins(p)[0]).toContain(mouvements.anime);
  });

  it('il porte ses propres détails dans Mon parcours : la dernière couleur et ses accessoires, dans son libellé', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, compagnon({ choisi: 'vivant-1', details: { 'vivant-1': [1, 2], 'plante-1': [4] } }));
    expect(parcours()).toContain('aria-label="Votre compagnon, un petit être, une autre couleur, avec une écharpe rayée"');
  });
});

describe('Mon parcours — le compagnon, figure principale de sa pierre (P16/S4)', () => {
  it('choisi : sous le titre « Mon compagnon », au stade 3, la ligne « Changer de compagnon », puis le niveau replié', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, compagnon({ choisi: 'abstrait-1' }));
    const html = parcours();
    // Deux images : celle de la bannière (en haut à gauche), puis celle de la pierre, qui suit le titre.
    expect(html.match(/data-stade="(\d)"/g)).toEqual(['data-stade="3"', 'data-stade="3"']);
    const image = html.lastIndexOf(IMAGE);
    expect(image).toBeGreaterThan(html.indexOf('<h1'));
    expect(html.indexOf('>Mon compagnon</h2>')).toBeLessThan(image);
    expect(image).toBeLessThan(html.indexOf('Changer de compagnon'));
    expect(html.indexOf('Changer de compagnon')).toBeLessThan(html.indexOf('Niveau 3 · afficher mes points'));
    // Niveau et points repliés par défaut (décision P16, choix du 2026-12-11 défait).
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain('86 points');
    expect(html).not.toContain('Prochain niveau à');
    expect(html).not.toContain('Choisir mon compagnon');
  });

  it('aucun choisi, pas de « Plus tard » : la ligne « Choisir mon compagnon », sans image', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, null);
    const html = parcours();
    expect(html).toContain('Choisir mon compagnon');
    expect(html).not.toContain(IMAGE);
  });
});

describe('Points masqués — le compagnon reste, aucun chiffre de niveau', () => {
  it('Aujourd\'hui, Mon parcours et le sous-écran : compagnon présent, aucun « niveau N » ni « stade N », attributs compris', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, afficherPoints: false, dernierNiveauAnnonce: 1 }, ARRETE, compagnon({ choisi: 'vivant-2' }));
    const ecrans = { parcours: parcours(), sousEcran: sousEcran() };
    for (const [nom, html] of Object.entries(ecrans)) {
      expect(html, nom).toContain('data-id="vivant-2" data-famille="vivant"');
      expect(html, nom).not.toMatch(CHIFFRE_NIVEAU);
    }
    // Aujourd'hui le montre dans sa bannière ; aucun chiffre de niveau non plus.
    const a = accueil();
    expect(a).toContain(IMAGE);
    expect(a).not.toMatch(CHIFFRE_NIVEAU);
    expect(ecrans.parcours).toContain(IMAGE);
    expect(ecrans.parcours).toContain('Changer de compagnon');
    expect(ecrans.parcours).not.toContain('Prochain niveau');
  });
});

describe('L\'écran « Choisir mon compagnon » / « Changer de compagnon »', () => {
  it('sans compagnon : « Choisir mon compagnon », vingt-quatre options, aucune marque « le vôtre »', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, compagnon({ plusTard: true }));
    const html = sousEcran();
    expect(html).toContain('<h1');
    expect(html).toContain('Choisir mon compagnon');
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(24);
    expect(html).not.toContain('le vôtre');
    expect(groupes(html).map((x) => x.titre)).toEqual(['Êtres vivants', 'Plantes', 'Formes', 'Lieux']);
  });

  it('avec un compagnon : « Changer de compagnon », la phrase sans chiffre, « le vôtre » sous lui seul, chacun avec ses détails', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, compagnon({ choisi: 'abstrait-1', details: { 'plante-1': [2] } }));
    const html = sousEcran();
    expect(html).toContain('Changer de compagnon');
    expect(html).toContain('Celui que vous choisissez arrive au même stade que celui-ci.');
    expect(html.match(/le vôtre/g)).toHaveLength(1);
    const option = html.slice(html.indexOf('data-id="abstrait-1"'));
    expect(option.indexOf('le vôtre')).toBeLessThan(option.indexOf('<button'));
    // « le vôtre » est dans le groupe de la famille du compagnon actuel, et seulement là.
    const familleActuelle = FAMILLES.indexOf('abstrait');
    const g = groupes(html);
    expect(g).toHaveLength(4);
    const marques = html.split('role="group"').slice(1).map((tranche) => (tranche.match(/le vôtre/g) ?? []).length);
    expect(marques).toEqual(FAMILLES.map((_, i) => (i === familleActuelle ? 1 : 0)));
    // Chaque groupe reste rangé par famille avec cet état-là aussi, tous les boutons à l'état non pressé.
    FAMILLES.forEach((famille, i) => expect(g[i].ids).toEqual(idsDeLaFamille(famille)));
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(24);
    expect(html).not.toContain('aria-pressed="true"');
    // Une option n'est pas (encore) « votre compagnon » : son libellé dit le compagnon et ses détails.
    expect(html).toContain('aria-label="une pousse fleurie, un ruban noué"');
    expect(html).not.toContain(IMAGE);
    expect(html).not.toMatch(CHIFFRE_NIVEAU);
  });
});

describe('Un lieu — dans Mon parcours, et le choix d\'un détail', () => {
  it('dans la bannière d\'Aujourd\'hui : le lieu choisi y est, sans carte de choix', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE, compagnon({ choisi: 'lieu-1' }));
    const html = accueil();
    expect(html).toContain('data-id="lieu-1"');
    expect(html).toContain(IMAGE);
    expect(html).not.toContain('data-carte-compagnon');
    expect(parcours()).toContain('aria-label="Votre compagnon, un phare"');
  });

  it('dans Mon parcours : le lieu dans la carte du niveau, points masqués compris, sans chiffre de niveau', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, afficherPoints: false, dernierNiveauAnnonce: 1 }, ARRETE, compagnon({ choisi: 'lieu-6' }));
    const html = parcours();
    expect(html).toContain('data-id="lieu-6" data-famille="lieu"');
    expect(html).toContain('aria-label="Votre compagnon, un voilier"');
    expect(html).toContain('Changer de compagnon');
    expect(html).not.toMatch(CHIFFRE_NIVEAU);
  });

  it('le choix d\'un détail pour un lieu : trois options sous-titrées de leur sorte, le lieu au stade 5, immobile', () => {
    const proposes = detailsProposes(6, []);
    const html = renderToStaticMarkup(createElement(ChoixDetail, { id: 'lieu-3', choisis: [], proposes, onChoisir: rien }));
    expect(proposes).toHaveLength(3);
    expect(html.match(/<button\b/g)).toHaveLength(3);
    // Trois sous-titres, un par sorte, dans l'ordre proposé.
    const sousTitres = [...html.matchAll(/<span class="[^"]*sorte[^"]*">([^<]*)<\/span>/g)].map((m) => m[1]);
    expect(sousTitres).toEqual(['Couleur', 'Accessoire', 'Décor']);
    expect(html.match(new RegExp(`data-id="lieu-3" data-famille="lieu" data-stade="${STADE_MAX}"`, 'g'))).toHaveLength(3);
    for (const c of classesDesDessins(html)) expect(c).not.toContain(mouvements.anime);
    // Un détail est posé dans chaque option : le libellé de l'option dit « un pont » et son détail.
    expect(html.match(/aria-label="un pont, /g)).toHaveLength(3);
    expect(html).not.toMatch(CHIFFRE_NIVEAU);
  });
});
