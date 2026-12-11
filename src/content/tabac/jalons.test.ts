import { describe, it, expect } from 'vitest';
import { JALONS_ARRET } from './jalons';
import { JALONS } from '../../features/tabac/benefices-arret/data';

/**
 * Les dix jalons de l'arrêt, figés mot pour mot (P7/S5/T1). Écrit sur le code d'avant le
 * déplacement (lu dans `benefices-arret/data.ts`), vert avant puis après le passage des jalons
 * dans le contenu partagé.
 */
const ATTENDUS: ReadonlyArray<{ echeance: string; texte: string }> = [
  {
    echeance: '20 minutes',
    texte: 'La pression artérielle et la fréquence cardiaque redeviennent normales.',
  },
  {
    echeance: '8 heures',
    texte:
      "Le monoxyde de carbone dans le sang diminue de moitié. L'oxygénation des cellules redevient normale.",
  },
  {
    echeance: '24 heures',
    texte:
      "Le monoxyde de carbone est totalement éliminé. Les poumons commencent à évacuer le mucus et les résidus de fumée. Le risque d'infarctus commence déjà à baisser.",
  },
  {
    echeance: '48 heures',
    texte:
      "Le goût et l'odorat s'améliorent : les terminaisons nerveuses du goût commencent à repousser.",
  },
  {
    echeance: '72 heures',
    texte: "Respirer devient plus facile : les bronches se relâchent, l'énergie augmente.",
  },
  {
    echeance: '2 semaines à 3 mois',
    texte:
      'La circulation sanguine s’améliore, la marche et l’effort deviennent plus faciles. Le teint s’éclaircit.',
  },
  {
    echeance: '1 à 9 mois',
    texte: 'La toux et la fatigue diminuent. Les cils bronchiques repoussent, le souffle revient.',
  },
  {
    echeance: '1 an',
    texte: "Le risque d'infarctus du myocarde diminue de moitié.",
  },
  {
    echeance: '5 ans',
    texte:
      "Le risque d'accident vasculaire cérébral rejoint celui d'une personne n'ayant jamais fumé. Le risque de cancers de la bouche, de la gorge et de l'œsophage diminue de moitié.",
  },
  {
    echeance: '10 à 15 ans',
    texte:
      "Le risque de cancer du poumon diminue de moitié. Le risque de maladie cardiaque et l'espérance de vie rejoignent ceux des personnes n'ayant jamais fumé.",
  },
];

describe('jalons de l’arrêt : textes figés', () => {
  it('dix jalons, échéances et textes mot pour mot (contenu partagé)', () => {
    expect(JALONS_ARRET.map(({ echeance, texte }) => ({ echeance, texte }))).toEqual(ATTENDUS);
  });

  it('la consultation (`JALONS` de data.ts) porte les mêmes dix échéances et textes', () => {
    expect(JALONS.map(({ echeance, texte }) => ({ echeance, texte }))).toEqual(ATTENDUS);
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
