/**
 * Le rangement des dix-sept outils en deux temps (P16/S5, T1 ; « Mes raisons » ajouté par P17/S7). Le
 * test parcourt `OUTILS` — jamais une liste recopiée — pour qu'un outil ajouté sans être rangé le fasse
 * échouer.
 */
import { describe, expect, it } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import {
  LANCES_D_OFFICE,
  MAINTENANT_SANS_LANCEMENT,
  OUTILS_RANGES,
  POUR_LA_PROCHAINE_FOIS,
  lanceDoffice,
  rangerEnDeuxTemps,
  tempsDe,
} from './tempsOutils';

describe('le rangement des outils en deux temps', () => {
  it('chaque outil de OUTILS est rangé (un outil de plus, non rangé, fait échouer ce test)', () => {
    const nonRanges = OUTILS.filter((o) => !OUTILS_RANGES.includes(o.id)).map((o) => o.id);
    expect(nonRanges).toEqual([]);
    // Et la table ne cite aucun identifiant qui n'est plus un outil.
    const connus = new Set(OUTILS.map((o) => o.id));
    expect(OUTILS_RANGES.filter((id) => !connus.has(id))).toEqual([]);
  });

  it('chaque outil est dans un seul des trois groupes', () => {
    expect(new Set(OUTILS_RANGES).size).toBe(OUTILS_RANGES.length);
    expect(OUTILS_RANGES).toHaveLength(OUTILS.length);
  });

  it('onze « Maintenant » (« Mes raisons » compris, P17) et six « Pour la prochaine fois »', () => {
    const { maintenant, prochaineFois } = rangerEnDeuxTemps(OUTILS);
    expect(maintenant).toHaveLength(11);
    expect(tempsDe('outil-mes-raisons')).toBe('maintenant');
    expect(prochaineFois).toHaveLength(6);
    expect(maintenant.length + prochaineFois.length).toBe(OUTILS.length);
    for (const o of maintenant) expect(tempsDe(o.id), o.id).toBe('maintenant');
    for (const o of prochaineFois) expect(tempsDe(o.id), o.id).toBe('prochaine-fois');
  });

  it('le rangement est celui de la réponse (a) de Thibault, par identifiant ; « Mes raisons » lancée d\'office (P17, planche 2)', () => {
    expect(LANCES_D_OFFICE).toEqual([
      'outil-respiration',
      'outil-mes-raisons',
      'outil-vague-4d',
      'outil-bouger',
      'outil-surfer',
      'outil-mains-bouche',
      'outil-regarder',
      'outil-jouer',
    ]);
    expect([...MAINTENANT_SANS_LANCEMENT].sort()).toEqual(['outil-anti-ennui', 'outil-refus', 'outil-substituts']);
    expect([...POUR_LA_PROCHAINE_FOIS].sort()).toEqual(
      ['outil-si-alors', 'outil-place-nette', 'outil-routine', 'outil-journal', 'outil-recompense', 'outil-faux-pas'].sort(),
    );
  });

  it('huit outils sont lancés d\'office, les trois autres de « Maintenant » et les six de la prochaine fois, non', () => {
    const lances = OUTILS.filter((o) => lanceDoffice(o.id)).map((o) => o.id);
    expect(lances).toHaveLength(8);
    expect([...lances].sort()).toEqual([...LANCES_D_OFFICE].sort());
    for (const id of [...MAINTENANT_SANS_LANCEMENT, ...POUR_LA_PROCHAINE_FOIS]) expect(lanceDoffice(id), id).toBe(false);
    // Tout outil lancé d'office est « Maintenant ».
    for (const id of LANCES_D_OFFICE) expect(tempsDe(id), id).toBe('maintenant');
  });

  it('un identifiant inconnu va dans « Pour la prochaine fois » et n\'est jamais lancé d\'office', () => {
    expect(tempsDe('outil-d-une-version-future')).toBe('prochaine-fois');
    expect(lanceDoffice('outil-d-une-version-future')).toBe(false);
    expect(tempsDe('')).toBe('prochaine-fois');
    expect(lanceDoffice('')).toBe(false);
    const { maintenant, prochaineFois } = rangerEnDeuxTemps([{ id: 'outil-d-une-version-future' }, { id: 'outil-respiration' }]);
    expect(maintenant.map((o) => o.id)).toEqual(['outil-respiration']);
    expect(prochaineFois.map((o) => o.id)).toEqual(['outil-d-une-version-future']);
  });

  it('chaque temps garde l\'ordre reçu', () => {
    const recu = [...OUTILS].reverse();
    const { maintenant, prochaineFois } = rangerEnDeuxTemps(recu);
    expect(maintenant.map((o) => o.id)).toEqual(recu.filter((o) => tempsDe(o.id) === 'maintenant').map((o) => o.id));
    expect(prochaineFois.map((o) => o.id)).toEqual(recu.filter((o) => tempsDe(o.id) === 'prochaine-fois').map((o) => o.id));
    expect(rangerEnDeuxTemps([])).toEqual({ maintenant: [], prochaineFois: [] });
  });
});
