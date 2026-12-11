import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import {
  CLE_PROGRESSION,
  MAX_INDICATEURS,
  PLAFOND_ENVIES_PAR_JOUR,
  ajouterPhrase,
  deposerSomme,
  ecrireProgression,
  effacerPhrase,
  epinglerIndicateur,
  etatVide,
  jourLocal,
  lireProgression,
  marquerNiveauAnnonce,
  marquerVictoiresAnnoncees,
  modifierPhrase,
  normaliserProgression,
  reglerAffichagePoints,
  releverDefi,
  repondrePointDuJour,
  retirerIndicateur,
  terminerOutil,
  traverserEnvie,
  type EtatProgression,
} from './gestes';

/** Faux `localStorage` minimal (même forme que dans `donnees.test.ts`) ; `plein` fait lever `setItem`. */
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

const J1 = '2026-12-11';
const J2 = '2026-12-12';

/** Compteurs cumulatifs : aucun ne doit jamais diminuer. */
function cumulatifs(e: EtatProgression): Record<string, number> {
  return {
    enviesTraversees: e.enviesTraversees,
    enviesAyantRapporte: e.enviesAyantRapporte,
    outilsHorsEnvie: e.outilsHorsEnvie,
    defisFaits: e.defisFaits,
    pointsDuJour: e.pointsDuJour,
    phrasesEcrites: e.phrasesEcrites,
    sommeMiseDeCote: e.sommeMiseDeCote,
    depots: e.depots,
    dernierNiveauAnnonce: e.dernierNiveauAnnonce,
    victoiresAnnoncees: e.victoiresAnnoncees.length,
    ...Object.fromEntries(Object.entries(e.outils).map(([id, n]) => [`outil:${id}`, n])),
  };
}

describe('état vide', () => {
  it('tout à zéro, points affichés par défaut, aucun niveau annoncé', () => {
    const e = etatVide();
    expect(e.enviesTraversees).toBe(0);
    expect(e.afficherPoints).toBe(true);
    expect(e.dernierNiveauAnnonce).toBe(1);
    expect(e.indicateurs).toEqual([]);
  });

  it('deux appels rendent deux objets distincts (aucun partage mutable)', () => {
    const a = etatVide();
    a.phrases.push({ id: 'p1', texte: 'x', date: J1 });
    expect(etatVide().phrases).toEqual([]);
  });
});

describe('chaque geste n\'augmente que ses compteurs', () => {
  it('envie traversée : le total, et les envies ayant rapporté', () => {
    const e = traverserEnvie(etatVide(), J1);
    expect(e).toEqual({
      ...etatVide(),
      enviesTraversees: 1,
      enviesAyantRapporte: 1,
      jourEnvies: J1,
      enviesDuJour: 1,
    });
  });

  it('outil mené au bout dans une envie : compté par outil, pas hors envie', () => {
    const e = terminerOutil(etatVide(), 'outil-surfer', false);
    expect(e).toEqual({ ...etatVide(), outils: { 'outil-surfer': 1 } });
  });

  it('outil mené au bout hors envie : compté par outil ET hors envie', () => {
    const e = terminerOutil(terminerOutil(etatVide(), 'outil-surfer', true), 'outil-surfer', true);
    expect(e).toEqual({ ...etatVide(), outils: { 'outil-surfer': 2 }, outilsHorsEnvie: 2 });
  });

  it('identifiant d\'outil vide : rien', () => {
    const e = etatVide();
    expect(terminerOutil(e, '', true)).toBe(e);
  });

  it('défi fait, point du jour : un compteur chacun', () => {
    expect(releverDefi(etatVide())).toEqual({ ...etatVide(), defisFaits: 1 });
    expect(repondrePointDuJour(etatVide())).toEqual({ ...etatVide(), pointsDuJour: 1 });
  });

  it('somme mise de côté : le total et le nombre de dépôts', () => {
    const e = deposerSomme(deposerSomme(etatVide(), 10.1), 0.2);
    expect(e).toEqual({ ...etatVide(), sommeMiseDeCote: 10.3, depots: 2 });
  });

  it.each([0, -5, Number.NaN, Number.POSITIVE_INFINITY])('somme %s : rien', (s) => {
    const e = etatVide();
    expect(deposerSomme(e, s)).toBe(e);
  });

  it('ne modifie jamais l\'état reçu', () => {
    const e = etatVide();
    const copie = JSON.parse(JSON.stringify(e));
    traverserEnvie(e, J1);
    terminerOutil(e, 'a', true);
    ajouterPhrase(e, 'x', J1);
    deposerSomme(e, 3);
    epinglerIndicateur(e, 'niveau');
    expect(e).toEqual(copie);
  });
});

describe('plafond des envies par jour', () => {
  it(`au-delà de ${PLAFOND_ENVIES_PAR_JOUR} envies le même jour : comptées, sans rapporter`, () => {
    let e = etatVide();
    for (let i = 0; i < 4; i++) e = traverserEnvie(e, J1);
    expect(e.enviesTraversees).toBe(4);
    expect(e.enviesAyantRapporte).toBe(3);
    expect(e.enviesDuJour).toBe(3);
  });

  it('passage de minuit : le compteur du jour repart, le total et les envies ayant rapporté restent', () => {
    let e = etatVide();
    for (let i = 0; i < 5; i++) e = traverserEnvie(e, J1);
    e = traverserEnvie(e, J2);
    expect(e.jourEnvies).toBe(J2);
    expect(e.enviesDuJour).toBe(1);
    expect(e.enviesTraversees).toBe(6);
    expect(e.enviesAyantRapporte).toBe(4);
  });

  it('retour à une date antérieure (heure du téléphone changée) : traité comme un autre jour', () => {
    let e = etatVide();
    for (let i = 0; i < 3; i++) e = traverserEnvie(e, J2);
    e = traverserEnvie(e, J1);
    expect(e.enviesAyantRapporte).toBe(4);
  });

  it('jourLocal suit l\'heure locale', () => {
    expect(jourLocal(new Date(2026, 11, 11, 23, 59))).toBe('2026-12-11');
    expect(jourLocal(new Date(2026, 11, 12, 0, 0))).toBe('2026-12-12');
    expect(jourLocal(new Date(2027, 0, 5, 12))).toBe('2027-01-05');
  });
});

describe('phrases « ce que j\'ai remarqué »', () => {
  it('ajouter : texte nettoyé, date gardée, compte augmenté', () => {
    const e = ajouterPhrase(etatVide(), '  Ce qui m\'a aidé : marcher  ', '2026-12-11T10:00:00.000Z');
    expect(e.phrases).toEqual([{ id: 'p1', texte: 'Ce qui m\'a aidé : marcher', date: '2026-12-11T10:00:00.000Z' }]);
    expect(e.phrasesEcrites).toBe(1);
  });

  it('texte vide : rien', () => {
    const e = etatVide();
    expect(ajouterPhrase(e, '   ', J1)).toBe(e);
  });

  it('effacer retire le texte, pas le compte ; les identifiants ne sont jamais réutilisés', () => {
    let e = ajouterPhrase(etatVide(), 'un', J1);
    e = ajouterPhrase(e, 'deux', J1);
    e = effacerPhrase(e, 'p2');
    expect(e.phrases.map((p) => p.texte)).toEqual(['un']);
    expect(e.phrasesEcrites).toBe(2);
    e = ajouterPhrase(e, 'trois', J1);
    expect(e.phrases.map((p) => p.id)).toEqual(['p1', 'p3']);
    expect(e.phrasesEcrites).toBe(3);
  });

  it('modifier change le texte, garde la date et le compte', () => {
    let e = ajouterPhrase(etatVide(), 'un', J1);
    e = modifierPhrase(e, 'p1', 'un, mieux dit');
    expect(e.phrases).toEqual([{ id: 'p1', texte: 'un, mieux dit', date: J1 }]);
    expect(e.phrasesEcrites).toBe(1);
  });

  it('modifier ou effacer une phrase absente, modifier en vide : rien', () => {
    const e = ajouterPhrase(etatVide(), 'un', J1);
    expect(modifierPhrase(e, 'p9', 'x')).toBe(e);
    expect(modifierPhrase(e, 'p1', '  ')).toBe(e);
    expect(effacerPhrase(e, 'p9')).toBe(e);
  });
});

describe('annonces, réglage, indicateurs', () => {
  it('victoires annoncées : ajoutées sans doublon, jamais retirées', () => {
    let e = marquerVictoiresAnnoncees(etatVide(), ['envies-1', 'envies-1', 'defis-1']);
    expect(e.victoiresAnnoncees).toEqual(['envies-1', 'defis-1']);
    e = marquerVictoiresAnnoncees(e, ['envies-1']);
    expect(e.victoiresAnnoncees).toEqual(['envies-1', 'defis-1']);
  });

  it('dernier niveau annoncé : ne redescend jamais', () => {
    let e = marquerNiveauAnnonce(etatVide(), 3);
    expect(e.dernierNiveauAnnonce).toBe(3);
    e = marquerNiveauAnnonce(e, 2);
    expect(e.dernierNiveauAnnonce).toBe(3);
  });

  it('réglage des points : bascule', () => {
    const e = reglerAffichagePoints(etatVide(), false);
    expect(e.afficherPoints).toBe(false);
    expect(reglerAffichagePoints(e, true).afficherPoints).toBe(true);
  });

  it(`indicateurs : ${MAX_INDICATEURS} au plus, le quatrième est refusé, sans doublon`, () => {
    let e = epinglerIndicateur(etatVide(), 'a');
    e = epinglerIndicateur(e, 'a');
    e = epinglerIndicateur(e, 'b');
    e = epinglerIndicateur(e, 'c');
    const plein = e;
    expect(epinglerIndicateur(plein, 'd')).toBe(plein);
    expect(plein.indicateurs).toEqual(['a', 'b', 'c']);
    e = retirerIndicateur(plein, 'b');
    expect(epinglerIndicateur(e, 'd').indicateurs).toEqual(['a', 'c', 'd']);
  });

  it('indicateurs : seuls ceux que l\'objectif propose comptent dans les trois, aucun choix gardé n\'est effacé', () => {
    const choix = { ...etatVide(), indicateurs: ['a', 'b', 'c'] };
    // « a » et « b » ne sont plus proposés : « c » est seul à l'écran, deux places restent libres.
    const proposes = ['c', 'd', 'e', 'f'];
    const un = epinglerIndicateur(choix, 'd', proposes);
    expect(un.indicateurs).toEqual(['a', 'b', 'c', 'd']);
    const deux = epinglerIndicateur(un, 'e', proposes);
    expect(deux.indicateurs).toEqual(['a', 'b', 'c', 'd', 'e']);
    // Trois proposés épinglés : le quatrième est refusé.
    expect(epinglerIndicateur(deux, 'f', proposes)).toBe(deux);
  });
});

describe('propriété : aucun compteur cumulatif ne diminue', () => {
  /** Générateur pseudo-aléatoire à graine (mulberry32) : tirages reproductibles. */
  function aleatoire(graine: number): () => number {
    let a = graine;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const JOURS = ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'];
  const OUTILS = ['outil-surfer', 'outil-respiration', 'outil-tirelire'];

  type Geste = (e: EtatProgression, r: () => number) => EtatProgression;
  const choisir = <T,>(liste: readonly T[], r: () => number): T => liste[Math.floor(r() * liste.length)];
  const GESTES: Geste[] = [
    (e, r) => traverserEnvie(e, choisir(JOURS, r)),
    (e, r) => terminerOutil(e, choisir(OUTILS, r), r() < 0.5),
    (e) => releverDefi(e),
    (e) => repondrePointDuJour(e),
    (e, r) => ajouterPhrase(e, choisir(['un', 'deux', ''], r), '2026-12-11T10:00:00.000Z'),
    (e, r) => (e.phrases.length ? modifierPhrase(e, choisir(e.phrases, r).id, 'modifiée') : e),
    (e, r) => (e.phrases.length ? effacerPhrase(e, choisir(e.phrases, r).id) : e),
    (e, r) => deposerSomme(e, choisir([5, 12.5, 0, -3], r)),
    (e, r) => marquerVictoiresAnnoncees(e, [choisir(['envies-1', 'defis-1', 'outils-1'], r)]),
    (e, r) => marquerNiveauAnnonce(e, Math.floor(r() * 8)),
    (e, r) => reglerAffichagePoints(e, r() < 0.5),
    (e, r) => epinglerIndicateur(e, choisir(['niveau', 'envies-traversees', 'une-raison', 'defi-en-cours'], r)),
    (e, r) => (e.indicateurs.length ? retirerIndicateur(e, choisir(e.indicateurs, r)) : e),
    // Aller-retour par le disque : la relecture ne fait rien baisser non plus.
    (e) => normaliserProgression(JSON.parse(JSON.stringify(e))),
  ];

  it.each([1, 2, 3, 4, 5, 6, 7, 8])('suite tirée n° %i (300 gestes)', (graine) => {
    const r = aleatoire(graine);
    let e = etatVide();
    for (let i = 0; i < 300; i++) {
      const avant = cumulatifs(e);
      e = choisir(GESTES, r)(e, r);
      const apres = cumulatifs(e);
      for (const [cle, valeur] of Object.entries(avant)) {
        expect(apres[cle], `${cle} après le geste ${i}`).toBeGreaterThanOrEqual(valeur);
      }
      expect(e.enviesDuJour).toBeLessThanOrEqual(PLAFOND_ENVIES_PAR_JOUR);
      expect(e.enviesAyantRapporte).toBeLessThanOrEqual(e.enviesTraversees);
      expect(e.indicateurs.length).toBeLessThanOrEqual(MAX_INDICATEURS);
    }
  });
});

describe('lecture tolérante', () => {
  it.each([null, undefined, 'x', 3, [], true])('forme inattendue %j → état vide', (brut) => {
    expect(normaliserProgression(brut)).toEqual(etatVide());
  });

  it('chaque champ abîmé retombe sur sa valeur vide, sans emporter les autres', () => {
    const e = normaliserProgression({
      enviesTraversees: 7,
      enviesAyantRapporte: 'beaucoup',
      enviesDuJour: 99,
      jourEnvies: 12,
      outils: { 'outil-surfer': 3, 'outil-x': -1, '': 2, 'outil-y': 1.5 },
      outilsHorsEnvie: -2,
      defisFaits: 2,
      pointsDuJour: null,
      phrases: [
        { id: 'p1', texte: 'bien', date: J1 },
        { id: 'p1', texte: 'doublon', date: J1 },
        { id: 'p2', texte: '  ', date: J1 },
        { id: 'p3', texte: 'sans date' },
        'texte seul',
      ],
      phrasesEcrites: 0,
      sommeMiseDeCote: 'cent',
      depots: 3,
      victoiresAnnoncees: ['envies-1', 4, 'envies-1'],
      dernierNiveauAnnonce: 0,
      afficherPoints: 'non',
      indicateurs: ['a', 'b', 'a', 'c', 'd'],
    });
    expect(e).toEqual({
      enviesTraversees: 7,
      enviesAyantRapporte: 0,
      jourEnvies: '',
      enviesDuJour: PLAFOND_ENVIES_PAR_JOUR,
      outils: { 'outil-surfer': 3 },
      outilsHorsEnvie: 0,
      defisFaits: 2,
      journeesSansTabacComptees: 0,
      pointsDuJour: 0,
      phrases: [{ id: 'p1', texte: 'bien', date: J1 }],
      phrasesEcrites: 1,
      sommeMiseDeCote: 0,
      depots: 3,
      victoiresAnnoncees: ['envies-1'],
      dernierNiveauAnnonce: 1,
      afficherPoints: true,
      indicateurs: ['a', 'b', 'c', 'd'],
    });
  });

  it('les envies ayant rapporté ne dépassent pas le total d\'envies', () => {
    expect(normaliserProgression({ enviesTraversees: 2, enviesAyantRapporte: 9 }).enviesAyantRapporte).toBe(2);
  });

  it('JSON illisible sur le disque → état vide', () => {
    fake.store.set(CLE_PROGRESSION, '{pas du json');
    expect(lireProgression()).toEqual(etatVide());
  });

  it('stockage indisponible → état vide en lecture, échec en écriture', () => {
    delete g.localStorage;
    expect(lireProgression()).toEqual(etatVide());
    expect(ecrireProgression(traverserEnvie(etatVide(), J1))).toEqual({ ok: false, motif: 'stockage' });
  });

  it('stockage plein → échec en écriture, rien n\'est changé sur le disque', () => {
    expect(ecrireProgression(releverDefi(etatVide()))).toEqual({ ok: true });
    fake.plein = true;
    expect(ecrireProgression(releverDefi(releverDefi(etatVide())))).toEqual({ ok: false, motif: 'stockage' });
    expect(lireProgression().defisFaits).toBe(1);
  });
});

describe('écriture, export, restauration, effacement', () => {
  function etatRempli(): EtatProgression {
    let e = etatVide();
    e = traverserEnvie(e, J1);
    e = terminerOutil(e, 'outil-surfer', true);
    e = releverDefi(e);
    e = repondrePointDuJour(e);
    e = ajouterPhrase(e, 'Ce qui m\'a aidé : sortir', '2026-12-11T09:00:00.000Z');
    e = deposerSomme(e, 20);
    e = marquerVictoiresAnnoncees(e, ['envies-1']);
    e = reglerAffichagePoints(e, false);
    e = epinglerIndicateur(e, 'envies-traversees');
    return e;
  }

  it('écrire puis relire rend le même état, sous la clé etp.patient.progression', () => {
    const e = etatRempli();
    expect(ecrireProgression(e)).toEqual({ ok: true });
    expect(fake.store.has(CLE_PROGRESSION)).toBe(true);
    expect(CLE_PROGRESSION.startsWith('etp.')).toBe(true);
    expect(lireProgression()).toEqual(e);
  });

  it('la clé est exportée, puis restaurée à l\'identique après un effacement', () => {
    const e = etatRempli();
    ecrireProgression(e);
    const sauvegarde = JSON.parse(JSON.stringify(exporterDonnees()));
    expect(Object.keys(sauvegarde.donnees)).toContain(CLE_PROGRESSION);
    effacerDonneesPatient();
    expect(lireProgression()).toEqual(etatVide());
    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lireProgression()).toEqual(e);
  });

  it('« tout effacer » supprime la clé : tout revient à zéro', () => {
    ecrireProgression(etatRempli());
    effacerDonneesPatient();
    expect(fake.store.has(CLE_PROGRESSION)).toBe(false);
    expect(lireProgression()).toEqual(etatVide());
  });
});
