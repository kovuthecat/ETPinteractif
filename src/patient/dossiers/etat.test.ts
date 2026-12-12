import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import { DOSSIERS } from '../../content/tabac/dossiers';
import { debutQuiz, repondre, suivant } from './quiz';
import {
  CLE_DOSSIERS,
  ecrireDossiers,
  estLu,
  etatDossiersVide,
  idsDossiersConnus,
  lireDossiers,
  marquerLu,
  normaliserDossiers,
} from './etat';

/** Faux `localStorage` minimal (même forme que dans `monCompagnon/etat.test.ts`) ; `plein` fait lever `setItem`. */
class FakeStorage {
  store = new Map<string, string>();
  plein = false;
  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  setItem(key: string, value: string): void {
    if (this.plein) throw new Error('QuotaExceededError');
    this.store.set(key, value);
  }
  removeItem(key: string): void {
    this.store.delete(key);
  }
  get length(): number {
    return this.store.size;
  }
  key(i: number): string | null {
    return [...this.store.keys()][i] ?? null;
  }
}

const g = globalThis as unknown as { localStorage?: unknown };
const original = g.localStorage;
let fake: FakeStorage;

beforeEach(() => {
  fake = new FakeStorage();
  g.localStorage = fake;
});

afterEach(() => {
  if (original === undefined) delete g.localStorage;
  else g.localStorage = original;
});

/** Les dossiers « connus » des tests : le registre est vide à la fin de S10. */
const IDS = ['d1', 'd2', 'd3', 'd4'] as const;

describe('la clé', () => {
  it('est sous le préfixe etp. (donc sauvegardée et effacée avec le reste)', () => {
    expect(CLE_DOSSIERS).toBe('etp.patient.dossiers');
  });

  it('le registre étant vide à la fin de S10, aucun identifiant n’est encore connu', () => {
    expect(idsDossiersConnus()).toEqual(DOSSIERS.map((d) => d.id));
  });
});

describe('normalisation', () => {
  it('forme inattendue → état vide', () => {
    for (const brut of [null, undefined, 42, 'abc', true, [], [1, 2], {}, { lus: null }, { lus: [] }, { lus: 'x' }]) {
      expect(normaliserDossiers(brut, IDS)).toEqual(etatDossiersVide());
    }
  });

  it('identifiant inconnu, date invalide ou valeur non textuelle : ignorés un à un, sans emporter les autres', () => {
    const e = normaliserDossiers(
      {
        lus: {
          d1: '2026-12-12',
          d2: '2026-02-31', // n'existe pas au calendrier
          d3: 20261212,
          d4: '12/12/2026',
          inconnu: '2026-12-12',
          toString: '2026-12-12',
        },
        reponses: { d1: 'a' }, // jamais lu ni gardé
      },
      IDS,
    );
    expect(e).toEqual({ lus: { d1: '2026-12-12' } });
  });

  it('un identifiant hérité de Object.prototype n’est pas un dossier lu', () => {
    expect(normaliserDossiers({ lus: {} }, ['toString'])).toEqual(etatDossiersVide());
    expect(estLu(etatDossiersVide(), 'toString')).toBe(false);
    expect(estLu(etatDossiersVide(), 'constructor')).toBe(false);
  });

  it('un état valide traverse la normalisation à l’identique', () => {
    const e = { lus: { d2: '2026-12-01', d4: '2026-12-12' } };
    expect(normaliserDossiers(e, IDS)).toEqual(e);
  });

  it('chaîne JSON invalide sur le disque → état vide, sans exception', () => {
    fake.store.set(CLE_DOSSIERS, '{pas du json');
    expect(lireDossiers(IDS)).toEqual(etatDossiersVide());
    fake.store.set(CLE_DOSSIERS, 'null');
    expect(lireDossiers(IDS)).toEqual(etatDossiersVide());
  });

  it('clé absente → aucun dossier lu (pas de migration à écrire)', () => {
    expect(fake.store.has(CLE_DOSSIERS)).toBe(false);
    expect(lireDossiers(IDS)).toEqual(etatDossiersVide());
  });
});

describe('marquerLu : une fois par dossier, jamais « non lu »', () => {
  it('marque le dossier au jour donné, sans toucher l’état reçu', () => {
    const avant = etatDossiersVide();
    const apres = marquerLu(avant, 'd2', '2026-12-12', IDS);
    expect(apres).toEqual({ lus: { d2: '2026-12-12' } });
    expect(avant).toEqual(etatDossiersVide());
    expect(estLu(apres, 'd2')).toBe(true);
    expect(estLu(apres, 'd1')).toBe(false);
  });

  it('le relire ne change ni la date ni l’état (même référence)', () => {
    const lu = marquerLu(etatDossiersVide(), 'd2', '2026-12-12', IDS);
    expect(marquerLu(lu, 'd2', '2027-01-05', IDS)).toBe(lu);
    expect(lu.lus.d2).toBe('2026-12-12');
  });

  it('plusieurs dossiers se marquent chacun à leur jour', () => {
    let e = marquerLu(etatDossiersVide(), 'd1', '2026-12-10', IDS);
    e = marquerLu(e, 'd3', '2026-12-12', IDS);
    expect(e).toEqual({ lus: { d1: '2026-12-10', d3: '2026-12-12' } });
  });

  it('dossier inconnu ou jour invalide : sans effet', () => {
    const e = etatDossiersVide();
    expect(marquerLu(e, 'inconnu', '2026-12-12', IDS)).toBe(e);
    expect(marquerLu(e, 'd1', 'hier', IDS)).toBe(e);
    expect(marquerLu(e, 'd1', '2026-13-01', IDS)).toBe(e);
  });

  it('avec le registre vide de S10, rien ne peut être marqué par défaut', () => {
    const e = etatDossiersVide();
    expect(marquerLu(e, 'd1', '2026-12-12')).toBe(e);
  });
});

describe('écriture, lecture, repli', () => {
  it('écrire puis relire rend le même état', () => {
    const e = marquerLu(marquerLu(etatDossiersVide(), 'd1', '2026-12-10', IDS), 'd4', '2026-12-12', IDS);
    expect(ecrireDossiers(e)).toEqual({ ok: true });
    expect(JSON.parse(fake.store.get(CLE_DOSSIERS)!)).toEqual({ lus: { d1: '2026-12-10', d4: '2026-12-12' } });
    expect(lireDossiers(IDS)).toEqual(e);
  });

  it('stockage qui lève → { ok: false }, rien n’est changé sur le disque', () => {
    const e1 = marquerLu(etatDossiersVide(), 'd1', '2026-12-10', IDS);
    expect(ecrireDossiers(e1)).toEqual({ ok: true });
    fake.plein = true;
    const e2 = marquerLu(e1, 'd2', '2026-12-12', IDS);
    expect(ecrireDossiers(e2)).toEqual({ ok: false, motif: 'stockage' });
    expect(lireDossiers(IDS)).toEqual(e1);
  });

  it('stockage absent → { ok: false } sans exception, et lecture → état vide', () => {
    delete g.localStorage;
    const e = marquerLu(etatDossiersVide(), 'd1', '2026-12-10', IDS);
    expect(ecrireDossiers(e)).toEqual({ ok: false, motif: 'stockage' });
    expect(lireDossiers(IDS)).toEqual(etatDossiersVide());
  });
});

describe('aucune réponse de quiz n’est gardée', () => {
  it('jouer un quiz entier, mauvais choix compris, n’écrit ni ne modifie aucune clé etp.*', () => {
    // Un état préexistant : il doit rester identique, octet pour octet.
    ecrireDossiers(marquerLu(etatDossiersVide(), 'd1', '2026-12-10', IDS));
    fake.store.set('etp.patient.autre', '{"x":1}');
    const avant = new Map(fake.store);
    let ecritures = 0;
    const setItem = fake.setItem.bind(fake);
    fake.setItem = (k: string, v: string) => {
      ecritures++;
      setItem(k, v);
    };

    const quiz = [
      {
        id: 'q1',
        enonce: 'Question ?',
        choix: [
          { id: 'a', texte: 'A', juste: false, retour: 'Pas tout à fait : A.' },
          { id: 'b', texte: 'B', juste: true, retour: 'Oui : B.' },
        ],
      },
      {
        id: 'q2',
        enonce: 'Autre ?',
        choix: [
          { id: 'a', texte: 'A', juste: true, retour: 'Oui : A.' },
          { id: 'b', texte: 'B', juste: false, retour: 'Pas tout à fait : B.' },
        ],
      },
    ];
    let e = debutQuiz();
    for (const touche of ['a', 'b', '>', 'b', 'a', '>']) {
      e = touche === '>' ? suivant(quiz, e) : repondre(quiz, e, touche);
    }
    expect(ecritures).toBe(0);
    expect(new Map(fake.store)).toEqual(avant);
  });
});

describe('le quiz et la lecture n’ont aucune porte vers le disque', () => {
  const SOURCES = import.meta.glob<string>(['./quiz.ts', './lecture.ts'], {
    query: '?raw',
    import: 'default',
    eager: true,
  });

  it('ni quiz.ts ni lecture.ts n’importent le stockage ni ne touchent localStorage', () => {
    const fichiers = Object.keys(SOURCES);
    expect(fichiers.sort()).toEqual(['./lecture.ts', './quiz.ts']);
    for (const [fichier, source] of Object.entries(SOURCES)) {
      expect(source, fichier).not.toMatch(/localStorage|lib\/storage|\bwriteJSON\b|\becrireBrut\b|from '\.\/etat'/);
    }
  });
});

describe('sauvegarde, restauration, effacement', () => {
  it('le vrai exporterDonnees() emporte la clé ; effacerDonneesPatient() la supprime ; importerDonnees() la restaure', () => {
    const e = marquerLu(marquerLu(etatDossiersVide(), 'd1', '2026-12-10', IDS), 'd3', '2026-12-12', IDS);
    expect(ecrireDossiers(e)).toEqual({ ok: true });
    expect(fake.store.has(CLE_DOSSIERS)).toBe(true);

    const sauvegarde = JSON.parse(JSON.stringify(exporterDonnees()));
    expect(Object.keys(sauvegarde.donnees)).toContain(CLE_DOSSIERS);

    effacerDonneesPatient();
    expect(fake.store.has(CLE_DOSSIERS)).toBe(false);
    expect(lireDossiers(IDS)).toEqual(etatDossiersVide());

    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lireDossiers(IDS)).toEqual(e);
  });
});
