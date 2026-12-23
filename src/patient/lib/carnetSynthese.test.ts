import { describe, it, expect } from 'vitest';
import {
  syntheseCarnet,
  entreesSur7Jours,
  momentFrequent,
  penseeACopier,
  texteMomentLibre,
  VOLUME_MIN_SYNTHESE,
  type CarnetEntry,
} from './carnetSynthese';

const MAINTENANT = new Date('2026-08-06T20:00');

function entry(id: string, dateHeure: string, contexte = '', ressenti = ''): CarnetEntry {
  return { id, dateHeure, contexte, ressenti };
}

describe('entreesSur7Jours', () => {
  it('exclut une entrée de plus de 7 jours, inclut une entrée dans la fenêtre', () => {
    const dedans = entry('a', '2026-08-01T08:00'); // 5 jours avant
    const dehors = entry('b', '2026-07-29T08:00'); // 8 jours avant
    const res = entreesSur7Jours([dedans, dehors], MAINTENANT);
    expect(res.map((e) => e.id)).toEqual(['a']);
  });

  it('ignore une date invalide sans planter', () => {
    const res = entreesSur7Jours([entry('a', 'pas-une-date')], MAINTENANT);
    expect(res).toEqual([]);
  });
});

describe('syntheseCarnet — volume minimal', () => {
  it('retourne null sous le volume minimal', () => {
    const entries = Array.from({ length: VOLUME_MIN_SYNTHESE - 1 }, (_, i) =>
      entry(`${i}`, '2026-08-06T08:00'),
    );
    expect(syntheseCarnet(entries, MAINTENANT)).toBeNull();
  });

  it('affiche la synthèse à partir du volume minimal', () => {
    const entries = Array.from({ length: VOLUME_MIN_SYNTHESE }, (_, i) =>
      entry(`${i}`, '2026-08-06T08:00'),
    );
    expect(syntheseCarnet(entries, MAINTENANT)).not.toBeNull();
  });

  it('ne compte que les entrées des 7 derniers jours dans le volume minimal', () => {
    // 4 récentes + 4 anciennes : sous le seuil malgré 8 entrées au total.
    const recentes = Array.from({ length: 4 }, (_, i) => entry(`r${i}`, '2026-08-06T08:00'));
    const anciennes = Array.from({ length: 4 }, (_, i) => entry(`a${i}`, '2026-07-01T08:00'));
    expect(syntheseCarnet([...recentes, ...anciennes], MAINTENANT)).toBeNull();
  });
});

describe('syntheseCarnet — répartition par tranche horaire', () => {
  it('classe correctement matin/midi/après-midi/soir, minuit inclus dans soir', () => {
    const entries = [
      entry('1', '2026-08-06T07:00'), // matin
      entry('2', '2026-08-06T12:30'), // midi
      entry('3', '2026-08-06T15:00'), // après-midi
      entry('4', '2026-08-06T19:00'), // soir
      entry('5', '2026-08-06T00:30'), // soir (nuit)
    ];
    const synth = syntheseCarnet(entries, MAINTENANT)!;
    expect(synth.parTranche).toEqual({ matin: 1, midi: 1, 'apres-midi': 1, soir: 2 });
  });
});

describe('syntheseCarnet — contextes fréquents', () => {
  it('regroupe un contexte malgré casse/espaces différents', () => {
    const entries = [
      entry('1', '2026-08-06T08:00', 'Café'),
      entry('2', '2026-08-06T09:00', 'café'),
      entry('3', '2026-08-06T10:00', '  café  '),
      entry('4', '2026-08-06T11:00', 'stress'),
      entry('5', '2026-08-06T12:00', ''),
    ];
    const synth = syntheseCarnet(entries, MAINTENANT)!;
    expect(synth.topContextes[0]).toEqual({ libelle: 'Café', count: 3 });
    expect(synth.topContextes[1]).toEqual({ libelle: 'stress', count: 1 });
  });

  it('limite à 3 contextes, triés du plus au moins fréquent', () => {
    const entries = [
      ...Array.from({ length: 3 }, (_, i) => entry(`a${i}`, '2026-08-06T08:00', 'café')),
      ...Array.from({ length: 2 }, (_, i) => entry(`b${i}`, '2026-08-06T09:00', 'stress')),
      entry('c', '2026-08-06T10:00', 'après repas'),
      entry('d', '2026-08-06T11:00', 'social'),
    ];
    const synth = syntheseCarnet(entries, MAINTENANT)!;
    expect(synth.topContextes).toHaveLength(3);
    expect(synth.topContextes.map((c) => c.libelle)).toEqual(['café', 'stress', 'après repas']);
  });

  it('liste vide si aucun contexte saisi', () => {
    const entries = Array.from({ length: VOLUME_MIN_SYNTHESE }, (_, i) => entry(`${i}`, '2026-08-06T08:00'));
    const synth = syntheseCarnet(entries, MAINTENANT)!;
    expect(synth.topContextes).toEqual([]);
  });
});

describe('syntheseCarnet — total sur 7 jours', () => {
  it('compte uniquement les entrées de la fenêtre de 7 jours', () => {
    const recentes = Array.from({ length: 6 }, (_, i) => entry(`r${i}`, '2026-08-06T08:00'));
    const ancienne = entry('vieille', '2026-07-01T08:00');
    const synth = syntheseCarnet([...recentes, ancienne], MAINTENANT)!;
    expect(synth.total7Jours).toBe(6);
  });
});

describe('momentFrequent — le moment le plus fréquent de la semaine (P18/S5)', () => {
  const avec = (id: string, dateHeure: string, moment?: string): CarnetEntry => ({ ...entry(id, dateHeure), ...(moment ? { moment } : {}) });

  it("cinq « un moment d'habitude » sur sept : libellé et compte", () => {
    const entrees = [
      avec('1', '2026-08-05T08:00', 'habitude'),
      avec('2', '2026-08-04T08:00', 'habitude'),
      avec('3', '2026-08-03T08:00', 'habitude'),
      avec('4', '2026-08-02T08:00', 'habitude'),
      avec('5', '2026-08-01T08:00', 'habitude'),
      avec('6', '2026-08-05T21:00', 'stress'),
      avec('7', '2026-08-05T22:00'),
    ];
    const m = momentFrequent(entrees, MAINTENANT);
    expect(m).toEqual({ id: 'habitude', libelle: "un moment d'habitude", count: 5 });
  });

  it('moins de deux entrées avec un moment : rien', () => {
    expect(momentFrequent([], MAINTENANT)).toBeNull();
    expect(momentFrequent([avec('1', '2026-08-05T08:00', 'stress'), avec('2', '2026-08-05T09:00')], MAINTENANT)).toBeNull();
  });

  it('égalité en tête : rien (on ne choisit pas au hasard)', () => {
    const egal = [avec('1', '2026-08-05T08:00', 'stress'), avec('2', '2026-08-05T09:00', 'ennui')];
    expect(momentFrequent(egal, MAINTENANT)).toBeNull();
  });

  it('un moment inconnu ne compte pas ; seule la semaine compte', () => {
    expect(momentFrequent([avec('1', '2026-08-05T08:00', 'inconnu'), avec('2', '2026-08-05T09:00', 'inconnu')], MAINTENANT)).toBeNull();
    const vieilles = [avec('1', '2026-07-20T08:00', 'stress'), avec('2', '2026-07-21T09:00', 'stress')];
    expect(momentFrequent(vieilles, MAINTENANT)).toBeNull();
  });

  it('un moment l\'emporte sur un autre d\'une entrée', () => {
    const entrees = [avec('1', '2026-08-05T08:00', 'ennui'), avec('2', '2026-08-05T09:00', 'ennui'), avec('3', '2026-08-05T10:00', 'stress')];
    expect(momentFrequent(entrees, MAINTENANT)).toMatchObject({ id: 'ennui', count: 2 });
  });

  it('« autre chose » ne concourt pas : trois fois « autre » et deux fois le stress → le stress (P23/S6)', () => {
    const entrees = [
      avec('1', '2026-08-05T08:00', 'autre'),
      avec('2', '2026-08-05T09:00', 'autre'),
      avec('3', '2026-08-05T10:00', 'autre'),
      avec('4', '2026-08-05T11:00', 'stress'),
      avec('5', '2026-08-05T12:00', 'stress'),
    ];
    expect(momentFrequent(entrees, MAINTENANT)).toEqual({ id: 'stress', libelle: 'le stress', count: 2 });
    // Ni au total : une seule entrée qui dit quelque chose ne suffit pas.
    expect(momentFrequent(entrees.slice(0, 4), MAINTENANT)).toBeNull();
  });

  it("l'alcool concourt comme les autres (P23/S6)", () => {
    const entrees = [avec('1', '2026-08-05T08:00', 'alcool'), avec('2', '2026-08-05T09:00', 'alcool'), avec('3', '2026-08-05T10:00', 'stress')];
    expect(momentFrequent(entrees, MAINTENANT)).toEqual({ id: 'alcool', libelle: "avec de l'alcool", count: 2 });
  });
});

describe('texteMomentLibre (P23/S6)', () => {
  it('sous « autre chose » seulement, rogné ; vide ou non textuel : rien', () => {
    expect(texteMomentLibre('autre', '  les courses ')).toBe('les courses');
    for (const moment of ['stress', 'alcool', undefined]) expect(texteMomentLibre(moment, 'les courses')).toBeUndefined();
    for (const texte of ['', '   ', 42, null, undefined]) expect(texteMomentLibre('autre', texte)).toBeUndefined();
  });
});

describe('penseeACopier (P21/S3)', () => {
  it('ajout : une pensée non vide est à copier, rognée', () => {
    expect(penseeACopier(undefined, "Juste une, ça ne compte pas.")).toBe("Juste une, ça ne compte pas.");
    expect(penseeACopier(undefined, '  une  ')).toBe('une');
  });

  it('vide ou absente : rien à copier', () => {
    expect(penseeACopier(undefined, undefined)).toBeNull();
    expect(penseeACopier(undefined, '')).toBeNull();
    expect(penseeACopier('avant', '   ')).toBeNull();
  });

  it('identique à l\'ancienne (espaces de bord près) : rien à copier', () => {
    expect(penseeACopier('Pause', 'Pause')).toBeNull();
    expect(penseeACopier(' Pause ', 'Pause')).toBeNull();
  });

  it('différente de l\'ancienne : le nouveau texte', () => {
    expect(penseeACopier('Pause', 'Pause café')).toBe('Pause café');
  });
});
