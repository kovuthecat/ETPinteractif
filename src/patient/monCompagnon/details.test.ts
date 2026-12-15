/**
 * Les détails du compagnon après le niveau 5 (P10/S4), en rendu statique avec un stockage simulé et
 * la date du jour fixée (gabarit de `rendu.test.ts`) : l'annonce de niveau selon
 * `annonceCompagnon` — chaque issue a son cas (`choixDetail`, `epuisement`, `aucun`) —, le choix
 * dans Mon parcours, points masqués compris, et l'annonce inchangée sans compagnon.
 *
 * Le rendu statique ne touche pas : un geste se joue par la fonction même que l'écran appelle
 * (`choisirDetailDansAnnonce`, `fermerEpuisement`, `choisirDetailParcours`) sur le stockage simulé,
 * puis l'écran est rendu de nouveau, comme après un rechargement. La carte figée après un choix se
 * rend par son composant sans état (`AnnonceNiveau`, `DetailsDuParcours`).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MonParcours from '../espaces/MonParcours';
import { CLE_CARNET } from '../carnet/lireCarnet';
import Annonce, { AnnonceNiveau, choisirDetailDansAnnonce, fermerEpuisement } from '../progression/Annonce';
import {
  CLE_PROGRESSION,
  ecrireProgression,
  etatVide,
  lireProgression,
  marquerNiveauAnnonce,
  type EtatProgression,
} from '../progression/gestes';
import { SEUILS_NIVEAUX, POINTS_DEFI, POINTS_PAR_NIVEAU_APRES_LE_CINQUIEME } from '../progression/points';
import type { IdCompagnon } from './catalogue';
import { DetailsDuParcours, choisirDetailParcours } from './ChoixDetail';
import { CLE_COMPAGNON, ecrireCompagnon, etatCompagnonVide, lireCompagnon, type EtatCompagnon } from './etat';
import { annonceCompagnon } from './regles';
import { PLUS_DE_DETAIL as PLUS_DE_DETAIL_TEXTE } from './textes';

/** La phrase telle que le rendu l'échappe (apostrophes). */
const PLUS_DE_DETAIL = PLUS_DE_DETAIL_TEXTE.replace(/'/g, '&#x27;');

const JOUR = new Date(2026, 11, 11, 10, 0);
const rien = () => {};

/** Défis faits pour atteindre tout juste `niveau` (5 points par défi, seuils de `points.ts`). */
function defisPour(niveau: number): number {
  const seuil =
    niveau <= SEUILS_NIVEAUX.length
      ? SEUILS_NIVEAUX[niveau - 1]
      : SEUILS_NIVEAUX[SEUILS_NIVEAUX.length - 1] + (niveau - SEUILS_NIVEAUX.length) * POINTS_PAR_NIVEAU_APRES_LE_CINQUIEME;
  return Math.ceil(seuil / POINTS_DEFI);
}

/** Un registre au niveau `niveau`, le niveau d'avant annoncé, toutes les victoires annoncées. */
function auNiveau(niveau: number, patch: Partial<EtatProgression> = {}): EtatProgression {
  return {
    ...etatVide(),
    defisFaits: defisPour(niveau),
    victoiresAnnoncees: ['defis-1', 'defis-3', 'defis-5', 'defis-10'],
    dernierNiveauAnnonce: niveau - 1,
    ...patch,
  };
}

function compagnon(patch: Partial<EtatCompagnon>): EtatCompagnon {
  return { ...etatCompagnonVide(), ...patch };
}

function simulerStockage(prog: EtatProgression, cmp: EtatCompagnon | null) {
  const m = new Map<string, string>([[CLE_CARNET, '[]']]);
  m.set(CLE_PROGRESSION, JSON.stringify(prog));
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

/** Les deux `modifier` de l'écran, rejoués sur le stockage simulé. */
const modifierCompagnon = (t: (e: EtatCompagnon) => EtatCompagnon) => ecrireCompagnon(t(lireCompagnon()));
const modifierProgression = (t: (e: EtatProgression) => EtatProgression) => ecrireProgression(t(lireProgression()));

/**
 * L'annonce telle qu'Aujourd'hui la monte. Depuis P16/S1, l'accueil ne montre qu'une carte du moment
 * et range les autres sous « Ensuite », replié : l'annonce se rend donc par son composant, celui que
 * l'accueil place (son rang est testé dans `espaces/renduAujourdhui.test.tsx`).
 */
function accueil(): string {
  return renderToStaticMarkup(createElement(Annonce, { onOuvrirVictoires: rien }));
}

function parcours(): string {
  return renderToStaticMarkup(
    createElement(MonParcours, {
      onOuvrirDonnees: rien,
      onOuvrirProfil: rien,
      onOuvrirMonObjectif: rien,
      onOuvrirOutil: rien,
      onOuvrirComprendre: rien,
      onOuvrirVictoires: rien,
      onOuvrirCompagnon: rien,
    }),
  );
}

/** La carte d'annonce de niveau, telle que rendue (elle ne contient aucune autre section). */
const ANNONCE = /<section[^>]*aria-label="Nouveau niveau"[^>]*>[\s\S]*?<\/section>/;
/** Le choix d'un détail (titre et options). */
const CHOIX = 'Choisissez un détail';
/** Une option : un bouton qui contient un dessin de compagnon. */
const OPTION = /<button[^>]*>(?:(?!<\/button>)[\s\S])*?data-famille=/g;
/** Un chiffre de niveau ou de stade, texte ou attribut, quelle que soit la casse. */
const CHIFFRE_NIVEAU = /niveau\s*\d|stade\s*\d/i;

function annonce(html: string): string | null {
  return html.match(ANNONCE)?.[0] ?? null;
}

/** La carte du niveau de Mon parcours : de son compagnon à la ligne « Changer de compagnon ». */
function carteNiveau(html: string): string {
  const debut = html.indexOf('aria-label="Votre compagnon');
  const fin = html.indexOf('Changer de compagnon');
  expect(debut).toBeGreaterThan(-1);
  expect(fin).toBeGreaterThan(debut);
  return html.slice(debut, fin);
}

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function aujourdhui() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(JOUR);
}

describe('Annonce — issue « aucun » : l\'annonce d\'avant', () => {
  it('niveau 4 avec compagnon : annonce ordinaire, identique à celle sans compagnon', () => {
    aujourdhui();
    simulerStockage(auNiveau(4), null);
    const sans = annonce(accueil());
    expect(sans).toContain('Niveau 4');
    simulerStockage(auNiveau(4), compagnon({ choisi: 'plante-1' }));
    const avec = annonce(accueil());
    expect(avec).toBe(sans);
    expect(avec).not.toContain(CHOIX);
    expect(avec).toContain('>OK<');
  });

  it('niveau 6, compagnon qui a déjà son détail (aucun dû) : annonce ordinaire', () => {
    aujourdhui();
    simulerStockage(auNiveau(6), null);
    const sans = annonce(accueil());
    simulerStockage(auNiveau(6), compagnon({ choisi: 'plante-1', details: { 'plante-1': [1] } }));
    expect(annonceCompagnon(lireCompagnon(), 6)).toBe('aucun');
    expect(annonce(accueil())).toBe(sans);
  });

  it('sans compagnon : annonces de niveau (6, 14) et de victoire identiques avec « Plus tard » ou sans clé', () => {
    aujourdhui();
    for (const prog of [auNiveau(6), auNiveau(14), auNiveau(6, { dernierNiveauAnnonce: 6, victoiresAnnoncees: [] })]) {
      simulerStockage(prog, null);
      const sansCle = accueil();
      simulerStockage(prog, compagnon({ plusTard: true }));
      expect(accueil()).toBe(sansCle);
      expect(sansCle).not.toContain(CHOIX);
      expect(sansCle).not.toContain(PLUS_DE_DETAIL);
    }
  });
});

describe('Annonce — issue « choixDetail »', () => {
  it('niveau 6 : « Choisissez un détail », trois options (couleur, accessoire, décor) au stade 5, « Plus tard » à la place de « OK »', () => {
    aujourdhui();
    simulerStockage(auNiveau(6), compagnon({ choisi: 'plante-1' }));
    const carte = annonce(accueil())!;
    expect(carte).toContain('Niveau 6');
    expect(carte).toContain('Gagné par vos gestes');
    expect(carte.indexOf('Gagné par vos gestes')).toBeLessThan(carte.indexOf(CHOIX));
    expect(carte.match(OPTION)).toHaveLength(3);
    expect(carte.match(/data-stade="5"/g)).toHaveLength(3);
    const sortes = [...carte.matchAll(/<span class="[^"]*sorte[^"]*">([^<]+)<\/span>/g)].map((m) => m[1]);
    expect(sortes).toEqual(['Couleur', 'Accessoire', 'Décor']);
    // L'ordre vient de `detailsProposes` : 1 (couleur), 2 (accessoire), 4 (décor).
    const libelles = [...carte.matchAll(/aria-label="(une pousse[^"]*)"/g)].map((m) => m[1]);
    expect(libelles).toEqual(['une pousse fleurie, une autre couleur', 'une pousse fleurie, un ruban noué', 'une pousse fleurie, des cailloux']);
    expect(carte).toContain('>Plus tard<');
    expect(carte).not.toContain('>OK<');
    expect(carte).toContain('Mes victoires');
  });

  it('après un choix : la carte figée dit « Détail choisi », « OK » ; rechargée sans « OK », plus d\'annonce, et le compagnon de Mon parcours porte le détail', () => {
    aujourdhui();
    simulerStockage(auNiveau(6), compagnon({ choisi: 'plante-1' }));
    expect(choisirDetailDansAnnonce(modifierCompagnon, modifierProgression, 'plante-1', 2, 6)).toBe(true);
    expect(lireCompagnon().details['plante-1']).toEqual([2]);
    expect(lireProgression().dernierNiveauAnnonce).toBe(6);

    const figee = renderToStaticMarkup(
      createElement(AnnonceNiveau, {
        niveau: 6,
        phrase: 'Gagné par vos gestes : 120 défis.',
        compagnon: { issue: 'choisi', numero: 2 },
        onOuvrirVictoires: rien,
        onFermer: rien,
      }),
    );
    expect(figee).toContain('Niveau 6');
    expect(figee).toContain('Détail choisi : un accessoire, ajouté à votre compagnon.');
    expect(figee).not.toContain(CHOIX);
    expect(figee).toContain('>OK<');
    expect(figee).not.toContain('Plus tard');
    expect(figee).toContain('Mes victoires');

    expect(annonce(accueil())).toBeNull();
    // Le compagnon a quitté la tête d'Aujourd'hui (P16/S1) : il porte son détail dans Mon parcours.
    expect(parcours()).toContain('aria-label="Votre compagnon, une pousse fleurie, un ruban noué"');
  });

  it('les trois sortes ont leur ligne « Détail choisi »', () => {
    const ligne = (numero: number) =>
      renderToStaticMarkup(
        createElement(AnnonceNiveau, { niveau: 6, phrase: '', compagnon: { issue: 'choisi', numero }, onFermer: rien }),
      );
    expect(ligne(1)).toContain('Détail choisi : une couleur, ajouté à votre compagnon.');
    expect(ligne(4)).toContain('Détail choisi : un décor, ajouté à votre compagnon.');
  });

  it('« Plus tard » : l\'annonce est fermée, le choix attend dans Mon parcours, sans « Plus tard »', () => {
    aujourdhui();
    simulerStockage(auNiveau(6), compagnon({ choisi: 'vivant-2' }));
    modifierProgression((e) => marquerNiveauAnnonce(e, 6));
    expect(annonce(accueil())).toBeNull();
    const carte = carteNiveau(parcours());
    expect(carte).toContain(CHOIX);
    expect(carte.match(OPTION)).toHaveLength(3);
    expect(carte).not.toContain('Plus tard');
    expect(lireCompagnon().details['vivant-2']).toBeUndefined();
  });

  it('compagnon choisi au niveau 9 : une seule option choisie par l\'annonce, les trois autres dues attendent dans Mon parcours', () => {
    aujourdhui();
    simulerStockage(auNiveau(9), compagnon({ choisi: 'abstrait-1' }));
    expect(annonce(accueil())!.match(OPTION)).toHaveLength(3);
    expect(choisirDetailDansAnnonce(modifierCompagnon, modifierProgression, 'abstrait-1', 1, 9)).toBe(true);
    expect(lireCompagnon().details['abstrait-1']).toEqual([1]);
    expect(annonce(accueil())).toBeNull();
    const carte = carteNiveau(parcours());
    expect(carte).toContain(CHOIX);
    // Couleur 1 prise : la seconde couleur (5) est proposée à sa place, puis accessoire 2, décor 4.
    const libelles = [...carte.matchAll(/aria-label="(une rosace[^"]*)"/g)].map((m) => m[1]);
    expect(libelles).toEqual([
      'une rosace, une seconde couleur',
      'une rosace, une autre couleur, un anneau',
      'une rosace, une autre couleur, des collines',
    ]);
  });

  it('points masqués : aucune annonce, le choix est dans Mon parcours, aucun chiffre de niveau (attributs compris)', () => {
    aujourdhui();
    simulerStockage(auNiveau(6, { afficherPoints: false }), compagnon({ choisi: 'plante-2' }));
    const a = accueil();
    const p = parcours();
    expect(annonce(a)).toBeNull();
    expect(a).not.toContain('Nouveau niveau');
    expect(p).toContain(CHOIX);
    expect(p.match(OPTION)).toHaveLength(3);
    expect(a).not.toMatch(CHIFFRE_NIVEAU);
    expect(p).not.toMatch(CHIFFRE_NIVEAU);
  });

  it('8ᵉ détail choisi dans l\'annonce du niveau 13 : ligne « Détail choisi », pas le message d\'épuisement', () => {
    aujourdhui();
    const sept = [1, 2, 3, 4, 5, 6, 7];
    simulerStockage(auNiveau(13), compagnon({ choisi: 'vivant-1', details: { 'vivant-1': sept } }));
    const carte = annonce(accueil())!;
    expect(carte.match(OPTION)).toHaveLength(1);
    expect(carte).not.toContain(PLUS_DE_DETAIL);
    expect(choisirDetailDansAnnonce(modifierCompagnon, modifierProgression, 'vivant-1', 8, 13)).toBe(true);
    expect(annonceCompagnon(lireCompagnon(), 13)).toBe('aucun');
    const figee = renderToStaticMarkup(
      createElement(AnnonceNiveau, { niveau: 13, phrase: '', compagnon: { issue: 'choisi', numero: 8 }, onFermer: rien }),
    );
    expect(figee).toContain('Détail choisi : un décor, ajouté à votre compagnon.');
    expect(figee).not.toContain(PLUS_DE_DETAIL);
    expect(lireCompagnon().epuisementDit).toEqual([]);
  });
});

describe('Annonce — issue « epuisement »', () => {
  it('niveau 14 : le message une fois, avec « OK » ; l\'annonce du 15 est ordinaire', () => {
    aujourdhui();
    const huit = [1, 2, 3, 4, 5, 6, 7, 8];
    simulerStockage(auNiveau(14), compagnon({ choisi: 'vivant-1', details: { 'vivant-1': huit } }));
    const carte = annonce(accueil())!;
    expect(carte).toContain('Niveau 14');
    expect(carte).toContain(PLUS_DE_DETAIL);
    expect(carte.indexOf('Gagné par vos gestes')).toBeLessThan(carte.indexOf(PLUS_DE_DETAIL));
    expect(carte).not.toContain(CHOIX);
    expect(carte).toContain('>OK<');

    fermerEpuisement(modifierCompagnon, modifierProgression, 'vivant-1', 14);
    expect(lireCompagnon().epuisementDit).toEqual(['vivant-1']);
    expect(annonce(accueil())).toBeNull();

    // Niveau 15 : la même annonce que sans compagnon.
    const prog15 = auNiveau(15);
    const cmp = lireCompagnon();
    simulerStockage(prog15, null);
    const sans = annonce(accueil());
    simulerStockage(prog15, cmp);
    const avec = annonce(accueil());
    expect(avec).toBe(sans);
    expect(avec).not.toContain(PLUS_DE_DETAIL);
  });
});

describe('Mon parcours — le choix des détails', () => {
  it('niveau 4 : rien à choisir, aucun bloc', () => {
    aujourdhui();
    simulerStockage(auNiveau(4, { dernierNiveauAnnonce: 4 }), compagnon({ choisi: 'plante-1' }));
    expect(parcours()).not.toContain(CHOIX);
  });

  it('après un choix : « Détail choisi » une fois, puis les options suivantes s\'il en reste de dues', () => {
    const html = renderToStaticMarkup(
      createElement(DetailsDuParcours, {
        id: 'plante-1' as IdCompagnon,
        choisis: [1],
        proposes: [5, 2, 4],
        dit: { numero: 1, epuise: false },
        onChoisir: rien,
      }),
    );
    expect(html).toContain('Détail choisi : une couleur, ajouté à votre compagnon.');
    expect(html.indexOf('Détail choisi')).toBeLessThan(html.indexOf(CHOIX));
    expect(html.match(OPTION)).toHaveLength(3);
    expect(html).not.toContain(PLUS_DE_DETAIL);
  });

  it('8ᵉ détail choisi dans Mon parcours : la phrase d\'épuisement là, et l\'annonce suivante ne la répète pas', () => {
    aujourdhui();
    const sept = [1, 2, 3, 4, 5, 6, 7];
    simulerStockage(auNiveau(13, { dernierNiveauAnnonce: 13 }), compagnon({ choisi: 'abstrait-2', details: { 'abstrait-2': sept } }));
    expect(carteNiveau(parcours()).match(OPTION)).toHaveLength(1);
    modifierCompagnon((e) => choisirDetailParcours(e, 'abstrait-2', 8, 13));
    expect(lireCompagnon().details['abstrait-2']).toHaveLength(8);
    expect(lireCompagnon().epuisementDit).toEqual(['abstrait-2']);

    const html = renderToStaticMarkup(
      createElement(DetailsDuParcours, {
        id: 'abstrait-2' as IdCompagnon,
        choisis: [...sept, 8],
        proposes: [],
        dit: { numero: 8, epuise: true },
        onChoisir: rien,
      }),
    );
    expect(html).toContain('Détail choisi : un décor, ajouté à votre compagnon.');
    expect(html).toContain(PLUS_DE_DETAIL);
    expect(html).not.toContain(CHOIX);
    expect(parcours()).not.toContain(CHOIX);

    // Niveau 14 : l'annonce est ordinaire, le message ne se répète pas.
    const cmp = lireCompagnon();
    simulerStockage(auNiveau(14), cmp);
    const carte = annonce(accueil())!;
    expect(carte).toContain('Niveau 14');
    expect(carte).not.toContain(PLUS_DE_DETAIL);
  });

  it('choisir un détail non proposé ne change rien', () => {
    const etat = compagnon({ choisi: 'plante-1' });
    expect(choisirDetailParcours(etat, 'plante-1', 8, 6)).toBe(etat);
  });
});
