/**
 * Passe d'ensemble du plan P19 (S3, T1) : ce que S1 (l'outil « Mes pensées-pièges », isolé) et S2 (son
 * branchement dans Outils et en pleine envie) ont vérifié chacune de leur côté, revu à travers l'app.
 * Les contrôles déjà tenus par le test d'un module (textes mot pour mot, états de chaque écran, ordre dans
 * Outils, pastille de l'envie) restent chez lui ; ne sont écrits ici que les trous d'une lecture d'ensemble :
 *
 *  1. aucun écran de l'outil n'est une impasse : « Retour » et le geste suivant sont actifs, rien n'est
 *     bloqué, aucun champ n'est obligatoire — vide, cochée, avec ou sans réponse gardée ;
 *  2. aucune chaîne de l'outil (contenu, textes d'écran, entrée du catalogue) ne contient un mot qui juge
 *     la pensée, promet ou range l'envie dans un échec ; les textes lus sont ceux des modules, jamais une
 *     liste recopiée ;
 *  3. la clé est sous `etp.`, exportée par la sauvegarde et effacée par « Tout effacer » — dont le texte
 *     nomme les pensées-pièges ;
 *  4. l'outil s'ouvre sans erreur à travers l'app entière (`PatientApp`), pour chacun des quatre objectifs et
 *     sans objectif, en complet (Outils) comme en lecture (envie).
 *
 * Rendu en chaîne (pas de navigateur) : ce qui se voit à l'œil est joué au navigateur (`/verif-visuelle`)
 * et jugé dans `docs/patient/VALIDATION.md`.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { aplatirTextes } from '../content/tabac/controleTextes';
import { OUTILS } from '../content/tabac/outils';
import { exporterDonnees } from './lib/donnees';
import { effacerDonneesPatient, listerClesDonnees } from './lib/storage';
import { OBJECTIFS, type Objectif, type SaisieObjectif } from './objectif/objectif';
import { terminerPlusTard, terminerSurChoix } from './ouverture/Presentation';
import PatientApp from './PatientApp';
import type { Nav } from './navigation';
import * as contenu from './pensees/contenu';
import MesPenseesPieges, { type Etape } from './pensees/MesPenseesPieges';
import {
  CLE_PENSEES,
  PENSEES_VIDES,
  aUneReponseGardee,
  ajouterPenseeLibre,
  basculerPensee,
  changerReponse,
  cleLibre,
  ecrirePensees,
  type Pensees,
} from './pensees/pensees';
import * as textes from './pensees/textes';
import { RETOUR_OUTIL } from './situations/CadreOutil';
import { PHRASES } from './situations/phrases';

// ---------------------------------------------------------------------------------------
// Outils du fichier
// ---------------------------------------------------------------------------------------

const ID_OUTIL = 'outil-pensees-pieges';

function simulerStockage(): void {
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
}

beforeEach(() => {
  simulerStockage();
});

afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
  delete (globalThis as { window?: unknown }).window;
});

/** Texte visible d'un rendu : sans balise, entités remises en caractères, espaces normalisés. */
function lu(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;| | /g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** L'app entière, rendue sur un écran donné. */
function rendreApp(ecran: Omit<Nav, 'idx'>): string {
  const idx = ecran.envie ? (ecran.pasEnvie ?? 0) + 1 : 1;
  (globalThis as { window?: unknown }).window = { history: { state: { idx, ...ecran } } };
  return renderToStaticMarkup(createElement(PatientApp));
}

const SAISIE: Record<Objectif, SaisieObjectif> = {
  reflexion: {},
  prepare: { datePrevue: '2026-12-28' },
  diminue: { cigsParJour: 12 },
  arrete: { dateArret: '2026-12-10' },
};

/** Un appareil qui a déjà passé la présentation (une réponse, ou « Plus tard »). */
function demarrerAvec(objectif: Objectif | null): void {
  simulerStockage();
  if (objectif !== null) terminerSurChoix(objectif, SAISIE[objectif], null);
  else terminerPlusTard();
}

/** Des réponses gardées : une pensée de la liste, une écrite par la personne. */
function avecReponses(): Pensees {
  let p = PENSEES_VIDES;
  p = basculerPensee(p, 'juste-une');
  p = changerReponse(p, 'juste-une', 'Je connais la pensée « juste une ». Je peux attendre un peu avant de décider.');
  p = basculerPensee(p, 'ne-vais-pas-tenir');
  p = ajouterPenseeLibre(p, 'Je suis trop fatigué·e pour résister.');
  p = changerReponse(p, cleLibre('Je suis trop fatigué·e pour résister.'), "Je peux me reposer sans fumer.");
  return p;
}

/** Pensées cochées, sans aucune réponse. */
function sansReponse(): Pensees {
  return basculerPensee(basculerPensee(PENSEES_VIDES, 'juste-une'), 'pas-me-calmer');
}

/** L'outil seul, à une étape donnée, avec son « ‹ Retour » (l'appelant en donne le geste). */
function rendreOutil(etape: Etape, mode: 'complet' | 'lecture' = 'complet', objectif: Objectif | null = null): string {
  return renderToStaticMarkup(
    createElement(MesPenseesPieges, { mode, objectif, onOuvrirOutil: () => {}, onBack: () => {}, etape, onEtape: () => {} }),
  );
}

interface Bouton {
  attributs: string;
  texte: string;
  inactif: boolean;
}

function boutons(html: string): Bouton[] {
  return [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(([, attributs, interieur]) => ({
    attributs,
    texte: lu(interieur),
    inactif: /\bdisabled\b/.test(attributs),
  }));
}

// ---------------------------------------------------------------------------------------
// 1. Aucun écran n'est une impasse
// ---------------------------------------------------------------------------------------

/** Chaque écran de l'outil, dans chacun des états où on peut le trouver. */
const ECRANS: Array<[string, () => string]> = [
  ['choisir, rien de coché', () => (ecrirePensees(PENSEES_VIDES), rendreOutil({ nom: 'choisir' }))],
  ['choisir, des pensées cochées', () => (ecrirePensees(sansReponse()), rendreOutil({ nom: 'choisir' }))],
  ['choisir, une pensée écrite', () => (ecrirePensees(avecReponses()), rendreOutil({ nom: 'choisir' }))],
  ['répondre 1, sans réponse gardée', () => (ecrirePensees(sansReponse()), rendreOutil({ nom: 'repondre', rang: 1 }))],
  ['répondre 2, sans réponse gardée', () => (ecrirePensees(sansReponse()), rendreOutil({ nom: 'repondre', rang: 2 }))],
  ['répondre 1, réponse gardée', () => (ecrirePensees(avecReponses()), rendreOutil({ nom: 'repondre', rang: 1 }))],
  ['répondre 3, la pensée écrite', () => (ecrirePensees(avecReponses()), rendreOutil({ nom: 'repondre', rang: 3 }))],
  ['préparer 1, sans réponse gardée', () => (ecrirePensees(sansReponse()), rendreOutil({ nom: 'preparer', cles: ['juste-une', 'pas-me-calmer'], rang: 1 }))],
  ['préparer 2, sans réponse gardée', () => (ecrirePensees(sansReponse()), rendreOutil({ nom: 'preparer', cles: ['juste-une', 'pas-me-calmer'], rang: 2 }))],
  ['répondre, « je diminue »', () => (ecrirePensees(avecReponses()), rendreOutil({ nom: 'repondre', rang: 1 }, 'complet', 'diminue'))],
  ['récapitulatif, avec cartes', () => (ecrirePensees(avecReponses()), rendreOutil({ nom: 'recap' }))],
  ['récapitulatif, sans carte', () => (ecrirePensees(sansReponse()), rendreOutil({ nom: 'recap' }))],
  ['lecture, avec cartes', () => (ecrirePensees(avecReponses()), rendreOutil({ nom: 'recap' }, 'lecture'))],
  ['lecture, état vide', () => (ecrirePensees(PENSEES_VIDES), rendreOutil({ nom: 'recap' }, 'lecture'))],
];

describe('aucun écran de l’outil n’est une impasse', () => {
  it.each(ECRANS)('%s : « Retour » actif, aucun bouton bloqué, aucun champ obligatoire', (_nom, rendre) => {
    const html = rendre();
    const lesBoutons = boutons(html);
    const retour = lesBoutons.filter((b) => b.texte === textes.RETOUR);
    expect(retour, 'un seul « Retour »').toHaveLength(1);
    expect(retour[0].inactif).toBe(false);
    expect(lesBoutons.filter((b) => b.inactif).map((b) => b.texte)).toEqual([]);
    expect(html).not.toMatch(/\brequired\b/);
    expect(html).not.toMatch(/\baria-required\b/);
  });

  it('chaque écran garde un geste suivant actif, hors la lecture (qui se quitte par « Retour »)', () => {
    ecrirePensees(sansReponse());
    // Choisir avec des pensées cochées : « Suivant ».
    expect(boutons(rendreOutil({ nom: 'choisir' })).some((b) => b.texte === textes.SUIVANT && !b.inactif)).toBe(true);
    // Répondre sans réponse gardée : « Garder » reste actif (on peut passer une pensée sans y répondre).
    for (const rang of [1, 2]) {
      const garder = boutons(rendreOutil({ nom: 'repondre', rang })).find((b) => b.texte === textes.GARDER);
      expect(garder, `répondre ${rang}`).toBeDefined();
      expect(garder!.inactif).toBe(false);
      const preparer = boutons(rendreOutil({ nom: 'preparer', cles: ['juste-une', 'pas-me-calmer'], rang })).find((b) => b.texte === textes.GARDER);
      expect(preparer, `préparer ${rang}`).toBeDefined();
      expect(preparer!.inactif).toBe(false);
    }
    // Récapitulatif avec des pensées à préparer : la ligne du repère est un geste actif.
    expect(boutons(rendreOutil({ nom: 'recap' })).some((b) => b.texte === textes.penseesAPreparer(2) && !b.inactif)).toBe(true);
    // Récapitulatif : « Modifier » et « Ajouter une pensée ».
    const recap = boutons(rendreOutil({ nom: 'recap' }));
    for (const mot of [textes.MODIFIER, textes.AJOUTER_UNE_PENSEE]) {
      expect(recap.some((b) => b.texte === mot && !b.inactif), mot).toBe(true);
    }
  });

  it('une pensée cochée sans réponse ne fait ni carte ni pastille (l’outil ne pose pas de réponse d’office)', () => {
    ecrirePensees(sansReponse());
    expect(aUneReponseGardee()).toBe(false);
    expect(lu(rendreOutil({ nom: 'recap' }, 'lecture'))).toContain(textes.AUCUNE_REPONSE_GARDEE);
  });
});

// ---------------------------------------------------------------------------------------
// 2. Aucun mot qui juge, promet ou range dans un échec
// ---------------------------------------------------------------------------------------

/** Les mots que l'outil ne dit jamais (doc : défusion, jamais contestation ; R9 ; aucune promesse). */
const MOTS_INTERDITS: ReadonlyArray<[string, RegExp]> = [
  ['« m’apporte » (balance décisionnelle)', /m['’]apporte/i],
  ['« avantage »', /avantage/i],
  ['« inconvénient »', /inconvénient/i],
  ['« faux »', /\bfaux\b/i],
  ['« illusion »', /illusion/i],
  ['« chassez »', /chassez/i],
  ['« oubliez »', /oubliez/i],
  ['« rechute »', /rechute/i],
  ['« échec »', /échec/i],
];

function motsInterditsDans(texte: string): string[] {
  return MOTS_INTERDITS.filter(([, motif]) => motif.test(texte)).map(([nom]) => nom);
}

describe('aucune chaîne de l’outil ne contient un mot qui juge la pensée', () => {
  const entree = OUTILS.find((o) => o.id === ID_OUTIL);

  it('le garde-fou voit chaque mot (il n’est pas vide) et ne confond pas avec un mot proche', () => {
    for (const [nom, motif] of MOTS_INTERDITS) expect(motif.source.length, nom).toBeGreaterThan(3);
    expect(motsInterditsDans("Ce que ça m'apporte")).toEqual(['« m’apporte » (balance décisionnelle)']);
    expect(motsInterditsDans('Un avantage, un inconvénient')).toHaveLength(2);
    expect(motsInterditsDans("C'est faux, une illusion, un échec, une rechute")).toHaveLength(4);
    expect(motsInterditsDans('Chassez-les, oubliez-les')).toHaveLength(2);
    expect(motsInterditsDans('Je remarque la pensée. Je peux attendre un peu.')).toEqual([]);
  });

  it('l’entrée du catalogue existe, réservée à l’app (lue dans OUTILS, pas recopiée)', () => {
    expect(entree).toBeDefined();
    expect(entree!.reserveApp).toBe(true);
    expect(entree!.titre).toBe(textes.TITRE_MODULE);
  });

  it('le contenu, les textes d’écran et l’entrée du catalogue : aucun mot interdit', () => {
    const sources: Record<string, unknown> = { contenu, textes, 'entrée du catalogue': entree };
    for (const [nom, source] of Object.entries(sources)) {
      const chaines = aplatirTextes(source);
      expect(chaines.length, nom).toBeGreaterThan(5);
      for (const chaine of chaines) expect(motsInterditsDans(chaine), `${nom} : ${chaine}`).toEqual([]);
    }
  });

  it('les écrans rendus (avec cartes, et pour chaque objectif) : aucun mot interdit', () => {
    for (const objectif of [null, ...OBJECTIFS]) {
      ecrirePensees(avecReponses());
      for (const etape of [
        { nom: 'choisir' },
        { nom: 'repondre', rang: 1 },
        { nom: 'preparer', cles: ['juste-une', 'pas-me-calmer'], rang: 1 },
        { nom: 'recap' },
      ] as Etape[]) {
        const texte = lu(rendreOutil(etape, 'complet', objectif));
        expect(motsInterditsDans(texte), `${objectif} · ${etape.nom}`).toEqual([]);
      }
      expect(motsInterditsDans(lu(rendreOutil({ nom: 'recap' }, 'lecture', objectif)))).toEqual([]);
    }
  });
});

// ---------------------------------------------------------------------------------------
// 3. La clé : sous `etp.`, exportée, effacée, et « Tout effacer » le dit
// ---------------------------------------------------------------------------------------

describe('les réponses restent sur l’appareil, exportables et effaçables', () => {
  it('la clé est sous `etp.`, part dans la sauvegarde, et « Tout effacer » la supprime', () => {
    expect(CLE_PENSEES.startsWith('etp.')).toBe(true);
    ecrirePensees(avecReponses());
    expect(Object.keys(exporterDonnees().donnees)).toContain(CLE_PENSEES);
    expect(listerClesDonnees()).toContain(CLE_PENSEES);
    effacerDonneesPatient();
    expect(listerClesDonnees()).not.toContain(CLE_PENSEES);
    expect(aUneReponseGardee()).toBe(false);
  });

  it('« Mes données » : le texte de « Tout effacer » nomme les pensées-pièges', () => {
    demarrerAvec('reflexion');
    const texte = lu(rendreApp({ espace: 'parcours', donnees: true }));
    expect(texte).toContain('Tout effacer');
    expect(texte).toMatch(/Supprime de cet appareil tout ce que l'application y a gardé[^.]*pensées-pièges/);
  });
});

// ---------------------------------------------------------------------------------------
// 4. L'outil s'ouvre à travers l'app, pour chaque objectif
// ---------------------------------------------------------------------------------------

describe.each<[string, Objectif | null]>([
  ['sans objectif', null],
  ...OBJECTIFS.map((o): [string, Objectif | null] => [`objectif « ${o} »`, o]),
])('« Mes pensées-pièges » s’ouvre — %s', (_nom, objectif) => {
  const phrase = PHRASES[0].id;

  it('dans Outils : l’outil complet, avec son introduction et la barre du cadre', () => {
    demarrerAvec(objectif);
    const html = rendreApp({ espace: 'outils', phrase, outil: ID_OUTIL });
    const texte = lu(html);
    expect(texte).toContain(textes.TITRE_MODULE);
    expect(texte).toContain(objectif === 'reflexion' ? textes.INTRODUCTION_REFLEXION : textes.INTRODUCTION);
    expect(texte).toContain(contenu.GROUPES[0].pensees[0].texte);
    expect(html).toContain(`aria-label="${RETOUR_OUTIL}"`);
  });

  it('en envie : « Mes réponses », les cartes si des réponses sont gardées, l’état vide sinon, sans champ', () => {
    demarrerAvec(objectif);
    const vide = lu(rendreApp({ espace: 'outils', phrase, outil: ID_OUTIL, envie: true, pasEnvie: 2 }));
    expect(vide).toContain(textes.TITRE_MES_REPONSES);
    expect(vide).toContain(textes.AUCUNE_REPONSE_GARDEE);

    ecrirePensees(avecReponses());
    const html = rendreApp({ espace: 'outils', phrase, outil: ID_OUTIL, envie: true, pasEnvie: 2 });
    const plein = lu(html);
    expect(plein).toContain(textes.TITRE_MES_REPONSES);
    expect(plein).toContain('Je peux me reposer sans fumer.');
    expect(plein).not.toContain(textes.AUCUNE_REPONSE_GARDEE);
    expect(html).not.toContain('<textarea');
  });
});
