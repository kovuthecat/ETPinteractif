import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { DOSSIERS } from '../../content/tabac/dossiers';
import { OUTILS } from '../../content/tabac/outils';
import type { EtatDossiers } from '../dossiers/etat';
import { itemsDuTest, type Valeurs } from '../tests/banque';
import { observations } from '../tests/moteur';
import { CLE_CARNET, lireCarnet } from '../carnet/lireCarnet';
import type { CarnetEntry } from '../lib/carnetSynthese';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Reglages from '../espaces/Reglages';
import {
  A_PROPOS,
  MENTIONS,
  SONS_REGARDER,
  TITRE_A_PROPOS,
  TITRE_MENTIONS,
  mentionsAffichees,
  type Mention,
} from './aPropos';
import documentTextesP23 from '../../../docs/patient/textes-p23.md?raw';
import { FICHES, SECTIONS_PROTOCOLE } from './fiches';
import documentFiches from '../../../docs/patient/fiches-a-relire-2026-12.md?raw';
import {
  CONFIANCE_BASSE_MAX,
  DELAI_PREMIERE_CIGARETTE_TOT,
  ECART_ACCUSE,
  ECART_SUITE,
  ECART_SUITE_COURTE,
  FICHE_ECART,
  MAX_PROPOSITIONS,
  OUVRIR_PLAN_DE_SECOURS,
  REGLES_COMPAGNON,
  dossiersProposes,
  ecartNote,
  estEcartApresArret,
  jourDeSaisie,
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

/** Tous les dossiers lus : aucun n'est à proposer, la carte est celle d'avant L4 (§I, point 4). */
const TOUS_LUS: EtatDossiers = { lus: Object.fromEntries(DOSSIERS.map((d) => [d.id, '2026-12-01'])) };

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
  const ecart = (saisie: CarnetEntry, autres: CarnetEntry[] = [], objectif: Objectif | null | undefined = 'arrete', dateArret = ARRET) =>
    ecartNote({ objectif, dateArret, autres, saisie });

  it("la première cigarette notée d'un jour après l'arrêt : `premiere`", () => {
    expect(ecart(saisieLe('2026-12-07'))).toBe('premiere');
    expect(ecart(saisieLe('2026-12-07'), [saisieLe('2026-12-02'), saisieLe('2026-12-06')])).toBe('premiere');
  });

  it('la deuxième et la troisième du même jour : `suivante` ; un autre jour, `premiere` de nouveau', () => {
    const premiere = saisieLe('2026-12-07', 9);
    const deuxieme = saisieLe('2026-12-07', 18);
    expect(ecart(deuxieme, [premiere])).toBe('suivante');
    expect(ecart(saisieLe('2026-12-07', 20), [deuxieme, premiere])).toBe('suivante');
    expect(ecart(saisieLe('2026-12-08', 9), [premiere])).toBe('premiere');
  });

  it('le jour qui compte est celui de la saisie : une cigarette datée d\'hier se compare à celles d\'hier', () => {
    const aujourdhui = saisieLe('2026-12-09', 9);
    expect(ecart(saisieLe('2026-12-08', 21), [aujourdhui])).toBe('premiere');
    expect(ecart(saisieLe('2026-12-08', 21), [aujourdhui, saisieLe('2026-12-08', 10)])).toBe('suivante');
  });

  it("avant l'arrêt, ou le jour de l'arrêt : `aucun`, même la deuxième du jour", () => {
    expect(ecart(saisieLe('2026-12-04'))).toBe('aucun');
    expect(ecart(saisieLe(ARRET, 23, 59))).toBe('aucun');
    expect(ecart(saisieLe(ARRET, 23, 59), [saisieLe(ARRET, 8)])).toBe('aucun');
  });

  it.each<[string, Objectif | null]>([
    ['je diminue', 'diminue'],
    ['je prépare', 'prepare'],
    ['sans objectif', null],
  ])('`aucun` pour %s : le carnet note sans rien dire', (_nom, objectif) => {
    expect(ecart(saisieLe('2026-12-07'), [], objectif)).toBe('aucun');
    expect(ecart(saisieLe('2026-12-07', 21), [saisieLe('2026-12-07', 9)], objectif)).toBe('aucun');
  });

  it("`aucun` sans date d'arrêt", () => {
    expect(ecartNote({ objectif: 'arrete', dateArret: undefined, autres: [], saisie: saisieLe('2026-12-07') })).toBe('aucun');
  });

  it('dit la version courte et le bouton relus par Thibault, mot pour mot (`textes-p23.md`, points 5 et 6)', () => {
    const doc = documentTextesP23.replace(/\s+/g, ' ');
    const courte = `${ECART_ACCUSE} ${ECART_SUITE_COURTE}`;
    expect(doc).toContain(`> ${courte} `);
    expect(doc).toContain(`> ${OUVRIR_PLAN_DE_SECOURS} `);
    expect(interditsDans(courte)).toEqual([]);
    expect(courte).not.toMatch(/rechute|échec|bravo|faute|\d|%/i);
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

  // Les quatre cas suivants sont ceux que l'arbitrage n° 3 change (place réservée d'un dossier,
  // L4-apprendre.md §I) : leurs entrées déclenchent aussi une ligne de la table des dossiers. Le cas
  // d'avant est gardé tel quel, tous les dossiers lus (la carte est alors celle d'avant L4, §I point 4).
  it('rend au plus trois éléments, même quand quatre fiches remontent', () => {
    const base = {
      valeurs: { 'cds-3': 10, ...hornToujours('habitude-acquise') },
      carnet: saisies(5, 21),
      confiance: 2,
    };
    // carnet-soir, premiere-cigarette-tot, horn-habitude et confiance-basse : quatre fiches distinctes.
    expect(MAX_PROPOSITIONS).toBe(3);
    const p = proposer(entrees({ ...base, dossiersLus: TOUS_LUS }));
    expect(p).toHaveLength(3);
    expect(p.map((x) => x.id)).toEqual(['fiche-envies-soir', 'fiche-envies-matin', 'fiche-situations']);
    // Arbitrage n° 3 : un dossier déclenché (Sug-1) prend la troisième place.
    expect(proposer(entrees(base)).map((x) => x.id)).toEqual(['fiche-envies-soir', 'fiche-envies-matin', 'nicotine-et-fumee']);
  });

  it('met les fiches avant les outils, sans doublon', () => {
    const valeurs: Valeurs = { ...hornToujours('habitude-acquise'), ...hornToujours('anxiete-soutien') };
    const p = proposer(entrees({ valeurs, dossiersLus: TOUS_LUS }));
    expect(p.map((x) => x.type)).toEqual(['fiche', 'outil', 'outil']);
    expect(p.map((x) => x.id)).toEqual(['fiche-situations', 'outil-respiration', 'outil-routine']);
    expect(new Set(p.map((x) => x.id)).size).toBe(p.length);
    // Arbitrage n° 3 : Sug-3 et Sug-5 désignent le dossier 1, qui prend la dernière place.
    const avec = proposer(entrees({ valeurs }));
    expect(avec.map((x) => x.type)).toEqual(['fiche', 'outil', 'dossier']);
    expect(avec.map((x) => x.id)).toEqual(['fiche-situations', 'outil-respiration', 'pourquoi-si-dur']);
  });

  it('ne propose que des outils liés à une observation de L1', () => {
    const p = proposer(entrees({ valeurs: hornToujours('plaisir-du-geste'), dossiersLus: TOUS_LUS }));
    expect(p.map((x) => x.id)).toEqual(['outil-mains-bouche']);
    expect(proposer(entrees({ valeurs: hornToujours('stimulation') }))).toEqual([]);
    // Arbitrage n° 3 : Sug-4 ; moins de deux fiches et outils, le dossier vient juste après eux.
    expect(proposer(entrees({ valeurs: hornToujours('plaisir-du-geste') })).map((x) => x.id)).toEqual([
      'outil-mains-bouche',
      'pourquoi-si-dur',
    ]);
  });

  it('rend des fiches, des outils et des dossiers qui existent', () => {
    const p = proposer(entrees({ valeurs: { 'cds-3': 5 }, confiance: 1 }));
    expect(p.some((x) => x.type === 'dossier')).toBe(true);
    for (const x of p) {
      if (x.type === 'fiche') expect(FICHES).toContain(x.fiche);
      else if (x.type === 'outil') expect(OUTILS).toContain(x.outil);
      else expect(DOSSIERS).toContain(x.dossier);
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

// ---------------------------------------------------------------------------------------
// Les dossiers sur la carte (P11/S15 ; L4-apprendre.md §I, « Forme arrêtée » §7)
// ---------------------------------------------------------------------------------------

/** État « dossier lu » de `etat.ts`, pour les identifiants donnés (date sans importance). */
function lus(...ids: string[]): EtatDossiers {
  return { lus: Object.fromEntries(ids.map((id) => [id, '2026-12-01'])) };
}

describe('proposer : un dossier à la place réservée', () => {
  it('le profil cité par le doc : réveil ≤ 30 min, habitude acquise, confiance ≤ 3 (§I, « Cas montré »)', () => {
    const e = entrees({ valeurs: { 'cds-3': 10, ...hornToujours('habitude-acquise') }, confiance: 2 });
    // Avant L4, ce profil recevait trois fiches : la carte d'avant, tous les dossiers lus.
    expect(proposer({ ...e, dossiersLus: TOUS_LUS }).map((p) => p.id)).toEqual([
      'fiche-envies-matin',
      'fiche-situations',
      'fiche-confiance',
    ]);
    // Aucun dossier lu : deux fiches, puis le dossier 2 (Sug-1, premier de la table) ; la fiche sur la
    // confiance sort de la carte (elle reste dans Comprendre).
    const p = proposer(e);
    expect(p.map((x) => x.type)).toEqual(['fiche', 'fiche', 'dossier']);
    expect(p.map((x) => x.id)).toEqual(['fiche-envies-matin', 'fiche-situations', 'nicotine-et-fumee']);
    expect(p[2].type === 'dossier' && p[2].dossier.titre).toBe('Nicotine et fumée');
    expect(toutesLesFiches().map((f) => f.id)).toContain('fiche-confiance');
  });

  it('sans réponse du tout : aucune proposition de dossier, la carte est vide', () => {
    expect(proposer(entrees())).toEqual([]);
    expect(dossiersProposes(entrees())).toEqual([]);
  });

  it('sans ligne de la table déclenchée : la carte d\'avant (fiches puis outils, trois au plus)', () => {
    // Fiche du matin par le carnet, stimulation (aucun dossier), restitutions : rien à couper.
    const e = entrees({ valeurs: { ...hornToujours('stimulation'), 'cds-1': 80, 'qmat-1': 2 }, carnet: saisies(5, 8) });
    expect(dossiersProposes(e)).toEqual([]);
    expect(proposer(e).map((x) => x.id)).toEqual(['fiche-envies-matin']);
  });

  it('au plus un dossier, le premier de la table (Sug-1 … Sug-8), toujours en dernier', () => {
    const e = avecArret([saisieLe('2026-12-07')]);
    const tout = { ...e, valeurs: { 'cds-3': 10, ...hornToujours('habitude-acquise') }, confiance: 2 };
    expect(dossiersProposes(tout).map((d) => d.id)).toEqual(['nicotine-et-fumee', 'pourquoi-si-dur', 'faux-pas-et-rechute']);
    const p = proposer(tout);
    expect(p).toHaveLength(MAX_PROPOSITIONS);
    expect(p.filter((x) => x.type === 'dossier')).toHaveLength(1);
    expect(p[p.length - 1].id).toBe('nicotine-et-fumee');
  });

  it('Sug-7 : confiance basse seule → la fiche, puis le dossier 1', () => {
    expect(proposer(entrees({ confiance: 3 })).map((x) => x.id)).toEqual(['fiche-confiance', 'pourquoi-si-dur']);
    expect(proposer(entrees({ confiance: 4 }))).toEqual([]);
  });

  it('Sug-8 : un écart après l\'arrêt → la fiche sur l\'écart, puis le dossier 4 ; jamais pour un autre objectif', () => {
    expect(proposer(avecArret([saisieLe('2026-12-07')])).map((x) => x.id)).toEqual([FICHE_ECART, 'faux-pas-et-rechute']);
    expect(proposer(avecArret([saisieLe('2026-12-07')], 'diminue'))).toEqual([]);
    expect(proposer(avecArret([saisieLe(ARRET)]))).toEqual([]);
  });

  it('Sug-6 : « pour vous détendre » seul → le dossier 1 seul (aucun outil lié)', () => {
    expect(proposer(entrees({ valeurs: hornToujours('relaxation') })).map((x) => x.id)).toEqual(['pourquoi-si-dur']);
  });

  it('le dossier 3 n\'est jamais proposé, quelles que soient les entrées', () => {
    const tout: Valeurs = Object.fromEntries(itemsDuTest('horn').map((i) => [i.id, 0]));
    const e = { ...avecArret([saisieLe('2026-12-07')]), valeurs: { ...tout, 'cds-3': 0 }, confiance: 0 };
    expect(dossiersProposes(e).map((d) => d.id)).not.toContain('ce-que-l-arret-repare');
  });
});

describe('dossier déjà lu (G1 n° 14, « Forme arrêtée » §5)', () => {
  const profil = () => entrees({ valeurs: { 'cds-3': 10, ...hornToujours('habitude-acquise') }, confiance: 2 });

  it('un dossier lu n\'est plus proposé : le suivant de la table prend la place', () => {
    const p = proposer({ ...profil(), dossiersLus: lus('nicotine-et-fumee') });
    expect(p.map((x) => x.id)).toEqual(['fiche-envies-matin', 'fiche-situations', 'pourquoi-si-dur']);
    expect(dossiersProposes({ ...profil(), dossiersLus: lus('nicotine-et-fumee') }).map((d) => d.id)).toEqual([
      'pourquoi-si-dur',
    ]);
  });

  it('tous les dossiers déclenchés lus : pas de place réservée, la carte d\'avant sans coupe', () => {
    const p = proposer({ ...profil(), dossiersLus: lus('nicotine-et-fumee', 'pourquoi-si-dur') });
    expect(p.map((x) => x.id)).toEqual(['fiche-envies-matin', 'fiche-situations', 'fiche-confiance']);
  });

  it('un dossier lu reste listé : le registre ne change pas', () => {
    // Comparé au registre d'avant l'appel, pas à un nombre figé : P12 y ajoute des dossiers.
    const avant = [...DOSSIERS];
    proposer({ ...profil(), dossiersLus: TOUS_LUS });
    expect(DOSSIERS).toEqual(avant);
  });

  it('ne lit que « lu ou non » : la date de lecture ne change rien', () => {
    const tot = { lus: { 'nicotine-et-fumee': '2020-01-01' } };
    const tard = { lus: { 'nicotine-et-fumee': '2026-12-09' } };
    expect(proposer({ ...profil(), dossiersLus: tot })).toEqual(proposer({ ...profil(), dossiersLus: tard }));
  });

  it('sans état fourni : aucun dossier n\'est lu', () => {
    expect(proposer(profil())).toEqual(proposer({ ...profil(), dossiersLus: { lus: {} } }));
  });
});

describe('jamais de « pourquoi » (L4-apprendre.md §J)', () => {
  it('une proposition ne porte que son type, son identifiant et son contenu : rien qui la relie à sa cause', () => {
    // Une fiche (matin), deux outils (mains-bouche, substituts), un dossier (Sug-1) : les trois types.
    const p = proposer(entrees({ valeurs: { 'cds-3': 10, ...hornToujours('plaisir-du-geste') } }));
    expect(new Set(p.map((x) => x.type))).toEqual(new Set(['fiche', 'outil', 'dossier']));
    for (const x of p) expect(Object.keys(x).sort()).toEqual(['id', 'type', x.type].sort());
  });

  it('le type de sortie ne déclare aucun champ de cause (lecture du source)', () => {
    const type = sourceRegles.match(/export type Proposition =[\s\S]*?;\r?\n/);
    expect(type, 'type Proposition introuvable').not.toBeNull();
    expect(type![0]).toMatch(/type: 'dossier'; id: string; dossier: Dossier/);
    expect(type![0]).not.toMatch(/raison|cause|observation|pourquoi|regle/i);
  });

  it('l\'en-tête nomme la seule entrée ajoutée, « dossier déjà lu », avec sa décision', () => {
    const entete = sourceRegles.slice(0, sourceRegles.indexOf('import '));
    expect(entete).toMatch(/dossiersLus/);
    expect(entete).toMatch(/G1 n° 14/);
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
    'fiche-obtenir-substituts',
    'fiche-duree-substituts',
    'fiche-gestes-formes-orales',
    'fiche-grossesse',
    'fiche-alcool',
    'fiche-cannabis',
  ];

  it('rend les treize fiches, toujours', () => {
    expect(toutesLesFiches().map((f) => f.id)).toEqual(IDS);
    // Quelles que soient les entrées : la fonction n'en reçoit aucune, rien ne se verrouille.
    proposer(entrees({ valeurs: { 'cds-3': 5 }, carnet: saisies(6, 8), confiance: 1 }));
    expect(toutesLesFiches()).toHaveLength(IDS.length);
  });

  it('rend une copie : la modifier ne change pas la liste du compagnon', () => {
    toutesLesFiches().pop();
    expect(toutesLesFiches()).toHaveLength(IDS.length);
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

  it('ne met en avant que des dossiers existants, et seulement par Sug-7 et Sug-8 (§I)', () => {
    const ids = new Set(DOSSIERS.map((d) => d.id));
    const avecDossier = REGLES_COMPAGNON.filter((r) => r.dossier !== undefined);
    expect(avecDossier.map((r) => [r.id, r.dossier])).toEqual([
      ['confiance-basse', 'pourquoi-si-dur'],
      ['ecart-apres-arret', 'faux-pas-et-rechute'],
    ]);
    for (const r of avecDossier) expect(ids.has(r.dossier!), r.id).toBe(true);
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

  it('les six fiches du 2026-12-22 reprennent mot pour mot le texte validé (G1)', () => {
    const doc = documentFiches.replace(/\r\n/g, '\n');
    const valide = doc.slice(doc.indexOf('## Texte validé, à coder'), doc.indexOf('## Ce que le code devra savoir'));
    const blocs = [...valide.matchAll(/^\*\*« (.+) »\*\*\n((?:\d\. .+\n)+)/gm)];
    expect(blocs).toHaveLength(6);
    for (const [, titre, phrases] of blocs) {
      const corps = phrases.trim().split('\n').map((p) => p.replace(/^\d\. /, '')).join(' ');
      const fiche = FICHES.find((f) => f.titre === titre);
      expect(fiche?.corps.replace(/\u00a0/g, ' '), titre).toBe(corps);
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
  it('compte trois phrases de présentation, puis les sept lignes des auteurs des sons (P15/S8), non vides', () => {
    expect(A_PROPOS).toHaveLength(3 + SONS_REGARDER.length);
    expect(SONS_REGARDER).toHaveLength(7);
    expect(A_PROPOS.slice(3)).toEqual(SONS_REGARDER);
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

describe("« Qui est derrière l'app » (P23/S2)", () => {
  const doc = documentTextesP23.replace(/\r\n/g, '\n');
  const section = doc.slice(doc.indexOf("## 19. Qui est derrière l'app"), doc.indexOf('## 20.'));
  const valides = [...section.matchAll(/^- \*\*(.+?)\*\* :\n {2}> (.+)$/gm)].map(([, libelle, contenu]) => [libelle, contenu]);

  const reglages = (mentions?: readonly Mention[]) =>
    renderToStaticMarkup(
      createElement(Reglages, { onBack: () => {}, onOuvrirProfil: () => {}, onOuvrirDonnees: () => {}, mentions }),
    ).replace(/&#x27;/g, "'");

  it('les quatre lignes sont celles du document validé, mot pour mot', () => {
    expect(valides).toHaveLength(4);
    expect(MENTIONS).toEqual(valides);
  });

  it('les quatre lignes sont rendues sous leur titre, avant les phrases de présentation', () => {
    const html = reglages();
    expect(html.indexOf(TITRE_MENTIONS)).toBeGreaterThan(html.indexOf(TITRE_A_PROPOS));
    for (const [libelle, contenu] of valides) expect(html).toContain(`<dt>${libelle}</dt><dd>${contenu}</dd>`);
    expect(html.indexOf('</dl>')).toBeGreaterThan(html.indexOf(TITRE_MENTIONS));
    expect(html.indexOf('</dl>')).toBeLessThan(html.indexOf(A_PROPOS[0]));
  });

  it('une mention sans contenu ne s’affiche pas ; sans aucune, pas de titre', () => {
    const vide: Mention = ['Contact', '  '];
    expect(mentionsAffichees([MENTIONS[0], vide])).toEqual([MENTIONS[0]]);
    const html = reglages([MENTIONS[0], vide]);
    expect(html).toContain('<dt>Écrite par</dt>');
    expect(html).not.toContain('<dt>Contact</dt>');
    expect(reglages([vide])).not.toContain(TITRE_MENTIONS);
  });

  it('n’annonce ni « Relue par » ni « Dernière relecture » : aucune relecture n’a eu lieu', () => {
    expect(reglages()).not.toMatch(/Relue par|Dernière relecture/i);
  });
});
