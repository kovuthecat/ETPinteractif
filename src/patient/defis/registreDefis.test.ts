import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { OUTILS } from '../../content/tabac/outils';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import { OBJECTIFS } from '../objectif/objectif';
import { etatVide as progressionVide } from '../progression/gestes';
import docL3 from '../../../docs/patient/L3-tenir.md?raw';
import Defis from './Defis';
import {
  CLE_DEFIS,
  DEFIS,
  changerDeDefi,
  choisirDefi,
  compterDateChoisie,
  defiEnCours,
  defiPropose,
  defisFaits,
  ecrireDefis,
  etatDefisVide,
  jeLaiFait,
  lireDefis,
  normaliserDefis,
  ordreDePropositions,
  tousLesDefis,
  trouverDefi,
  type EtatDefis,
} from './registreDefis';

/** Faux `localStorage` minimal (même forme que dans `gestes.test.ts`) ; `plein` fait lever `setItem`. */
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

const rien = () => {};

function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');
}

// ---------------------------------------------------------------------------------------
// Les listes
// ---------------------------------------------------------------------------------------

describe('les trois listes de défis', () => {
  it('comptent 5, 5 et 5 défis (L3 §F ; P18 : « Noter chaque cigarette pendant une semaine » retiré)', () => {
    expect(DEFIS.diminue).toHaveLength(5);
    expect(DEFIS.prepare).toHaveLength(5);
    expect(DEFIS.arrete).toHaveLength(5);
  });

  it("P18 : `prepare-observation` n'est plus dans le registre — ni proposé, ni tiré, à aucun rang", () => {
    expect(trouverDefi('prepare-observation')).toBeUndefined();
    expect(tousLesDefis().map((d) => d.id)).not.toContain('prepare-observation');
    expect(tousLesDefis().map((d) => d.libelle)).not.toContain('Noter chaque cigarette pendant une semaine.');
    for (const date of [undefined, null, '2026-12-28']) {
      const ids = ordreDePropositions('prepare', etatDefisVide(), date).map((d) => d.id);
      expect(ids).not.toContain('prepare-observation');
      for (let r = 0; r < 12; r++) expect(defiPropose('prepare', etatDefisVide(), r, date)?.id).not.toBe('prepare-observation');
    }
  });

  it('P18 : un état qui le garde (en cours, ou fait) se relit sans erreur ; un autre défi est proposé à sa place', () => {
    const ancien = { enCours: { prepare: 'prepare-observation', diminue: 'diminue-voiture' }, faits: ['prepare-observation', 'prepare-date'] };
    let lu: ReturnType<typeof normaliserDefis> | undefined;
    expect(() => {
      lu = normaliserDefis(JSON.parse(JSON.stringify(ancien)));
    }).not.toThrow();
    expect(lu!.enCours).toEqual({ diminue: 'diminue-voiture' });
    expect(defiEnCours('prepare', lu!)).toBeUndefined();
    expect(defisFaits(lu!).map((d) => d.id)).toEqual(['prepare-date']);
    expect(defiPropose('prepare', lu!, 0, null)).toBeDefined();
    expect(choisirDefi(lu!, 'prepare', 'prepare-observation')).toBe(lu);
  });

  it('ont des identifiants uniques, sur les trois listes', () => {
    const ids = tousLesDefis().map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('reprennent les libellés de L3-tenir.md §F mot pour mot (anti-raccourci : le doc est lu tel quel)', () => {
    for (const d of tousLesDefis()) expect(docL3, d.id).toContain(`« ${d.libelle} »`);
  });

  it("rattachent chaque défi à un outil qui existe, par identifiant (jamais par le titre affiché)", () => {
    const ids = new Set(OUTILS.map((o) => o.id));
    for (const d of tousLesDefis()) {
      if (d.lien?.type === 'outil') expect(ids.has(d.lien.id), `${d.id} → ${d.lien.id}`).toBe(true);
    }
    // Les titres ont changé en vague 1 : aucun identifiant n'est un titre.
    for (const d of tousLesDefis()) {
      if (d.lien?.type === 'outil') expect(d.lien.id).toMatch(/^outil-[a-z0-9-]+$/);
    }
  });

  it("rattachent « Protocole de L2 » à l'écran « Bien utiliser mes substituts » de Comprendre, et « Choisir ma date » à « Mon objectif »", () => {
    const protocole = tousLesDefis().filter((d) => d.lien?.type === 'comprendre');
    expect(protocole.map((d) => d.id)).toEqual(['prepare-substituts', 'diminue-substitut']);
    for (const d of protocole) {
      expect(d.lien).toMatchObject({ cible: { liste: 'protocole' }, titre: 'Bien utiliser mes substituts' });
    }
    expect(tousLesDefis().filter((d) => d.lien === null).map((d) => d.id)).toEqual([]);
    expect(tousLesDefis().filter((d) => d.lien?.type === 'objectif').map((d) => d.id)).toEqual(['prepare-date']);
    expect(DEFIS.prepare[0].lien).toEqual({ type: 'objectif', vers: 'prepare', titre: 'Mon objectif' });
  });

  it("« Je n'y suis pas encore » n'a aucun défi, et rien ne plante (P18)", () => {
    expect(DEFIS.reflexion).toEqual([]);
    // `tousLesDefis` parcourt les quatre objectifs (son flatMap planterait sur une entrée absente).
    expect(tousLesDefis()).toHaveLength(DEFIS.diminue.length + DEFIS.prepare.length + DEFIS.arrete.length);
    const vide = etatDefisVide();
    expect(ordreDePropositions('reflexion', vide)).toEqual([]);
    for (let r = 0; r < 3; r++) expect(defiPropose('reflexion', vide, r)).toBeUndefined();
    expect(defiEnCours('reflexion', vide)).toBeUndefined();
    expect(choisirDefi(vide, 'reflexion', 'arrete-bouger')).toBe(vide);
    // Un défi en cours écrit pour « reflexion » (donnée abîmée) est écarté à la lecture.
    expect(normaliserDefis({ enCours: { reflexion: 'arrete-bouger' }, faits: [] }).enCours).toEqual({});
    // La carte ne rend rien, même avec des défis faits pour un autre objectif.
    ecrireDefis({ enCours: {}, faits: ['arrete-bouger'] });
    const html = renderToStaticMarkup(
      createElement(Defis, { objectif: 'reflexion', onOuvrirOutil: rien, onOuvrirComprendre: rien, onOuvrirMonObjectif: rien }),
    );
    expect(html).toBe('');
  });

  it('gardent « Prévenir l\'entourage » pour « je prépare » (G1 n° 12)', () => {
    expect(DEFIS.prepare.map((d) => d.id)).toContain('prepare-entourage');
  });

  it('ne contiennent aucun chiffre de cigarettes à atteindre, aucun « % », aucune réduction de moitié', () => {
    for (const d of tousLesDefis()) {
      expect(d.libelle, d.id).not.toMatch(/\d/);
      expect(d.libelle, d.id).not.toContain('%');
      expect(d.libelle, d.id).not.toMatch(/moiti[ée]|pour\s+cent|cigarettes?\s+(?:par|\/)\s*jour/i);
    }
  });

  it('ne disent ni dose, ni marque, ni constat sur la personne (contrôle partagé des textes patient)', () => {
    for (const d of tousLesDefis()) expect(controlerTexte(d.libelle), d.id).toEqual([]);
  });

  it('le contrôle rougit sur un libellé fautif (anti-raccourci)', () => {
    expect(controlerTexte('Passer à 5 cigarettes par jour.').map((i) => i.regle)).toContain('seuil de consommation');
    expect(controlerTexte('Un patch de 21 mg.').map((i) => i.regle)).toContain('valeur en mg');
  });
});

// ---------------------------------------------------------------------------------------
// Transitions
// ---------------------------------------------------------------------------------------

describe('un seul défi à la fois', () => {
  it('« Choisir ce défi » met le défi en cours, et en remplace un autre du même objectif', () => {
    let e = choisirDefi(etatDefisVide(), 'arrete', 'arrete-bouger');
    expect(defiEnCours('arrete', e)?.id).toBe('arrete-bouger');
    e = choisirDefi(e, 'arrete', 'arrete-respirer');
    expect(defiEnCours('arrete', e)?.id).toBe('arrete-respirer');
    expect(e.enCours).toEqual({ arrete: 'arrete-respirer' });
  });

  it("refuse un défi qui n'est pas dans la liste de l'objectif", () => {
    const vide = etatDefisVide();
    expect(choisirDefi(vide, 'arrete', 'diminue-moment')).toBe(vide);
    expect(choisirDefi(vide, 'arrete', 'inconnu')).toBe(vide);
  });

  it('« Changer de défi » laisse le défi de côté : rien n\'est compté, rien n\'est fait', () => {
    const e = changerDeDefi(choisirDefi(etatDefisVide(), 'diminue', 'diminue-journee'), 'diminue');
    expect(defiEnCours('diminue', e)).toBeUndefined();
    expect(e.faits).toEqual([]);
  });

  it('« Un autre » fait défiler les propositions en boucle, les défis déjà faits en dernier', () => {
    const vide = etatDefisVide();
    const ids = DEFIS.arrete.map((d) => d.id);
    expect(Array.from({ length: ids.length + 1 }, (_, r) => defiPropose('arrete', vide, r)?.id)).toEqual([...ids, ids[0]]);

    const avecUnFait: EtatDefis = { enCours: {}, faits: ['arrete-attendre'] };
    expect(ordreDePropositions('arrete', avecUnFait).map((d) => d.id)).toEqual([
      'arrete-bouger',
      'arrete-respirer',
      'arrete-refuser',
      'arrete-recompenser',
      'arrete-attendre',
    ]);
    expect(defiPropose('arrete', avecUnFait, 0)?.id).toBe('arrete-bouger');
  });
});

describe('« Je l\'ai fait »', () => {
  it('le défi rejoint les défis faits, n\'est plus en cours, et le geste s\'enregistre', () => {
    const choisi = choisirDefi(etatDefisVide(), 'arrete', 'arrete-refuser');
    const suite = jeLaiFait(choisi, progressionVide(), 'arrete');
    expect(suite.fait).toBe(true);
    expect(suite.defis.faits).toEqual(['arrete-refuser']);
    expect(defiEnCours('arrete', suite.defis)).toBeUndefined();
    expect(suite.progression.defisFaits).toBe(1);
  });

  it('deux fois de suite ne duplique rien et ne compte qu\'un geste', () => {
    const choisi = choisirDefi(etatDefisVide(), 'arrete', 'arrete-refuser');
    const une = jeLaiFait(choisi, progressionVide(), 'arrete');
    const deux = jeLaiFait(une.defis, une.progression, 'arrete');
    expect(deux.fait).toBe(false);
    expect(deux.defis).toBe(une.defis);
    expect(deux.progression.defisFaits).toBe(1);
    expect(deux.defis.faits).toEqual(['arrete-refuser']);
  });

  it("un défi fait peut se refaire : il ne compte qu'une fois dans la liste, mais chaque fois comme un geste", () => {
    let e = choisirDefi(etatDefisVide(), 'arrete', 'arrete-refuser');
    let p = progressionVide();
    const premiere = jeLaiFait(e, p, 'arrete');
    e = choisirDefi(premiere.defis, 'arrete', 'arrete-refuser');
    p = premiere.progression;
    const seconde = jeLaiFait(e, p, 'arrete');
    expect(seconde.fait).toBe(true);
    expect(seconde.defis.faits).toEqual(['arrete-refuser']);
    expect(defisFaits(seconde.defis)).toHaveLength(1);
    expect(seconde.progression.defisFaits).toBe(2);
  });

  it('sans défi en cours, rien ne change', () => {
    const vide = etatDefisVide();
    const p = progressionVide();
    const suite = jeLaiFait(vide, p, 'diminue');
    expect(suite).toEqual({ defis: vide, progression: p, fait: false });
  });
});

describe('« Choisir ma date d\'arrêt » suit la date choisie (R7)', () => {
  const DATE = '2026-12-14';
  const idsPropose = (e: EtatDefis, date?: string | null) =>
    ordreDePropositions('prepare', e, date).map((d) => d.id);

  it('(a) date choisie, rien de pris : le défi n\'est proposé à aucun rang', () => {
    const vide = etatDefisVide();
    expect(idsPropose(vide, DATE)).not.toContain('prepare-date');
    expect(idsPropose(vide, DATE)).toHaveLength(DEFIS.prepare.length - 1);
    for (let r = 0; r < 12; r++) expect(defiPropose('prepare', vide, r, DATE)?.id).not.toBe('prepare-date');
    // Même déjà fait : il ne se repropose pas quand la date est là.
    expect(idsPropose({ enCours: {}, faits: ['prepare-date'] }, DATE)).not.toContain('prepare-date');
  });

  it('(b) sans date (absente ou null) : il est proposé en tête, comme avant', () => {
    for (const date of [undefined, null]) {
      expect(defiPropose('prepare', etatDefisVide(), 0, date)?.id).toBe('prepare-date');
    }
  });

  it('(c) en cours, puis date choisie : compté fait avec son geste, une seule fois, plus en cours', () => {
    const pris = choisirDefi(etatDefisVide(), 'prepare', 'prepare-date');
    expect(defiEnCours('prepare', pris, DATE)).toBeUndefined();
    const suite = compterDateChoisie(pris, progressionVide(), 'prepare', DATE);
    expect(suite.fait).toBe(true);
    expect(suite.defis.faits).toEqual(['prepare-date']);
    expect(defiEnCours('prepare', suite.defis)).toBeUndefined();
    expect(suite.progression.defisFaits).toBe(1);
    const encore = compterDateChoisie(suite.defis, suite.progression, 'prepare', DATE);
    expect(encore.fait).toBe(false);
    expect(encore.progression.defisFaits).toBe(1);
  });

  it('(c) rien à compter sans date, ou si le défi pris est un autre', () => {
    const pris = choisirDefi(etatDefisVide(), 'prepare', 'prepare-date');
    expect(compterDateChoisie(pris, progressionVide(), 'prepare', undefined).fait).toBe(false);
    expect(compterDateChoisie(pris, progressionVide(), 'prepare', null).fait).toBe(false);
    expect(defiEnCours('prepare', pris, null)?.id).toBe('prepare-date');
    const autre = choisirDefi(etatDefisVide(), 'prepare', 'prepare-si-alors');
    expect(compterDateChoisie(autre, progressionVide(), 'prepare', DATE).fait).toBe(false);
    expect(compterDateChoisie(pris, progressionVide(), 'arrete', DATE).fait).toBe(false);
  });

  it('(d) date retirée ensuite : il redevient proposable s\'il n\'est pas déjà fait', () => {
    const vide = etatDefisVide();
    expect(idsPropose(vide, DATE)).not.toContain('prepare-date');
    expect(idsPropose(vide, null)[0]).toBe('prepare-date');
    // Déjà dans les faits : proposable, mais en dernier (un défi fait peut se refaire).
    const fait: EtatDefis = { enCours: {}, faits: ['prepare-date'] };
    const ids = idsPropose(fait, undefined);
    expect(ids).toContain('prepare-date');
    expect(ids[ids.length - 1]).toBe('prepare-date');
  });
});

describe('changer d\'objectif', () => {
  it("ne perd aucun défi fait, et met de côté (sans le compter) le défi en cours de l'autre objectif", () => {
    let e = choisirDefi(etatDefisVide(), 'diminue', 'diminue-journee');
    let p = progressionVide();
    ({ defis: e, progression: p } = jeLaiFait(e, p, 'diminue'));
    e = choisirDefi(e, 'diminue', 'diminue-moment'); // en cours, pas fait
    e = choisirDefi(e, 'arrete', 'arrete-bouger');
    ({ defis: e, progression: p } = jeLaiFait(e, p, 'arrete'));

    // L'objectif devient « arrête » : ses défis faits ET ceux de « diminue » restent affichés.
    expect(defisFaits(e).map((d) => d.id)).toEqual(['diminue-journee', 'arrete-bouger']);
    // Le défi en cours de « diminue » est resté de côté, intact ; « arrête » n'en a plus.
    expect(defiEnCours('diminue', e)?.id).toBe('diminue-moment');
    expect(defiEnCours('arrete', e)).toBeUndefined();
    expect(p.defisFaits).toBe(2);
  });
});

// ---------------------------------------------------------------------------------------
// Lecture tolérante
// ---------------------------------------------------------------------------------------

describe('lecture tolérante', () => {
  it('une forme inattendue donne l\'état vide', () => {
    for (const brut of [null, undefined, 42, 'x', [1, 2], true]) {
      expect(normaliserDefis(brut)).toEqual(etatDefisVide());
    }
  });

  it('garde les champs valides, écarte les autres sans emporter le reste', () => {
    const e = normaliserDefis({
      enCours: { arrete: 'arrete-bouger', diminue: 'arrete-bouger', prepare: 12, inconnu: 'x' },
      faits: ['arrete-attendre', 'arrete-attendre', '', 7, null, 'diminue-moment'],
    });
    expect(e.enCours).toEqual({ arrete: 'arrete-bouger' });
    expect(e.faits).toEqual(['arrete-attendre', 'diminue-moment']);
    expect(normaliserDefis({ enCours: 'x', faits: ['arrete-bouger'] })).toEqual({ enCours: {}, faits: ['arrete-bouger'] });
    expect(normaliserDefis({ enCours: { arrete: 'arrete-bouger' }, faits: 'x' })).toEqual({
      enCours: { arrete: 'arrete-bouger' },
      faits: [],
    });
  });

  it('un défi fait inconnu est gardé sur le disque mais non affiché', () => {
    const e = normaliserDefis({ faits: ['arrete-bouger', 'defi-d-une-version-future'] });
    expect(e.faits).toEqual(['arrete-bouger', 'defi-d-une-version-future']);
    expect(defisFaits(e).map((d) => d.id)).toEqual(['arrete-bouger']);
  });

  it('JSON illisible → état vide ; stockage indisponible → état vide en lecture, échec en écriture', () => {
    fake.store.set(CLE_DEFIS, '{pas du json');
    expect(lireDefis()).toEqual(etatDefisVide());
    delete g.localStorage;
    expect(lireDefis()).toEqual(etatDefisVide());
    expect(ecrireDefis(choisirDefi(etatDefisVide(), 'arrete', 'arrete-bouger'))).toEqual({ ok: false });
  });

  it('stockage plein → échec en écriture, rien n\'est changé sur le disque', () => {
    const un = choisirDefi(etatDefisVide(), 'arrete', 'arrete-bouger');
    expect(ecrireDefis(un)).toEqual({ ok: true });
    fake.plein = true;
    expect(ecrireDefis(choisirDefi(un, 'arrete', 'arrete-refuser'))).toEqual({ ok: false });
    expect(lireDefis()).toEqual(un);
  });
});

// ---------------------------------------------------------------------------------------
// Export, restauration, effacement
// ---------------------------------------------------------------------------------------

describe('la clé etp.patient.defis', () => {
  function etatRempli(): EtatDefis {
    let e = choisirDefi(etatDefisVide(), 'arrete', 'arrete-bouger');
    ({ defis: e } = jeLaiFait(e, progressionVide(), 'arrete'));
    e = choisirDefi(e, 'diminue', 'diminue-journee');
    return e;
  }

  it('est la clé etp.patient.defis, sous le préfixe des données exportables', () => {
    expect(CLE_DEFIS).toBe('etp.patient.defis');
    expect(CLE_DEFIS.startsWith('etp.')).toBe(true);
  });

  it('écrire puis relire rend le même état', () => {
    const e = etatRempli();
    expect(ecrireDefis(e)).toEqual({ ok: true });
    expect(lireDefis()).toEqual(e);
  });

  it('est exportée, puis restaurée à l\'identique après un effacement', () => {
    const e = etatRempli();
    ecrireDefis(e);
    const sauvegarde = JSON.parse(JSON.stringify(exporterDonnees()));
    expect(Object.keys(sauvegarde.donnees)).toContain(CLE_DEFIS);
    effacerDonneesPatient();
    expect(lireDefis()).toEqual(etatDefisVide());
    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lireDefis()).toEqual(e);
  });

  it('« tout effacer » supprime la clé : tout revient à zéro', () => {
    ecrireDefis(etatRempli());
    effacerDonneesPatient();
    expect(fake.store.has(CLE_DEFIS)).toBe(false);
    expect(lireDefis()).toEqual(etatDefisVide());
  });
});

// ---------------------------------------------------------------------------------------
// Rendu
// ---------------------------------------------------------------------------------------

describe('rendu de la carte', () => {
  const rendre = (objectif: (typeof OBJECTIFS)[number] | null, datePrevue?: string) =>
    texte(
      renderToStaticMarkup(
        createElement(Defis, {
          objectif,
          onOuvrirOutil: rien,
          onOuvrirComprendre: rien,
          onOuvrirMonObjectif: rien,
          datePrevue,
        }),
      ),
    );

  it('sans objectif : aucun défi, rien n\'est rendu', () => {
    expect(rendre(null)).toBe('');
  });

  it.each(OBJECTIFS.filter((o) => o !== 'reflexion'))('%s, aucun défi en cours : un défi proposé, « Choisir ce défi », « Un autre »', (objectif) => {
    const t = rendre(objectif);
    expect(t).toContain(DEFIS[objectif][0].libelle);
    expect(t).toContain('Choisir ce défi');
    expect(t).toContain('Un autre');
    expect(t).not.toContain("Je l'ai fait");
    expect(t).not.toContain('Défis faits');
  });

  it("un défi en cours : son libellé, le lien vers son outil par son titre actuel, « Je l'ai fait », « Changer de défi »", () => {
    ecrireDefis(choisirDefi(etatDefisVide(), 'arrete', 'arrete-bouger'));
    const t = rendre('arrete');
    expect(t).toContain(DEFIS.arrete[1].libelle);
    expect(t).toContain('Ouvrir « Bouger 10 minutes »');
    expect(t).toContain("Je l'ai fait");
    expect(t).toContain('Changer de défi');
    expect(t).not.toContain('Choisir ce défi');
  });

  it("« Protocole de L2 » ouvre « Bien utiliser mes substituts » ; « Choisir ma date » ouvre « Mon objectif »", () => {
    ecrireDefis(choisirDefi(choisirDefi(etatDefisVide(), 'diminue', 'diminue-substitut'), 'prepare', 'prepare-date'));
    expect(rendre('diminue')).toContain('Ouvrir « Bien utiliser mes substituts »');
    expect(rendre('prepare')).toContain('Ouvrir « Mon objectif »');
  });

  it("date choisie : « Choisir ma date » n'est ni proposé ni affiché « en cours » (R7)", () => {
    const t = rendre('prepare', '2026-12-14');
    expect(t).not.toContain(DEFIS.prepare[0].libelle);
    expect(t).toContain(DEFIS.prepare[1].libelle);
    ecrireDefis(choisirDefi(etatDefisVide(), 'prepare', 'prepare-date'));
    const pris = rendre('prepare', '2026-12-14');
    expect(pris).not.toContain(DEFIS.prepare[0].libelle);
    expect(pris).not.toContain("Je l'ai fait");
    expect(rendre('prepare')).toContain(DEFIS.prepare[0].libelle);
  });

  it('les défis faits sont rappelés dessous, tous objectifs confondus, sans date ni total', () => {
    ecrireDefis({ enCours: {}, faits: ['diminue-journee', 'arrete-bouger'] });
    const t = rendre('arrete');
    expect(t).toContain('Défis faits');
    expect(t).toContain(DEFIS.diminue[1].libelle);
    expect(t).toContain(DEFIS.arrete[1].libelle);
    // Aucune date, aucun total.
    expect(t).not.toMatch(/\d{4}|\d{1,2}\s*(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/i);
    expect(t).not.toMatch(/\bfait\s+\d+\s+fois|\b\d+\s+défis?\b/i);
  });
});
