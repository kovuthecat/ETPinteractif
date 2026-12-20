import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient, listerClesDonnees } from '../lib/storage';
import { changerObjectif, OBJECTIF_VIDE } from '../objectif/objectif';
import {
  GROUPES,
  PENSEES,
  PENSEE_JUSTE_UNE,
  REPONSE_DIMINUE,
  reponsesProposees,
  tousLesRenvois,
  trouverPensee,
} from './contenu';
import {
  CLE_PENSEES,
  PENSEES_VIDES,
  aUneReponseGardee,
  ajouterPenseeLibre,
  basculerPensee,
  cartes,
  changerReponse,
  cleLibre,
  ecrirePensees,
  lirePensees,
  MAX_PENSEE_LIBRE,
  noterPensee,
  aPreparer,
  normaliserPensees,
  reponseDe,
  retirerPenseeLibre,
} from './pensees';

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

const REPONSE_STRESS = "Le stress et l'envie arrivent ensemble, mais l'un n'oblige pas l'autre.";
const REPONSE_JUSTE_UNE = 'Je connais la pensée « juste une ». Je peux attendre un peu avant de décider.';

describe('normaliserPensees : lecture défensive', () => {
  it.each([null, undefined, 'x', 3, [], { cochees: 'juste-une' }, { reponses: [] }])('forme abîmée %j → vide', (brut) => {
    expect(normaliserPensees(brut)).toEqual(PENSEES_VIDES);
  });

  it('garde les champs valides et écarte les autres', () => {
    expect(
      normaliserPensees({
        cochees: ['juste-une', 4, '  ', 'juste-une', 'pas-me-calmer'],
        libres: ['  Mes mains  ', 7, ''],
        reponses: { 'juste-une': 'Une pause.', 'pas-me-calmer': 12, 'ne-vais-pas-tenir': '' },
      }),
    ).toEqual({
      cochees: ['juste-une', 'pas-me-calmer'],
      libres: ['Mes mains'],
      reponses: { 'juste-une': 'Une pause.' },
    });
  });

  it('un champ abîmé n’emporte pas les autres', () => {
    expect(normaliserPensees({ cochees: 'oups', libres: ['Mes mains'], reponses: { 'juste-une': 'Une pause.' } })).toEqual({
      cochees: [],
      libres: ['Mes mains'],
      reponses: { 'juste-une': 'Une pause.' },
    });
    expect(normaliserPensees({ cochees: ['juste-une'], libres: 4, reponses: 'non' })).toEqual({
      cochees: ['juste-une'],
      libres: [],
      reponses: {},
    });
  });

  it('sans rien d’écrit, la lecture donne « vide » ; une valeur JSON invalide aussi', () => {
    expect(lirePensees()).toEqual(PENSEES_VIDES);
    localStorage.setItem(CLE_PENSEES, '{pas du json');
    expect(lirePensees()).toEqual(PENSEES_VIDES);
  });
});

describe('cocher, décocher, recocher', () => {
  it('cocher ajoute dans l’ordre du choix, décocher retire', () => {
    const a = basculerPensee(PENSEES_VIDES, 'juste-une');
    const b = basculerPensee(a, 'ne-vais-pas-tenir');
    expect(b.cochees).toEqual(['juste-une', 'ne-vais-pas-tenir']);
    expect(basculerPensee(b, 'juste-une').cochees).toEqual(['ne-vais-pas-tenir']);
  });

  it('aucune limite : neuf pensées se cochent', () => {
    let p = PENSEES_VIDES;
    for (const pensee of PENSEES) p = basculerPensee(p, pensee.id);
    expect(p.cochees).toHaveLength(9);
  });

  it('décocher GARDE la réponse, recocher la retrouve', () => {
    let p = basculerPensee(PENSEES_VIDES, 'juste-une');
    p = changerReponse(p, 'juste-une', REPONSE_JUSTE_UNE);
    p = basculerPensee(p, 'juste-une');
    expect(p.cochees).toEqual([]);
    expect(reponseDe(p, 'juste-une')).toBe(REPONSE_JUSTE_UNE);
    expect(cartes(p)).toEqual([]);
    p = basculerPensee(p, 'juste-une');
    expect(p.cochees).toEqual(['juste-une']);
    expect(reponseDe(p, 'juste-une')).toBe(REPONSE_JUSTE_UNE);
    expect(cartes(p)).toEqual([{ pensee: trouverPensee('juste-une')?.texte, reponse: REPONSE_JUSTE_UNE }]);
  });

  it('une réponse vidée est retirée ; les espaces tapés en route sont gardés', () => {
    let p = changerReponse(PENSEES_VIDES, 'juste-une', ' ');
    expect(reponseDe(p, 'juste-une')).toBe(' ');
    p = changerReponse(p, 'juste-une', '');
    expect(p.reponses).toEqual({});
  });

  it('ne modifie jamais l’état reçu', () => {
    const avant = basculerPensee(PENSEES_VIDES, 'juste-une');
    const copie = JSON.parse(JSON.stringify(avant));
    basculerPensee(avant, 'ne-vais-pas-tenir');
    changerReponse(avant, 'juste-une', 'x');
    ajouterPenseeLibre(avant, 'Mes mains');
    retirerPenseeLibre(avant, 'Mes mains');
    expect(avant).toEqual(copie);
    expect(PENSEES_VIDES).toEqual({ cochees: [], libres: [], reponses: {} });
  });
});

describe('les pensées écrites par la personne', () => {
  it('ajoute (espaces de bord retirés), refuse le vide et le doublon', () => {
    let p = ajouterPenseeLibre(PENSEES_VIDES, '  Je ne suis pas fait·e pour ça  ');
    expect(p.libres).toEqual(['Je ne suis pas fait·e pour ça']);
    expect(ajouterPenseeLibre(p, '   ')).toBe(p);
    expect(ajouterPenseeLibre(p, 'Je ne suis pas fait·e pour ça')).toBe(p);
    p = ajouterPenseeLibre(p, 'Autre');
    expect(p.libres).toHaveLength(2);
  });

  it('retirer une pensée écrite retire aussi sa réponse, jamais celle d’une autre', () => {
    let p = ajouterPenseeLibre(PENSEES_VIDES, 'Mes mains');
    p = changerReponse(p, cleLibre('Mes mains'), 'Je serre une balle.');
    p = changerReponse(p, 'juste-une', REPONSE_JUSTE_UNE);
    p = retirerPenseeLibre(p, 'Mes mains');
    expect(p.libres).toEqual([]);
    expect(p.reponses).toEqual({ 'juste-une': REPONSE_JUSTE_UNE });
  });

  it('la clé d’une pensée écrite ne peut pas être celle d’une pensée de la liste', () => {
    for (const pensee of PENSEES) expect(cleLibre(pensee.id)).not.toBe(pensee.id);
  });
});

describe('cartes : seule source du récapitulatif, de la lecture et de la pastille', () => {
  it('une pensée cochée sans réponse n’y figure jamais, les autres y sont, dans l’ordre du choix', () => {
    let p = PENSEES_VIDES;
    p = basculerPensee(p, 'stresse-il-faut-fumer');
    p = basculerPensee(p, 'juste-une');
    p = basculerPensee(p, 'ne-vais-pas-tenir');
    p = changerReponse(p, 'juste-une', REPONSE_JUSTE_UNE);
    p = changerReponse(p, 'stresse-il-faut-fumer', REPONSE_STRESS);
    expect(cartes(p)).toEqual([
      { pensee: 'Quand je suis stressé·e, il faut que je fume.', reponse: REPONSE_STRESS },
      { pensee: 'Juste une, ça ne compte pas.', reponse: REPONSE_JUSTE_UNE },
    ]);
    // La pensée sans réponse est bien cochée, mais n'a pas de carte.
    expect(p.cochees).toContain('ne-vais-pas-tenir');
    expect(cartes(p).map((c) => c.pensee)).not.toContain('Je ne vais pas tenir.');
  });

  it('aucune réponse : aucune carte, même avec des pensées cochées et écrites', () => {
    let p = basculerPensee(PENSEES_VIDES, 'juste-une');
    p = ajouterPenseeLibre(p, 'Mes mains');
    expect(cartes(p)).toEqual([]);
    expect(cartes(PENSEES_VIDES)).toEqual([]);
  });

  it('une réponse faite d’espaces ne fait pas de carte', () => {
    const p = changerReponse(basculerPensee(PENSEES_VIDES, 'juste-une'), 'juste-une', '   ');
    expect(cartes(p)).toEqual([]);
  });

  it('les pensées écrites suivent celles de la liste, avec leur réponse', () => {
    let p = ajouterPenseeLibre(PENSEES_VIDES, 'Mes mains');
    p = changerReponse(p, cleLibre('Mes mains'), 'Je serre une balle.');
    p = basculerPensee(p, 'juste-une');
    p = changerReponse(p, 'juste-une', REPONSE_JUSTE_UNE);
    expect(cartes(p)).toEqual([
      { pensee: 'Juste une, ça ne compte pas.', reponse: REPONSE_JUSTE_UNE },
      { pensee: 'Mes mains', reponse: 'Je serre une balle.' },
    ]);
  });

  it('une réponse gardée pour un identifiant que la liste ne connaît plus ne fait pas de carte', () => {
    const p = { cochees: ['disparue'], libres: [], reponses: { disparue: 'Une réponse.' } };
    expect(cartes(p)).toEqual([]);
  });

  it('la pastille : au moins une réponse gardée sur l’appareil, d’un seul appel', () => {
    expect(aUneReponseGardee()).toBe(false);
    ecrirePensees(basculerPensee(PENSEES_VIDES, 'juste-une'));
    expect(aUneReponseGardee()).toBe(false);
    ecrirePensees(changerReponse(basculerPensee(PENSEES_VIDES, 'juste-une'), 'juste-une', REPONSE_JUSTE_UNE));
    expect(aUneReponseGardee()).toBe(true);
  });

  it('sans stockage, rien ne casse', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(aUneReponseGardee()).toBe(false);
    expect(lirePensees()).toEqual(PENSEES_VIDES);
    expect(() => ecrirePensees(PENSEES_VIDES)).not.toThrow();
  });
});

describe('noterPensee : recevoir une pensée de l’extérieur, relue sur l’appareil', () => {
  it('une pensée notée apparaît dans les pensées écrites, relues sur le disque', () => {
    noterPensee('  Juste une, ça ne compte pas…  ');
    expect(lirePensees().libres).toEqual(['Juste une, ça ne compte pas…']);
    expect(JSON.parse(localStorage.getItem(CLE_PENSEES) as string).libres).toEqual(['Juste une, ça ne compte pas…']);
  });

  it('notée deux fois, une seule ; une autre s’ajoute à la suite', () => {
    noterPensee('Mes mains');
    noterPensee('Mes mains');
    expect(lirePensees().libres).toEqual(['Mes mains']);
    noterPensee('Autre');
    expect(lirePensees().libres).toEqual(['Mes mains', 'Autre']);
  });

  it('vide ou faite d’espaces : rien n’est écrit', () => {
    noterPensee('');
    noterPensee('   ');
    expect(localStorage.getItem(CLE_PENSEES)).toBeNull();
    expect(lirePensees()).toEqual(PENSEES_VIDES);
  });

  it('garde ce qui est déjà sur l’appareil (cochées, réponses) et coupe un texte trop long', () => {
    ecrirePensees(changerReponse(basculerPensee(PENSEES_VIDES, 'juste-une'), 'juste-une', REPONSE_JUSTE_UNE));
    noterPensee('x'.repeat(MAX_PENSEE_LIBRE + 30));
    const relu = lirePensees();
    expect(relu.cochees).toEqual(['juste-une']);
    expect(relu.reponses).toEqual({ 'juste-une': REPONSE_JUSTE_UNE });
    expect(relu.libres).toEqual(['x'.repeat(MAX_PENSEE_LIBRE)]);
  });

  it('sans stockage, rien ne casse', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(() => noterPensee('Mes mains')).not.toThrow();
  });
});

describe('aPreparer : les pensées choisies sans réponse, source du repère', () => {
  it('exclut une pensée avec réponse, inclut cochée et écrite sans réponse, garde l’ordre du choix', () => {
    let p = PENSEES_VIDES;
    p = basculerPensee(p, 'stresse-il-faut-fumer');
    p = basculerPensee(p, 'juste-une');
    p = basculerPensee(p, 'ne-vais-pas-tenir');
    p = ajouterPenseeLibre(p, 'Mes mains');
    p = ajouterPenseeLibre(p, 'Mon café');
    p = changerReponse(p, 'juste-une', REPONSE_JUSTE_UNE);
    p = changerReponse(p, cleLibre('Mes mains'), 'Je serre une balle.');
    expect(aPreparer(p).map((x) => x.cle)).toEqual(['stresse-il-faut-fumer', 'ne-vais-pas-tenir', cleLibre('Mon café')]);
    expect(aPreparer(p).map((x) => x.libre)).toEqual([false, false, true]);
  });

  it('une réponse faite d’espaces compte comme vide', () => {
    const p = changerReponse(basculerPensee(PENSEES_VIDES, 'juste-une'), 'juste-une', '   ');
    expect(aPreparer(p).map((x) => x.cle)).toEqual(['juste-une']);
  });

  it('rien de choisi, ou tout répondu : vide', () => {
    expect(aPreparer(PENSEES_VIDES)).toEqual([]);
    expect(aPreparer(changerReponse(basculerPensee(PENSEES_VIDES, 'juste-une'), 'juste-une', REPONSE_JUSTE_UNE))).toEqual([]);
  });

  it('une pensée notée de l’extérieur y est, puis en sort quand elle reçoit une réponse', () => {
    noterPensee('Mes mains');
    expect(aPreparer(lirePensees()).map((x) => x.texte)).toEqual(['Mes mains']);
    ecrirePensees(changerReponse(lirePensees(), cleLibre('Mes mains'), 'Je serre une balle.'));
    expect(aPreparer(lirePensees())).toEqual([]);
  });
});

describe('la réponse réservée à « je diminue »', () => {
  it('n’est proposée qu’à « Juste une » et qu’à « je diminue »', () => {
    const textes = (id: string, objectif: Parameters<typeof reponsesProposees>[1]) =>
      reponsesProposees(id, objectif).map((r) => r.texte);
    expect(textes(PENSEE_JUSTE_UNE, 'diminue')).toContain(REPONSE_DIMINUE);
    for (const objectif of [null, 'reflexion', 'prepare', 'arrete'] as const) {
      expect(textes(PENSEE_JUSTE_UNE, objectif), String(objectif)).not.toContain(REPONSE_DIMINUE);
    }
    for (const pensee of PENSEES.filter((x) => x.id !== PENSEE_JUSTE_UNE)) {
      expect(textes(pensee.id, 'diminue'), pensee.id).not.toContain(REPONSE_DIMINUE);
    }
  });

  it('gardée en « diminue », elle est relue telle quelle après le passage à « j’ai arrêté »', () => {
    let objectif = changerObjectif(OBJECTIF_VIDE, 'diminue', '2026-12-19');
    expect(reponsesProposees(PENSEE_JUSTE_UNE, objectif.objectif).map((r) => r.texte)).toContain(REPONSE_DIMINUE);
    ecrirePensees(changerReponse(basculerPensee(PENSEES_VIDES, PENSEE_JUSTE_UNE), PENSEE_JUSTE_UNE, REPONSE_DIMINUE));

    objectif = changerObjectif(objectif, 'arrete', '2026-12-20');
    expect(objectif.objectif).toBe('arrete');
    expect(reponsesProposees(PENSEE_JUSTE_UNE, objectif.objectif).map((r) => r.texte)).not.toContain(REPONSE_DIMINUE);

    const relu = lirePensees();
    expect(reponseDe(relu, PENSEE_JUSTE_UNE)).toBe(REPONSE_DIMINUE);
    expect(cartes(relu)).toEqual([{ pensee: 'Juste une, ça ne compte pas.', reponse: REPONSE_DIMINUE }]);
  });
});

describe('sur l’appareil : sauvegarde et effacement', () => {
  const remplies = () =>
    changerReponse(
      ajouterPenseeLibre(basculerPensee(PENSEES_VIDES, 'stresse-il-faut-fumer'), 'Mes mains'),
      'stresse-il-faut-fumer',
      REPONSE_STRESS,
    );

  it('écrit puis relit la même chose', () => {
    ecrirePensees(remplies());
    expect(lirePensees()).toEqual(remplies());
  });

  it('la clé est sous le préfixe patient (et le préfixe commun `etp.`)', () => {
    expect(CLE_PENSEES).toBe('etp.patient.pensees');
    expect(CLE_PENSEES.startsWith('etp.')).toBe(true);
  });

  it('la clé part d’office dans la sauvegarde', () => {
    ecrirePensees(remplies());
    const sauvegarde = exporterDonnees();
    expect(Object.keys(sauvegarde.donnees)).toContain(CLE_PENSEES);
    expect(JSON.parse(sauvegarde.donnees[CLE_PENSEES])).toEqual(remplies());
  });

  it('la restauration la remet, et remplace ce qu’il y avait', () => {
    ecrirePensees(remplies());
    const sauvegarde = exporterDonnees();
    ecrirePensees(PENSEES_VIDES);
    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lirePensees()).toEqual(remplies());
  });

  it('« Tout effacer » la supprime', () => {
    ecrirePensees(remplies());
    expect(listerClesDonnees()).toContain(CLE_PENSEES);
    effacerDonneesPatient();
    expect(listerClesDonnees()).not.toContain(CLE_PENSEES);
    expect(lirePensees()).toEqual(PENSEES_VIDES);
  });
});

describe('le contenu de la liste', () => {
  it('quatre groupes, neuf pensées, dans l’ordre du doc d’autorité', () => {
    expect(GROUPES.map((g) => g.id)).toEqual(['attentes', 'malaise', 'juste-cette-fois', 'envie']);
    expect(GROUPES.map((g) => g.pensees.length)).toEqual([2, 2, 3, 2]);
    expect(PENSEES).toHaveLength(9);
  });

  it('identifiants uniques, textes et réponses non vides, au moins une réponse par groupe', () => {
    expect(new Set(PENSEES.map((p) => p.id)).size).toBe(PENSEES.length);
    for (const g of GROUPES) {
      expect(g.reponses.length, g.id).toBeGreaterThan(0);
      for (const phrase of [g.titre, ...g.pensees.map((p) => p.texte), ...g.reponses.map((r) => r.texte)]) {
        expect(phrase.trim(), g.id).not.toBe('');
      }
    }
  });

  it('« J’ai déjà craqué » n’est pas dans la liste (arbitrage 5)', () => {
    for (const pensee of PENSEES) expect(pensee.texte).not.toMatch(/craqu/i);
  });

  it('chaque renvoi pointe un outil qui existe dans OUTILS (lu, pas recopié)', () => {
    const renvois = tousLesRenvois();
    expect(renvois.length).toBeGreaterThan(0);
    for (const id of renvois) {
      expect(
        OUTILS.some((o) => o.id === id),
        `renvoi → ${id}`,
      ).toBe(true);
    }
    // Et tout renvoi posé sur une réponse est bien dans cette liste.
    for (const reponse of GROUPES.flatMap((g) => g.reponses)) {
      if (reponse.renvoi) expect(renvois).toContain(reponse.renvoi);
    }
  });

  it('le renvoi « respirer » est sur la réponse du stress, le renvoi « récompense » sur celle de la récompense', () => {
    const renvoiDe = (debut: string) =>
      GROUPES.flatMap((g) => g.reponses).find((r) => r.texte.startsWith(debut))?.renvoi;
    expect(renvoiDe('Mon stress est réel')).toBe('outil-respiration');
    expect(renvoiDe('Je mérite une récompense')).toBe('outil-recompense');
  });
});
