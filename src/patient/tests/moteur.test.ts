import { describe, it, expect } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import { itemsDuTest, trouverItem, type Item, type Valeurs } from './banque';
import {
  ORDRE_QUESTIONS,
  itemsManquants,
  observations,
  outilsMisEnAvant,
  passationComplete,
  prochaineQuestion,
  recoder,
  scoreCds,
  sousScoresHorn,
  valeurValide,
} from './moteur';

const item = (id: string): Item => trouverItem(id)!;

/** Passation CDS complète au minimum (12) ou au maximum (60). */
function cds(extreme: 'min' | 'max'): Valeurs {
  const v: Valeurs =
    extreme === 'min'
      ? { 'cds-1': 0, 'cds-2': 0, 'cds-3': 61, 'cds-4': 4 }
      : { 'cds-1': 100, 'cds-2': 30, 'cds-3': 0, 'cds-4': 0 };
  for (let n = 5; n <= 12; n++) v[`cds-${n}`] = extreme === 'min' ? 0 : 4;
  return v;
}

/** Passation Horn : tous les items à l'indice donné (0 = Toujours … 4 = Jamais). */
function horn(indice: number): Valeurs {
  return Object.fromEntries(itemsDuTest('horn').map((i) => [i.id, indice]));
}

describe('recodage du CDS : bornes', () => {
  it('item 1 (0–100) : 0–20 = 1 ; 21–40 = 2 ; 41–60 = 3 ; 61–80 = 4 ; 81–100 = 5', () => {
    const attendu: [number, number][] = [
      [0, 1], [20, 1], [21, 2], [40, 2], [41, 3], [60, 3], [61, 4], [80, 4], [81, 5], [100, 5],
    ];
    for (const [v, points] of attendu) expect(recoder(item('cds-1'), v), `cds-1 = ${v}`).toBe(points);
  });

  it('item 2 (cigarettes par jour) : 0–5 = 1 ; 6–10 = 2 ; 11–20 = 3 ; 21–29 = 4 ; 30+ = 5', () => {
    const attendu: [number, number][] = [
      [0, 1], [5, 1], [6, 2], [10, 2], [11, 3], [20, 3], [21, 4], [29, 4], [30, 5],
    ];
    for (const [v, points] of attendu) expect(recoder(item('cds-2'), v), `cds-2 = ${v}`).toBe(points);
  });

  it('item 3 (minutes) : 0–5 = 5 ; 6–15 = 4 ; 16–30 = 3 ; 31–60 = 2 ; 61+ = 1', () => {
    const attendu: [number, number][] = [
      [0, 5], [5, 5], [6, 4], [15, 4], [16, 3], [30, 3], [31, 2], [60, 2], [61, 1],
    ];
    for (const [v, points] of attendu) expect(recoder(item('cds-3'), v), `cds-3 = ${v}`).toBe(points);
  });

  it('item 4 : Impossible = 5 … Très facile = 1 ; items 5 à 12 : Pas du tout d\'accord = 1 … Tout à fait = 5', () => {
    expect([0, 1, 2, 3, 4].map((i) => recoder(item('cds-4'), i))).toEqual([5, 4, 3, 2, 1]);
    for (let n = 5; n <= 12; n++) {
      expect([0, 1, 2, 3, 4].map((i) => recoder(item(`cds-${n}`), i))).toEqual([1, 2, 3, 4, 5]);
    }
  });

  it('réponse inadmissible ou item sans recodage : null', () => {
    expect(recoder(item('cds-1'), 101)).toBeNull();
    expect(recoder(item('cds-2'), -1)).toBeNull();
    expect(recoder(item('cds-4'), 5)).toBeNull();
    expect(recoder(item('cds-4'), 1.5)).toBeNull();
    expect(recoder(item('cds-4'), undefined)).toBeNull();
    expect(recoder(item('qmat-2'), 1)).toBeNull(); // aucun point saisi pour le Q-MAT
  });

  it('Horn : Toujours = 5 … Jamais = 1', () => {
    expect([0, 1, 2, 3, 4].map((i) => recoder(item('horn-a'), i))).toEqual([5, 4, 3, 2, 1]);
  });
});

describe('valeurValide / passationComplete', () => {
  it('rejette NaN, chaînes et hors bornes', () => {
    expect(valeurValide(item('cds-1'), Number.NaN)).toBe(false);
    expect(valeurValide(item('cds-1'), '50')).toBe(false);
    expect(valeurValide(item('cds-1'), 50)).toBe(true);
    expect(valeurValide(item('cds-3'), -5)).toBe(false);
    expect(valeurValide(item('qmat-1'), 3)).toBe(true);
    expect(valeurValide(item('qmat-1'), 4)).toBe(false);
  });

  it('liste les items manquants', () => {
    expect(itemsManquants('qmat', { 'qmat-1': 0, 'qmat-3': 9 })).toEqual(['qmat-2', 'qmat-3', 'qmat-4']);
    expect(passationComplete('cds', cds('min'))).toBe(true);
    expect(passationComplete('horn', {})).toBe(false);
  });
});

describe('score du CDS-12', () => {
  it('minimal 12, maximal 60, passation complète et conditions « oui »', () => {
    expect(scoreCds(cds('min'), true)).toBe(12);
    expect(scoreCds(cds('max'), true)).toBe(60);
  });

  it('null s\'il manque un item (aucun zéro compté à sa place)', () => {
    const v = cds('max');
    delete v['cds-7'];
    expect(scoreCds(v, true)).toBeNull();
    expect(scoreCds({}, true)).toBeNull();
  });

  it('null si une réponse est inadmissible', () => {
    expect(scoreCds({ ...cds('max'), 'cds-4': 9 }, true)).toBeNull();
  });

  it('null si les conditions valent « non » ou ne sont pas posées', () => {
    expect(scoreCds(cds('max'), false)).toBeNull();
    expect(scoreCds(cds('max'), undefined)).toBeNull();
    expect(scoreCds(cds('max'), null)).toBeNull();
  });
});

describe('sous-scores du Horn', () => {
  it('six sommes de trois items, de 3 à 15', () => {
    const tout = sousScoresHorn(horn(0))!;
    const rien = sousScoresHorn(horn(4))!;
    expect(Object.keys(tout)).toHaveLength(6);
    for (const d of Object.keys(tout) as (keyof typeof tout)[]) {
      expect(tout[d]).toBe(15);
      expect(rien[d]).toBe(3);
    }
  });

  it('chaque sous-score ne somme que les items de sa dimension (a+g+m, c+i+o…)', () => {
    const v = horn(4); // tout à 1 point
    v['horn-a'] = 0; // Toujours = 5
    v['horn-g'] = 1; // Souvent = 4
    v['horn-m'] = 2; // Moyennement = 3
    const s = sousScoresHorn(v)!;
    expect(s.stimulation).toBe(12);
    expect(s.relaxation).toBe(3);
  });

  it('null si la passation est incomplète', () => {
    const v = horn(0);
    delete v['horn-r'];
    expect(sousScoresHorn(v)).toBeNull();
  });
});

describe('observations', () => {
  it('aucune réponse, aucune observation', () => {
    expect(observations({})).toEqual([]);
  });

  it('un item du Horn répondu Souvent ou Toujours donne l\'observation de sa dimension et son outil', () => {
    const o = observations({ 'horn-d': 1 });
    expect(o).toHaveLength(1);
    expect(o[0].outils).toEqual(['outil-respiration']);
    expect(o[0].itemIds).toEqual(['horn-d']);
    const toutes = observations(horn(0));
    expect(toutes.filter((x) => x.id.startsWith('horn-'))).toHaveLength(6);
  });

  it('Moyennement, Parfois ou Jamais : rien', () => {
    expect(observations({ 'horn-d': 2, 'horn-b': 3, 'horn-f': 4 })).toEqual([]);
  });

  it('correspondances Horn → outils ; Stimulation et Relaxation sans outil', () => {
    const outilsDe = (id: string) => observations({ [id]: 0 })[0].outils;
    expect(outilsDe('horn-b')).toEqual(['outil-mains-bouche']);
    expect(outilsDe('horn-f')).toEqual(['outil-routine']);
    expect(outilsDe('horn-e')).toEqual(['outil-substituts']);
    expect(outilsDe('horn-a')).toEqual([]);
    expect(outilsDe('horn-c')).toEqual([]);
  });

  it('une dimension n\'est observée qu\'une fois, même avec plusieurs items concernés', () => {
    const o = observations({ 'horn-d': 0, 'horn-j': 1, 'horn-p': 0 });
    expect(o).toHaveLength(1);
    expect(o[0].itemIds).toEqual(['horn-d', 'horn-j', 'horn-p']);
  });

  it('délai ≤ 30 minutes : « première cigarette tôt » + substituts ; au-delà : rien', () => {
    const tot = observations({ 'cds-3': 30 });
    expect(tot).toHaveLength(1);
    expect(tot[0].outils).toEqual(['outil-substituts']);
    expect(observations({ 'cds-3': 0 })).toHaveLength(1);
    expect(observations({ 'cds-3': 31 })).toEqual([]);
  });

  it('cds-1, cds-2 et le Q-MAT sont restitués tels quels, sans outil', () => {
    const o = observations({ 'cds-1': 70, 'cds-2': 12, 'qmat-2': 1 });
    expect(o).toHaveLength(3);
    expect(o.every((x) => x.outils.length === 0)).toBe(true);
    expect(o[0].texte).toContain('70');
    expect(o[1].texte).toContain('12');
    expect(o[2].texte).toContain('Un peu');
  });

  it('aucune observation ne cite un score, un total ou un palier', () => {
    const tout: Valeurs = { ...cds('max'), ...horn(0), 'qmat-1': 3, 'qmat-2': 3, 'qmat-3': 3, 'qmat-4': 3 };
    for (const o of observations(tout)) expect(o.texte).not.toMatch(/score|total|palier|dépendance élevée/i);
  });

  it('ne dépend d\'aucune passation : réponses éparses seulement', () => {
    expect(observations({ 'horn-q': 0, 'cds-3': 10 }).map((o) => o.id)).toEqual([
      'horn-besoin-absolu',
      'delai-premiere-cigarette',
    ]);
  });
});

describe('outils mis en avant', () => {
  it('rend tous les outils, sans doublon, même longueur que OUTILS', () => {
    for (const obs of [[], observations(horn(0)), observations({ 'horn-d': 0 })]) {
      const liste = outilsMisEnAvant(obs);
      expect(liste).toHaveLength(OUTILS.length);
      expect(new Set(liste.map((o) => o.id)).size).toBe(OUTILS.length);
    }
  });

  it('sans observation : ordre d\'origine', () => {
    expect(outilsMisEnAvant([]).map((o) => o.id)).toEqual(OUTILS.map((o) => o.id));
  });

  it('les outils liés passent en tête, les autres suivent dans leur ordre d\'origine', () => {
    const liste = outilsMisEnAvant(observations({ 'horn-d': 0, 'horn-f': 0 })).map((o) => o.id);
    expect(liste.slice(0, 2)).toEqual(['outil-respiration', 'outil-routine']); // ordre d'origine de OUTILS
    const reste = OUTILS.map((o) => o.id).filter((id) => id !== 'outil-respiration' && id !== 'outil-routine');
    expect(liste.slice(2)).toEqual(reste);
  });
});

describe('prochaine question', () => {
  it('ordre fixe qui alterne les trois tests ; chaque item y figure une fois', () => {
    expect(ORDRE_QUESTIONS.slice(0, 6).map((i) => i.id)).toEqual([
      'cds-1', 'horn-a', 'qmat-1', 'cds-2', 'horn-b', 'qmat-2',
    ]);
    expect(new Set(ORDRE_QUESTIONS.map((i) => i.id)).size).toBe(34);
  });

  it('cas 1 : le premier item sans réponse et non passé', () => {
    expect(prochaineQuestion({}, {})!.id).toBe('cds-1');
    expect(prochaineQuestion({ 'cds-1': 50 }, {})!.id).toBe('horn-a');
    expect(prochaineQuestion({ 'cds-1': 50 }, { 'horn-a': '2026-12-01T10:00:00.000Z' })!.id).toBe('qmat-1');
  });

  it('cas 2 : tous les items sans réponse passés → le plus anciennement passé', () => {
    const valeurs: Valeurs = {};
    const passees: Record<string, string> = {};
    ORDRE_QUESTIONS.forEach((it, i) => {
      passees[it.id] = `2026-12-01T10:${String(10 + i).padStart(2, '0')}:00.000Z`;
    });
    passees['qmat-3'] = '2026-11-01T00:00:00.000Z'; // le plus ancien
    expect(prochaineQuestion(valeurs, passees)!.id).toBe('qmat-3');
  });

  it('cas 3 : une question déjà répondue n\'est jamais reproposée, même passée avant', () => {
    const tout: Valeurs = {};
    const passees: Record<string, string> = {};
    for (const it of ORDRE_QUESTIONS) {
      if (it.id === 'qmat-4') continue;
      tout[it.id] = 0;
    }
    passees['cds-1'] = '2020-01-01T00:00:00.000Z';
    expect(prochaineQuestion(tout, passees)!.id).toBe('qmat-4');
  });

  it('cas 4 : tout a une réponse → null', () => {
    const tout: Valeurs = {};
    for (const it of ORDRE_QUESTIONS) tout[it.id] = 0;
    expect(prochaineQuestion(tout, {})).toBeNull();
  });

  it('une valeur inadmissible ne compte pas comme une réponse', () => {
    expect(prochaineQuestion({ 'cds-1': 500 }, {})!.id).toBe('cds-1');
  });

  it('filtre de test : ne rend que des items de ce test', () => {
    expect(prochaineQuestion({}, {}, 'horn')!.id).toBe('horn-a');
    expect(prochaineQuestion({}, {}, 'qmat')!.id).toBe('qmat-1');
    const horns = horn(0);
    expect(prochaineQuestion(horns, {}, 'horn')).toBeNull();
  });
});
