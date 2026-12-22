import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DOSSIERS } from '../../content/tabac/dossiers';
import { itemsDuTest } from '../tests/banque';
import { EN_MOTS_CDS, EN_MOTS_HORN, dossiersMisEnAvant, observations } from '../tests/moteur';
import { CLE_PASSATIONS, CLE_REPONSES } from '../tests/reponses';
import MonProfil from './MonProfil';

describe('MonProfil — profil vide (aucune réponse, stockage absent)', () => {
  const html = renderToStaticMarkup(
    createElement(MonProfil, { onBack: () => {}, onOuvrirOutil: () => {}, onOuvrirTest: () => {} }),
  );
  const texte = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, '\'')
    .replace(/\s+/g, ' ');

  it('une phrase d\'accueil, le message d\'aide et l\'accès aux trois tests, sans bloc d\'observations', () => {
    expect(texte).toContain('Bienvenue');
    expect(texte).not.toContain('Ce que j\'ai répondu');
    expect(texte).toContain('Une aide peut vous être utile');
    expect(texte).toContain('CDS-12');
    expect(texte).toContain('Questionnaire de Horn');
    expect(texte).toContain('Q-MAT');
    expect(texte.match(/À passer/g)).toHaveLength(3);
  });

  it('aucun score ni palier dans la page', () => {
    expect(texte).not.toMatch(/sur (60|15)|faible|modérée|forte|insuffisante|dépendant|type de fumeur/i);
    expect(texte).not.toMatch(/\btests?\b/i);
  });
});

/**
 * Arbitrage n° 4 (L4-apprendre.md, « Décisions tranchées » ; §I, §J) : Mon profil n'est PAS étendu aux
 * dossiers. Avec des réponses qui en font proposer (Sug-1 à Sug-6), les observations et leurs outils
 * s'affichent, mais aucun dossier, ni « Lire : … ».
 */
describe('MonProfil — réponses qui font proposer des dossiers ailleurs', () => {
  const VALEURS: Record<string, number> = {
    'cds-3': 10, // Sug-1
    'horn-e': 0, // Sug-2
    'horn-f': 0, // Sug-3
    'horn-b': 0, // Sug-4
    'horn-d': 0, // Sug-5
    'horn-c': 0, // Sug-6
  };

  beforeEach(() => {
    const m = new Map<string, string>();
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: (k: string) => m.get(k) ?? null,
      setItem: (k: string, v: string) => void m.set(k, v),
      removeItem: (k: string) => void m.delete(k),
      key: (i: number) => [...m.keys()][i] ?? null,
      get length() {
        return m.size;
      },
    };
    const reponses = Object.fromEntries(
      Object.entries(VALEURS).map(([id, valeur]) => [id, { valeur, date: '2026-12-01T10:00:00.000Z' }]),
    );
    localStorage.setItem(CLE_REPONSES, JSON.stringify(reponses));
  });

  afterEach(() => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
  });

  const rendu = () =>
    renderToStaticMarkup(createElement(MonProfil, { onBack: () => {}, onOuvrirOutil: () => {}, onOuvrirTest: () => {} }))
      .replace(/<[^>]+>/g, ' ')
      .replace(/&#x27;/g, '\'')
      .replace(/\s+/g, ' ');

  it('ces réponses mettent bien des dossiers en avant (sinon le test ne prouverait rien)', () => {
    const proposes = dossiersMisEnAvant(observations(VALEURS)).map((d) => d.id);
    expect(proposes).toEqual(['nicotine-et-fumee', 'pourquoi-si-dur']);
  });

  it('les observations et leurs outils s\'affichent, aucun titre de dossier ni « Lire : »', () => {
    const t = rendu();
    expect(t).toContain('Ce que j\'ai répondu');
    expect(t).toContain('Essayer :');
    for (const dossier of DOSSIERS) expect(t, dossier.id).not.toContain(dossier.titre);
    expect(t).not.toMatch(/Lire :|Dossier/);
  });

  /** Même affichage que l'écran de résultat (décision du 2026-12-22, point 17). */
  it('un questionnaire déjà passé rappelle son résultat en mots, jamais un score', () => {
    const date = '2026-12-09T10:00:00.000Z';
    const horn = { ...Object.fromEntries(itemsDuTest('horn').map((i) => [i.id, 3])), 'horn-f': 0, 'horn-d': 1 };
    const cds = {
      ...Object.fromEntries(itemsDuTest('cds').map((i) => [i.id, 0])), // cds-3 (délai 0) et cds-4 (Impossible) : 5 points
    };
    const poser = (conditions: boolean) =>
      localStorage.setItem(
        CLE_PASSATIONS,
        JSON.stringify({ horn: { date, valeurs: horn }, cds: { date, valeurs: cds, conditions } }),
      );

    poser(true);
    const t = rendu();
    expect(t).toContain('Ce qui pèse le plus pour vous');
    expect(t).toContain(EN_MOTS_CDS['cds-3']);
    expect(t).toContain(EN_MOTS_CDS['cds-4']);
    expect(t).not.toContain(EN_MOTS_CDS['cds-5']);
    expect(t).toContain('Ce que la cigarette vous apporte surtout');
    expect(t).toContain(EN_MOTS_HORN['habitude-acquise']);
    expect(t).toContain(EN_MOTS_HORN['anxiete-soutien']);
    expect(t).not.toMatch(/sur (60|15)|score|\btests?\b/i);

    poser(false); // hors des conditions de validité : aucun résultat, ici non plus
    expect(rendu()).not.toContain('Ce qui pèse le plus pour vous');
  });
});
