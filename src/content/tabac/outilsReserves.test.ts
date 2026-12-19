/**
 * Outils réservés à l'app patient (P13/S3) : `outilsDeConsultation` rend la liste sans les outils
 * marqués `reserveApp`. Que les consommateurs de la consultation l'appellent vraiment est prouvé
 * ailleurs (`exclusionConsultation.test.tsx`, côté boîte à outils et livret).
 */
import { describe, expect, it } from 'vitest';
import { controlerTextes } from './controleTextes';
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
  // P19/S2 : « Mes pensées-pièges » s'ajoute ; dans l'ordre de OUTILS, il vient en premier (rangé juste
  // après « Mes plans “SI… ALORS…” », bien avant les trois autres, rangés en fin de catalogue).
  it('OUTILS contient exactement quatre outils réservés à l\'app : « Mes pensées-pièges » (P19/S2), « Jouer » (P13/S6), « Regarder » (P15/S8) et « Mes raisons » (P17/S7)', () => {
    const reserves = ['outil-pensees-pieges', 'outil-jouer', 'outil-regarder', 'outil-mes-raisons'];
    expect(OUTILS.filter((o) => o.reserveApp).map((o) => o.id)).toEqual(reserves);
    // La consultation lit tous les autres, dans leur ordre ; la fiche imprimée part de cette liste.
    expect(outilsDeConsultation(OUTILS).map((o) => o.id)).toEqual(
      OUTILS.map((o) => o.id).filter((id) => !reserves.includes(id)),
    );
  });

  it.each(['outil-pensees-pieges', 'outil-jouer', 'outil-regarder', 'outil-mes-raisons'])(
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

  describe('« Mes pensées-pièges » (P19/S2)', () => {
    const pensees = OUTILS.find((o) => o.id === 'outil-pensees-pieges')!;

    it('juste après « Mes plans “SI… ALORS…” » dans OUTILS : l\'écran « Pour la prochaine fois » suit cet ordre', () => {
      const ids = OUTILS.map((o) => o.id);
      expect(ids.indexOf('outil-pensees-pieges')).toBe(ids.indexOf('outil-si-alors') + 1);
    });

    it('transverse, sans situation, ni `interactif`, avec les piliers de son voisin « SI… ALORS… »', () => {
      const siAlors = OUTILS.find((o) => o.id === 'outil-si-alors')!;
      expect(pensees.reserveApp).toBe(true);
      expect(pensees.transverse).toBe(true);
      expect(pensees.situations).toEqual([]);
      expect(pensees.interactif).toBeUndefined();
      expect(pensees.piliers).toEqual(siAlors.piliers);
    });

    it('titre et accroche du doc (docs/patient/pensees-pieges.md, « Titre et accroche »)', () => {
      expect(pensees.titre).toBe('Mes pensées-pièges');
      expect(pensees.accroche).toBe('Préparer à froid une réponse aux pensées qui poussent à fumer.');
    });

    it('ses textes passent `controlerTextes`, R9 et les mots bannis de l\'outil, sans aucun chiffre', () => {
      const textes = [pensees.titre, pensees.accroche, pensees.principe, pensees.proposition, pensees.consigneFiche];
      expect(controlerTextes(textes)).toEqual([]);
      const bannis = [
        /m['’]apporte/i,
        /avantages?/i,
        /inconvénients?/i,
        /\bfaux\b/i,
        /illusion/i,
        /excus/i,
        /chass(?:ez|er)/i,
        /oubli(?:ez|er)/i,
        /rechut/i,
        /[ée]chec/i,
        /\d/,
      ];
      for (const t of textes) for (const motif of bannis) expect(motif.test(t), `${motif} : ${t}`).toBe(false);
    });

    it('la consultation ne le voit pas', () => {
      expect(outilsDeConsultation(OUTILS).map((o) => o.id)).not.toContain('outil-pensees-pieges');
    });
  });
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
