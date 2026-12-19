import { describe, expect, it } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import { EXERCICE_PAR_DEFAUT, OUTIL_PENSEES_PIEGES, autresExercices, avecMesReponses, choisirExercice } from './exerciceEnvie';
import { LANCES_D_OFFICE, lanceDoffice } from './tempsOutils';

const RESPIRER = 'outil-respiration';
const VAGUE = 'outil-vague-4d';
const BOUGER = 'outil-bouger';
const JOURNAL = 'outil-journal'; // un outil où l'on écrit
const SI_ALORS = 'outil-si-alors'; // un outil où l'on écrit
const MAINS_BOUCHE = 'outil-mains-bouche'; // une liste à préparer (P18/S3 : « Pour la prochaine fois »)

describe('choisirExercice — ce que lance « Envie » (P16/S7, T1)', () => {
  it('aucun favori : Respirer', () => {
    expect(EXERCICE_PAR_DEFAUT).toBe(RESPIRER);
    expect(choisirExercice([], OUTILS)).toBe(RESPIRER);
  });

  it('un favori lancé d\'office : lui', () => {
    expect(choisirExercice([VAGUE], OUTILS)).toBe(VAGUE);
  });

  it('premier favori « où l\'on écrit », second lancé d\'office : le second', () => {
    expect(lanceDoffice(JOURNAL)).toBe(false);
    expect(choisirExercice([JOURNAL, BOUGER], OUTILS)).toBe(BOUGER);
  });

  it('le plus anciennement marqué passe en premier', () => {
    expect(choisirExercice([BOUGER, VAGUE], OUTILS)).toBe(BOUGER);
    expect(choisirExercice([VAGUE, BOUGER], OUTILS)).toBe(VAGUE);
  });

  it('favoris tous non lancés d\'office : Respirer', () => {
    expect(choisirExercice([JOURNAL, SI_ALORS, 'outil-refus'], OUTILS)).toBe(RESPIRER);
  });

  it('un favori inconnu de l\'app est ignoré, même s\'il porte un identifiant lancé d\'office', () => {
    expect(choisirExercice(['outil-disparu', BOUGER], OUTILS)).toBe(BOUGER);
    const sansVague = OUTILS.filter((o) => o.id !== VAGUE);
    expect(choisirExercice([VAGUE], sansVague)).toBe(RESPIRER);
    expect(choisirExercice([VAGUE, BOUGER], sansVague)).toBe(BOUGER);
  });

  it('« Occuper les mains et la bouche » en favori n\'est plus lancé (P18/S3) : Respirer, ou le favori suivant', () => {
    expect(lanceDoffice(MAINS_BOUCHE)).toBe(false);
    expect(choisirExercice([MAINS_BOUCHE], OUTILS)).toBe(RESPIRER);
    expect(choisirExercice([MAINS_BOUCHE, BOUGER], OUTILS)).toBe(BOUGER);
  });

  it('les sept lancés d\'office (« Mes raisons » compris, P17/S7) sont tous choisis à leur tour, chacun seul en favori', () => {
    expect(LANCES_D_OFFICE).toHaveLength(7);
    for (const id of LANCES_D_OFFICE) {
      expect(OUTILS.some((o) => o.id === id), id).toBe(true);
      expect(choisirExercice([id], OUTILS), id).toBe(id);
      expect(choisirExercice([JOURNAL, id], OUTILS), id).toBe(id);
    }
  });
});

describe('autresExercices — « Autre chose ? » (P16/S7, T1)', () => {
  const ids = (outils: readonly { id: string }[]) => outils.map((o) => o.id);

  it('sans favori : les six autres lancés d\'office, dans leur ordre, sans celui en cours (« Mes raisons » en tête)', () => {
    expect(autresExercices(RESPIRER, [], OUTILS)[0].id).toBe('outil-mes-raisons');
    expect(ids(autresExercices(RESPIRER, [], OUTILS))).toEqual(LANCES_D_OFFICE.filter((id) => id !== RESPIRER));
    expect(autresExercices(RESPIRER, [], OUTILS)).toHaveLength(6);
  });

  it('les favoris lancés d\'office en tête, dans l\'ordre de la liste ; ceux où l\'on écrit jamais', () => {
    const autres = ids(autresExercices(RESPIRER, [JOURNAL, 'outil-jouer', BOUGER], OUTILS));
    expect(autres.slice(0, 2)).toEqual(['outil-jouer', BOUGER]);
    expect(autres).not.toContain(JOURNAL);
    expect(autres).not.toContain(RESPIRER);
    expect(new Set(autres).size).toBe(autres.length);
    expect(autres).toHaveLength(6);
  });

  it('« Occuper les mains et la bouche » n\'est jamais proposé dans « Autre chose ? », même en favori (P18/S3)', () => {
    for (const courant of [RESPIRER, VAGUE, BOUGER]) {
      expect(ids(autresExercices(courant, [MAINS_BOUCHE], OUTILS)), courant).not.toContain(MAINS_BOUCHE);
      expect(ids(autresExercices(courant, [], OUTILS)), courant).not.toContain(MAINS_BOUCHE);
    }
  });

  it('un favori en cours n\'est pas reproposé ; Respirer revient parmi les autres', () => {
    const autres = ids(autresExercices(VAGUE, [VAGUE], OUTILS));
    expect(autres).not.toContain(VAGUE);
    expect(autres[0]).toBe(RESPIRER);
  });

  it('un outil que l\'app ne connaît pas n\'est pas proposé', () => {
    const sansJouer = OUTILS.filter((o) => o.id !== 'outil-jouer');
    expect(ids(autresExercices(RESPIRER, ['outil-jouer'], sansJouer))).not.toContain('outil-jouer');
  });
});

// P19/S2 · T2 — « Mes réponses » : une pastille posée sur la liste de base, qui, elle, ne bouge pas.
describe('avecMesReponses — « Mes réponses » dans « Autre chose ? » (P19/S2, T2)', () => {
  const ids = (outils: readonly { id: string }[]) => outils.map((o) => o.id);

  it('la liste de base ne connaît pas « Mes pensées-pièges » : jamais lancé d\'office, jamais proposé, même en favori', () => {
    expect(lanceDoffice(OUTIL_PENSEES_PIEGES)).toBe(false);
    expect(LANCES_D_OFFICE).not.toContain(OUTIL_PENSEES_PIEGES);
    expect(choisirExercice([OUTIL_PENSEES_PIEGES], OUTILS)).toBe(RESPIRER);
    for (const courant of [RESPIRER, VAGUE, 'outil-mes-raisons']) {
      expect(ids(autresExercices(courant, [OUTIL_PENSEES_PIEGES], OUTILS)), courant).not.toContain(OUTIL_PENSEES_PIEGES);
    }
  });

  it('sans réponse gardée : la liste reçue, telle quelle (même ordre, même nombre)', () => {
    const base = autresExercices(RESPIRER, [], OUTILS);
    expect(avecMesReponses(base, RESPIRER, false)).toEqual(base.map((o) => o));
    expect(avecMesReponses(base, RESPIRER, false)).toHaveLength(6);
  });

  it('avec une réponse : « Mes réponses » juste après « Mes raisons », sous son propre libellé', () => {
    const base = autresExercices(RESPIRER, ['outil-jouer'], OUTILS);
    const liste = avecMesReponses(base, RESPIRER, true);
    expect(liste).toHaveLength(base.length + 1);
    const rangRaisons = liste.findIndex((o) => o.id === 'outil-mes-raisons');
    expect(liste[rangRaisons + 1]).toEqual({ id: OUTIL_PENSEES_PIEGES, titre: 'Mes réponses' });
    // Le reste garde son ordre.
    expect(ids(liste.filter((o) => o.id !== OUTIL_PENSEES_PIEGES))).toEqual(ids(base));
  });

  it('« Mes raisons » en cours : « Mes réponses » vient en tête, juste après lui', () => {
    const base = autresExercices('outil-mes-raisons', [], OUTILS);
    expect(ids(base)).not.toContain('outil-mes-raisons');
    expect(avecMesReponses(base, 'outil-mes-raisons', true)[0].id).toBe(OUTIL_PENSEES_PIEGES);
  });

  it('absente quand « Mes pensées-pièges » est l\'outil ouvert', () => {
    const base = autresExercices(OUTIL_PENSEES_PIEGES, [], OUTILS);
    expect(ids(avecMesReponses(base, OUTIL_PENSEES_PIEGES, true))).not.toContain(OUTIL_PENSEES_PIEGES);
  });

  it('ne modifie pas la liste reçue', () => {
    const base = autresExercices(RESPIRER, [], OUTILS);
    const copie = ids(base);
    avecMesReponses(base, RESPIRER, true);
    expect(ids(base)).toEqual(copie);
  });
});
