import { describe, it, expect } from 'vitest';
import { JALONS_ARRET } from './jalons';
import { JALONS } from '../../features/tabac/benefices-arret/data';
import { CARDS } from '../../features/tabac/idees-recues/data';

/**
 * Les dix jalons de l'arrêt, figés mot pour mot. T1 (P7/S5) : test écrit sur le code d'avant le
 * déplacement (lu dans `benefices-arret/data.ts`), vert avant puis après le passage des jalons
 * dans le contenu partagé. T2 : cinq textes corrigés (arbitrage n° 9, `L3-tenir-ajouts.md` §R).
 * P23/S7 : un sixième (« 20 minutes », décision du 2026-12-23, point 8). Les quatre autres sont
 * figés à l'identique.
 */
type Attendu = { echeance: string; texte: string };

/** Jalons « Inchangé » du tableau de §R : pas un caractère ne bouge. */
const INCHANGES: Record<string, string> = {
  '8 heures':
    "Le monoxyde de carbone dans le sang diminue de moitié. L'oxygénation des cellules redevient normale.",
  '2 semaines à 3 mois':
    'La circulation sanguine s’améliore, la marche et l’effort deviennent plus faciles. Le teint s’éclaircit.',
  '1 à 9 mois': 'La toux et la fatigue diminuent. Les cils bronchiques repoussent, le souffle revient.',
  '1 an': "Le risque d'infarctus du myocarde diminue de moitié.",
};

/** Jalons « À corriger » / « À discuter » de §R (2026-12-11), et « 20 minutes » (2026-12-23). */
const CORRIGES: Record<string, string> = {
  '20 minutes': 'La pression artérielle et la fréquence cardiaque baissent.',
  '24 heures':
    'Le monoxyde de carbone est totalement éliminé. Les poumons commencent à évacuer le mucus et les résidus de fumée.',
  '48 heures': "Le goût et l'odorat reviennent peu à peu.",
  '72 heures': 'Respirer devient plus facile : les bronches se relâchent.',
  '5 ans':
    "Le risque d'accident vasculaire cérébral se rapproche de celui d'une personne n'ayant jamais fumé. Le risque de cancers de la bouche, de la gorge et de l'œsophage diminue.",
  '10 à 15 ans':
    "Le risque de cancer du poumon diminue de moitié. Le risque de maladie cardiaque et l'espérance de vie se rapprochent de ceux des personnes n'ayant jamais fumé.",
};

const ORDRE = [
  '20 minutes',
  '8 heures',
  '24 heures',
  '48 heures',
  '72 heures',
  '2 semaines à 3 mois',
  '1 à 9 mois',
  '1 an',
  '5 ans',
  '10 à 15 ans',
];

const ATTENDUS: Attendu[] = ORDRE.map((echeance) => ({
  echeance,
  texte: INCHANGES[echeance] ?? CORRIGES[echeance],
}));

/** Affirmations retirées parce que non étayées : aucune ne doit revenir. */
const RETIREES = ['commence déjà à baisser', 'terminaisons nerveuses', "l'énergie augmente"];

describe('jalons de l’arrêt : textes figés', () => {
  it('quatre jalons inchangés et six corrigés, dix en tout, sans recouvrement', () => {
    expect(Object.keys(INCHANGES)).toHaveLength(4);
    expect(Object.keys(CORRIGES)).toHaveLength(6);
    expect(ATTENDUS.every((a) => typeof a.texte === 'string')).toBe(true);
  });

  it('dix jalons, échéances et textes mot pour mot (contenu partagé)', () => {
    expect(JALONS_ARRET.map(({ echeance, texte }) => ({ echeance, texte }))).toEqual(ATTENDUS);
  });

  it('la consultation (`JALONS` de data.ts) porte les mêmes dix échéances et textes', () => {
    expect(JALONS.map(({ echeance, texte }) => ({ echeance, texte }))).toEqual(ATTENDUS);
  });

  it('« Idées reçues » dit la même chose que le jalon « 20 minutes » : « baissent »', () => {
    expect(CARDS.find((c) => c.id === 'vf-20min')?.explication).toContain(
      'Dès 20 minutes, la pression artérielle et la fréquence cardiaque baissent.',
    );
  });

  it('aucune affirmation retirée ne revient, ni dans le texte commun ni dans un texte par zone', () => {
    const textes = JALONS.flatMap((j) => [j.texte, ...Object.values(j.textesParZone ?? {})]);
    for (const texte of textes) {
      for (const retiree of RETIREES) expect(texte, texte).not.toContain(retiree);
    }
  });
});

describe('jalons de l’arrêt : consultation recomposée à l’identique', () => {
  it('zones de la silhouette inchangées, jalon par jalon', () => {
    expect(JALONS.map((j) => j.zones)).toEqual([
      ['coeur'],
      ['sang'],
      ['poumons', 'coeur'],
      ['bouche'],
      ['poumons'],
      ['jambes', 'peau'],
      ['poumons'],
      ['coeur'],
      ['cerveau', 'bouche'],
      ['poumons', 'coeur'],
    ]);
  });

  it('textes par zone : seul le jalon « 2 semaines à 3 mois » en porte (jambes, peau)', () => {
    const avecTextes = JALONS.filter((j) => j.textesParZone).map((j) => j.echeance);
    expect(avecTextes).toEqual(['2 semaines à 3 mois']);
    expect(Object.keys(JALONS[5].textesParZone ?? {}).sort()).toEqual(['jambes', 'peau']);
  });
});

describe('jalons de l’arrêt : délais', () => {
  it('délais strictement croissants', () => {
    const delais = JALONS_ARRET.map((j) => j.delaiMinutes);
    for (let i = 1; i < delais.length; i += 1) {
      expect(delais[i], JALONS_ARRET[i].echeance).toBeGreaterThan(delais[i - 1]);
    }
  });

  it('une fourchette est située à son début', () => {
    const delai = (echeance: string) => JALONS_ARRET.find((j) => j.echeance === echeance)?.delaiMinutes;
    expect(delai('20 minutes')).toBe(20);
    expect(delai('2 semaines à 3 mois')).toBe(14 * 24 * 60);
    expect(delai('1 à 9 mois')).toBe(30 * 24 * 60);
    expect(delai('10 à 15 ans')).toBe(10 * 365 * 24 * 60);
  });
});
