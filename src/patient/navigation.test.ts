import { describe, expect, it } from 'vitest';
import {
  ACCUEIL,
  changerEspace,
  estRacine,
  etatOuAccueil,
  lireEtat,
  ouvrirEspace,
  ouvrirOutil,
  ouvrirSousEcran,
  racine,
  titrePage,
} from './navigation';
import { NOM_APP } from './identite';

describe('lireEtat / etatOuAccueil — lecture défensive de history.state', () => {
  it('relit un état valide, sous-écran compris', () => {
    expect(lireEtat({ espace: 'outils', situation: 's1', outil: 'o1', idx: 2 })).toEqual({
      espace: 'outils',
      situation: 's1',
      outil: 'o1',
      idx: 2,
    });
    expect(lireEtat({ espace: 'parcours', donnees: true, idx: 1 })).toEqual({
      espace: 'parcours',
      donnees: true,
      idx: 1,
    });
    expect(lireEtat({ espace: 'comprendre', forme: 'patch', idx: 1 })).toEqual({
      espace: 'comprendre',
      forme: 'patch',
      idx: 1,
    });
  });

  it.each([
    ['absent (null)', null],
    ['absent (undefined)', undefined],
    ['une chaîne', 'outils'],
    ['un nombre', 3],
    ['un tableau', []],
    ['un objet vide', {}],
    ['un espace inconnu', { espace: 'accueil', idx: 0 }],
    ['un espace non textuel', { espace: 2, idx: 0 }],
    ['sans idx', { espace: 'outils' }],
    ['idx négatif', { espace: 'outils', idx: -1 }],
    ['idx fractionnaire', { espace: 'outils', idx: 1.5 }],
    ['idx non numérique', { espace: 'outils', idx: '1' }],
    ['idx NaN', { espace: 'outils', idx: Number.NaN }],
  ])('état %s → null, donc Aujourd\'hui', (_nom, state) => {
    expect(lireEtat(state)).toBeNull();
    expect(etatOuAccueil(state)).toEqual(ACCUEIL);
  });

  it("ancien format (avant les quatre espaces) : view 'home' et autres → Aujourd'hui, sans erreur", () => {
    for (const view of ['home', 'substituts', 'situations', 'carnet']) {
      const ancien = { view, idx: 1, situation: 's1', forme: 'patch' };
      expect(() => lireEtat(ancien)).not.toThrow();
      expect(lireEtat(ancien)).toBeNull();
      expect(etatOuAccueil(ancien)).toEqual({ espace: 'aujourdhui', idx: 0 });
    }
  });

  it('écarte les champs de sous-écran incohérents avec l\'espace', () => {
    expect(lireEtat({ espace: 'aujourdhui', forme: 'patch', situation: 's1', donnees: true, idx: 0 })).toEqual({
      espace: 'aujourdhui',
      idx: 0,
    });
    expect(lireEtat({ espace: 'comprendre', situation: 's1', idx: 0 })).toEqual({ espace: 'comprendre', idx: 0 });
    // un outil seul est valide dans Mes outils (ouverture directe), mais pas ailleurs
    expect(lireEtat({ espace: 'outils', outil: 'o1', idx: 1 })).toEqual({ espace: 'outils', outil: 'o1', idx: 1 });
    expect(lireEtat({ espace: 'comprendre', outil: 'o1', idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(lireEtat({ espace: 'parcours', motivations: true, idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    // types invalides pour les champs optionnels : ignorés, l'état reste lisible
    expect(lireEtat({ espace: 'outils', situation: 42, outil: {}, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'parcours', donnees: 'oui', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    expect(lireEtat({ espace: 'outils', situation: '', idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
  });
});

describe('Mes motivations — sous-écran de Mes outils', () => {
  it('aller-retour par lireEtat(ouvrirSousEcran(...)) : survit au retour arrière et au rechargement', () => {
    const ouvert = ouvrirSousEcran(racine('outils'), { motivations: true });
    expect(ouvert).toEqual({ espace: 'outils', motivations: true, idx: 1 });
    expect(lireEtat(ouvert)).toEqual(ouvert);
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
  });

  it('n\'est pas la racine, et son titre est « Mes motivations »', () => {
    const ouvert = { espace: 'outils' as const, motivations: true, idx: 1 };
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`Mes motivations — ${NOM_APP}`);
  });

  it('écarte les sous-écrans de situation quand motivations est ouvert', () => {
    expect(lireEtat({ espace: 'outils', motivations: true, situation: 's1', outil: 'o1', idx: 1 })).toEqual({
      espace: 'outils',
      motivations: true,
      idx: 1,
    });
  });
});

describe('Mon profil et tests passés en entier — sous-écrans de Mon parcours', () => {
  it('profil : aller-retour par lireEtat(ouvrirSousEcran(...)), survit au rechargement', () => {
    const ouvert = ouvrirSousEcran(racine('parcours'), { profil: true });
    expect(ouvert).toEqual({ espace: 'parcours', profil: true, idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`Mon profil — ${NOM_APP}`);
  });

  it.each([
    ['cds', 'CDS-12'],
    ['horn', 'Test de Horn'],
    ['qmat', 'Q-MAT'],
  ] as const)('test %s : aller-retour, pas la racine, titre « %s »', (test, nom) => {
    const profil = ouvrirSousEcran(racine('parcours'), { profil: true });
    const ouvert = ouvrirSousEcran(profil, { test });
    expect(ouvert).toEqual({ espace: 'parcours', test, idx: 2 });
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`${nom} — ${NOM_APP}`);
  });

  it('identifiant de test inconnu ou invalide : écarté, retour à la racine de Mon parcours', () => {
    expect(lireEtat({ espace: 'parcours', test: 'fagerstrom', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    expect(lireEtat({ espace: 'parcours', test: 42, idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    expect(lireEtat({ espace: 'parcours', test: '', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    expect(estRacine(lireEtat({ espace: 'parcours', test: 'inconnu', idx: 1 })!)).toBe(true);
    // un test inconnu n'écrase pas un autre sous-écran valide
    expect(lireEtat({ espace: 'parcours', test: 'inconnu', profil: true, idx: 1 })).toEqual({
      espace: 'parcours',
      profil: true,
      idx: 1,
    });
  });

  it('un seul sous-écran à la fois : test avant profil avant données', () => {
    expect(lireEtat({ espace: 'parcours', test: 'horn', profil: true, donnees: true, idx: 2 })).toEqual({
      espace: 'parcours',
      test: 'horn',
      idx: 2,
    });
    expect(lireEtat({ espace: 'parcours', profil: true, donnees: true, idx: 1 })).toEqual({
      espace: 'parcours',
      profil: true,
      idx: 1,
    });
  });

  it('profil et test n\'existent que dans Mon parcours', () => {
    expect(lireEtat({ espace: 'outils', profil: true, test: 'cds', idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'comprendre', test: 'cds', idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(lireEtat({ espace: 'aujourdhui', profil: true, idx: 0 })).toEqual({ espace: 'aujourdhui', idx: 0 });
  });

  it('un test se quitte par changerEspace comme tout sous-écran', () => {
    const ouvert = { espace: 'parcours' as const, test: 'cds' as const, idx: 2 };
    expect(changerEspace(ouvert, 'outils')).toEqual({ retour: 2, cible: { espace: 'outils', idx: 0 } });
  });
});

describe('ouverture directe d\'un outil (sans situation)', () => {
  it('outil seul : conservé par lireEtat, ouvrirSousEcran et un aller-retour JSON', () => {
    const direct = ouvrirSousEcran(racine('outils'), { outil: 'outil-respiration' });
    expect(direct).toEqual({ espace: 'outils', outil: 'outil-respiration', idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(direct)))).toEqual(direct);
    expect(estRacine(direct)).toBe(false);
  });

  it('ouvrirOutil : EMPILE depuis n\'importe quel espace, sans emporter le sous-écran courant', () => {
    expect(ouvrirOutil(ACCUEIL, 'o1')).toEqual({ espace: 'outils', outil: 'o1', idx: 1 });
    expect(ouvrirOutil({ espace: 'parcours', donnees: true, idx: 2 }, 'o1')).toEqual({
      espace: 'outils',
      outil: 'o1',
      idx: 3,
    });
  });

  it('outil avec situation : inchangé', () => {
    expect(lireEtat({ espace: 'outils', situation: 's1', outil: 'o1', idx: 2 })).toEqual({
      espace: 'outils',
      situation: 's1',
      outil: 'o1',
      idx: 2,
    });
  });

  it('un outil direct se quitte par changerEspace comme tout sous-écran', () => {
    expect(changerEspace(ouvrirOutil({ espace: 'parcours', idx: 0 }, 'o1'), 'parcours')).toEqual({
      retour: 1,
      cible: { espace: 'parcours', idx: 0 },
    });
  });
});

describe('estRacine', () => {
  it('distingue la racine d\'un espace de ses sous-écrans', () => {
    expect(estRacine(racine('outils'))).toBe(true);
    expect(estRacine({ espace: 'outils', situation: 's1', idx: 1 })).toBe(false);
    expect(estRacine({ espace: 'comprendre', forme: 'patch', idx: 1 })).toBe(false);
    expect(estRacine({ espace: 'parcours', donnees: true, idx: 1 })).toBe(false);
  });
});

describe('ouvrirSousEcran — EMPILE une entrée', () => {
  it('incrémente idx et ajoute le sous-écran', () => {
    const situation = ouvrirSousEcran(racine('outils'), { situation: 's1' });
    expect(situation).toEqual({ espace: 'outils', situation: 's1', idx: 1 });
    const outil = ouvrirSousEcran(situation, { outil: 'o1' });
    expect(outil).toEqual({ espace: 'outils', situation: 's1', outil: 'o1', idx: 2 });
  });

  it('fiche d\'une forme et écran Mes données', () => {
    expect(ouvrirSousEcran(racine('comprendre'), { forme: 'patch' })).toEqual({
      espace: 'comprendre',
      forme: 'patch',
      idx: 1,
    });
    expect(ouvrirSousEcran(racine('parcours'), { donnees: true })).toEqual({
      espace: 'parcours',
      donnees: true,
      idx: 1,
    });
  });

  it('ne modifie pas l\'état d\'origine', () => {
    const avant = racine('outils');
    ouvrirSousEcran(avant, { situation: 's1' });
    expect(avant).toEqual({ espace: 'outils', idx: 0 });
  });
});

describe('ouvrirEspace — raccourci qui EMPILE la racine d\'un autre espace', () => {
  it('depuis Aujourd\'hui', () => {
    expect(ouvrirEspace(ACCUEIL, 'outils')).toEqual({ espace: 'outils', idx: 1 });
    expect(ouvrirEspace(ACCUEIL, 'parcours')).toEqual({ espace: 'parcours', idx: 1 });
  });

  it('depuis un sous-écran (ex. journal → carnet) : n\'emporte pas le sous-écran', () => {
    const outil = { espace: 'outils' as const, situation: 's1', outil: 'journal', idx: 2 };
    expect(ouvrirEspace(outil, 'parcours')).toEqual({ espace: 'parcours', idx: 3 });
  });
});

describe('changerEspace — changement d\'onglet', () => {
  it('à la racine d\'une entrée de base : remplace, sans remonter', () => {
    expect(changerEspace(ACCUEIL, 'comprendre')).toEqual({
      retour: 0,
      cible: { espace: 'comprendre', idx: 0 },
    });
  });

  it('depuis un sous-écran : remonte jusqu\'à l\'entrée de base puis remplace, à la racine de la cible', () => {
    const outil = { espace: 'outils' as const, situation: 's1', outil: 'o1', idx: 2 };
    expect(changerEspace(outil, 'parcours')).toEqual({
      retour: 2,
      cible: { espace: 'parcours', idx: 0 },
    });
    const forme = { espace: 'comprendre' as const, forme: 'patch', idx: 1 };
    expect(changerEspace(forme, 'comprendre')).toEqual({
      retour: 1,
      cible: { espace: 'comprendre', idx: 0 },
    });
  });

  it('depuis la racine d\'un espace atteint par raccourci (idx > 0) : remonte aussi', () => {
    const atteint = ouvrirEspace(ACCUEIL, 'outils');
    expect(changerEspace(atteint, 'aujourdhui')).toEqual({ retour: 1, cible: ACCUEIL });
  });

  it('la cible est toujours une racine sans sous-écran', () => {
    const { cible } = changerEspace({ espace: 'outils', situation: 's1', idx: 1 }, 'outils');
    expect(estRacine(cible)).toBe(true);
    expect(cible.idx).toBe(0);
  });
});

describe('titrePage', () => {
  it('construit le titre avec NOM_APP, sans nom en dur', () => {
    expect(titrePage(ACCUEIL)).toBe(NOM_APP);
    expect(titrePage(racine('comprendre'))).toBe(`Comprendre — ${NOM_APP}`);
    expect(titrePage(racine('outils'))).toBe(`Mes outils — ${NOM_APP}`);
    expect(titrePage(racine('parcours'))).toBe(`Mon parcours — ${NOM_APP}`);
    expect(titrePage({ espace: 'parcours', donnees: true, idx: 1 })).toBe(`Mes données — ${NOM_APP}`);
  });
});
