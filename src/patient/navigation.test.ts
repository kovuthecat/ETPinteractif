import { describe, expect, it, vi } from 'vitest';
import {
  ACCUEIL,
  allerDansDossier,
  allerDansPresentation,
  barreVisible,
  changerEspace,
  changerExercice,
  direCeQuiSePasse,
  ESPACES,
  estRacine,
  etatOuAccueil,
  lectureDe,
  lireEtat,
  ouvrirCarnet,
  ouvrirComprendre,
  ouvrirDossier,
  ouvrirEnvie,
  ouvrirEspace,
  ouvrirFiche,
  ouvrirMesVictoires,
  ouvrirModule,
  ouvrirMonObjectif,
  ouvrirNoter,
  ouvrirOutil,
  ouvrirSousEcran,
  racine,
  retourExercice,
  retourFinEnvie,
  retourFinPresentation,
  titreListe,
  titrePage,
  type Nav,
} from './navigation';
import sourceApp from './PatientApp.tsx?raw';
import { SECTIONS_PROTOCOLE } from '../content/tabac/modulation';
import { NOM_APP } from './identite';
import { libelleMoment, MOMENTS } from './lib/carnetSynthese';
import { TITRE_BIENVENUE } from './ouverture/textes';
import { PHRASES } from './situations/phrases';

/**
 * Un dossier d'essai ajouté au registre pour ces tests : la navigation se prouve sans dépendre du
 * contenu réel des dossiers (qui arrive dossier par dossier, S12 à S14).
 */
const ESSAI = vi.hoisted(() => ({
  id: 'essai-nav',
  titre: 'Un dossier d’essai',
  vignette: 'vignette-essai',
  ecrans: [
    { id: 'e1', titre: 'Premier', texte: ['Une phrase.'] },
    { id: 'e2', titre: 'Second', texte: ['Une autre phrase.'] },
  ],
  quiz: [],
}));

vi.mock('../content/tabac/dossiers', async (importOriginal) => {
  const original = await importOriginal<typeof import('../content/tabac/dossiers')>();
  const DOSSIERS = [...original.DOSSIERS, ESSAI];
  return { ...original, DOSSIERS, trouverDossier: (id: string) => DOSSIERS.find((d) => d.id === id) };
});

describe('lireEtat / etatOuAccueil — lecture défensive de history.state', () => {
  it('relit un état valide, sous-écran compris', () => {
    expect(lireEtat({ espace: 'outils', phrase: 'manque', outil: 'o1', idx: 2 })).toEqual({
      espace: 'outils',
      phrase: 'manque',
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
      const ancien = { view, idx: 1, phrase: 'manque', forme: 'patch' };
      expect(() => lireEtat(ancien)).not.toThrow();
      expect(lireEtat(ancien)).toBeNull();
      expect(etatOuAccueil(ancien)).toEqual({ espace: 'aujourdhui', idx: 0 });
    }
  });

  it('écarte les champs de sous-écran incohérents avec l\'espace', () => {
    expect(lireEtat({ espace: 'aujourdhui', forme: 'patch', phrase: 'manque', donnees: true, idx: 0 })).toEqual({
      espace: 'aujourdhui',
      idx: 0,
    });
    expect(lireEtat({ espace: 'comprendre', phrase: 'manque', idx: 0 })).toEqual({ espace: 'comprendre', idx: 0 });
    // un outil seul est valide dans Mes outils (ouverture directe), mais pas ailleurs
    expect(lireEtat({ espace: 'outils', outil: 'o1', idx: 1 })).toEqual({ espace: 'outils', outil: 'o1', idx: 1 });
    expect(lireEtat({ espace: 'comprendre', outil: 'o1', idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(lireEtat({ espace: 'parcours', motivations: true, idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    // types invalides pour les champs optionnels : ignorés, l'état reste lisible
    expect(lireEtat({ espace: 'outils', situation: 42, outil: {}, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'parcours', donnees: 'oui', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    expect(lireEtat({ espace: 'outils', situation: '', idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
  });

  it('une phrase inconnue est écartée ; une situation d\'une version précédente (avant P18/S3) se relit comme sa phrase', () => {
    expect(lireEtat({ espace: 'outils', phrase: 'inconnue', idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'outils', phrase: 42, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    // « Café-clope » était un écran à lui : il rouvre « C'est un moment où je fume d'habitude ».
    expect(lireEtat({ espace: 'outils', situation: 'cafe', outil: 'o1', idx: 2 })).toEqual({
      espace: 'outils',
      phrase: 'habitude',
      outil: 'o1',
      idx: 2,
    });
    expect(lireEtat({ espace: 'outils', situation: 'deprime', envie: true, pasEnvie: 2, idx: 3 })).toEqual({
      espace: 'outils',
      phrase: 'ennui',
      envie: true,
      pasEnvie: 2,
      idx: 3,
    });
    // Une situation inconnue n'ouvre rien : la racine de Mes outils.
    expect(lireEtat({ espace: 'outils', situation: 's1', idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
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
    expect(lireEtat({ espace: 'outils', motivations: true, phrase: 'manque', outil: 'o1', idx: 1 })).toEqual({
      espace: 'outils',
      motivations: true,
      idx: 1,
    });
  });
});

describe('Les deux modules ouverts par un premier pas (P17/S7) : « Mes motivations », « Je dépasse mes craintes »', () => {
  it('depuis Aujourd\'hui : EMPILE l\'écran dans Mes outils, survit à l\'aller-retour d\'historique', () => {
    expect(ouvrirModule(ACCUEIL, 'motivations')).toEqual({ espace: 'outils', motivations: true, idx: 1 });
    expect(ouvrirModule(ACCUEIL, 'craintes')).toEqual({ espace: 'outils', craintes: true, idx: 1 });
    for (const module of ['motivations', 'craintes'] as const) {
      const ouvert = ouvrirModule(ACCUEIL, module);
      expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
      expect(estRacine(ouvert)).toBe(false);
      expect(Object.keys(ouvert).sort()).toEqual(['espace', 'idx', module].sort());
    }
  });

  it('depuis Mon parcours (« Mes premiers pas », éventuellement depuis un sous-écran) : empilé au-dessus', () => {
    expect(ouvrirModule(racine('parcours'), 'craintes')).toEqual({ espace: 'outils', craintes: true, idx: 1 });
    expect(ouvrirModule({ espace: 'parcours', carnet: true, idx: 2 }, 'motivations')).toEqual({
      espace: 'outils',
      motivations: true,
      idx: 3,
    });
  });

  it('« précédent » ramène d\'où l\'on vient : Aujourd\'hui, ou Mon parcours', () => {
    for (const depart of [ACCUEIL, racine('parcours')]) {
      // La pile d'historique telle que PatientApp l'empile ; le popstate relit chaque entrée.
      const pile = [depart, ouvrirModule(depart, 'craintes')];
      pile.forEach((entree, i) => expect(entree.idx).toBe(i));
      expect(etatOuAccueil(JSON.parse(JSON.stringify(pile[0])))).toEqual(depart);
      // Un onglet depuis le module remonte jusqu'à l'entrée de base.
      expect(changerEspace(pile[1], 'outils')).toEqual({ retour: 1, cible: racine('outils') });
    }
  });

  it('titres de page ; la barre du bas reste montrée, comme sur « Mes motivations »', () => {
    expect(titrePage(ouvrirModule(ACCUEIL, 'craintes'))).toBe(`Je dépasse mes craintes — ${NOM_APP}`);
    expect(titrePage(ouvrirModule(ACCUEIL, 'motivations'))).toBe(`Mes motivations — ${NOM_APP}`);
    expect(barreVisible(ouvrirModule(ACCUEIL, 'craintes'), false)).toBe(true);
  });

  it('`craintes` n\'existe que dans Mes outils, seulement à `true` ; il écarte situation, outil et mode envie', () => {
    expect(lireEtat({ espace: 'parcours', craintes: true, idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    expect(lireEtat({ espace: 'outils', craintes: 'oui', idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'outils', craintes: true, phrase: 'manque', outil: 'o1', envie: true, idx: 1 })).toEqual({
      espace: 'outils',
      craintes: true,
      idx: 1,
    });
    // Depuis le mode envie, ouvert comme sous-écran, il perd le mode (comme « Mes motivations »).
    expect(ouvrirSousEcran(ouvrirEnvie(ACCUEIL, 'outil-respiration'), { craintes: true })).toEqual({
      espace: 'outils',
      craintes: true,
      idx: 2,
    });
    // Les deux à la fois (état forgé) : motivations prime.
    expect(lireEtat({ espace: 'outils', craintes: true, motivations: true, idx: 1 })).toEqual({
      espace: 'outils',
      motivations: true,
      idx: 1,
    });
  });
});

describe('Sections du protocole — sous-écrans de Comprendre', () => {
  it('ouverture : EMPILE une entrée, survit à un aller-retour JSON, n\'est pas la racine', () => {
    const ouvert = ouvrirSousEcran(racine('comprendre'), { section: 'ajuster' });
    expect(ouvert).toEqual({ espace: 'comprendre', section: 'ajuster', idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
  });

  it.each(SECTIONS_PROTOCOLE.map((s) => s.id))('la section %s se relit', (section) => {
    expect(lireEtat({ espace: 'comprendre', section, idx: 1 })).toEqual({
      espace: 'comprendre',
      section,
      idx: 1,
    });
  });

  it('retour : « précédent » depuis la section ramène à la racine de Comprendre (une entrée)', () => {
    const ouvert = ouvrirSousEcran(racine('comprendre'), { section: 'observer' });
    expect(changerEspace(ouvert, 'comprendre')).toEqual({
      retour: 1,
      cible: { espace: 'comprendre', idx: 0 },
    });
  });

  it('identifiant de section inconnu ou invalide : écarté, retour à la racine de Comprendre', () => {
    expect(lireEtat({ espace: 'comprendre', section: 'inconnue', idx: 1 })).toEqual({
      espace: 'comprendre',
      idx: 1,
    });
    expect(lireEtat({ espace: 'comprendre', section: 42, idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(lireEtat({ espace: 'comprendre', section: '', idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(estRacine(lireEtat({ espace: 'comprendre', section: 'inconnue', idx: 1 })!)).toBe(true);
    // une section inconnue n'écrase pas la fiche d'une forme valide
    expect(lireEtat({ espace: 'comprendre', section: 'inconnue', forme: 'patch', idx: 1 })).toEqual({
      espace: 'comprendre',
      forme: 'patch',
      idx: 1,
    });
  });

  it('exclusive de forme : un seul sous-écran à la fois, la section prime', () => {
    expect(lireEtat({ espace: 'comprendre', section: 'ajuster', forme: 'patch', idx: 2 })).toEqual({
      espace: 'comprendre',
      section: 'ajuster',
      idx: 2,
    });
  });

  it('ouverte depuis la fiche du patch : empile (idx + 1) et ne garde pas la forme', () => {
    const fiche = ouvrirSousEcran(racine('comprendre'), { forme: 'patch' });
    expect(ouvrirSousEcran(fiche, { section: 'ajuster' })).toEqual({
      espace: 'comprendre',
      section: 'ajuster',
      idx: 2,
    });
  });

  it('n\'existe que dans Comprendre', () => {
    expect(lireEtat({ espace: 'outils', section: 'ajuster', idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'parcours', section: 'ajuster', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    expect(lireEtat({ espace: 'aujourdhui', section: 'ajuster', idx: 0 })).toEqual({
      espace: 'aujourdhui',
      idx: 0,
    });
  });

  it('titre de page : « Ajuster mon patch » pour ajuster, le titre de la section pour les autres', () => {
    expect(titrePage({ espace: 'comprendre', section: 'ajuster', idx: 1 })).toBe(`Ajuster mon patch — ${NOM_APP}`);
    expect(titrePage({ espace: 'comprendre', section: 'limites', idx: 1 })).toBe(`Les limites — ${NOM_APP}`);
    for (const { id, titre } of SECTIONS_PROTOCOLE) {
      if (id === 'ajuster') continue;
      expect(titrePage({ espace: 'comprendre', section: id, idx: 1 })).toBe(`${titre} — ${NOM_APP}`);
    }
  });
});

describe('Fiches du compagnon — sous-écrans de Comprendre', () => {
  const FICHE = 'fiche-envies-matin';
  const TITRE_FICHE = 'Les envies du matin';

  it('ouverture depuis Aujourd\'hui : EMPILE une entrée dans Comprendre, survit à un aller-retour JSON', () => {
    const ouvert = ouvrirFiche(ACCUEIL, FICHE);
    expect(ouvert).toEqual({ espace: 'comprendre', fiche: FICHE, idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
  });

  it('ouverture depuis la liste de Comprendre : EMPILE aussi, même état', () => {
    const ouvert = ouvrirSousEcran(racine('comprendre'), { fiche: FICHE });
    expect(ouvert).toEqual({ espace: 'comprendre', fiche: FICHE, idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
  });

  it('retour : « précédent » ramène à Aujourd\'hui, y compris après un renvoi vers un outil ou une section', () => {
    const fiche = ouvrirFiche(ACCUEIL, FICHE);
    // Depuis la fiche, un renvoi EMPILE : idx 2, deux « précédent » ramènent à l'entrée de base.
    expect(ouvrirOutil(fiche, 'outil-si-alors')).toEqual({ espace: 'outils', outil: 'outil-si-alors', idx: 2 });
    expect(ouvrirSousEcran(fiche, { section: 'associer' })).toEqual({
      espace: 'comprendre',
      section: 'associer',
      idx: 2,
    });
    // Un onglet depuis la fiche remonte jusqu'à l'entrée de base.
    expect(changerEspace(fiche, 'aujourdhui')).toEqual({ retour: 1, cible: ACCUEIL });
  });

  it('identifiant inconnu ou invalide : écarté, retour à la racine de Comprendre', () => {
    expect(lireEtat({ espace: 'comprendre', fiche: 'fiche-inconnue', idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(lireEtat({ espace: 'comprendre', fiche: 42, idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(lireEtat({ espace: 'comprendre', fiche: '', idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(estRacine(lireEtat({ espace: 'comprendre', fiche: 'inconnue', idx: 1 })!)).toBe(true);
    expect(ouvrirFiche(ACCUEIL, 'inconnue')).toEqual({ espace: 'comprendre', idx: 1 });
    // une fiche inconnue n'écrase pas la fiche d'une forme valide
    expect(lireEtat({ espace: 'comprendre', fiche: 'inconnue', forme: 'patch', idx: 1 })).toEqual({
      espace: 'comprendre',
      forme: 'patch',
      idx: 1,
    });
  });

  it('exclusive de forme ; une section l\'emporte sur la fiche', () => {
    expect(lireEtat({ espace: 'comprendre', fiche: FICHE, forme: 'patch', idx: 1 })).toEqual({
      espace: 'comprendre',
      fiche: FICHE,
      idx: 1,
    });
    expect(lireEtat({ espace: 'comprendre', fiche: FICHE, section: 'ajuster', idx: 2 })).toEqual({
      espace: 'comprendre',
      section: 'ajuster',
      idx: 2,
    });
  });

  it('n\'existe que dans Comprendre', () => {
    expect(lireEtat({ espace: 'aujourdhui', fiche: FICHE, idx: 0 })).toEqual({ espace: 'aujourdhui', idx: 0 });
    expect(lireEtat({ espace: 'outils', fiche: FICHE, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'parcours', fiche: FICHE, idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
  });

  it('titre de page : le titre de la fiche, puis le nom de l\'app', () => {
    expect(titrePage({ espace: 'comprendre', fiche: FICHE, idx: 1 })).toBe(`${TITRE_FICHE} — ${NOM_APP}`);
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
    ['horn', 'Questionnaire de Horn'],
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

describe('« Réglages » — sous-écran de Mon parcours, derrière la roue (P16/S4)', () => {
  it('ouverture depuis la racine : EMPILE, survit à un aller-retour JSON, pas la racine, titre « Réglages »', () => {
    const ouvert = ouvrirSousEcran(racine('parcours'), { reglages: true });
    expect(ouvert).toEqual({ espace: 'parcours', reglages: true, idx: 1 });
    expect(lireEtat(ouvert)).toEqual(ouvert);
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`Réglages — ${NOM_APP}`);
    expect(Object.keys(ouvert).sort()).toEqual(['espace', 'idx', 'reglages']);
  });

  it('Réglages, puis Mon profil, puis « précédent » deux fois : les Réglages, puis la racine de Mon parcours', () => {
    // La pile d'historique telle que PatientApp l'empile ; le popstate relit chaque entrée.
    const pile = [racine('parcours')];
    pile.push(ouvrirSousEcran(pile[0], { reglages: true }));
    pile.push(ouvrirSousEcran(pile[1], { profil: true }));
    expect(pile[2]).toEqual({ espace: 'parcours', profil: true, idx: 2 });
    pile.forEach((entree, i) => expect(entree.idx).toBe(i));
    // Premier « précédent » : les Réglages.
    expect(etatOuAccueil(JSON.parse(JSON.stringify(pile[1])))).toEqual({ espace: 'parcours', reglages: true, idx: 1 });
    // Second « précédent » : la racine de Mon parcours.
    expect(etatOuAccueil(JSON.parse(JSON.stringify(pile[0])))).toEqual(racine('parcours'));
    expect(estRacine(etatOuAccueil(pile[0]))).toBe(true);
    // Même chemin pour « Mes données », et un test passé depuis Mon profil empile une entrée de plus.
    expect(ouvrirSousEcran(pile[1], { donnees: true })).toEqual({ espace: 'parcours', donnees: true, idx: 2 });
    expect(ouvrirSousEcran(pile[2], { test: 'cds' })).toEqual({ espace: 'parcours', test: 'cds', idx: 3 });
    // Un onglet depuis Mon profil remonte jusqu'à l'entrée de base.
    expect(changerEspace(pile[2], 'parcours')).toEqual({ retour: 2, cible: racine('parcours') });
  });

  it('« Revoir la présentation » depuis les Réglages : empilée sur eux, « Fermer » y ramène', () => {
    const reglages = ouvrirSousEcran(racine('parcours'), { reglages: true });
    const presentation = allerDansPresentation(reglages, 0);
    expect(presentation).toEqual({ espace: 'parcours', presentation: 0, idx: 2 });
    expect(retourFinPresentation(presentation)).toBe(1);
  });

  it('profil et données priment sur les Réglages ; les Réglages priment sur Noter et le carnet', () => {
    expect(lireEtat({ espace: 'parcours', reglages: true, profil: true, idx: 2 })).toEqual({ espace: 'parcours', profil: true, idx: 2 });
    expect(lireEtat({ espace: 'parcours', reglages: true, donnees: true, idx: 2 })).toEqual({ espace: 'parcours', donnees: true, idx: 2 });
    expect(lireEtat({ espace: 'parcours', reglages: true, noter: true, carnet: true, idx: 1 })).toEqual({
      espace: 'parcours',
      reglages: true,
      idx: 1,
    });
  });

  it('n\'existe que dans Mon parcours, et seulement à `true`', () => {
    expect(lireEtat({ espace: 'aujourdhui', reglages: true, idx: 0 })).toEqual(ACCUEIL);
    expect(lireEtat({ espace: 'outils', reglages: true, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'parcours', reglages: 'oui', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
  });

  it('un état d\'une version précédente, sans le champ, se relit tel quel (aucun champ ajouté)', () => {
    expect(lireEtat({ espace: 'parcours', idx: 0 })).toEqual({ espace: 'parcours', idx: 0 });
    expect(lireEtat({ espace: 'parcours', profil: true, idx: 1 })).toEqual({ espace: 'parcours', profil: true, idx: 1 });
    expect(Object.keys(lireEtat({ espace: 'parcours', donnees: true, idx: 1 })!).sort()).toEqual(['donnees', 'espace', 'idx']);
  });
});

describe('« Mon objectif » — sous-écran de Mon parcours (P7/S8)', () => {
  it('ouverture depuis Mon parcours : EMPILE, survit au rechargement, pas la racine, titre « Mon objectif »', () => {
    const ouvert = ouvrirMonObjectif(racine('parcours'));
    expect(ouvert).toEqual({ espace: 'parcours', monObjectif: true, idx: 1 });
    expect(ouvrirSousEcran(racine('parcours'), { monObjectif: true })).toEqual(ouvert);
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`Mon objectif — ${NOM_APP}`);
  });

  it('retour : « précédent » ramène à Mon parcours (une entrée) ; un onglet remonte à l\'entrée de base', () => {
    const ouvert = ouvrirMonObjectif(racine('parcours'));
    expect(changerEspace(ouvert, 'parcours')).toEqual({ retour: 1, cible: racine('parcours') });
    expect(changerEspace(ouvert, 'aujourdhui')).toEqual({ retour: 1, cible: ACCUEIL });
  });

  it.each(['prepare', 'diminue', 'arrete'] as const)(
    'ouverture avec un objectif pré-choisi (%s) depuis Aujourd\'hui : EMPILE dans Mon parcours, survit au rechargement',
    (vers) => {
      const ouvert = ouvrirMonObjectif(ACCUEIL, vers);
      expect(ouvert).toEqual({ espace: 'parcours', monObjectif: true, vers, idx: 1 });
      expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
      // « précédent » ramène à Aujourd'hui.
      expect(changerEspace(ouvert, 'aujourdhui')).toEqual({ retour: 1, cible: ACCUEIL });
    },
  );

  it('objectif pré-choisi inconnu ou invalide : écarté, l\'écran s\'ouvre sans pré-choix', () => {
    expect(lireEtat({ espace: 'parcours', monObjectif: true, vers: 'arreter', idx: 1 })).toEqual({
      espace: 'parcours',
      monObjectif: true,
      idx: 1,
    });
    expect(lireEtat({ espace: 'parcours', monObjectif: true, vers: 3, idx: 1 })).toEqual({
      espace: 'parcours',
      monObjectif: true,
      idx: 1,
    });
    // `vers` sans l'écran : écarté.
    expect(lireEtat({ espace: 'parcours', vers: 'arrete', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
  });

  it('un seul sous-écran à la fois : test avant « Mon objectif » avant profil avant données', () => {
    expect(lireEtat({ espace: 'parcours', test: 'cds', monObjectif: true, idx: 2 })).toEqual({
      espace: 'parcours',
      test: 'cds',
      idx: 2,
    });
    expect(lireEtat({ espace: 'parcours', monObjectif: true, profil: true, donnees: true, idx: 1 })).toEqual({
      espace: 'parcours',
      monObjectif: true,
      idx: 1,
    });
  });

  it('n\'existe que dans Mon parcours', () => {
    expect(lireEtat({ espace: 'aujourdhui', monObjectif: true, vers: 'arrete', idx: 0 })).toEqual(ACCUEIL);
    expect(lireEtat({ espace: 'outils', monObjectif: true, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'parcours', monObjectif: 'oui', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
  });

  it('les états existants gardent leur forme (aucun champ ajouté)', () => {
    expect(ouvrirSousEcran(racine('parcours'), { profil: true })).toEqual({ espace: 'parcours', profil: true, idx: 1 });
    expect(lireEtat({ espace: 'parcours', donnees: true, idx: 1 })).toEqual({ espace: 'parcours', donnees: true, idx: 1 });
  });
});

describe('« Mon carnet » — sous-écran de Mon parcours (P12/S9, remplace l\'arrivée de D29)', () => {
  it('« Ouvrir mon carnet » (journal) ou « Voir mon carnet » : EMPILE l\'écran du carnet, d\'où que l\'on vienne', () => {
    const depuisOutil = ouvrirCarnet({ espace: 'outils', phrase: 'manque', outil: 'outil-journal', idx: 2 });
    expect(depuisOutil).toEqual({ espace: 'parcours', carnet: true, idx: 3 });
    expect(ouvrirCarnet(racine('parcours'))).toEqual({ espace: 'parcours', carnet: true, idx: 1 });
    expect(ouvrirSousEcran(racine('parcours'), { carnet: true })).toEqual({ espace: 'parcours', carnet: true, idx: 1 });
  });

  it('un sous-écran, plus un repère : pas la racine, titre « Mon carnet », survit au rechargement', () => {
    const ouvert = ouvrirCarnet(racine('parcours'));
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`Mon carnet — ${NOM_APP}`);
    expect(lireEtat(ouvert)).toEqual(ouvert);
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
  });

  it('ancien état d\'historique `{ espace: parcours, carnet: true }` (version D29) : se relit comme l\'écran du carnet', () => {
    const ancien = JSON.parse('{"espace":"parcours","carnet":true,"idx":1}');
    const lu = lireEtat(ancien);
    expect(lu).toEqual({ espace: 'parcours', carnet: true, idx: 1 });
    expect(estRacine(lu!)).toBe(false);
    expect(titrePage(lu!)).toBe(`Mon carnet — ${NOM_APP}`);
  });

  it('retour : « précédent » ramène d\'où l\'on vient (une entrée) ; un onglet remonte à l\'entrée de base', () => {
    const ouvert = ouvrirCarnet(racine('parcours'));
    expect(changerEspace(ouvert, 'parcours')).toEqual({ retour: 1, cible: racine('parcours') });
    const depuisOutil = ouvrirCarnet({ espace: 'outils', outil: 'outil-journal', idx: 1 });
    expect(changerEspace(depuisOutil, 'outils')).toEqual({ retour: 2, cible: racine('outils') });
  });

  it('les autres sous-écrans priment sur lui ; hors de Mon parcours, ou à une valeur non vraie, il est écarté', () => {
    expect(lireEtat({ espace: 'parcours', donnees: true, carnet: true, idx: 1 })).toEqual({ espace: 'parcours', donnees: true, idx: 1 });
    expect(lireEtat({ espace: 'parcours', victoires: true, carnet: true, idx: 1 })).toEqual({ espace: 'parcours', victoires: true, idx: 1 });
    expect(lireEtat({ espace: 'outils', carnet: true, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'aujourdhui', carnet: true, idx: 0 })).toEqual(ACCUEIL);
    expect(lireEtat({ espace: 'parcours', carnet: 'oui', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
  });

  it('l\'onglet Mon parcours, lui, arrive à la racine', () => {
    expect(changerEspace(ouvrirCarnet(ACCUEIL), 'parcours').cible).toEqual(racine('parcours'));
    expect(ouvrirEspace(ACCUEIL, 'parcours')).toEqual({ espace: 'parcours', idx: 1 });
  });
});

describe('« Noter une cigarette » — sous-écran de Mon parcours (P12/S9, R8)', () => {
  it('depuis Aujourd\'hui : EMPILE l\'écran de saisie dans Mon parcours, « précédent » ramène à Aujourd\'hui', () => {
    const ouvert = ouvrirNoter(ACCUEIL);
    expect(ouvert).toEqual({ espace: 'parcours', noter: true, idx: 1 });
    expect(changerEspace(ouvert, 'aujourdhui')).toEqual({ retour: 1, cible: ACCUEIL });
  });

  it('depuis le carnet : EMPILE au-dessus du carnet (« précédent » y ramène), sans garder le carnet', () => {
    const carnet = ouvrirCarnet(racine('parcours'));
    const ouvert = ouvrirNoter(carnet);
    expect(ouvert).toEqual({ espace: 'parcours', noter: true, idx: 2 });
    // Ouvert comme sous-écran du carnet, l'écran Noter l'emporte : un seul sous-écran à la fois.
    expect(ouvrirSousEcran(carnet, { noter: true })).toEqual(ouvert);
    // La pile relue au popstate : l'entrée d'avant est bien le carnet.
    expect(etatOuAccueil(JSON.parse(JSON.stringify(carnet)))).toEqual(carnet);
  });

  it('pas la racine, titre « Noter une cigarette », survit à un aller-retour JSON', () => {
    const ouvert = ouvrirNoter(racine('parcours'));
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`Noter une cigarette — ${NOM_APP}`);
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
  });

  it('priorité : les autres sous-écrans d\'abord, puis Noter, puis le carnet', () => {
    expect(lireEtat({ espace: 'parcours', noter: true, carnet: true, idx: 2 })).toEqual({ espace: 'parcours', noter: true, idx: 2 });
    expect(lireEtat({ espace: 'parcours', donnees: true, noter: true, idx: 1 })).toEqual({ espace: 'parcours', donnees: true, idx: 1 });
    expect(lireEtat({ espace: 'parcours', test: 'cds', noter: true, carnet: true, idx: 1 })).toEqual({
      espace: 'parcours',
      test: 'cds',
      idx: 1,
    });
  });

  it('n\'existe que dans Mon parcours, et seulement à `true` ; ne garde aucune saisie dans l\'historique', () => {
    expect(lireEtat({ espace: 'aujourdhui', noter: true, idx: 0 })).toEqual(ACCUEIL);
    expect(lireEtat({ espace: 'outils', noter: true, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'parcours', noter: 'oui', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    const avecSaisie = lireEtat({ espace: 'parcours', noter: true, dateHeure: '2026-12-13T10:00', contexte: 'café', idx: 1 });
    expect(Object.keys(avecSaisie!).sort()).toEqual(['espace', 'idx', 'noter']);
  });

  it('les états existants de Mon parcours gardent leur forme (aucun champ ajouté)', () => {
    expect(ouvrirSousEcran(racine('parcours'), { victoires: true })).toEqual({ espace: 'parcours', victoires: true, idx: 1 });
    expect(lireEtat({ espace: 'parcours', idx: 0 })).toEqual({ espace: 'parcours', idx: 0 });
    expect(Object.keys(ouvrirNoter(ACCUEIL)).sort()).toEqual(['espace', 'idx', 'noter']);
    expect(Object.keys(ouvrirCarnet(ACCUEIL)).sort()).toEqual(['carnet', 'espace', 'idx']);
  });
});

describe('« Mes victoires » — sous-écran de Mon parcours (P7/S14)', () => {
  it('ouverture depuis Mon parcours : EMPILE, survit au rechargement, pas la racine, titre « Mes victoires »', () => {
    const ouvert = ouvrirSousEcran(racine('parcours'), { victoires: true });
    expect(ouvert).toEqual({ espace: 'parcours', victoires: true, idx: 1 });
    expect(ouvrirMesVictoires(racine('parcours'))).toEqual(ouvert);
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`Mes victoires — ${NOM_APP}`);
  });

  it('retour : « précédent » ramène à Mon parcours ; depuis Aujourd\'hui, « précédent » ramène à Aujourd\'hui', () => {
    const ouvert = ouvrirSousEcran(racine('parcours'), { victoires: true });
    expect(changerEspace(ouvert, 'parcours')).toEqual({ retour: 1, cible: racine('parcours') });
    const depuisAccueil = ouvrirMesVictoires(ACCUEIL);
    expect(depuisAccueil).toEqual({ espace: 'parcours', victoires: true, idx: 1 });
    expect(changerEspace(depuisAccueil, 'aujourdhui')).toEqual({ retour: 1, cible: ACCUEIL });
  });

  it('un seul sous-écran à la fois : test et « Mon objectif » avant « Mes victoires », avant profil et données', () => {
    expect(lireEtat({ espace: 'parcours', test: 'horn', victoires: true, idx: 1 })).toEqual({
      espace: 'parcours',
      test: 'horn',
      idx: 1,
    });
    expect(lireEtat({ espace: 'parcours', monObjectif: true, victoires: true, idx: 1 })).toEqual({
      espace: 'parcours',
      monObjectif: true,
      idx: 1,
    });
    expect(lireEtat({ espace: 'parcours', victoires: true, profil: true, donnees: true, idx: 1 })).toEqual({
      espace: 'parcours',
      victoires: true,
      idx: 1,
    });
  });

  it('n\'existe que dans Mon parcours, et seulement à `true`', () => {
    expect(lireEtat({ espace: 'aujourdhui', victoires: true, idx: 0 })).toEqual(ACCUEIL);
    expect(lireEtat({ espace: 'outils', victoires: true, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'parcours', victoires: 'oui', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
  });

  it('les états existants gardent leur forme (aucun champ ajouté)', () => {
    expect(ouvrirMonObjectif(racine('parcours'))).toEqual({ espace: 'parcours', monObjectif: true, idx: 1 });
    expect(lireEtat({ espace: 'parcours', idx: 0 })).toEqual({ espace: 'parcours', idx: 0 });
  });
});

describe('« Mon compagnon » — sous-écran de Mon parcours (P10/S3)', () => {
  it('ouverture depuis Mon parcours : EMPILE, survit à l\'aller-retour d\'historique, pas la racine', () => {
    const ouvert = ouvrirSousEcran(racine('parcours'), { compagnon: true });
    expect(ouvert).toEqual({ espace: 'parcours', compagnon: true, idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`Mon compagnon — ${NOM_APP}`);
    expect(changerEspace(ouvert, 'parcours')).toEqual({ retour: 1, cible: racine('parcours') });
  });

  it('ne garde aucune donnée saisie : seul l\'identifiant d\'écran passe dans l\'historique', () => {
    const avecDonnees = lireEtat({ espace: 'parcours', compagnon: true, choisi: 'plante-1', details: [2], idx: 1 });
    expect(avecDonnees).toEqual({ espace: 'parcours', compagnon: true, idx: 1 });
    expect(Object.keys(ouvrirSousEcran(racine('parcours'), { compagnon: true })).sort()).toEqual(['compagnon', 'espace', 'idx']);
  });

  it('un seul sous-écran à la fois : test, « Mon objectif » et « Mes victoires » avant lui, lui avant profil et données', () => {
    expect(lireEtat({ espace: 'parcours', victoires: true, compagnon: true, idx: 1 })).toEqual({
      espace: 'parcours',
      victoires: true,
      idx: 1,
    });
    expect(lireEtat({ espace: 'parcours', test: 'cds', compagnon: true, idx: 1 })).toEqual({ espace: 'parcours', test: 'cds', idx: 1 });
    expect(lireEtat({ espace: 'parcours', compagnon: true, profil: true, donnees: true, idx: 1 })).toEqual({
      espace: 'parcours',
      compagnon: true,
      idx: 1,
    });
  });

  it('n\'existe que dans Mon parcours, et seulement à `true`', () => {
    expect(lireEtat({ espace: 'aujourdhui', compagnon: true, idx: 0 })).toEqual(ACCUEIL);
    expect(lireEtat({ espace: 'outils', compagnon: true, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'parcours', compagnon: 'oui', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
  });
});

describe('ouvrirComprendre — un écran de Comprendre depuis Mon parcours (liens de S9)', () => {
  it('EMPILE dans Comprendre ; « précédent » ramène à Mon parcours', () => {
    const parcours = racine('parcours');
    expect(ouvrirComprendre(parcours, { liste: 'protocole' })).toEqual({ espace: 'comprendre', liste: 'protocole', idx: 1 });
    expect(ouvrirComprendre(parcours, { section: 'ajuster' })).toEqual({ espace: 'comprendre', section: 'ajuster', idx: 1 });
    const fiche = ouvrirComprendre(parcours, { fiche: 'fiche-envies-matin' });
    expect(fiche).toEqual({ espace: 'comprendre', fiche: 'fiche-envies-matin', idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(fiche)))).toEqual(fiche);
    expect(changerEspace(fiche, 'parcours')).toEqual({ retour: 1, cible: parcours });
  });

  it('cible inconnue : racine de Comprendre, toujours empilée', () => {
    expect(ouvrirComprendre(racine('parcours'), { section: 'inconnue' as never })).toEqual({ espace: 'comprendre', idx: 1 });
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
    expect(lireEtat({ espace: 'outils', phrase: 'manque', outil: 'o1', idx: 2 })).toEqual({
      espace: 'outils',
      phrase: 'manque',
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

describe('Sommaire de Comprendre — trois listes empilées', () => {
  it.each([
    ['substituts', 'Les cinq formes'],
    ['protocole', 'Ajuster au quotidien'],
    ['fiches', 'Situations courantes'],
  ] as const)('liste %s : EMPILE, survit à un aller-retour JSON, n\'est pas la racine, titre « %s »', (liste, titre) => {
    const ouvert = ouvrirSousEcran(racine('comprendre'), { liste });
    expect(ouvert).toEqual({ espace: 'comprendre', liste, idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
    expect(titrePage(ouvert)).toBe(`${titre} — ${NOM_APP}`);
  });

  it('« Les cinq formes » → la vapoteuse : son dossier s\'empile ; l\'ancienne adresse de sa fiche se relit', () => {
    const liste = ouvrirSousEcran(racine('comprendre'), { liste: 'substituts' });
    const dossier = ouvrirDossier(liste, 'vapoteuse');
    expect(dossier).toEqual({ espace: 'comprendre', dossier: 'vapoteuse', phase: 'ecran', ecran: 0, idx: 2 });
    expect(titrePage(dossier)).toBe(`La vapoteuse pour arrêter — ${NOM_APP}`);
    const ancienne = { espace: 'comprendre', forme: 'vapoteuse', idx: 2 };
    expect(lireEtat(ancienne)).toEqual(ancienne);
  });

  it('sommaire → liste → détail → retours : chaque détail ne garde pas la liste, un retour = une entrée', () => {
    const liste = ouvrirSousEcran(racine('comprendre'), { liste: 'substituts' });
    const forme = ouvrirSousEcran(liste, { forme: 'patch' });
    expect(forme).toEqual({ espace: 'comprendre', forme: 'patch', idx: 2 });
    const ajuster = ouvrirSousEcran(forme, { section: 'ajuster' });
    expect(ajuster).toEqual({ espace: 'comprendre', section: 'ajuster', idx: 3 });
    // Un onglet remonte jusqu'à l'entrée de base, quelle que soit la profondeur.
    expect(changerEspace(ajuster, 'comprendre')).toEqual({ retour: 3, cible: { espace: 'comprendre', idx: 0 } });
    const protocole = ouvrirSousEcran(ouvrirSousEcran(racine('comprendre'), { liste: 'protocole' }), { section: 'observer' });
    expect(protocole).toEqual({ espace: 'comprendre', section: 'observer', idx: 2 });
    const fiches = ouvrirSousEcran(ouvrirSousEcran(racine('comprendre'), { liste: 'fiches' }), { fiche: 'fiche-envies-matin' });
    expect(fiches).toEqual({ espace: 'comprendre', fiche: 'fiche-envies-matin', idx: 2 });
  });

  it('lien profond du compagnon : la fiche arrive directement, « précédent » ramène à Aujourd\'hui, sans sommaire', () => {
    const fiche = ouvrirFiche(ACCUEIL, 'fiche-envies-matin');
    expect(fiche).toEqual({ espace: 'comprendre', fiche: 'fiche-envies-matin', idx: 1 });
    expect(fiche.liste).toBeUndefined();
    expect(changerEspace(fiche, 'aujourdhui')).toEqual({ retour: 1, cible: ACCUEIL });
  });

  it('liste inconnue ou invalide : écartée, retour au sommaire ; une forme ou section valide l\'emporte', () => {
    expect(lireEtat({ espace: 'comprendre', liste: 'autre', idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(lireEtat({ espace: 'comprendre', liste: 42, idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(estRacine(lireEtat({ espace: 'comprendre', liste: 'autre', idx: 1 })!)).toBe(true);
    expect(lireEtat({ espace: 'comprendre', liste: 'fiches', forme: 'patch', idx: 2 })).toEqual({
      espace: 'comprendre',
      forme: 'patch',
      idx: 2,
    });
    expect(lireEtat({ espace: 'comprendre', liste: 'fiches', section: 'ajuster', idx: 2 })).toEqual({
      espace: 'comprendre',
      section: 'ajuster',
      idx: 2,
    });
  });

  it('n\'existe que dans Comprendre', () => {
    expect(lireEtat({ espace: 'outils', liste: 'fiches', idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'aujourdhui', liste: 'fiches', idx: 0 })).toEqual({ espace: 'aujourdhui', idx: 0 });
  });
});

describe('estRacine', () => {
  it('distingue la racine d\'un espace de ses sous-écrans', () => {
    expect(estRacine(racine('outils'))).toBe(true);
    expect(estRacine({ espace: 'outils', phrase: 'manque', idx: 1 })).toBe(false);
    expect(estRacine({ espace: 'comprendre', forme: 'patch', idx: 1 })).toBe(false);
    expect(estRacine({ espace: 'parcours', donnees: true, idx: 1 })).toBe(false);
  });
});

describe('ouvrirSousEcran — EMPILE une entrée', () => {
  it('incrémente idx et ajoute le sous-écran', () => {
    const situation = ouvrirSousEcran(racine('outils'), { phrase: 'manque' });
    expect(situation).toEqual({ espace: 'outils', phrase: 'manque', idx: 1 });
    const outil = ouvrirSousEcran(situation, { outil: 'o1' });
    expect(outil).toEqual({ espace: 'outils', phrase: 'manque', outil: 'o1', idx: 2 });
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
    ouvrirSousEcran(avant, { phrase: 'manque' });
    expect(avant).toEqual({ espace: 'outils', idx: 0 });
  });
});

describe('ouvrirEspace — raccourci qui EMPILE la racine d\'un autre espace', () => {
  it('depuis Aujourd\'hui', () => {
    expect(ouvrirEspace(ACCUEIL, 'outils')).toEqual({ espace: 'outils', idx: 1 });
    expect(ouvrirEspace(ACCUEIL, 'parcours')).toEqual({ espace: 'parcours', idx: 1 });
  });

  it('depuis un sous-écran (ex. journal → carnet) : n\'emporte pas le sous-écran', () => {
    const outil = { espace: 'outils' as const, phrase: 'manque', outil: 'journal', idx: 2 };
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
    const outil = { espace: 'outils' as const, phrase: 'manque', outil: 'o1', idx: 2 };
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
    const { cible } = changerEspace({ espace: 'outils', phrase: 'manque', idx: 1 }, 'outils');
    expect(estRacine(cible)).toBe(true);
    expect(cible.idx).toBe(0);
  });
});

describe('mode envie — « Envie » lance un exercice en un toucher (P16/S7)', () => {
  const R = 'outil-respiration';

  it('« Envie » EMPILE une seule entrée : l\'exercice choisi, en mode envie ; elle survit au rechargement', () => {
    const envie = ouvrirEnvie(ACCUEIL, R);
    expect(envie).toEqual({ espace: 'outils', envie: true, outil: R, idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(envie)))).toEqual(envie);
    expect(ouvrirEnvie({ espace: 'parcours', carnet: true, idx: 2 }, R)).toEqual({ espace: 'outils', envie: true, outil: R, idx: 3 });
  });

  it('déjà en mode envie, « Envie » ne fait rien (l\'état est rendu tel quel)', () => {
    const racineEnvie = direCeQuiSePasse(ouvrirEnvie(ACCUEIL, R));
    expect(ouvrirEnvie(racineEnvie, 'outil-bouger')).toBe(racineEnvie);
    const exercice = ouvrirEnvie(ACCUEIL, R);
    expect(ouvrirEnvie(exercice, 'outil-bouger')).toBe(exercice);
  });

  it("l'onglet Mes outils n'ouvre pas le mode envie, ni un outil ouvert depuis un autre espace", () => {
    expect(changerEspace(ACCUEIL, 'outils').cible).toEqual({ espace: 'outils', idx: 0 });
    expect(ouvrirEspace(ACCUEIL, 'outils')).toEqual({ espace: 'outils', idx: 1 });
    expect(ouvrirOutil(ACCUEIL, 'o1')).toEqual({ espace: 'outils', outil: 'o1', idx: 1 });
  });

  it('« Autre chose ? » REMPLACE l\'exercice : même entrée, même compte de pas', () => {
    const envie = ouvrirEnvie(ACCUEIL, R);
    expect(changerExercice(envie, 'outil-bouger')).toEqual({ espace: 'outils', envie: true, outil: 'outil-bouger', idx: 1 });
    // Hors mode envie : rien.
    const horsEnvie = ouvrirOutil(ACCUEIL, R);
    expect(changerExercice(horsEnvie, 'outil-bouger')).toBe(horsEnvie);
  });

  it('« Dire ce qui se passe » EMPILE les sept phrases en mode envie ; situation et outil empilent ensuite, le mode suit', () => {
    const phrases = direCeQuiSePasse(ouvrirEnvie(ACCUEIL, R));
    expect(phrases).toEqual({ espace: 'outils', envie: true, pasEnvie: 1, idx: 2 });
    expect(estRacine(phrases)).toBe(true);
    expect(titrePage(phrases)).toBe(`Mes outils — ${NOM_APP}`);
    const situation = ouvrirSousEcran(phrases, { phrase: 'manque' });
    expect(situation).toEqual({ espace: 'outils', phrase: 'manque', envie: true, pasEnvie: 2, idx: 3 });
    const outil = ouvrirSousEcran(situation, { outil: 'o1' });
    expect(outil).toEqual({ espace: 'outils', phrase: 'manque', outil: 'o1', envie: true, pasEnvie: 3, idx: 4 });
    expect(lireEtat(JSON.parse(JSON.stringify(outil)))).toEqual(outil);
    // Hors mode envie : rien.
    expect(direCeQuiSePasse(ACCUEIL)).toBe(ACCUEIL);
  });

  it("changer d'onglet met fin au mode : la cible est une racine sans mode envie", () => {
    const outil = ouvrirSousEcran(ouvrirSousEcran(direCeQuiSePasse(ouvrirEnvie(ACCUEIL, R)), { phrase: 'manque' }), { outil: 'o1' });
    expect(changerEspace(outil, 'outils')).toEqual({ retour: 4, cible: { espace: 'outils', idx: 0 } });
    expect(changerEspace(ouvrirEnvie(ACCUEIL, R), 'aujourdhui')).toEqual({ retour: 1, cible: ACCUEIL });
  });

  it('« Mes motivations » ouvert depuis le mode envie ne porte ni le mode ni le compte (« précédent » les retrouve)', () => {
    expect(ouvrirSousEcran(direCeQuiSePasse(ouvrirEnvie(ACCUEIL, R)), { motivations: true })).toEqual({
      espace: 'outils',
      motivations: true,
      idx: 3,
    });
  });

  it("le mode n'existe que dans Mes outils ; une valeur non booléenne est écartée ; un compte invalide aussi", () => {
    expect(lireEtat({ espace: 'aujourdhui', envie: true, idx: 0 })).toEqual(ACCUEIL);
    expect(lireEtat({ espace: 'parcours', envie: true, pasEnvie: 2, idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    expect(lireEtat({ espace: 'outils', envie: 'oui', idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'outils', envie: false, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    expect(lireEtat({ espace: 'outils', pasEnvie: 2, idx: 3 })).toEqual({ espace: 'outils', idx: 3 });
    for (const faux of [-1, 1.5, '2', 0]) {
      expect(lireEtat({ espace: 'outils', envie: true, pasEnvie: faux, idx: 3 }), String(faux)).toEqual({ espace: 'outils', envie: true, idx: 3 });
    }
  });

  it('les états hors envie gardent leur forme (aucun champ ajouté)', () => {
    expect(ouvrirSousEcran(racine('outils'), { phrase: 'manque' })).toEqual({ espace: 'outils', phrase: 'manque', idx: 1 });
    expect(ouvrirSousEcran(ouvrirSousEcran(racine('outils'), { phrase: 'manque' }), { outil: 'o1' })).toEqual({
      espace: 'outils',
      phrase: 'manque',
      outil: 'o1',
      idx: 2,
    });
    expect(lireEtat({ espace: 'outils', outil: 'o1', idx: 1 })).toEqual({ espace: 'outils', outil: 'o1', idx: 1 });
  });

  it('fin d\'envie : « Envie » touché depuis une racine → retour 1', () => {
    expect(retourFinEnvie(ouvrirEnvie(ACCUEIL, R))).toBe(1);
    expect(retourFinEnvie(ouvrirEnvie(racine('parcours'), R))).toBe(1);
  });

  it('fin d\'envie : depuis un sous-écran à idx 2 → retour 1, on retrouve le sous-écran', () => {
    const sousEcran = ouvrirSousEcran(ouvrirSousEcran(racine('parcours'), { reglages: true }), { profil: true });
    expect(sousEcran.idx).toBe(2);
    const envie = ouvrirEnvie(sousEcran, R);
    expect(envie.idx).toBe(3);
    expect(retourFinEnvie(envie)).toBe(1);
    expect(envie.idx - retourFinEnvie(envie)).toBe(sousEcran.idx);
  });

  it('fin d\'envie : après « Autre chose ? » (une ou plusieurs fois) → toujours 1', () => {
    const envie = ouvrirEnvie(ACCUEIL, R);
    const une = changerExercice(envie, 'outil-bouger');
    const deux = changerExercice(une, 'outil-jouer');
    expect(retourFinEnvie(une)).toBe(1);
    expect(retourFinEnvie(deux)).toBe(1);
  });

  it('fin d\'envie : après « Dire ce qui se passe », une situation et un outil → retour 4', () => {
    const depart = ouvrirSousEcran(racine('comprendre'), { liste: 'fiches' });
    const outil = ouvrirSousEcran(ouvrirSousEcran(direCeQuiSePasse(ouvrirEnvie(depart, R)), { phrase: 'manque' }), { outil: 'o1' });
    expect(retourFinEnvie(outil)).toBe(4);
    expect(outil.idx - retourFinEnvie(outil)).toBe(depart.idx);
    // Chaque écran intermédiaire de l'envie remonte lui aussi jusqu'au départ, jamais à un écran de l'envie.
    expect(retourFinEnvie(direCeQuiSePasse(ouvrirEnvie(depart, R)))).toBe(2);
  });

  it('fin d\'envie : hors mode envie → 0 (retour par onglet) ; entrée de départ introuvable → 0', () => {
    expect(retourFinEnvie({ espace: 'outils', phrase: 'manque', outil: 'o1', idx: 2 })).toBe(0);
    expect(retourFinEnvie(ACCUEIL)).toBe(0);
    expect(retourFinEnvie({ espace: 'outils', envie: true, outil: R, idx: 0 })).toBe(0);
    expect(retourFinEnvie({ espace: 'outils', phrase: 'manque', outil: 'o1', envie: true, pasEnvie: 3, idx: 2 })).toBe(0);
  });

  it('fin d\'envie : un état d\'une version précédente (mode envie sans outil) se relit comme la racine en mode envie, sans casser', () => {
    const ancien = lireEtat({ espace: 'outils', envie: true, idx: 1 });
    expect(ancien).toEqual({ espace: 'outils', envie: true, idx: 1 });
    expect(estRacine(ancien!)).toBe(true);
    expect(retourFinEnvie(ancien!)).toBe(1);
    // Ancienne forme à deux entrées (envie, puis situation et outil) : un retour d'une entrée, jamais hors de l'app.
    expect(retourFinEnvie(lireEtat({ espace: 'outils', envie: true, phrase: 'manque', outil: 'o1', idx: 3 })!)).toBe(1);
  });
});

/**
 * Une pile d'historique simulée, comme celle du navigateur : `empiler` (pushState), `remplacer`
 * (replaceState), `reculer(n)` (history.go(-n)). L'écran atteint est l'entrée courante, relue par
 * `lireEtat` comme le fait `PatientApp` au `popstate`.
 */
function pile(depart: Nav) {
  const entrees: Nav[] = [depart];
  let i = 0;
  return {
    get courant(): Nav {
      return lireEtat(JSON.parse(JSON.stringify(entrees[i])))!;
    },
    empiler(n: Nav) {
      entrees.splice(i + 1, entrees.length, n);
      i += 1;
      expect(n.idx, 'idx suit la pile').toBe(i);
    },
    remplacer(n: Nav) {
      entrees[i] = n;
    },
    reculer(n: number) {
      expect(n, 'on ne quitte pas l\'app').toBeLessThanOrEqual(i);
      i -= n;
    },
  };
}

describe('« Revenir à mon exercice » pendant une envie (P18/S3, T3)', () => {
  const R = 'outil-respiration';

  it('Envie → Dire ce qui se passe → une phrase → un outil : toujours en mode envie, sans barre', () => {
    const h = pile(ACCUEIL);
    h.empiler(ouvrirEnvie(h.courant, R));
    h.empiler(direCeQuiSePasse(h.courant));
    expect(h.courant.envie).toBe(true);
    h.empiler(ouvrirSousEcran(h.courant, { phrase: 'manque' }));
    expect(h.courant).toMatchObject({ espace: 'outils', envie: true, phrase: 'manque' });
    h.empiler(ouvrirSousEcran(h.courant, { outil: 'outil-surfer' }));
    expect(h.courant).toMatchObject({ espace: 'outils', envie: true, phrase: 'manque', outil: 'outil-surfer' });
    expect(barreVisible(h.courant, false)).toBe(false);
  });

  it('depuis chaque écran empilé dans l\'envie, « Revenir à mon exercice » rend l\'exercice de départ, en mode envie', () => {
    const depart = ouvrirSousEcran(racine('parcours'), { carnet: true });
    for (const profondeur of [1, 2, 3]) {
      const h = pile(racine('parcours'));
      h.empiler(depart);
      h.empiler(ouvrirEnvie(h.courant, R));
      const exercice = h.courant;
      h.empiler(direCeQuiSePasse(h.courant));
      if (profondeur >= 2) h.empiler(ouvrirSousEcran(h.courant, { phrase: 'stress' }));
      if (profondeur >= 3) h.empiler(ouvrirSousEcran(h.courant, { outil: 'outil-bouger' }));
      const n = retourExercice(h.courant);
      expect(n, `profondeur ${profondeur}`).toBe(profondeur);
      h.reculer(n);
      // L'écran atteint : l'exercice laissé, ouvert, en mode envie, sans phrase — et la barre reste cachée.
      expect(h.courant, `profondeur ${profondeur}`).toEqual(exercice);
      expect(h.courant).toEqual({ espace: 'outils', envie: true, outil: R, idx: 2 });
      expect(barreVisible(h.courant, false)).toBe(false);
      // La fin de l'envie, de là, ramène toujours au départ.
      h.reculer(retourFinEnvie(h.courant));
      expect(h.courant).toEqual(depart);
    }
  });

  it('après « Autre chose ? », c\'est l\'exercice choisi qu\'on retrouve, pas le premier', () => {
    const h = pile(ACCUEIL);
    h.empiler(ouvrirEnvie(h.courant, R));
    h.remplacer(changerExercice(h.courant, 'outil-jouer'));
    h.empiler(direCeQuiSePasse(h.courant));
    h.empiler(ouvrirSousEcran(h.courant, { phrase: 'ennui' }));
    h.reculer(retourExercice(h.courant));
    expect(h.courant).toEqual({ espace: 'outils', envie: true, outil: 'outil-jouer', idx: 1 });
  });

  it('rien à retrouver → 0 (pas de bouton) : sur l\'exercice lui-même, hors envie, entrée introuvable', () => {
    expect(retourExercice(ouvrirEnvie(ACCUEIL, R))).toBe(0);
    expect(retourExercice(changerExercice(ouvrirEnvie(ACCUEIL, R), 'outil-jouer'))).toBe(0);
    expect(retourExercice(ouvrirSousEcran(racine('outils'), { phrase: 'manque' }))).toBe(0);
    expect(retourExercice(ACCUEIL)).toBe(0);
    expect(retourExercice(ouvrirSousEcran(direCeQuiSePasse(ouvrirEnvie(ACCUEIL, R)), { motivations: true }))).toBe(0);
    // Compte qui dépasserait la pile (état bricolé ou d'une version précédente) : jamais hors de l'app.
    expect(retourExercice({ espace: 'outils', envie: true, pasEnvie: 3, phrase: 'manque', idx: 3 })).toBe(0);
    expect(retourExercice(lireEtat({ espace: 'outils', envie: true, idx: 1 })!)).toBe(0);
  });

  it('hors envie, la barre est visible sur les mêmes écrans (racine, phrase) ; cachée sur un outil, comme avant', () => {
    const h = pile(racine('outils'));
    expect(barreVisible(h.courant, false)).toBe(true);
    h.empiler(ouvrirSousEcran(h.courant, { phrase: 'manque' }));
    expect(barreVisible(h.courant, false)).toBe(true);
    h.empiler(ouvrirSousEcran(h.courant, { outil: 'outil-surfer' }));
    expect(barreVisible(h.courant, false)).toBe(false);
  });

  it('PatientApp passe le retour à l\'écran quand il y a un exercice à retrouver, et remonte d\'autant', () => {
    expect(sourceApp).toMatch(/onRevenirExercice=\{retourExercice\(nav\) > 0 \? \(\) => back\(retourExercice\(nav\)\) : undefined\}/);
    // La barre suit `barreVisible`, qui la cache pendant l'envie.
    expect(sourceApp).toMatch(/const avecBarre = barreVisible\(nav, presentationOuverte\);/);
  });
});

describe('« Noter cette cigarette » à la fin d\'une envie : le moment dit pendant l\'envie (P18/S5, T1)', () => {
  const R = 'outil-respiration';
  /** La phrase de l'écran « Qu'est-ce qui se passe ? », par ses mots (jamais par son identifiant écrit en dur). */
  const phraseStress = PHRASES.find((p) => p.phrase === 'Je stresse, je suis à cran')!;

  it('Envie → Dire ce qui se passe → « Je stresse, je suis à cran » → fin : « Noter » s\'empile sur l\'écran d\'où l\'on vient, moment « le stress »', () => {
    const depart = ouvrirSousEcran(racine('parcours'), { carnet: true });
    const h = pile(racine('parcours'));
    h.empiler(depart);
    h.empiler(ouvrirEnvie(h.courant, R));
    h.empiler(direCeQuiSePasse(h.courant));
    h.empiler(ouvrirSousEcran(h.courant, { phrase: phraseStress.id }));
    h.empiler(ouvrirSousEcran(h.courant, { outil: 'outil-bouger' }));
    // La phrase choisie pendant l'envie est dans l'état de navigation de l'écran ouvert (identifiant seul).
    const moment = h.courant.phrase;
    expect(moment).toBe(phraseStress.id);
    // La fin de l'envie remonte d'où « Envie » a été touché (c'est ce que fait `PatientApp`), puis « Noter » s'empile.
    h.reculer(retourFinEnvie(h.courant));
    expect(h.courant).toEqual(depart);
    h.empiler(ouvrirNoter(h.courant, moment));
    expect(h.courant).toEqual({ espace: 'parcours', noter: true, moment: 'stress', idx: depart.idx + 1 });
    expect(libelleMoment(h.courant.moment!)).toBe('le stress');
    // « précédent » (ou « Annuler ») ramène à l'écran de départ, jamais à l'exercice de l'envie.
    h.reculer(1);
    expect(h.courant).toEqual(depart);
  });

  it('chacune des sept phrases a son moment à toucher, du même identifiant', () => {
    expect(PHRASES.map((p) => p.id).sort()).toEqual(MOMENTS.map((m) => m.id).sort());
    for (const p of PHRASES) {
      const noter = ouvrirNoter(racine('parcours'), p.id);
      expect(noter.moment, p.id).toBe(p.id);
      expect(libelleMoment(noter.moment!), p.id).toBeTruthy();
    }
  });

  it('le moment est un identifiant, il survit à un aller-retour JSON ; sans moment, l\'état garde la forme d\'avant', () => {
    const avec = ouvrirNoter(racine('parcours'), 'stress');
    expect(estRacine(avec)).toBe(false);
    expect(lireEtat(JSON.parse(JSON.stringify(avec)))).toEqual(avec);
    expect(Object.keys(avec).sort()).toEqual(['espace', 'idx', 'moment', 'noter']);
    expect(Object.keys(ouvrirNoter(racine('parcours'))).sort()).toEqual(['espace', 'idx', 'noter']);
    expect(titrePage(avec)).toBe(`Noter une cigarette — ${NOM_APP}`);
  });

  it('un moment inconnu est écarté (état ancien ou retouché) ; hors de « Noter », il n\'existe pas', () => {
    expect(ouvrirNoter(racine('parcours'), 'inconnu')).toEqual({ espace: 'parcours', noter: true, idx: 1 });
    expect(lireEtat({ espace: 'parcours', noter: true, moment: 'inconnu', idx: 1 })).toEqual({ espace: 'parcours', noter: true, idx: 1 });
    expect(lireEtat({ espace: 'parcours', noter: true, moment: 42, idx: 1 })).toEqual({ espace: 'parcours', noter: true, idx: 1 });
    expect(lireEtat({ espace: 'parcours', moment: 'stress', idx: 1 })).toEqual({ espace: 'parcours', idx: 1 });
    expect(lireEtat({ espace: 'parcours', carnet: true, moment: 'stress', idx: 1 })).toEqual({ espace: 'parcours', carnet: true, idx: 1 });
    expect(lireEtat({ espace: 'outils', envie: true, moment: 'stress', idx: 1 })).toEqual({ espace: 'outils', envie: true, idx: 1 });
  });

  it('PatientApp : la fin d\'envie remonte d\'abord, puis empile « Noter » (moment) ou le plan de secours ; l\'écran reçoit le moment', () => {
    expect(sourceApp).toMatch(
      /onNoterCigarette=\{\(moment\) => sortirDeLEnvieVers\(\(arrivee\) => ouvrirNoter\(arrivee, moment\)\)\}/,
    );
    expect(sourceApp).toMatch(
      /onOuvrirPlanDeSecours=\{\(\) => sortirDeLEnvieVers\(\(arrivee\) => ouvrirOutil\(arrivee, OUTIL_ECART\)\)\}/,
    );
    expect(sourceApp).toMatch(/<NoterCigarette[\s\S]*?moment=\{nav\.moment\}/);
    // Le rappel est appliqué à l'écran atteint, au `popstate`, jamais avant : rien de l'envie ne reste dans la pile.
    expect(sourceApp).toMatch(/apresEnvie\.current = construire;\s*back\(retour\);/);
  });

  it('le plan de secours s\'ouvre comme un outil direct, sans mode envie, sur l\'écran d\'où l\'on vient', () => {
    const h = pile(ACCUEIL);
    h.empiler(ouvrirEnvie(h.courant, R));
    h.reculer(retourFinEnvie(h.courant));
    h.empiler(ouvrirOutil(h.courant, 'outil-faux-pas'));
    expect(h.courant).toEqual({ espace: 'outils', outil: 'outil-faux-pas', idx: 1 });
    expect(barreVisible(h.courant, false)).toBe(false);
    h.reculer(1);
    expect(h.courant).toEqual(ACCUEIL);
  });
});

describe('barreVisible — la barre du bas à cinq cases (P16/S1)', () => {
  it('« Envie » n\'est pas un espace : toujours quatre espaces, et ouvrirEnvie empile dans Mes outils', () => {
    expect(ESPACES).toEqual(['aujourdhui', 'comprendre', 'outils', 'parcours']);
    expect(lireEtat({ espace: 'envie', idx: 0 })).toBeNull();
    expect(ouvrirEnvie(ACCUEIL, 'o1')).toEqual({ espace: 'outils', envie: true, outil: 'o1', idx: 1 });
  });

  it('montrée à la racine de chaque espace', () => {
    for (const espace of ESPACES) expect(barreVisible(racine(espace), false)).toBe(true);
  });

  it('cachée pendant la présentation : première ouverture (quel que soit l\'écran) ou rouverte', () => {
    expect(barreVisible(ACCUEIL, true)).toBe(false);
    expect(barreVisible(racine('parcours'), true)).toBe(false);
    expect(barreVisible(allerDansPresentation(racine('parcours'), 0), false)).toBe(false);
    expect(barreVisible(allerDansPresentation(racine('parcours'), 3), false)).toBe(false);
  });

  it('cachée pendant un dossier en plein écran, montrée sur sa fin', () => {
    const e0 = ouvrirDossier(racine('comprendre'), ESSAI.id);
    expect(barreVisible(e0, false)).toBe(false);
    expect(barreVisible(allerDansDossier(e0, { phase: 'proposition', ecran: 0 }), false)).toBe(false);
    expect(barreVisible(allerDansDossier(e0, { phase: 'quiz', ecran: 0 }), false)).toBe(false);
    expect(barreVisible(allerDansDossier(e0, { phase: 'fin', ecran: 0 }), false)).toBe(true);
  });

  it('cachée quand un outil est ouvert : avec ou sans situation, avec ou sans mode envie', () => {
    const outils = racine('outils');
    expect(barreVisible(ouvrirOutil(ACCUEIL, 'o1'), false)).toBe(false);
    expect(barreVisible(ouvrirSousEcran(ouvrirSousEcran(outils, { phrase: 'manque' }), { outil: 'o1' }), false)).toBe(false);
    // Pendant une envie : pas de barre sur l'exercice lancé, ni après « Autre chose ? », ni sur un outil
    // ouvert depuis une situation.
    const envie = ouvrirEnvie(ACCUEIL, 'o1');
    expect(barreVisible(envie, false)).toBe(false);
    expect(barreVisible(changerExercice(envie, 'o2'), false)).toBe(false);
    const phrases = direCeQuiSePasse(envie);
    expect(barreVisible(ouvrirSousEcran(ouvrirSousEcran(phrases, { phrase: 'manque' }), { outil: 'o1' }), false)).toBe(false);
  });

  it('montrée sur les écrans de Mes outils sans outil ouvert, hors envie : racine, phrase, motivations', () => {
    expect(barreVisible(racine('outils'), false)).toBe(true);
    expect(barreVisible(ouvrirSousEcran(racine('outils'), { phrase: 'manque' }), false)).toBe(true);
    expect(barreVisible(ouvrirSousEcran(racine('outils'), { motivations: true }), false)).toBe(true);
    // « Mes motivations » ouvert depuis l'envie quitte le mode : la barre revient.
    expect(barreVisible(ouvrirSousEcran(direCeQuiSePasse(ouvrirEnvie(ACCUEIL, 'o1')), { motivations: true }), false)).toBe(true);
  });

  it('cachée sur chaque écran d\'une envie (P18/S3) : « Dire ce qui se passe », une phrase, un outil — et un état relu', () => {
    const phrases = direCeQuiSePasse(ouvrirEnvie(ACCUEIL, 'o1'));
    expect(barreVisible(phrases, false)).toBe(false);
    const phrase = ouvrirSousEcran(phrases, { phrase: 'manque' });
    expect(barreVisible(phrase, false)).toBe(false);
    expect(barreVisible(ouvrirSousEcran(phrase, { outil: 'o2' }), false)).toBe(false);
    // Un état d'une version précédente (mode envie sans outil), relu : pas de barre non plus.
    expect(barreVisible(lireEtat({ espace: 'outils', envie: true, idx: 1 })!, false)).toBe(false);
  });

  it('montrée sur les sous-écrans de Mon parcours et de Comprendre', () => {
    const parcours = racine('parcours');
    for (const sous of [
      { profil: true },
      { donnees: true },
      { reglages: true },
      { test: 'cds' as const },
      { monObjectif: true },
      { victoires: true },
      { compagnon: true },
      { carnet: true },
      { noter: true },
    ]) {
      expect(barreVisible(ouvrirSousEcran(parcours, sous), false)).toBe(true);
    }
    expect(barreVisible(ouvrirComprendre(ACCUEIL, { liste: 'fiches' }), false)).toBe(true);
  });

  it('un outil ouvert hors de Mes outils n\'existe pas : un champ « outil » dans un autre espace est écarté', () => {
    const lu = lireEtat({ espace: 'parcours', outil: 'o1', idx: 1 });
    expect(lu).not.toBeNull();
    expect(barreVisible(lu!, false)).toBe(true);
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

  it('aucun des cinq anciens noms (décision du 2026-12-22, point 5) n\'est rendu par la navigation', () => {
    const anciens = ['Mes substituts', 'Bien utiliser mes substituts', 'Les fiches', 'Les dossiers', 'Donner mon chiffre de la semaine'];
    const listes = ['substituts', 'protocole', 'fiches'] as const;
    const titres = [
      ...ESPACES.map((e) => titrePage(racine(e))),
      ...listes.map((liste) => titrePage(ouvrirSousEcran(racine('comprendre'), { liste }))),
      ...listes.map(titreListe),
      ...SECTIONS_PROTOCOLE.map((s) => titrePage(ouvrirSousEcran(racine('comprendre'), { section: s.id }))),
    ];
    for (const titre of titres) for (const ancien of anciens) expect(titre).not.toContain(ancien);
    expect(listes.map(titreListe)).toEqual(['Les cinq formes', 'Ajuster au quotidien', 'Situations courantes']);
  });
});

describe('Dossiers — lus dans Comprendre, un écran par entrée d\'historique (P11/S12)', () => {
  const D = ESSAI.id;
  const comprendre = racine('comprendre');

  it('ouvrir un dossier depuis le sommaire : EMPILE son premier écran, survit à un aller-retour JSON', () => {
    const ouvert = ouvrirDossier(comprendre, D);
    expect(ouvert).toEqual({ espace: 'comprendre', dossier: D, phase: 'ecran', ecran: 0, idx: 1 });
    expect(lireEtat(JSON.parse(JSON.stringify(ouvert)))).toEqual(ouvert);
    expect(estRacine(ouvert)).toBe(false);
    expect(lectureDe(ouvert)).toEqual({ phase: 'ecran', ecran: 0 });
    expect(titrePage(ouvert)).toBe(`${ESSAI.titre} — ${NOM_APP}`);
  });

  it('avancer : chaque écran, la proposition, le quiz et la fin EMPILENT une entrée', () => {
    const e0 = ouvrirDossier(comprendre, D);
    const e1 = allerDansDossier(e0, { phase: 'ecran', ecran: 1 });
    expect(e1).toEqual({ espace: 'comprendre', dossier: D, phase: 'ecran', ecran: 1, idx: 2 });
    const proposition = allerDansDossier(e1, { phase: 'proposition', ecran: 0 });
    expect(proposition).toEqual({ espace: 'comprendre', dossier: D, phase: 'proposition', ecran: 0, idx: 3 });
    const quiz = allerDansDossier(proposition, { phase: 'quiz', ecran: 0 });
    expect(quiz).toEqual({ espace: 'comprendre', dossier: D, phase: 'quiz', ecran: 0, idx: 4 });
    const fin = allerDansDossier(quiz, { phase: 'fin', ecran: 0 });
    expect(fin).toEqual({ espace: 'comprendre', dossier: D, phase: 'fin', ecran: 0, idx: 5 });
    for (const etat of [e1, proposition, quiz, fin]) expect(lireEtat(JSON.parse(JSON.stringify(etat)))).toEqual(etat);
    // « Refaire le quiz » depuis la fin : une entrée de plus, « précédent » ramène à la fin.
    expect(allerDansDossier(fin, { phase: 'quiz', ecran: 0 })).toEqual({ ...quiz, idx: 6 });
  });

  it('retour : « précédent » recule d\'une entrée, donc d\'un écran ; depuis le premier écran, il sort du dossier', () => {
    // La pile, de la racine de Comprendre à la fin : chaque entrée relue telle quelle par le popstate.
    const pile = [comprendre];
    pile.push(ouvrirDossier(pile[0], D));
    pile.push(allerDansDossier(pile[1], { phase: 'ecran', ecran: 1 }));
    pile.push(allerDansDossier(pile[2], { phase: 'fin', ecran: 0 }));
    pile.forEach((entree, i) => expect(entree.idx).toBe(i));
    expect(lectureDe(etatOuAccueil(pile[2]))).toEqual({ phase: 'ecran', ecran: 1 });
    expect(lectureDe(etatOuAccueil(pile[1]))).toEqual({ phase: 'ecran', ecran: 0 });
    expect(etatOuAccueil(pile[0])).toEqual(comprendre);
    expect(lectureDe(comprendre)).toBeNull();
  });

  it('« ‹ Comprendre » et « Retour aux dossiers » : remontent à l\'entrée de base, à la racine de Comprendre', () => {
    const fin = allerDansDossier(allerDansDossier(ouvrirDossier(comprendre, D), { phase: 'ecran', ecran: 1 }), {
      phase: 'fin',
      ecran: 0,
    });
    expect(changerEspace(fin, 'comprendre')).toEqual({ retour: 3, cible: comprendre });
  });

  it('le lien de sécurité ouvre une section qui remplace le dossier ; « précédent » ramène à l\'écran', () => {
    const ecran = allerDansDossier(ouvrirDossier(comprendre, D), { phase: 'ecran', ecran: 1 });
    expect(ouvrirSousEcran(ecran, { section: 'limites' })).toEqual({ espace: 'comprendre', section: 'limites', idx: 3 });
  });

  it('un autre dossier ouvert depuis la fin repart de son premier écran', () => {
    const fin = allerDansDossier(ouvrirDossier(comprendre, D), { phase: 'fin', ecran: 0 });
    expect(ouvrirDossier(fin, D)).toEqual({ espace: 'comprendre', dossier: D, phase: 'ecran', ecran: 0, idx: 3 });
  });

  it('dossier inconnu ou invalide : écarté, retour à la racine de Comprendre', () => {
    expect(lireEtat({ espace: 'comprendre', dossier: 'inconnu', phase: 'ecran', ecran: 0, idx: 1 })).toEqual({
      espace: 'comprendre',
      idx: 1,
    });
    expect(lireEtat({ espace: 'comprendre', dossier: 42, idx: 1 })).toEqual({ espace: 'comprendre', idx: 1 });
    expect(ouvrirDossier(comprendre, 'inconnu')).toEqual({ espace: 'comprendre', idx: 1 });
    // un dossier inconnu n'écrase pas une fiche valide
    expect(lireEtat({ espace: 'comprendre', dossier: 'inconnu', fiche: 'fiche-envies-matin', idx: 1 })).toEqual({
      espace: 'comprendre',
      fiche: 'fiche-envies-matin',
      idx: 1,
    });
  });

  it('position absente ou invalide : le premier écran ; hors de la phase « ecran », l\'index vaut 0', () => {
    const premier = { espace: 'comprendre', dossier: D, phase: 'ecran', ecran: 0, idx: 1 };
    expect(lireEtat({ espace: 'comprendre', dossier: D, idx: 1 })).toEqual(premier);
    expect(lireEtat({ espace: 'comprendre', dossier: D, phase: 'examen', ecran: 1, idx: 1 })).toEqual({ ...premier, ecran: 1 });
    expect(lireEtat({ espace: 'comprendre', dossier: D, phase: 'ecran', ecran: -1, idx: 1 })).toEqual(premier);
    expect(lireEtat({ espace: 'comprendre', dossier: D, phase: 'ecran', ecran: 1.5, idx: 1 })).toEqual(premier);
    expect(lireEtat({ espace: 'comprendre', dossier: D, phase: 'fin', ecran: 3, idx: 1 })).toEqual({
      ...premier,
      phase: 'fin',
    });
  });

  it('un seul sous-écran à la fois : la section prime sur le dossier, le dossier sur la fiche, la forme et la liste', () => {
    expect(lireEtat({ espace: 'comprendre', section: 'limites', dossier: D, idx: 2 })).toEqual({
      espace: 'comprendre',
      section: 'limites',
      idx: 2,
    });
    expect(
      lireEtat({ espace: 'comprendre', dossier: D, phase: 'quiz', fiche: 'fiche-envies-matin', forme: 'patch', liste: 'fiches', idx: 1 }),
    ).toEqual({ espace: 'comprendre', dossier: D, phase: 'quiz', ecran: 0, idx: 1 });
  });

  it('n\'existe que dans Comprendre ; ne garde aucune réponse du quiz dans l\'historique', () => {
    expect(lireEtat({ espace: 'aujourdhui', dossier: D, phase: 'ecran', ecran: 0, idx: 0 })).toEqual(ACCUEIL);
    expect(lireEtat({ espace: 'outils', dossier: D, idx: 1 })).toEqual({ espace: 'outils', idx: 1 });
    const quiz = lireEtat({ espace: 'comprendre', dossier: D, phase: 'quiz', ecran: 0, reponses: ['c1'], juste: 'c2', idx: 1 });
    expect(Object.keys(quiz!).sort()).toEqual(['dossier', 'ecran', 'espace', 'idx', 'phase']);
  });

  it('allerDansDossier sans dossier ouvert : l\'état est rendu tel quel', () => {
    expect(allerDansDossier(comprendre, { phase: 'ecran', ecran: 1 })).toBe(comprendre);
  });

  it('les états existants de Comprendre gardent leur forme (aucun champ ajouté)', () => {
    expect(ouvrirSousEcran(comprendre, { liste: 'fiches' })).toEqual({ espace: 'comprendre', liste: 'fiches', idx: 1 });
    expect(ouvrirFiche(ACCUEIL, 'fiche-envies-matin')).toEqual({ espace: 'comprendre', fiche: 'fiche-envies-matin', idx: 1 });
    expect(lireEtat({ espace: 'comprendre', idx: 0 })).toEqual(comprendre);
  });
});

describe('La présentation de l\'app (P12/S14, R1) : un écran par entrée d\'historique', () => {
  it('« Suivant » EMPILE l\'écran suivant dans l\'espace courant : « précédent » recule d\'un écran', () => {
    const e1 = allerDansPresentation(ACCUEIL, 1);
    expect(e1).toEqual({ espace: 'aujourdhui', presentation: 1, idx: 1 });
    expect(allerDansPresentation(e1, 2)).toEqual({ espace: 'aujourdhui', presentation: 2, idx: 2 });
    // Rouverte depuis « À propos » (Mon parcours) : écran 0, empilé sur Mon parcours.
    expect(allerDansPresentation({ espace: 'parcours', idx: 0 }, 0)).toEqual({ espace: 'parcours', presentation: 0, idx: 1 });
  });

  it('exclusive de tout sous-écran, dans tout espace ; un index invalide est écarté', () => {
    expect(lireEtat({ espace: 'parcours', presentation: 3, donnees: true, carnet: true, idx: 4 })).toEqual({
      espace: 'parcours',
      presentation: 3,
      idx: 4,
    });
    expect(lireEtat({ espace: 'comprendre', presentation: 0, section: 'ajuster', idx: 1 })).toEqual({
      espace: 'comprendre',
      presentation: 0,
      idx: 1,
    });
    for (const mauvais of [-1, 1.5, '2', null, {}]) {
      expect(lireEtat({ espace: 'aujourdhui', presentation: mauvais, idx: 0 })).toEqual(ACCUEIL);
    }
    expect(estRacine({ espace: 'aujourdhui', presentation: 0, idx: 0 })).toBe(false);
    // Les états existants gardent leur forme : aucun champ ajouté.
    expect(Object.keys(lireEtat({ espace: 'parcours', donnees: true, idx: 1 })!).sort()).toEqual(['donnees', 'espace', 'idx']);
  });

  it('« Fermer » (rouverte) remonte jusqu\'à l\'écran d\'où elle a été ouverte ; 0 si l\'entrée de départ manque', () => {
    expect(retourFinPresentation({ espace: 'parcours', presentation: 0, idx: 1 })).toBe(1);
    expect(retourFinPresentation({ espace: 'parcours', presentation: 4, idx: 5 })).toBe(5);
    expect(retourFinPresentation({ espace: 'aujourdhui', presentation: 2, idx: 1 })).toBe(0);
    expect(retourFinPresentation({ espace: 'parcours', idx: 3 })).toBe(0);
  });

  it('titre de page : le titre de l\'écran ; au-delà des cinq, la question de l\'objectif', () => {
    expect(titrePage({ espace: 'aujourdhui', presentation: 0, idx: 0 })).toBe(`${TITRE_BIENVENUE} — ${NOM_APP}`);
    expect(titrePage({ espace: 'aujourdhui', presentation: 5, idx: 5 })).toBe(`Où en êtes-vous ? — ${NOM_APP}`);
  });
});
