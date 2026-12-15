import { describe, expect, it } from 'vitest';
import { MOTIVATION_SEED } from '../../features/tabac/motivation/data';
import { controlerTextes } from '../../content/tabac/controleTextes';
import { DOMAINES, DOMAINE_AUTRE_CHOSE } from './domaines';
import {
  MAX_ESSENTIELLES,
  MOTIVATIONS_VIDES,
  cocher,
  decocher,
  essentiellesDe,
  mettreEnAvant,
  motsDe,
  normaliserMotivations,
  peutMettreEnAvant,
  precisionDe,
  preciser,
  raisonsDeLaCarte,
  relances,
  renommer,
  retirerDeLEssentiel,
  type Motivations,
} from './motivations';

describe('relances', () => {
  it('à 0 : seulement la relance vers le haut', () => {
    expect(relances(0)).toEqual({ bas: undefined, haut: "Qu'est-ce qui aiderait à passer à 1 ?" });
  });
  it('à 5 : les deux relances', () => {
    expect(relances(5)).toEqual({
      bas: 'Pourquoi pas 4 plutôt que 5 ?',
      haut: "Qu'est-ce qui aiderait à passer à 6 ?",
    });
  });
  it('à 10 : seulement la relance vers le bas', () => {
    expect(relances(10)).toEqual({ bas: 'Pourquoi pas 9 plutôt que 10 ?', haut: undefined });
  });
});

describe('normaliserMotivations — lecture défensive', () => {
  it.each([null, undefined, 'x', 3, [], { raisons: 'oui' }])('forme inattendue %j → vide', (brut) => {
    expect(normaliserMotivations(brut)).toEqual(MOTIVATIONS_VIDES);
  });

  it('garde les champs valides et écarte les autres', () => {
    expect(
      normaliserMotivations({
        raisons: ['Ma santé', 4, '  ', 'Ma liberté'],
        importance: 7,
        confiance: 11,
        noteImportance: 'parce que',
        noteConfiance: 3,
      }),
    ).toEqual({
      raisons: ['Ma santé', 'Ma liberté'],
      importance: 7,
      confiance: undefined,
      noteImportance: 'parce que',
      noteConfiance: '',
    });
  });

  it('0 est un réglage valide', () => {
    expect(normaliserMotivations({ importance: 0 }).importance).toBe(0);
  });
});

// ---------------------------------------------------------------------------------------
// P17/S5 · T1 — champs neufs, sans migration
// ---------------------------------------------------------------------------------------

/**
 * Une donnée écrite par l'app d'avant P17, telle qu'elle est sur les téléphones : la chaîne JSON
 * stockée, sans `essentielles` ni `precisions` (jamais écrite par le code d'aujourd'hui).
 */
const ANCIENNE_FORME_JSON =
  '{"raisons":["Ma santé","Mes proches","Pour ma fille"],"importance":8,"confiance":4,"noteImportance":"ma fille","noteConfiance":""}';

describe('ancienne forme (avant P17) — relue à l\'identique', () => {
  const lue = normaliserMotivations(JSON.parse(ANCIENNE_FORME_JSON));

  it('mêmes champs, mêmes valeurs, aucun champ neuf ajouté', () => {
    expect(lue).toStrictEqual({
      raisons: ['Ma santé', 'Mes proches', 'Pour ma fille'],
      importance: 8,
      confiance: 4,
      noteImportance: 'ma fille',
      noteConfiance: '',
    });
    expect('essentielles' in lue).toBe(false);
    expect('precisions' in lue).toBe(false);
  });

  it('réécrite telle quelle, elle redonne la même chaîne (rien ne change sur l\'appareil)', () => {
    expect(JSON.parse(JSON.stringify(lue))).toEqual(JSON.parse(ANCIENNE_FORME_JSON));
  });

  it('les champs neufs se lisent vides : aucune essentielle, aucune précision ; la carte montre tout, mot pour mot', () => {
    expect(essentiellesDe(lue)).toEqual([]);
    expect(precisionDe(lue, 'Ma santé')).toBe('');
    expect(raisonsDeLaCarte(lue)).toEqual({ enTete: ['Ma santé', 'Mes proches', 'Pour ma fille'], autres: [] });
  });

  it('les lecteurs d\'aujourd\'hui lisent `raisons` comme avant (ordre et contenu)', () => {
    expect(lue.raisons[0]).toBe('Ma santé');
    expect(lue.raisons).toEqual(['Ma santé', 'Mes proches', 'Pour ma fille']);
  });
});

describe('nouvelle forme — lecture tolérante', () => {
  it('essentielles filtrées sur `raisons`, sans doublon, plafonnées', () => {
    const m = normaliserMotivations({
      raisons: ['A', 'B', 'C', 'D', 'E'],
      essentielles: ['Z', 'B', 4, 'B', 'A', 'C', 'D', 'E'],
      noteImportance: '',
      noteConfiance: '',
    });
    expect(m.essentielles).toEqual(['B', 'A', 'C']);
    expect(m.essentielles).toHaveLength(MAX_ESSENTIELLES);
  });

  it('précisions : seules les valeurs textuelles non vides ; une précision sans raison cochée est gardée', () => {
    const m = normaliserMotivations({
      raisons: ['A'],
      precisions: { A: 'pour A', B: 'gardée, invisible', C: '   ', D: 3 },
    });
    expect(m.precisions).toEqual({ A: 'pour A', B: 'gardée, invisible' });
  });

  it('champs neufs de mauvaise forme : écartés sans toucher au reste', () => {
    const m = normaliserMotivations({ raisons: ['A'], essentielles: 'A', precisions: ['x'], importance: 3 });
    expect(m.raisons).toEqual(['A']);
    expect(m.importance).toBe(3);
    expect(essentiellesDe(m)).toEqual([]);
    expect(precisionDe(m, 'A')).toBe('');
  });
});

/** Point de départ des opérations : trois raisons, aucune en avant. */
function depart(): Motivations {
  return { ...MOTIVATIONS_VIDES, raisons: ['Ma santé', 'Mes proches', 'Le budget'] };
}

describe('cocher, décocher, recocher (choix de Thibault du 2026-12-15)', () => {
  it('cocher ajoute en fin de liste ; un doublon ou un texte vide ne change rien', () => {
    const m = cocher(depart(), 'Ma liberté');
    expect(m.raisons).toEqual(['Ma santé', 'Mes proches', 'Le budget', 'Ma liberté']);
    expect(cocher(m, 'Ma liberté')).toBe(m);
    expect(cocher(m, '   ')).toBe(m);
    expect(cocher(depart(), '  Pour ma fille ').raisons).toContain('Pour ma fille');
  });

  it('décocher retire de `raisons` et de `essentielles`, mais garde la précision', () => {
    let m = preciser(depart(), 'Mes proches', 'Rester à table le dimanche');
    m = mettreEnAvant(m, 'Mes proches');
    m = decocher(m, 'Mes proches');
    expect(m.raisons).not.toContain('Mes proches');
    expect(essentiellesDe(m)).not.toContain('Mes proches');
    expect(m.essentielles).not.toContain('Mes proches');
    expect(m.precisions).toEqual({ 'Mes proches': 'Rester à table le dimanche' });
    // Invisible tant qu'elle n'est pas recochée : la carte ne la montre pas.
    const carte = raisonsDeLaCarte(m);
    expect([...carte.enTete, ...carte.autres]).not.toContain('Rester à table le dimanche');
  });

  it('recocher fait revenir la précision ; la raison ne redevient pas essentielle d\'elle-même', () => {
    let m = preciser(depart(), 'Mes proches', 'Rester à table le dimanche');
    m = mettreEnAvant(m, 'Mes proches');
    m = decocher(m, 'Mes proches');
    m = cocher(m, 'Mes proches');
    expect(precisionDe(m, 'Mes proches')).toBe('Rester à table le dimanche');
    expect(motsDe(m, 'Mes proches')).toBe('Rester à table le dimanche');
    expect(essentiellesDe(m)).toEqual([]);
    expect(m.essentielles).toEqual([]);
  });

  it('décocher une raison absente ne change rien', () => {
    const m = depart();
    expect(decocher(m, 'Ma liberté')).toBe(m);
  });
});

describe('mettre en avant, retirer de l\'essentiel', () => {
  it('une raison non cochée ne monte jamais à l\'essentiel', () => {
    const m = depart();
    expect(peutMettreEnAvant(m, 'Ma liberté')).toBe(false);
    expect(mettreEnAvant(m, 'Ma liberté')).toBe(m);
  });

  it(`plafond : ${MAX_ESSENTIELLES} au plus, la suivante est refusée`, () => {
    let m: Motivations = { ...MOTIVATIONS_VIDES, raisons: ['A', 'B', 'C', 'D'] };
    for (const r of ['A', 'B', 'C']) m = mettreEnAvant(m, r);
    expect(essentiellesDe(m)).toEqual(['A', 'B', 'C']);
    expect(peutMettreEnAvant(m, 'D')).toBe(false);
    expect(mettreEnAvant(m, 'D')).toBe(m);
    m = retirerDeLEssentiel(m, 'B');
    expect(essentiellesDe(m)).toEqual(['A', 'C']);
    expect(m.raisons).toContain('B');
    m = mettreEnAvant(m, 'D');
    expect(essentiellesDe(m)).toEqual(['A', 'C', 'D']);
  });

  it('les essentielles restent toujours dans `raisons`, quelle que soit la suite d\'opérations', () => {
    let m: Motivations = { ...MOTIVATIONS_VIDES, raisons: ['A', 'B', 'C', 'D'] };
    const ops: Array<(x: Motivations) => Motivations> = [
      (x) => mettreEnAvant(x, 'A'),
      (x) => mettreEnAvant(x, 'D'),
      (x) => decocher(x, 'A'),
      (x) => mettreEnAvant(x, 'B'),
      (x) => renommer(x, 'D', 'D bis'),
      (x) => cocher(x, 'A'),
      (x) => mettreEnAvant(x, 'C'),
      (x) => mettreEnAvant(x, 'A'),
      (x) => decocher(x, 'D bis'),
      (x) => retirerDeLEssentiel(x, 'B'),
    ];
    for (const op of ops) {
      m = op(m);
      for (const e of m.essentielles ?? []) expect(m.raisons).toContain(e);
      expect((m.essentielles ?? []).length).toBeLessThanOrEqual(MAX_ESSENTIELLES);
    }
    // Relue depuis le disque, la forme reste la même.
    expect(normaliserMotivations(JSON.parse(JSON.stringify(m)))).toEqual(m);
  });
});

describe('préciser, renommer', () => {
  it('la précision est écrite telle que tapée ; un champ vidé la retire', () => {
    let m = preciser(depart(), 'Le budget', 'Partir une semaine ');
    expect(precisionDe(m, 'Le budget')).toBe('Partir une semaine ');
    m = preciser(m, 'Le budget', '  ');
    expect(m.precisions).toEqual({});
    expect(motsDe(m, 'Le budget')).toBe('Le budget');
  });

  it('une suggestion retouchée garde sa place, sa mise en avant et sa précision', () => {
    let m = cocher(depart(), 'Mettre de côté pour un projet');
    m = mettreEnAvant(m, 'Mettre de côté pour un projet');
    m = preciser(m, 'Mettre de côté pour un projet', 'Un vélo pour ma fille');
    m = renommer(m, 'Mettre de côté pour un projet', 'Mettre de côté pour un vélo');
    expect(m.raisons[3]).toBe('Mettre de côté pour un vélo');
    expect(essentiellesDe(m)).toEqual(['Mettre de côté pour un vélo']);
    expect(precisionDe(m, 'Mettre de côté pour un vélo')).toBe('Un vélo pour ma fille');
    expect(m.precisions).not.toHaveProperty('Mettre de côté pour un projet');
  });

  it('une raison libre nommée comme une propriété d\'objet (« constructor ») se lit sans précision', () => {
    const m = cocher(depart(), 'constructor');
    expect(precisionDe(m, 'constructor')).toBe('');
    expect(motsDe(m, 'constructor')).toBe('constructor');
    expect(raisonsDeLaCarte(m).enTete).toContain('constructor');
  });

  it('une raison nommée « constructor » ou « toString » : renommer et vider ne lisent aucune propriété héritée (passe P17/S8)', () => {
    for (const nom of ['constructor', 'toString']) {
      // Renommer : aucune « précision » héritée ne suit la raison, la valeur gardée reste du texte.
      const cochee = cocher(depart(), nom);
      const renommee = renommer({ ...cochee, precisions: {} }, nom, 'Ma raison');
      expect(Object.values(renommee.precisions ?? {}).every((p) => typeof p === 'string'), nom).toBe(true);
      expect(Object.keys(renommee.precisions ?? {}), nom).toEqual([]);
      // Vider le champ d'une raison qui n'a jamais eu de précision : la même donnée, sans réécriture.
      const sansPrecision = { ...cochee, precisions: {} };
      expect(preciser(sansPrecision, nom, ''), nom).toBe(sansPrecision);
      // Une précision vraiment écrite sous ce nom se lit, se vide, et part avec la raison renommée.
      const ecrite = preciser(sansPrecision, nom, 'Dans mes mots');
      expect(precisionDe(ecrite, nom), nom).toBe('Dans mes mots');
      expect(precisionDe(renommer(ecrite, nom, 'Autre texte'), 'Autre texte'), nom).toBe('Dans mes mots');
      expect(preciser(ecrite, nom, '').precisions, nom).toEqual({});
    }
  });

  it('renommer vers un texte vide ou déjà coché ne change rien', () => {
    const m = depart();
    expect(renommer(m, 'Le budget', '  ')).toBe(m);
    expect(renommer(m, 'Le budget', 'Ma santé')).toBe(m);
  });
});

describe('carte « Mes raisons »', () => {
  it('les mises en avant en tête, dans leur ordre ; les autres dessous ; chacune dans ses mots', () => {
    let m = preciser(depart(), 'Le budget', 'Partir une semaine en vacances');
    m = mettreEnAvant(m, 'Le budget');
    m = mettreEnAvant(m, 'Ma santé');
    expect(raisonsDeLaCarte(m)).toEqual({
      enTete: ['Partir une semaine en vacances', 'Ma santé'],
      autres: ['Mes proches'],
    });
  });
});

describe('domaines (§A2, G1 du 2026-12-15)', () => {
  it('six domaines, puis « Autre chose » ; deux ou trois suggestions chacun', () => {
    expect(DOMAINES.map((d) => d.nom)).toEqual([
      'Ma santé, ma forme',
      'Mes proches',
      'Mon budget',
      'Ma liberté',
      "Mon quotidien, l'image de moi",
      "L'écologie",
    ]);
    expect(DOMAINE_AUTRE_CHOSE).toBe('Autre chose');
    for (const d of DOMAINES) {
      expect(d.suggestions.length).toBeGreaterThanOrEqual(2);
      expect(d.suggestions.length).toBeLessThanOrEqual(3);
    }
  });

  it('chaque raison de la liste partagée est rangée sous un domaine, une seule fois, mot pour mot', () => {
    const graines = DOMAINES.flatMap((d) => d.graines);
    expect([...graines].sort()).toEqual([...MOTIVATION_SEED].sort());
  });

  it('aucune suggestion ne reprend une raison de la liste partagée, aucune n\'est en double', () => {
    const suggestions = DOMAINES.flatMap((d) => d.suggestions);
    expect(new Set(suggestions).size).toBe(suggestions.length);
    for (const s of suggestions) expect(MOTIVATION_SEED).not.toContain(s);
  });

  it('contrôle des textes : aucune infraction', () => {
    expect(controlerTextes(DOMAINES)).toEqual([]);
  });
});
