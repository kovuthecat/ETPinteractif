import { describe, expect, it } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import { EXERCICE_PAR_DEFAUT, autresExercices, choisirExercice } from './exerciceEnvie';
import { LANCES_D_OFFICE, lanceDoffice } from './tempsOutils';

const RESPIRER = 'outil-respiration';
const VAGUE = 'outil-vague-4d';
const BOUGER = 'outil-bouger';
const JOURNAL = 'outil-journal'; // un outil où l'on écrit
const SI_ALORS = 'outil-si-alors'; // un outil où l'on écrit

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

  it('les huit lancés d\'office (« Mes raisons » compris, P17/S7) sont tous choisis à leur tour, chacun seul en favori', () => {
    expect(LANCES_D_OFFICE).toHaveLength(8);
    for (const id of LANCES_D_OFFICE) {
      expect(OUTILS.some((o) => o.id === id), id).toBe(true);
      expect(choisirExercice([id], OUTILS), id).toBe(id);
      expect(choisirExercice([JOURNAL, id], OUTILS), id).toBe(id);
    }
  });
});

describe('autresExercices — « Autre chose ? » (P16/S7, T1)', () => {
  const ids = (outils: readonly { id: string }[]) => outils.map((o) => o.id);

  it('sans favori : les sept autres lancés d\'office, dans leur ordre, sans celui en cours (« Mes raisons » en tête)', () => {
    expect(autresExercices(RESPIRER, [], OUTILS)[0].id).toBe('outil-mes-raisons');
    expect(ids(autresExercices(RESPIRER, [], OUTILS))).toEqual(LANCES_D_OFFICE.filter((id) => id !== RESPIRER));
  });

  it('les favoris lancés d\'office en tête, dans l\'ordre de la liste ; ceux où l\'on écrit jamais', () => {
    const autres = ids(autresExercices(RESPIRER, [JOURNAL, 'outil-jouer', BOUGER], OUTILS));
    expect(autres.slice(0, 2)).toEqual(['outil-jouer', BOUGER]);
    expect(autres).not.toContain(JOURNAL);
    expect(autres).not.toContain(RESPIRER);
    expect(new Set(autres).size).toBe(autres.length);
    expect(autres).toHaveLength(7);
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
