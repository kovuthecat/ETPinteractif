import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { itemsDuTest, type TestId } from '../tests/banque';
import type { Passation } from '../tests/reponses';
import ResultatTest from './ResultatTest';

/** Rend le texte visible (balises retirées) d'un résultat, pour des vérifications de contenu. */
function texte(test: TestId, passation: Passation): string {
  return renderToStaticMarkup(createElement(ResultatTest, { test, passation }))
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, '\'')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
}

function passation(test: TestId, indice: number, conditions?: boolean): Passation {
  return {
    date: '2026-12-09T10:00:00.000Z',
    valeurs: Object.fromEntries(
      itemsDuTest(test).map((i) => [i.id, i.mode === 'choix' ? indice : i.mode === 'curseur' ? 50 : 10]),
    ),
    ...(conditions === undefined ? {} : { conditions }),
  };
}

const MOTS_PROSCRITS = /faible|modérée|forte|insuffisante|dépendant|type de fumeur|pronostic/i;

describe('ResultatTest — restitution d\'une passation stockée', () => {
  it('CDS, conditions « oui » : un score sur 60, la phrase neutre, la date, le message d\'aide', () => {
    const t = texte('cds', passation('cds', 2, true));
    expect(t).toMatch(/\d+ sur 60/);
    expect(t).toContain('Plus le score est élevé, plus la cigarette tient de place.');
    expect(t).toContain('9 décembre 2026');
    expect(t).toContain('Une aide peut vous être utile');
    expect(t).not.toMatch(MOTS_PROSCRITS);
  });

  it('CDS, conditions « non » : pas de score, une phrase d\'explication, le message d\'aide', () => {
    const t = texte('cds', passation('cds', 2, false));
    expect(t).not.toMatch(/sur 60/);
    expect(t).toContain('il ne donne donc pas de score');
    expect(t).toContain('Une aide peut vous être utile');
  });

  it('Horn : les six lignes avec leur total sur 15, le repère de brochure, « pas une prédiction »', () => {
    const t = texte('horn', passation('horn', 0));
    for (const nom of ['Stimulation', 'Plaisir du geste', 'Relaxation', 'Anxiété-soutien', 'Besoin absolu', 'Habitude acquise']) {
      expect(t).toContain(nom);
    }
    // « Toujours » partout : 5 points × 3 items = 15 sur chaque ligne.
    expect(t.match(/15 sur 15/g)).toHaveLength(6);
    expect(t).toContain('pas un seuil');
    expect(t).toContain('n\'est pas une prédiction');
    expect(t).toContain('Une aide peut vous être utile');
    expect(t).not.toMatch(MOTS_PROSCRITS);
  });

  it('Q-MAT : les quatre réponses données une à une, aucun nombre de résultat', () => {
    const t = texte('qmat', passation('qmat', 1));
    expect(t).toContain('Un peu');
    expect(t).toContain('Quelquefois');
    expect(t).toContain('Vous aurez diminué un peu votre consommation de cigarettes ?');
    expect(t).toContain('Une aide peut vous être utile');
    // Hors date et numéro d'appel, aucun nombre dans la restitution du test.
    const sansDateNiNumero = t.replace('9 décembre 2026', '').replace('39 89', '').replace(/dans (6 mois|4 semaines)/g, '');
    expect(sansDateNiNumero).not.toMatch(/\d/);
    expect(t).not.toMatch(MOTS_PROSCRITS);
  });
});
