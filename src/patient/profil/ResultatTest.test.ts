import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DIMENSIONS_HORN, itemsDuTest, type TestId } from '../tests/banque';
import { EN_MOTS_CDS, EN_MOTS_HORN, scoreCds, sousScoresHorn } from '../tests/moteur';
import type { Passation } from '../tests/reponses';
import PassationTest from './PassationTest';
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

/** CDS à 3 points partout. */
function toutAuMilieu(): Passation {
  const p = passation('cds', 2, true);
  Object.assign(p.valeurs, { 'cds-2': 15, 'cds-3': 20 });
  return p;
}

/** Les seuls nombres attendus : la date et le 39 89 du message d'aide. */
function sansDateNiNumero(t: string): string {
  return t.replace('9 décembre 2026', '').replace('39 89', '');
}

const MOTS_PROSCRITS = /faible|modérée|forte|insuffisante|dépendant|type de fumeur|pronostic/i;

describe('ResultatTest — restitution d\'une passation stockée', () => {
  it('CDS, conditions « oui » : ce qui pèse le plus, en mots, sans aucun score', () => {
    const p = passation('cds', 1, true);
    Object.assign(p.valeurs, { 'cds-3': 10, 'cds-5': 4, 'cds-9': 3 }); // 4, 5 et 4 points
    const t = texte('cds', p);
    expect(t).toContain('Ce qui pèse le plus pour vous');
    const rangs = ['cds-5', 'cds-3', 'cds-4'].map((id) => t.indexOf(EN_MOTS_CDS[id])); // cds-4 : Très difficile = 4
    expect(rangs[0]).toBeGreaterThan(0);
    expect(rangs).toEqual([...rangs].sort((a, b) => a - b));
    expect(t).not.toContain(EN_MOTS_CDS['cds-9']); // quatrième : trois au plus
    expect(t).toContain('9 décembre 2026');
    expect(t).toContain('Une aide peut vous être utile');
    expect(sansDateNiNumero(t)).not.toMatch(/\d|score|\btests?\b/i);
    expect(t).not.toMatch(MOTS_PROSCRITS);
  });

  it('CDS, conditions « non » : pas de résultat, une phrase d\'explication, le message d\'aide', () => {
    const t = texte('cds', passation('cds', 2, false));
    expect(t).not.toContain('Ce qui pèse le plus pour vous');
    expect(t).toContain(
      'Ce questionnaire a été conçu pour les personnes qui fument chaque jour des cigarettes. Ce n\'est pas votre cas : il ne donne donc pas de résultat.',
    );
    expect(t).not.toContain('manufacturées');
    expect(t).toContain('Une aide peut vous être utile');
    expect(sansDateNiNumero(t)).not.toMatch(/\d|score|\btests?\b/i);
  });

  it('CDS : la question préalable compte les cigarettes roulées, avec « Oui » et « Non »', () => {
    const html = renderToStaticMarkup(
      createElement(PassationTest, { test: 'cds', onReponse: () => {}, onTerminer: () => ({ ok: false as const, motif: 'incomplet' as const }), onTermine: () => {} }),
    );
    expect(html).toMatch(/<legend[^>]*>Fumez-vous des cigarettes, manufacturées ou roulées, tous les jours \?<\/legend>/);
    expect(html).toMatch(/<span>Oui<\/span>[\s\S]*<span>Non<\/span>/);
  });

  it('Horn : les deux dimensions dominantes en mots, sans nombre ni nom de dimension', () => {
    const p = passation('horn', 3);
    Object.assign(p.valeurs, { 'horn-f': 0, 'horn-l': 0, 'horn-c': 0 }); // habitude 12, relaxation 9, le reste 6
    const t = texte('horn', p);
    expect(t).toContain('Ce que la cigarette vous apporte surtout');
    for (const d of DIMENSIONS_HORN) {
      if (d === 'habitude-acquise' || d === 'relaxation') expect(t).toContain(EN_MOTS_HORN[d]);
      else expect(t).not.toContain(EN_MOTS_HORN[d]);
    }
    expect(t).toContain('n\'est pas une prédiction');
    expect(t).toContain('Une aide peut vous être utile');
    expect(sansDateNiNumero(t)).not.toMatch(/\d|score|\btests?\b/i);
    expect(t).not.toMatch(MOTS_PROSCRITS);
  });

  it('toutes les réponses égales : une phrase neutre, aucune liste', () => {
    for (const t of [texte('horn', passation('horn', 0)), texte('horn', passation('horn', 4)), texte('cds', toutAuMilieu())]) {
      expect(t).toContain('Dans vos réponses, rien ne ressort plus que le reste.');
      for (const mots of [...Object.values(EN_MOTS_CDS), ...Object.values(EN_MOTS_HORN)]) expect(t).not.toContain(mots);
    }
  });

  it('afficher un résultat ne touche pas à la passation : les scores se calculent comme avant', () => {
    const cds = passation('cds', 2, true);
    const horn = passation('horn', 0);
    const avant = JSON.stringify([cds, horn]);
    texte('cds', cds);
    texte('horn', horn);
    expect(JSON.stringify([cds, horn])).toBe(avant);
    expect(scoreCds(cds.valeurs, true)).toBe(36); // 3 + 2 (10 cig.) + 4 (10 min) + 3 + 8 × 3
    expect(sousScoresHorn(horn.valeurs)!.stimulation).toBe(15);
  });

  it('Q-MAT : les quatre réponses données une à une, aucun nombre de résultat', () => {
    const t = texte('qmat', passation('qmat', 1));
    expect(t).toContain('Un peu');
    expect(t).toContain('Quelquefois');
    expect(t).toContain('Vous aurez diminué un peu votre consommation de cigarettes ?');
    expect(t).toContain('Une aide peut vous être utile');
    // Hors date et numéro d'appel, aucun nombre dans la restitution du test.
    expect(sansDateNiNumero(t).replace(/dans (6 mois|4 semaines)/g, '')).not.toMatch(/\d/);
    expect(t).not.toMatch(MOTS_PROSCRITS);
  });
});
