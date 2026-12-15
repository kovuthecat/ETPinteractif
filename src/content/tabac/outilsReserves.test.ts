/**
 * Outils réservés à l'app patient (P13/S3) : `outilsDeConsultation` rend la liste sans les outils
 * marqués `reserveApp`. Que les consommateurs de la consultation l'appellent vraiment est prouvé
 * ailleurs (`exclusionConsultation.test.tsx`, côté boîte à outils et livret).
 */
import { describe, expect, it } from 'vitest';
import { OUTILS, outilsDeConsultation, selectionnerOutilsPertinents, type Outil } from './outils';
import { SITUATIONS } from './situations';

function outilFactice(id: string, extra: Partial<Outil> = {}): Outil {
  return {
    id,
    titre: `Titre ${id}`,
    accroche: 'accroche',
    situations: [],
    transverse: true,
    principe: 'principe',
    proposition: 'proposition',
    preuve: 'experts',
    consigneFiche: 'consigne',
    ...extra,
  };
}

describe('outilsDeConsultation', () => {
  it('rend telle quelle, même ordre, une liste sans outil réservé', () => {
    const liste = [outilFactice('a'), outilFactice('b'), outilFactice('c')];
    expect(outilsDeConsultation(liste).map((o) => o.id)).toEqual(['a', 'b', 'c']);
  });

  it('retire les outils réservés à l\'app et garde les autres dans leur ordre', () => {
    const liste = [outilFactice('a'), outilFactice('b', { reserveApp: true }), outilFactice('c'), outilFactice('d', { reserveApp: true })];
    expect(outilsDeConsultation(liste).map((o) => o.id)).toEqual(['a', 'c']);
  });

  it('ne modifie pas la liste reçue', () => {
    const liste = [outilFactice('a'), outilFactice('b', { reserveApp: true })];
    outilsDeConsultation(liste);
    expect(liste.map((o) => o.id)).toEqual(['a', 'b']);
  });

  it('un outil `reserveApp: false` reste partagé', () => {
    expect(outilsDeConsultation([outilFactice('a', { reserveApp: false })])).toHaveLength(1);
  });
});

describe('état des données réelles', () => {
  it('OUTILS contient exactement trois outils réservés à l\'app : « Jouer » (P13/S6), « Regarder » (P15/S8) et « Mes raisons » (P17/S7)', () => {
    const reserves = ['outil-jouer', 'outil-regarder', 'outil-mes-raisons'];
    expect(OUTILS.filter((o) => o.reserveApp).map((o) => o.id)).toEqual(reserves);
    // La consultation lit tous les autres, dans leur ordre ; la fiche imprimée part de cette liste.
    expect(outilsDeConsultation(OUTILS).map((o) => o.id)).toEqual(
      OUTILS.map((o) => o.id).filter((id) => !reserves.includes(id)),
    );
  });

  it.each(['outil-jouer', 'outil-regarder', 'outil-mes-raisons'])(
    'tout outil partagé porte un niveau de preuve ; %s n\'en porte aucun (arbitrage n° 1, d)',
    (id) => {
      for (const outil of OUTILS.filter((o) => !o.reserveApp)) {
        expect(['demontree', 'experts'], outil.id).toContain(outil.preuve);
      }
      const reserve = OUTILS.find((o) => o.id === id)!;
      expect(reserve.preuve).toBeUndefined();
      expect('preuve' in reserve).toBe(false);
    },
  );

  it.each(['outil-jouer', 'outil-regarder', 'outil-mes-raisons'])(
    '%s : transverse, sans situation ni pilier, sans entrée au registre partagé',
    (id) => {
      const reserve = OUTILS.find((o) => o.id === id)!;
      expect(reserve.situations).toEqual([]);
      expect(reserve.transverse).toBe(true);
      expect(reserve.piliers).toBeUndefined();
      expect(reserve.interactif).toBeUndefined();
    },
  );
});

describe('selectionnerOutilsPertinents ne filtre pas les outils réservés', () => {
  // L'app patient appelle cette fonction : y retirer l'outil réservé le ferait disparaître de l'app.
  const liste = [outilFactice('a'), outilFactice('reserve', { reserveApp: true })];

  it('sans situation active', () => {
    expect(selectionnerOutilsPertinents(liste, []).map((o) => o.id)).toContain('reserve');
  });

  it('avec une situation active (outil transverse)', () => {
    expect(selectionnerOutilsPertinents(liste, [SITUATIONS[0]]).map((o) => o.id)).toContain('reserve');
  });
});
