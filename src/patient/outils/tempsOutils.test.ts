/**
 * Le rangement des dix-huit outils en deux temps (P16/S5, T1 ; « Mes raisons » ajouté par P17/S7,
 * « Mes pensées-pièges » par P19/S2). Le
 * test parcourt `OUTILS` — jamais une liste recopiée — pour qu'un outil ajouté sans être rangé le fasse
 * échouer.
 */
import { describe, expect, it } from 'vitest';
import { OUTILS, selectionnerOutilsPertinents } from '../../content/tabac/outils';
import { SITUATIONS } from '../../content/tabac/situations';
import { PHRASES } from '../situations/phrases';
import {
  AJOUTS_PAR_SITUATION,
  LANCES_D_OFFICE,
  MAINTENANT_SANS_LANCEMENT,
  MOMENTS_HABITUDE,
  OUTILS_RANGES,
  POUR_LA_PROCHAINE_FOIS,
  ROUTINE,
  lanceDoffice,
  presentationDans,
  rangerEnDeuxTemps,
  rangerPourSituations,
  tempsDans,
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

  // P19/S2 : « Mes pensées-pièges » fait passer « Pour la prochaine fois » de sept à huit.
  it('dix « Maintenant » (« Mes raisons » compris, P17) et huit « Pour la prochaine fois » (« Occuper les mains » y passe, P18/S3 ; « Mes pensées-pièges » y entre, P19/S2)', () => {
    const { maintenant, prochaineFois } = rangerEnDeuxTemps(OUTILS);
    expect(maintenant).toHaveLength(10);
    expect(tempsDe('outil-mes-raisons')).toBe('maintenant');
    expect(prochaineFois).toHaveLength(8);
    expect(tempsDe('outil-pensees-pieges')).toBe('prochaine-fois');
    expect(tempsDe('outil-mains-bouche')).toBe('prochaine-fois');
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
      'outil-regarder',
      'outil-jouer',
    ]);
    expect([...MAINTENANT_SANS_LANCEMENT].sort()).toEqual(['outil-anti-ennui', 'outil-refus', 'outil-substituts']);
    expect([...POUR_LA_PROCHAINE_FOIS].sort()).toEqual(
      [
        'outil-si-alors',
        'outil-pensees-pieges',
        'outil-place-nette',
        'outil-routine',
        'outil-mains-bouche',
        'outil-journal',
        'outil-recompense',
        'outil-faux-pas',
      ].sort(),
    );
    // « Mes pensées-pièges » se fait à froid : jamais lancé d'office (P19/S2).
    expect(lanceDoffice('outil-pensees-pieges')).toBe(false);
  });

  it('sept outils sont lancés d\'office, les trois autres de « Maintenant » et les huit de la prochaine fois, non', () => {
    const lances = OUTILS.filter((o) => lanceDoffice(o.id)).map((o) => o.id);
    expect(lances).toHaveLength(7);
    expect(lanceDoffice('outil-mains-bouche')).toBe(false);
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

/**
 * Le rangement selon d'où l'on vient (P18/S3, T2 ; planche 8). Les tests parcourent `SITUATIONS` en
 * entier, et chaque phrase entière, pour qu'une situation de plus soit vérifiée sans qu'on y pense.
 */
describe('le rangement d\'une ou plusieurs situations (P18/S3)', () => {
  const sit = (id: string) => SITUATIONS.find((s) => s.id === id)!;
  const ranger = (ids: readonly string[]) => rangerPourSituations(OUTILS, ids.map(sit));
  const idsDe = (l: readonly { id: string }[]) => l.map((o) => o.id);
  const ensembles = [...SITUATIONS.map((s) => [s.id]), ...PHRASES.map((p) => p.situations)];

  it('pour le café, « Casser la routine » est le premier de « Maintenant », présenté « Changer un détail, maintenant »', () => {
    const { maintenant, prochaineFois } = ranger(['cafe']);
    expect(maintenant[0].id).toBe(ROUTINE);
    expect(idsDe(prochaineFois)).not.toContain(ROUTINE);
    expect(presentationDans(ROUTINE, ['cafe'])).toBe('Changer un détail, maintenant');
  });

  it('chaque moment d\'habitude, et la phrase qui les réunit : « Casser la routine » en tête de « Maintenant »', () => {
    expect([...MOMENTS_HABITUDE]).toEqual(['cafe', 'repas', 'pause', 'voiture', 'telephone']);
    const habitude = PHRASES.find((p) => p.id === 'habitude')!;
    for (const ids of [...MOMENTS_HABITUDE.map((id) => [id]), habitude.situations]) {
      const { maintenant } = ranger(ids);
      expect(maintenant[0].id, ids.join('+')).toBe(ROUTINE);
      expect(tempsDans(ROUTINE, ids), ids.join('+')).toBe('maintenant');
    }
  });

  it('hors des moments d\'habitude, « Casser la routine » garde « Pour la prochaine fois » et aucune ligne de présentation', () => {
    expect(tempsDans(ROUTINE, [])).toBe('prochaine-fois');
    for (const s of SITUATIONS.filter((x) => !MOMENTS_HABITUDE.includes(x.id))) {
      expect(tempsDans(ROUTINE, [s.id]), s.id).toBe('prochaine-fois');
      expect(presentationDans(ROUTINE, [s.id]), s.id).toBeNull();
      expect(idsDe(ranger([s.id]).maintenant), s.id).not.toContain(ROUTINE);
    }
    // Seul « Casser la routine » se présente autrement.
    for (const o of OUTILS.filter((x) => x.id !== ROUTINE)) expect(presentationDans(o.id, ['cafe']), o.id).toBeNull();
  });

  it('pour le manque et l\'envie irrépressible, « Respirer » est présent, en tête de « Maintenant » — un ajout de l\'app', () => {
    for (const id of ['manque', 'craving']) {
      expect(AJOUTS_PAR_SITUATION[id], id).toContain('outil-respiration');
      const { maintenant } = ranger([id]);
      expect(maintenant[0].id, id).toBe('outil-respiration');
    }
    // `outils.ts` n'est pas touché : la consultation ne relie pas Respirer au manque.
    const respirer = OUTILS.find((o) => o.id === 'outil-respiration')!;
    expect(respirer.situations).not.toContain('manque');
    expect(respirer.situations).not.toContain('craving');
    expect(Object.keys(AJOUTS_PAR_SITUATION).sort()).toEqual(['craving', 'manque']);
  });

  it('« Occuper les mains et la bouche » est en « Pour la prochaine fois », partout où il est retenu', () => {
    let vu = 0;
    for (const ids of ensembles) {
      const { maintenant, prochaineFois } = ranger(ids);
      expect(idsDe(maintenant), ids.join('+')).not.toContain('outil-mains-bouche');
      if (idsDe(prochaineFois).includes('outil-mains-bouche')) vu += 1;
    }
    expect(vu).toBeGreaterThan(0);
  });

  it('l\'outil propre à la situation passe en tête de « Maintenant », les 4D juste dessous', () => {
    for (const ids of ensembles) {
      const { maintenant } = ranger(ids);
      const propres = maintenant.filter(
        (o) => !o.transverse && (o.situations.some((s) => ids.includes(s)) || ids.some((s) => AJOUTS_PAR_SITUATION[s]?.includes(o.id))),
      );
      if (propres.length === 0) continue;
      expect(propres.map((o) => o.id), ids.join('+')).toContain(maintenant[0].id);
      if (idsDe(maintenant).includes('outil-vague-4d')) expect(maintenant[1].id, ids.join('+')).toBe('outil-vague-4d');
    }
    // Le stress : plus les 4D en tête.
    expect(ranger(['stress']).maintenant[0].id).not.toBe('outil-vague-4d');
  });

  it('chaque outil une fois ; les mêmes outils que la consultation, plus les ajouts — le reste dans l\'ordre calculé', () => {
    for (const ids of ensembles) {
      const { maintenant, prochaineFois } = ranger(ids);
      const tous = [...idsDe(maintenant), ...idsDe(prochaineFois)];
      expect(new Set(tous).size, ids.join('+')).toBe(tous.length);
      const consultation = idsDe(selectionnerOutilsPertinents(OUTILS, ids.map(sit)));
      const ajouts = ids.flatMap((s) => AJOUTS_PAR_SITUATION[s] ?? []);
      expect([...tous].sort(), ids.join('+')).toEqual([...new Set([...consultation, ...ajouts])].sort());
      // « Pour la prochaine fois » garde l'ordre calculé.
      const ordre = (l: string[]) => [...l].sort((a, b) => consultation.indexOf(a) - consultation.indexOf(b));
      const pf = idsDe(prochaineFois).filter((id) => consultation.includes(id));
      expect(pf, ids.join('+')).toEqual(ordre(pf));
      // Les objets rendus sont ceux de `OUTILS` (aucune copie augmentée ne fuit vers l'écran).
      for (const o of [...maintenant, ...prochaineFois]) expect(OUTILS, o.id).toContain(o);
    }
  });
});
