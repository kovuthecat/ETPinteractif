import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DOSSIERS } from '../../content/tabac/dossiers';
import { OUTILS } from '../../content/tabac/outils';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient, listerClesDonnees } from '../lib/storage';
import { CRAINTES } from './contenu';
import {
  CLE_CRAINTES,
  CRAINTES_VIDES,
  ajouterCrainteLibre,
  basculerCrainte,
  changerLigne,
  cleLibre,
  ligneDe,
  lireCraintes,
  normaliserCraintes,
  retirerCrainteLibre,
  ecrireCraintes,
} from './craintes';

beforeEach(() => {
  const m = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
});
afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

describe('normaliserCraintes — lecture défensive', () => {
  it.each([null, undefined, 'x', 3, [], { cochees: 'stress' }, { lignes: [] }])('forme abîmée %j → vide', (brut) => {
    expect(normaliserCraintes(brut)).toEqual(CRAINTES_VIDES);
  });

  it('garde les champs valides et écarte les autres', () => {
    expect(
      normaliserCraintes({
        cochees: ['stress', 4, '  ', 'stress', 'poids'],
        libres: ['  Mes mains  ', 7, ''],
        lignes: { stress: 'Je marche', poids: 12, manque: '' },
      }),
    ).toEqual({
      cochees: ['stress', 'poids'],
      libres: ['Mes mains'],
      lignes: { stress: 'Je marche' },
    });
  });

  it('un champ abîmé n’emporte pas les autres', () => {
    expect(normaliserCraintes({ cochees: 'oups', libres: ['Mes mains'], lignes: { stress: 'Je marche' } })).toEqual({
      cochees: [],
      libres: ['Mes mains'],
      lignes: { stress: 'Je marche' },
    });
  });

  it('sans rien d’écrit, la lecture donne « vide » ; une valeur JSON invalide aussi', () => {
    expect(lireCraintes()).toEqual(CRAINTES_VIDES);
    localStorage.setItem(CLE_CRAINTES, '{pas du json');
    expect(lireCraintes()).toEqual(CRAINTES_VIDES);
  });
});

describe('cocher, décocher, recocher', () => {
  it('cocher ajoute, décocher retire', () => {
    const a = basculerCrainte(CRAINTES_VIDES, 'stress');
    const b = basculerCrainte(a, 'poids');
    expect(b.cochees).toEqual(['stress', 'poids']);
    expect(basculerCrainte(b, 'stress').cochees).toEqual(['poids']);
  });

  it('décocher GARDE la ligne, recocher la retrouve', () => {
    let c = basculerCrainte(CRAINTES_VIDES, 'stress');
    c = changerLigne(c, 'stress', 'Je sors marcher cinq minutes.');
    c = basculerCrainte(c, 'stress');
    expect(c.cochees).toEqual([]);
    expect(ligneDe(c, 'stress')).toBe('Je sors marcher cinq minutes.');
    c = basculerCrainte(c, 'stress');
    expect(c.cochees).toEqual(['stress']);
    expect(ligneDe(c, 'stress')).toBe('Je sors marcher cinq minutes.');
  });

  it('une ligne vidée est retirée ; les espaces tapés en route sont gardés', () => {
    let c = changerLigne(CRAINTES_VIDES, 'stress', ' ');
    expect(ligneDe(c, 'stress')).toBe(' ');
    c = changerLigne(c, 'stress', '');
    expect(c.lignes).toEqual({});
  });

  it('ne modifie jamais l’état reçu', () => {
    const avant = basculerCrainte(CRAINTES_VIDES, 'stress');
    const copie = JSON.parse(JSON.stringify(avant));
    basculerCrainte(avant, 'poids');
    changerLigne(avant, 'stress', 'x');
    ajouterCrainteLibre(avant, 'Mes mains');
    expect(avant).toEqual(copie);
    expect(CRAINTES_VIDES).toEqual({ cochees: [], libres: [], lignes: {} });
  });
});

describe('les craintes écrites par la personne', () => {
  it('ajoute (espaces de bord retirés), refuse le vide et le doublon', () => {
    let c = ajouterCrainteLibre(CRAINTES_VIDES, '  J’ai peur de mes mains  ');
    expect(c.libres).toEqual(['J’ai peur de mes mains']);
    expect(ajouterCrainteLibre(c, '   ')).toBe(c);
    expect(ajouterCrainteLibre(c, 'J’ai peur de mes mains')).toBe(c);
    c = ajouterCrainteLibre(c, 'Autre');
    expect(c.libres).toHaveLength(2);
  });

  it('retirer une crainte écrite retire aussi sa ligne, jamais celle d’une autre', () => {
    let c = ajouterCrainteLibre(CRAINTES_VIDES, 'Mes mains');
    c = changerLigne(c, cleLibre('Mes mains'), 'Je serre une balle.');
    c = changerLigne(c, 'stress', 'Je marche.');
    c = retirerCrainteLibre(c, 'Mes mains');
    expect(c.libres).toEqual([]);
    expect(c.lignes).toEqual({ stress: 'Je marche.' });
  });

  it('la clé d’une crainte écrite ne peut pas être celle d’une crainte de la liste', () => {
    for (const crainte of CRAINTES) expect(cleLibre(crainte.id)).not.toBe(crainte.id);
  });
});

describe('sur l’appareil : sauvegarde et effacement', () => {
  const remplies = () =>
    changerLigne(ajouterCrainteLibre(basculerCrainte(CRAINTES_VIDES, 'poids'), 'Mes mains'), 'poids', 'Je grignote une pomme.');

  it('écrit puis relit la même chose', () => {
    ecrireCraintes(remplies());
    expect(lireCraintes()).toEqual(remplies());
  });

  it('la clé part d’office dans la sauvegarde', () => {
    ecrireCraintes(remplies());
    const sauvegarde = exporterDonnees();
    expect(Object.keys(sauvegarde.donnees)).toContain(CLE_CRAINTES);
    expect(JSON.parse(sauvegarde.donnees[CLE_CRAINTES])).toEqual(remplies());
  });

  it('la restauration la remet, et remplace ce qu’il y avait', () => {
    ecrireCraintes(remplies());
    const sauvegarde = exporterDonnees();
    ecrireCraintes(CRAINTES_VIDES);
    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lireCraintes()).toEqual(remplies());
  });

  it('« Tout effacer » la supprime', () => {
    ecrireCraintes(remplies());
    expect(listerClesDonnees()).toContain(CLE_CRAINTES);
    effacerDonneesPatient();
    expect(listerClesDonnees()).not.toContain(CLE_CRAINTES);
    expect(lireCraintes()).toEqual(CRAINTES_VIDES);
  });

  it('la clé est sous le préfixe patient', () => {
    expect(CLE_CRAINTES).toBe('etp.patient.craintes');
  });
});

describe('le contenu de la liste', () => {
  it('huit craintes, dans l’ordre du doc d’autorité', () => {
    expect(CRAINTES.map((c) => c.id)).toEqual([
      'stress',
      'manque',
      'a-cran',
      'moments-a-moi',
      'poids',
      'ne-pas-y-arriver',
      'entourage',
      'me-reconnaitre',
    ]);
  });

  it('identifiants uniques, libellés et phrases non vides', () => {
    expect(new Set(CRAINTES.map((c) => c.id)).size).toBe(CRAINTES.length);
    for (const c of CRAINTES) {
      expect(c.libelle.trim(), c.id).not.toBe('');
      expect(c.sait.length, c.id).toBeGreaterThan(0);
      for (const phrase of [...c.sait, c.aide, c.invite]) expect(phrase.trim(), c.id).not.toBe('');
    }
  });

  it('chaque renvoi pointe un outil ou un dossier qui existe dans l’app', () => {
    for (const c of CRAINTES) {
      if (c.renvoi.type === 'outil') {
        const id = c.renvoi.id;
        expect(
          OUTILS.some((o) => o.id === id),
          `${c.id} → outil ${id}`,
        ).toBe(true);
      } else {
        const id = c.renvoi.id;
        expect(
          DOSSIERS.some((d) => d.id === id),
          `${c.id} → dossier ${id}`,
        ).toBe(true);
      }
    }
  });
});
