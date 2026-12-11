import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { OUTILS } from '../../content/tabac/outils';
import { itemsDuTest, type Valeurs } from '../tests/banque';
import { observations } from '../tests/moteur';
import { CLE_CARNET, lireCarnet } from '../carnet/lireCarnet';
import type { CarnetEntry } from '../lib/carnetSynthese';
import { A_PROPOS, TITRE_A_PROPOS } from './aPropos';
import { FICHES, SECTIONS_PROTOCOLE } from './fiches';
import {
  CONFIANCE_BASSE_MAX,
  DELAI_PREMIERE_CIGARETTE_TOT,
  ECART_ACCUSE,
  ECART_SUITE,
  FICHE_ECART,
  MAX_PROPOSITIONS,
  REGLES_COMPAGNON,
  estEcartApresArret,
  jourDeSaisie,
  phraseApresEcartDue,
  proposer,
  toutesLesFiches,
  type EntreesCompagnon,
} from './regles';
import sourceRegles from './regles.ts?raw';
import docAjouts from '../../../docs/patient/L3-tenir-ajouts.md?raw';
import type { Objectif } from '../objectif/objectif';

// ---------------------------------------------------------------------------------------
// Aides
// ---------------------------------------------------------------------------------------

/** Faux `localStorage` minimal (même forme que dans `lireCarnet.test.ts`). */
class FakeStorage {
  store = new Map<string, string>();
  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  setItem(key: string, value: string): void {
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

/** Date de référence, passée en paramètre : le compagnon ne lit jamais l'horloge. */
const MAINTENANT = new Date(2026, 11, 9, 12, 0);

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Saisie `joursAvant` jours avant `MAINTENANT`, à l'heure `heure` (heure locale). */
function saisie(joursAvant: number, heure: number, contexte = '', ressenti = ''): CarnetEntry {
  const d = new Date(2026, 11, 9 - joursAvant, heure, 0);
  return {
    id: `${joursAvant}-${heure}-${contexte}`,
    dateHeure: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:00`,
    contexte,
    ressenti,
  };
}

/** `n` saisies à la même heure, sur des jours différents (tous dans les sept derniers jours). */
function saisies(n: number, heure: number, contexte = ''): CarnetEntry[] {
  return Array.from({ length: n }, (_, i) => saisie((i % 6) + 1, heure, `${contexte}${i}`));
}

function entrees(partiel: Partial<EntreesCompagnon> = {}): EntreesCompagnon {
  return { valeurs: {}, carnet: [], maintenant: MAINTENANT, ...partiel };
}

function idsFiches(e: EntreesCompagnon): string[] {
  return proposer(e)
    .filter((p) => p.type === 'fiche')
    .map((p) => p.id);
}

const horn = (dimension: string) => itemsDuTest('horn').filter((i) => i.dimension === dimension);

/** Réponses « toujours » (indice 0) à tous les items d'une dimension du Horn. */
function hornToujours(dimension: string): Valeurs {
  return Object.fromEntries(horn(dimension).map((i) => [i.id, 0]));
}

/** Règles violées par un texte, d'après le contrôle partagé du protocole (`controleTextes.ts`). */
function interditsDans(texte: string): string[] {
  return controlerTexte(texte).map((i) => i.regle);
}

// ---------------------------------------------------------------------------------------
// Règles, une à une
// ---------------------------------------------------------------------------------------

describe('règle carnet-matin', () => {
  it('se déclenche quand la tranche matin est la plus fournie, avec le volume minimal', () => {
    expect(idsFiches(entrees({ carnet: saisies(5, 8) }))).toEqual(['fiche-envies-matin']);
  });

  it('ne se déclenche pas sous le volume minimal', () => {
    expect(idsFiches(entrees({ carnet: saisies(4, 8) }))).toEqual([]);
  });

  it('ne compte pas les saisies de plus de sept jours', () => {
    const vieilles = Array.from({ length: 6 }, (_, i) => saisie(20 + i, 8));
    expect(idsFiches(entrees({ carnet: vieilles }))).toEqual([]);
  });

  it("ne se déclenche pas quand une autre tranche est à égalité avec le matin", () => {
    const carnet = [...saisies(3, 8), ...saisies(3, 20)];
    expect(idsFiches(entrees({ carnet }))).toEqual([]);
  });

  it("ne se déclenche pas quand la tranche midi est la plus fournie", () => {
    expect(idsFiches(entrees({ carnet: saisies(6, 12) }))).toEqual([]);
  });
});

describe('règle carnet-soir', () => {
  it("se déclenche quand l'après-midi est la tranche la plus fournie", () => {
    expect(idsFiches(entrees({ carnet: saisies(5, 15) }))).toEqual(['fiche-envies-soir']);
  });

  it('se déclenche quand le soir est la tranche la plus fournie', () => {
    expect(idsFiches(entrees({ carnet: saisies(5, 21) }))).toEqual(['fiche-envies-soir']);
  });

  it('se déclenche à égalité entre après-midi et soir', () => {
    const carnet = [...saisies(3, 15), ...saisies(3, 21)];
    expect(idsFiches(entrees({ carnet }))).toEqual(['fiche-envies-soir']);
  });

  it('ne se déclenche pas quand le matin est en tête, ni sous le volume minimal', () => {
    expect(idsFiches(entrees({ carnet: saisies(6, 8) }))).not.toContain('fiche-envies-soir');
    expect(idsFiches(entrees({ carnet: saisies(4, 21) }))).toEqual([]);
  });
});

describe('règle premiere-cigarette-tot', () => {
  it('se déclenche pour une première cigarette dans les 30 minutes', () => {
    expect(DELAI_PREMIERE_CIGARETTE_TOT).toBe(30);
    expect(idsFiches(entrees({ valeurs: { 'cds-3': 30 } }))).toEqual(['fiche-envies-matin']);
    expect(idsFiches(entrees({ valeurs: { 'cds-3': 0 } }))).toEqual(['fiche-envies-matin']);
  });

  it('ne se déclenche pas au-delà de 30 minutes, ni sans réponse valide', () => {
    expect(idsFiches(entrees({ valeurs: { 'cds-3': 31 } }))).toEqual([]);
    expect(idsFiches(entrees({ valeurs: {} }))).toEqual([]);
    expect(idsFiches(entrees({ valeurs: { 'cds-3': -5 } }))).toEqual([]);
    expect(idsFiches(entrees({ valeurs: { 'cds-3': Number.NaN } }))).toEqual([]);
    expect(idsFiches(entrees({ valeurs: { 'cds-3': 'abc' as unknown as number } }))).toEqual([]);
  });

  it('suit la même borne que la règle de L1', () => {
    for (const v of [0, 5, 29, 30, 31, 45, 120]) {
      const l1 = observations({ 'cds-3': v }).some((o) => o.id === 'delai-premiere-cigarette');
      const compagnon = idsFiches(entrees({ valeurs: { 'cds-3': v } })).includes('fiche-envies-matin');
      expect(compagnon, `cds-3 = ${v}`).toBe(l1);
    }
  });

  it('ne double pas la fiche quand le carnet la fait déjà remonter', () => {
    const e = entrees({ valeurs: { 'cds-3': 10 }, carnet: saisies(5, 8) });
    expect(idsFiches(e)).toEqual(['fiche-envies-matin']);
  });
});

describe('règle horn-habitude', () => {
  it("se déclenche quand L1 produit l'observation « habitude acquise »", () => {
    const valeurs = hornToujours('habitude-acquise');
    expect(observations(valeurs).some((o) => o.id === 'horn-habitude-acquise')).toBe(true);
    expect(idsFiches(entrees({ valeurs }))).toEqual(['fiche-situations']);
  });

  it("ne se déclenche pas pour une autre dimension du Horn, ni sans réponse", () => {
    expect(idsFiches(entrees({ valeurs: hornToujours('stimulation') }))).toEqual([]);
    expect(idsFiches(entrees({ valeurs: {} }))).toEqual([]);
  });

  it("ne se déclenche pas pour une réponse « parfois » ou moins", () => {
    const valeurs = Object.fromEntries(horn('habitude-acquise').map((i) => [i.id, 2]));
    expect(idsFiches(entrees({ valeurs }))).toEqual([]);
  });
});

describe('règle confiance-basse', () => {
  it('se déclenche à 3 sur 10 et en dessous', () => {
    expect(CONFIANCE_BASSE_MAX).toBe(3);
    expect(idsFiches(entrees({ confiance: 3 }))).toEqual(['fiche-confiance']);
    expect(idsFiches(entrees({ confiance: 0 }))).toEqual(['fiche-confiance']);
  });

  it('ne se déclenche pas au-dessus de 3, ni sans confiance renseignée', () => {
    expect(idsFiches(entrees({ confiance: 4 }))).toEqual([]);
    expect(idsFiches(entrees({ confiance: 10 }))).toEqual([]);
    expect(idsFiches(entrees({}))).toEqual([]);
    expect(idsFiches(entrees({ confiance: Number.NaN }))).toEqual([]);
    expect(idsFiches(entrees({ confiance: -1 }))).toEqual([]);
  });
});

// ---------------------------------------------------------------------------------------
// La règle sur l'écart (P7/S12/T2)
// ---------------------------------------------------------------------------------------

/** Une saisie un jour donné (AAAA-MM-JJ), à l'heure `heure`, minute `minute`. */
function saisieLe(jour: string, heure = 21, minute = 0, id = `${jour}-${heure}-${minute}`): CarnetEntry {
  return { id, dateHeure: `${jour}T${pad(heure)}:${pad(minute)}`, contexte: '', ressenti: '' };
}

const ARRET = '2026-12-05';

/** Entrées d'une personne qui a déclaré avoir arrêté le 5 décembre (`objectif` et `dateArret` surchargeables, `undefined` compris). */
function avecArret(
  carnet: CarnetEntry[],
  ...[objectif, dateArret]: [objectif?: Objectif | null, dateArret?: string | null]
) {
  return entrees({
    carnet,
    objectif: objectif === undefined ? 'arrete' : objectif,
    dateArret: dateArret === null ? undefined : (dateArret ?? ARRET),
  });
}

describe('règle ecart-apres-arret', () => {
  it("se déclenche pour « j'ai arrêté » avec une cigarette notée un jour après la date d'arrêt", () => {
    expect(idsFiches(avecArret([saisieLe('2026-12-07')]))).toEqual([FICHE_ECART]);
    // Le lendemain même de l'arrêt compte.
    expect(idsFiches(avecArret([saisieLe('2026-12-06', 0, 5)]))).toEqual([FICHE_ECART]);
  });

  it("ne se déclenche pas pour une cigarette d'avant la date d'arrêt", () => {
    expect(idsFiches(avecArret([saisieLe('2026-12-04', 23, 59)]))).toEqual([]);
    expect(idsFiches(avecArret([saisieLe('2026-11-20')]))).toEqual([]);
  });

  it("ne se déclenche jamais le jour même de l'arrêt, quelle que soit l'heure (anti-raccourci : la comparaison est au jour)", () => {
    // Le cas qui trompe : une cigarette notée le jour de l'arrêt, avant d'avoir déclaré l'arrêt. L'app ne
    // connaît que le jour : elle ne peut pas, et ne doit pas, trancher à l'heure près. Jamais un écart.
    for (const [h, m] of [[0, 0], [8, 30], [12, 0], [23, 59]]) {
      expect(idsFiches(avecArret([saisieLe(ARRET, h, m)])), `${h}:${m}`).toEqual([]);
    }
  });

  it("ne se déclenche pas avec un arrêt aujourd'hui et une cigarette notée aujourd'hui", () => {
    const aujourdhui = '2026-12-09'; // jour de MAINTENANT
    expect(idsFiches(avecArret([saisieLe(aujourdhui, 9, 0)], 'arrete', aujourdhui))).toEqual([]);
    // Et le lendemain de cet arrêt, oui.
    expect(idsFiches(avecArret([saisieLe('2026-12-10')], 'arrete', aujourdhui))).toContain(FICHE_ECART);
  });

  it.each<[string, Objectif | null]>([
    ['je diminue', 'diminue'],
    ['je prépare', 'prepare'],
    ['sans objectif', null],
  ])('ne se déclenche jamais pour %s, même avec une date d\'arrêt gardée et une cigarette après elle', (_nom, objectif) => {
    const carnet = [saisieLe('2026-12-07'), saisieLe('2026-12-08')];
    expect(idsFiches(avecArret(carnet, objectif))).toEqual([]);
    expect(proposer(avecArret(carnet, objectif))).toEqual([]);
  });

  it("ne se déclenche pas sans date d'arrêt, ou avec une date d'arrêt invalide", () => {
    const carnet = [saisieLe('2026-12-07')];
    expect(idsFiches(avecArret(carnet, 'arrete', null))).toEqual([]);
    expect(idsFiches(avecArret(carnet, 'arrete', '2026-02-31'))).toEqual([]);
    expect(idsFiches(avecArret(carnet, 'arrete', 'demain'))).toEqual([]);
  });

  it('ne se déclenche pas sur une date de saisie illisible, et ne plante pas', () => {
    const abimees = ['', 'abc', '2026-13-01T10:00', '26-12-07T10:00'].map((dateHeure, i) => ({
      id: `x${i}`,
      dateHeure,
      contexte: '',
      ressenti: '',
    }));
    expect(() => proposer(avecArret(abimees))).not.toThrow();
    expect(idsFiches(avecArret(abimees))).toEqual([]);
    expect(jourDeSaisie(abimees[1])).toBeUndefined();
  });

  it("ne lit que la date : le nombre de saisies, l'heure, le contexte et le ressenti ne changent rien", () => {
    // D'autres règles (carnet-soir…) peuvent répondre au volume : on ne regarde que la fiche de l'écart.
    const ecartRemonte = (carnet: CarnetEntry[]) => idsFiches(avecArret(carnet)).includes(FICHE_ECART);
    expect(ecartRemonte([saisieLe('2026-12-07', 3)])).toBe(true);
    expect(ecartRemonte(Array.from({ length: 40 }, (_, i) => saisieLe('2026-12-07', i % 24, i, `n${i}`)))).toBe(true);
    expect(ecartRemonte([{ ...saisieLe('2026-12-07', 14), contexte: 'dispute', ressenti: 'envie très forte' }])).toBe(true);
    // Une saisie après l'arrêt parmi beaucoup d'avant suffit ; beaucoup d'avant seules ne suffisent pas.
    const avant = Array.from({ length: 10 }, (_, i) => saisieLe('2026-11-20', 8, i, `a${i}`));
    expect(ecartRemonte([...avant, saisieLe('2026-12-08')])).toBe(true);
    expect(ecartRemonte(avant)).toBe(false);
  });

  it("la fiche remonte avec un renvoi vers le plan de secours : l'outil reste proposé par la fiche", () => {
    const fiche = FICHES.find((f) => f.id === FICHE_ECART)!;
    expect(fiche.titre).toBe("Un écart après l'arrêt");
    expect(fiche.renvois).toContainEqual({ type: 'outil', id: 'outil-faux-pas' });
    // Le plan de secours ne remonte pas, lui, par une règle : il n'est pas dans la sortie de proposer().
    const ids = proposer(avecArret([saisieLe('2026-12-07')])).map((p) => p.id);
    expect(ids).toContain(FICHE_ECART);
    expect(ids).not.toContain('outil-faux-pas');
  });

  it("n'altère pas les cinq règles historiques : même sortie qu'avant pour les mêmes entrées, sans objectif", () => {
    const base = { valeurs: { 'cds-3': 10 }, carnet: saisies(5, 8), confiance: 2 };
    const sans = proposer(entrees(base));
    for (const objectif of ['diminue', 'prepare', 'arrete', null] as const) {
      // Un arrêt sans cigarette après la date : la règle nouvelle reste muette, la sortie est identique.
      expect(proposer(entrees({ ...base, objectif, dateArret: '2026-12-30' })), String(objectif)).toEqual(sans);
    }
  });
});

describe('estEcartApresArret', () => {
  it("compare des jours civils : strictement après la date d'arrêt, pour « j'ai arrêté » seulement", () => {
    expect(estEcartApresArret(saisieLe('2026-12-06'), 'arrete', ARRET)).toBe(true);
    expect(estEcartApresArret(saisieLe(ARRET), 'arrete', ARRET)).toBe(false);
    expect(estEcartApresArret(saisieLe('2026-12-04'), 'arrete', ARRET)).toBe(false);
    for (const o of ['diminue', 'prepare', null, undefined] as const) {
      expect(estEcartApresArret(saisieLe('2026-12-06'), o, ARRET), String(o)).toBe(false);
    }
  });

  it('traverse un changement de mois et d\'année', () => {
    expect(estEcartApresArret(saisieLe('2027-01-01'), 'arrete', '2026-12-31')).toBe(true);
    expect(estEcartApresArret(saisieLe('2026-12-31'), 'arrete', '2027-01-01')).toBe(false);
  });
});

describe('phrase après une cigarette notée', () => {
  const due = (saisie: CarnetEntry, autres: CarnetEntry[] = [], objectif: Objectif | null | undefined = 'arrete', dateArret = ARRET) =>
    phraseApresEcartDue({ objectif, dateArret, autres, saisie });

  it("est due pour la première cigarette notée un jour après l'arrêt", () => {
    expect(due(saisieLe('2026-12-07'))).toBe(true);
    expect(due(saisieLe('2026-12-07'), [saisieLe('2026-12-02'), saisieLe('2026-12-06')])).toBe(true);
  });

  it('au plus une fois par jour : une seconde cigarette le même jour ne redit rien', () => {
    const premiere = saisieLe('2026-12-07', 9);
    expect(due(saisieLe('2026-12-07', 18), [premiere])).toBe(false);
    // Un autre jour, elle revient.
    expect(due(saisieLe('2026-12-08', 9), [premiere])).toBe(true);
  });

  it("n'est pas due avant l'arrêt, ni le jour de l'arrêt", () => {
    expect(due(saisieLe('2026-12-04'))).toBe(false);
    expect(due(saisieLe(ARRET, 23, 59))).toBe(false);
  });

  it.each<[string, Objectif | null]>([
    ['je diminue', 'diminue'],
    ['je prépare', 'prepare'],
    ['sans objectif', null],
  ])('n\'est jamais due pour %s : le carnet note sans rien dire', (_nom, objectif) => {
    expect(due(saisieLe('2026-12-07'), [], objectif)).toBe(false);
  });

  it("n'est pas due sans date d'arrêt", () => {
    expect(phraseApresEcartDue({ objectif: 'arrete', dateArret: undefined, autres: [], saisie: saisieLe('2026-12-07') })).toBe(false);
  });

  it("dit la phrase validée (G1 n° 4), mot pour mot, et passe le contrôle des interdits", () => {
    const phrase = `${ECART_ACCUSE} ${ECART_SUITE}`;
    expect(phrase).toBe(
      "C'est noté. Un écart n'efface pas le chemin fait : vos repères restent. Ce qui compte maintenant, c'est la prochaine envie.",
    );
    expect(docAjouts.replace(/\s+/g, ' ')).toContain(`« ${phrase} »`);
    expect(interditsDans(phrase)).toEqual([]);
  });

  it("ne dit ni « rechute », ni « échec », ni « bravo », ni chiffre, ni pourcentage", () => {
    const phrase = `${ECART_ACCUSE} ${ECART_SUITE}`;
    expect(phrase).not.toMatch(/rechute|échec|bravo|faute|\d|%/i);
  });
});

// ---------------------------------------------------------------------------------------
// Sortie
// ---------------------------------------------------------------------------------------

describe('proposer', () => {
  it('rend une liste vide quand rien ne s’applique', () => {
    expect(proposer(entrees())).toEqual([]);
  });

  it('rend au plus trois éléments, même quand quatre fiches remontent', () => {
    const e = entrees({
      valeurs: { 'cds-3': 10, ...hornToujours('habitude-acquise') },
      carnet: saisies(5, 21),
      confiance: 2,
    });
    // carnet-soir, premiere-cigarette-tot, horn-habitude et confiance-basse : quatre fiches distinctes.
    expect(MAX_PROPOSITIONS).toBe(3);
    const p = proposer(e);
    expect(p).toHaveLength(3);
    expect(p.map((x) => x.id)).toEqual(['fiche-envies-soir', 'fiche-envies-matin', 'fiche-situations']);
  });

  it('met les fiches avant les outils, sans doublon', () => {
    const valeurs: Valeurs = { ...hornToujours('habitude-acquise'), ...hornToujours('anxiete-soutien') };
    const p = proposer(entrees({ valeurs }));
    expect(p.map((x) => x.type)).toEqual(['fiche', 'outil', 'outil']);
    expect(p.map((x) => x.id)).toEqual(['fiche-situations', 'outil-respiration', 'outil-routine']);
    expect(new Set(p.map((x) => x.id)).size).toBe(p.length);
  });

  it('ne propose que des outils liés à une observation de L1', () => {
    const p = proposer(entrees({ valeurs: hornToujours('plaisir-du-geste') }));
    expect(p.map((x) => x.id)).toEqual(['outil-mains-bouche']);
    expect(proposer(entrees({ valeurs: hornToujours('stimulation') }))).toEqual([]);
  });

  it('rend des fiches et des outils qui existent', () => {
    const p = proposer(entrees({ valeurs: { 'cds-3': 5 }, confiance: 1 }));
    for (const x of p) {
      if (x.type === 'fiche') expect(FICHES).toContain(x.fiche);
      else expect(OUTILS).toContain(x.outil);
    }
  });

  it('ne dépend ni du nombre de cigarettes, ni du contexte, ni de la récence, ni du volume au-delà du minimum', () => {
    const base = entrees({ carnet: saisies(5, 8, 'a') });
    const attendu = proposer(base);
    expect(attendu.length).toBeGreaterThan(0);

    // Autres contextes et ressentis, mêmes heures.
    const autresTextes = saisies(5, 8, 'tout autre contexte').map((s) => ({ ...s, ressenti: 'envie très forte' }));
    expect(proposer(entrees({ carnet: autresTextes }))).toEqual(attendu);
    // Beaucoup plus de saisies, même répartition par tranche.
    expect(proposer(entrees({ carnet: saisies(30, 8) }))).toEqual(attendu);
    // Dernière saisie ancienne ou toute récente : même sortie.
    const recent = [saisie(0, 8), ...saisies(4, 8).map((s, i) => ({ ...s, id: `r${i}` }))];
    expect(proposer(entrees({ carnet: recent }))).toEqual(attendu);
    // Nombre de cigarettes déclaré à L1 : aucun effet.
    expect(proposer(entrees({ carnet: base.carnet, valeurs: { 'cds-2': 3 } }))).toEqual(attendu);
    expect(proposer(entrees({ carnet: base.carnet, valeurs: { 'cds-2': 40 } }))).toEqual(attendu);
  });

  it("ne lit pas l'horloge : la date passée en paramètre décide des sept jours", () => {
    const carnet = saisies(5, 8);
    expect(idsFiches(entrees({ carnet }))).toEqual(['fiche-envies-matin']);
    const dansUnMois = new Date(2027, 0, 20, 12, 0);
    expect(idsFiches(entrees({ carnet, maintenant: dansUnMois }))).toEqual([]);
  });

  it('ne plante pas et ne propose rien avec un carnet malformé lu par lireCarnet', () => {
    for (const brut of ['42', '[1,2]', '[{}]', '{pas du json', '[null,{"dateHeure":12}]']) {
      fake.setItem(CLE_CARNET, brut);
      const carnet = lireCarnet();
      expect(() => proposer(entrees({ carnet }))).not.toThrow();
      expect(proposer(entrees({ carnet }))).toEqual([]);
    }
  });

  it('ne plante pas avec des réponses absentes ou inattendues', () => {
    expect(proposer(entrees({ valeurs: {} }))).toEqual([]);
    const bizarre = { 'cds-3': 'x', 'horn-a': null, inconnu: 3 } as unknown as Valeurs;
    expect(() => proposer(entrees({ valeurs: bizarre }))).not.toThrow();
  });
});

describe('toutesLesFiches', () => {
  const IDS = [
    'fiche-envies-matin',
    'fiche-envies-soir',
    'fiche-situations',
    'fiche-sommeil',
    'fiche-apres-cigarette',
    'fiche-faire-le-point',
    'fiche-confiance',
  ];

  it('rend les sept fiches, toujours', () => {
    expect(toutesLesFiches().map((f) => f.id)).toEqual(IDS);
    // Quelles que soient les entrées : la fonction n'en reçoit aucune, rien ne se verrouille.
    proposer(entrees({ valeurs: { 'cds-3': 5 }, carnet: saisies(6, 8), confiance: 1 }));
    expect(toutesLesFiches()).toHaveLength(7);
  });

  it('rend une copie : la modifier ne change pas la liste du compagnon', () => {
    toutesLesFiches().pop();
    expect(toutesLesFiches()).toHaveLength(7);
  });
});

// ---------------------------------------------------------------------------------------
// La table
// ---------------------------------------------------------------------------------------

describe('table des règles', () => {
  it('compte les cinq règles historiques puis la règle sur l\'écart, aux identifiants figés', () => {
    expect(REGLES_COMPAGNON.map((r) => r.id)).toEqual([
      'carnet-matin',
      'carnet-soir',
      'premiere-cigarette-tot',
      'horn-habitude',
      'confiance-basse',
      'ecart-apres-arret',
    ]);
  });

  it("exige que les cinq règles historiques tiennent autant avant qu'après l'arrêt (garde inchangée)", () => {
    const independantes = REGLES_COMPAGNON.filter((r) => 'justeAvantEtApresArret' in r);
    expect(independantes.map((r) => r.id)).toEqual([
      'carnet-matin',
      'carnet-soir',
      'premiere-cigarette-tot',
      'horn-habitude',
      'confiance-basse',
    ]);
    for (const r of independantes) expect('justeAvantEtApresArret' in r && r.justeAvantEtApresArret, r.id).toBe(true);
  });

  it("une seule règle dépend de l'objectif : celle de l'écart", () => {
    const selon = REGLES_COMPAGNON.filter((r) => 'selonObjectif' in r);
    expect(selon.map((r) => r.id)).toEqual(['ecart-apres-arret']);
    expect(selon[0].fiche).toBe(FICHE_ECART);
    expect(FICHE_ECART).toBe('fiche-apres-cigarette');
  });

  it('ne fait remonter que des fiches existantes', () => {
    const ids = new Set(FICHES.map((f) => f.id));
    for (const r of REGLES_COMPAGNON) expect(ids.has(r.fiche), r.id).toBe(true);
  });

  it("ne déclenche jamais les fiches sommeil et faire-le-point ; la fiche sur l'écart, par la seule règle de l'écart", () => {
    const ciblees = new Set(REGLES_COMPAGNON.map((r) => r.fiche));
    for (const id of ['fiche-sommeil', 'fiche-faire-le-point']) expect(ciblees.has(id), id).toBe(false);
    const visent = REGLES_COMPAGNON.filter((r) => r.fiche === 'fiche-apres-cigarette').map((r) => r.id);
    expect(visent).toEqual(['ecart-apres-arret']);
  });

  it("ne lit du carnet que la répartition par tranche, et la date dans un seul bloc balisé (anti-raccourci)", () => {
    const interdits = [
      /\.contexte\b/,
      /\.ressenti\b/,
      /\btotal7Jours\b/,
      /\btopContextes\b/,
      /carnet\.length/,
      /entreesSur7Jours/,
    ];
    for (const motif of interdits) expect(sourceRegles, String(motif)).not.toMatch(motif);
    expect(sourceRegles).toMatch(/parTranche/);

    // L'exception de L3 §G point 5 : la date d'une saisie n'est lue que dans le bloc balisé, et rien de
    // plus que ses dix premiers caractères (le jour). Partout ailleurs dans le fichier : interdit.
    const bloc = /\/\/ >>> lecture de la date d'une saisie[\s\S]*?\/\/ <<< lecture de la date d'une saisie/;
    const dedans = sourceRegles.match(bloc);
    expect(dedans, 'bloc balisé introuvable').not.toBeNull();
    expect(dedans![0]).toMatch(/\.dateHeure\.slice\(0, 10\)/);
    expect(dedans![0].match(/\bdateHeure\b/g)).toHaveLength(1);
    expect(sourceRegles.replace(bloc, '')).not.toMatch(/\bdateHeure\b/);
  });
});

// ---------------------------------------------------------------------------------------
// Les fiches
// ---------------------------------------------------------------------------------------

describe('fiches', () => {
  it('ont un titre, un corps non vide et au plus deux renvois', () => {
    for (const f of FICHES) {
      expect(f.titre.trim(), f.id).not.toBe('');
      expect(f.corps.trim(), f.id).not.toBe('');
      expect(f.renvois.length, f.id).toBeLessThanOrEqual(2);
    }
  });

  it('ont des identifiants uniques', () => {
    expect(new Set(FICHES.map((f) => f.id)).size).toBe(FICHES.length);
  });

  it('renvoient à un outil de outils.ts ou à l’une des six sections du protocole', () => {
    const outils = new Set(OUTILS.map((o) => o.id));
    const sections = ['associer', 'observer', 'ajuster', 'dans-le-temps', 'limites', 'idees-fausses'];
    expect([...SECTIONS_PROTOCOLE]).toEqual(sections);
    for (const f of FICHES) {
      for (const r of f.renvois) {
        if (r.type === 'outil') expect(outils.has(r.id), `${f.id} → ${r.id}`).toBe(true);
        else expect(sections.includes(r.id), `${f.id} → ${r.id}`).toBe(true);
      }
    }
  });

  it('ne contiennent ni dose, ni marque, ni tournure d’observation, ni seuil de consommation', () => {
    for (const f of FICHES) {
      expect(interditsDans(f.titre), `${f.id} (titre)`).toEqual([]);
      expect(interditsDans(f.corps), `${f.id} (corps)`).toEqual([]);
    }
  });

  it('le contrôle des interdits rougit sur un texte fautif (anti-raccourci)', () => {
    expect(interditsDans('Un patch de 21 mg le matin')).toContain('valeur en mg');
    expect(interditsDans('Vos envies montrent un manque')).toContain('tournure d’observation');
    expect(interditsDans('Moins de dix cigarettes par jour')).toContain('seuil de consommation');
    expect(interditsDans('Avec du Nicorette')).toContain('marque');
    expect(interditsDans('Les envies du matin sont fréquentes.')).toEqual([]);
  });
});

describe('« À propos »', () => {
  it('compte trois phrases, non vides', () => {
    expect(A_PROPOS).toHaveLength(3);
    for (const phrase of A_PROPOS) expect(phrase.trim()).not.toBe('');
  });

  it('passe le contrôle des interdits (aucune dose, marque, promesse de traitement, observation)', () => {
    for (const phrase of [TITRE_A_PROPOS, ...A_PROPOS]) expect(interditsDans(phrase), phrase).toEqual([]);
  });

  it('ne contient ni « traitement », ni « mg », ni marque (anti-raccourci : contrôle direct, sans le module partagé)', () => {
    const tout = [TITRE_A_PROPOS, ...A_PROPOS].join(' ');
    expect(tout).not.toMatch(/traitement/i);
    expect(tout).not.toMatch(/\bmg\b|milligramme/i);
    expect(tout).not.toMatch(/nicopatch|niquitin|nicorette|nicopass|nicotinell/i);
  });

  it("dit l'honnêteté sur l'essai, et que rien ne quitte le téléphone", () => {
    const tout = A_PROPOS.join(' ');
    expect(tout).toMatch(/pas fait l'objet d'un essai/);
    expect(tout).toMatch(/n'ont pas d'efficacité démontrée/);
    expect(tout).toMatch(/Rien ne quitte/);
  });

  it('le contrôle rougit sur une phrase de promesse (anti-raccourci)', () => {
    expect(interditsDans('Cette application vous aide à arrêter de fumer.')).toContain('promesse de traitement');
    expect(interditsDans('Ce traitement supprime l’envie de fumer.')).toContain('promesse de traitement');
  });
});
