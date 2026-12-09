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
  MAX_PROPOSITIONS,
  REGLES_COMPAGNON,
  proposer,
  toutesLesFiches,
  type EntreesCompagnon,
} from './regles';
import sourceRegles from './regles.ts?raw';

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
  it('compte les cinq règles, aux identifiants figés', () => {
    expect(REGLES_COMPAGNON.map((r) => r.id)).toEqual([
      'carnet-matin',
      'carnet-soir',
      'premiere-cigarette-tot',
      'horn-habitude',
      'confiance-basse',
    ]);
  });

  it("exige que chaque règle tienne autant avant qu'après l'arrêt", () => {
    for (const r of REGLES_COMPAGNON) expect(r.justeAvantEtApresArret, r.id).toBe(true);
  });

  it('ne fait remonter que des fiches existantes', () => {
    const ids = new Set(FICHES.map((f) => f.id));
    for (const r of REGLES_COMPAGNON) expect(ids.has(r.fiche), r.id).toBe(true);
  });

  it("ne déclenche jamais les fiches sommeil, après-cigarette et faire-le-point", () => {
    const ciblees = new Set(REGLES_COMPAGNON.map((r) => r.fiche));
    for (const id of ['fiche-sommeil', 'fiche-apres-cigarette', 'fiche-faire-le-point']) {
      expect(ciblees.has(id), id).toBe(false);
    }
  });

  it("ne lit du carnet que la répartition par tranche (anti-raccourci)", () => {
    const interdits = [
      /\.contexte\b/,
      /\.ressenti\b/,
      /\bdateHeure\b/,
      /\btotal7Jours\b/,
      /\btopContextes\b/,
      /carnet\.length/,
      /entreesSur7Jours/,
    ];
    for (const motif of interdits) expect(sourceRegles, String(motif)).not.toMatch(motif);
    expect(sourceRegles).toMatch(/parTranche/);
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
