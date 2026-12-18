/**
 * Rendu d'Aujourd'hui (P16/S1) avec un stockage simulé et la date fixée au mardi 15 décembre 2026 :
 * pour chaque rang de l'ordre, la carte choisie est rendue et affiche quelque chose ; la ligne
 * « Noter une cigarette » est là, « J'ai une envie de fumer » n'y est plus ; la carte ne change pas
 * pendant la visite. L'ordre lui-même (fonction pure) est prouvé par `carteDuMoment.test.ts`.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CLE_COMPAGNON, etatCompagnonVide } from '../monCompagnon/etat';
import { TITRE_CARTE_COMPAGNON } from '../monCompagnon/CarteChoixCompagnon';
import { changerObjectif, CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import { JOUR_CHOISI } from '../objectif/textesCartesSuivi';
import { CLE_PREMIERS_PAS } from '../ouverture/etat';
import { TITRE_CARTE_PREMIERS_PAS } from '../ouverture/premiersPas';
import { CLE_POINT_DU_JOUR, lirePointDuJour, repondreEtGarder } from '../pointDuJour/etatPointDuJour';
import { CLE_PROGRESSION, etatVide as progressionVide } from '../progression/gestes';
import { NOUVELLE_VICTOIRE } from '../progression/victoires';
import { CLE_MOTIVATIONS } from '../motivations/motivations';
import { CLE_REPONSES } from '../tests/reponses';
import Aujourdhui, { dateDuJour, ENSUITE } from './Aujourdhui';
import sourceAccueil from './Aujourdhui.tsx?raw';
import type { IdCarte } from './carteDuMoment';

const JOUR = '2026-12-15';
const rien = () => {};

let stockage: Map<string, string>;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 15, 10, 0));
  stockage = new Map();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => stockage.get(k) ?? null,
    setItem: (k: string, v: string) => void stockage.set(k, v),
    removeItem: (k: string) => void stockage.delete(k),
    key: (i: number) => [...stockage.keys()][i] ?? null,
    get length() {
      return stockage.size;
    },
  };
});

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function objectif(patch: Partial<EtatObjectif> = {}): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {}, ...patch };
}

const ARRETE = changerObjectif(objectif(), 'arrete', '2026-12-05', { dateArret: '2026-12-05' });
const PREPARE_JOUR_CHOISI = changerObjectif(objectif(), 'prepare', '2026-11-25', { datePrevue: JOUR });

function poser(cle: string, valeur: unknown): void {
  stockage.set(cle, JSON.stringify(valeur));
}

/**
 * Un stockage où les cartes de rang 1 à 6 n'ont rien à montrer : sans objectif, carte passée
 * aujourd'hui ; « Choisir un compagnon » remis à plus tard ; aucune annonce ; point du jour passé.
 * Les réponses (le profil de `Compagnon.test.ts`) donnent « À lire aujourd'hui » (rang 7) et
 * laissent des questions (rang 8).
 */
function baseRang7(): void {
  poser(CLE_OBJECTIF, objectif({ silences: { carteObjectif: JOUR } }));
  poser(CLE_COMPAGNON, { ...etatCompagnonVide(), plusTard: true });
  poser(CLE_PROGRESSION, progressionVide());
  poser(CLE_POINT_DU_JOUR, { jour: JOUR, humeur: null, confiance: null, passe: true });
  const reponses = { 'cds-3': 10, 'horn-f': 0, 'horn-l': 0, 'horn-r': 0 };
  poser(CLE_REPONSES, Object.fromEntries(Object.entries(reponses).map(([id, valeur]) => [id, { valeur, date: '2026-12-01T10:00:00.000Z' }])));
  poser(CLE_MOTIVATIONS, { raisons: [], confiance: 2 });
}

/** Pour chaque rang : le stockage qui le met en tête (sur la base de rang 7), et ce que sa carte affiche. */
const RANGS: Record<IdCarte, { preparer: () => void; affiche: string }> = {
  objectif: { preparer: () => poser(CLE_OBJECTIF, objectif()), affiche: 'Où en êtes-vous ?' },
  premiersPas: {
    preparer: () => {
      poser(CLE_OBJECTIF, ARRETE);
      poser(CLE_PREMIERS_PAS, { objectif: 'arrete', range: false });
    },
    affiche: TITRE_CARTE_PREMIERS_PAS,
  },
  suivi: { preparer: () => poser(CLE_OBJECTIF, PREPARE_JOUR_CHOISI), affiche: JOUR_CHOISI },
  choixCompagnon: { preparer: () => stockage.delete(CLE_COMPAGNON), affiche: TITRE_CARTE_COMPAGNON },
  annonce: {
    preparer: () => poser(CLE_PROGRESSION, { ...progressionVide(), enviesTraversees: 1 }),
    affiche: `aria-label="${NOUVELLE_VICTOIRE}"`,
  },
  pointDuJour: { preparer: () => stockage.delete(CLE_POINT_DU_JOUR), affiche: 'id="point-du-jour-titre"' },
  aLire: { preparer: () => {}, affiche: 'aria-labelledby="compagnon-titre"' },
  question: {
    // Ni réponse ni motivations : « À lire aujourd'hui » n'a rien à proposer, toutes les questions restent.
    preparer: () => {
      stockage.delete(CLE_REPONSES);
      stockage.delete(CLE_MOTIVATIONS);
    },
    affiche: 'id="question-repartie-titre"',
  },
};

function accueil(): string {
  return renderToStaticMarkup(
    createElement(Aujourdhui, {
      onNoter: rien,
      onOuvrirFiche: rien,
      onOuvrirOutil: rien,
      onOuvrirDossier: rien,
      onOuvrirParcours: rien,
      onOuvrirMonObjectif: rien,
      onOuvrirVictoires: rien,
    }),
  );
}

/** Texte visible d'un rendu (balises retirées, apostrophes rendues). */
function texte(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
}

/** La carte du moment marquée dans le rendu (`data-carte`), ou `null`. */
function carteRendue(html: string): string | null {
  return html.match(/data-carte="([^"]+)"/)?.[1] ?? null;
}

describe("Aujourd'hui — la carte du moment, rang par rang", () => {
  for (const [id, { preparer, affiche }] of Object.entries(RANGS) as [IdCarte, (typeof RANGS)[IdCarte]][]) {
    it(`« ${id} » en tête : elle est rendue, au-dessus de « Noter une cigarette », et affiche quelque chose`, () => {
      baseRang7();
      preparer();
      const html = accueil();
      expect(carteRendue(html)).toBe(id);
      const ici = html.indexOf(affiche.replace("'", '&#x27;'));
      expect(ici, affiche).toBeGreaterThan(-1);
      expect(ici).toBeLessThan(html.indexOf('Noter une cigarette'));
      expect(texte(html)).not.toContain("J'ai une envie de fumer");
      expect(texte(html)).toContain('Noter une cigarette');
    });
  }

  it('les cartes suivantes sont repliées sous « Ensuite », nommées, leur nombre affiché, rien de rendu', () => {
    baseRang7();
    RANGS.annonce.preparer();
    RANGS.pointDuJour.preparer();
    const html = accueil();
    expect(carteRendue(html)).toBe('annonce');
    const t = texte(html);
    expect(t).toContain(`${ENSUITE} Le point du jour · à lire aujourd'hui · une question 3`);
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain('id="aujourdhui-ensuite"');
    expect(html).not.toContain('id="point-du-jour-titre"');
    expect(html).not.toContain('aria-labelledby="compagnon-titre"');
  });

  it('une seule carte due : pas de ligne « Ensuite »', () => {
    baseRang7();
    RANGS.question.preparer();
    const html = accueil();
    expect(carteRendue(html)).toBe('question');
    expect(texte(html)).not.toContain(ENSUITE);
  });

  it('le bandeau : la date du jour en toutes lettres, puis le nom de l\'app', () => {
    baseRang7();
    expect(dateDuJour(new Date(2026, 11, 15))).toBe('Mardi 15 décembre');
    expect(texte(accueil())).toMatch(/^ ?Mardi 15 décembre /);
  });
});

describe("Aujourd'hui — la carte ne change pas pendant la visite", () => {
  it('répondre au point du jour : la visite suivante passe à la carte d\'après ; celle-ci ne recalcule pas', () => {
    baseRang7();
    RANGS.pointDuJour.preparer();
    expect(carteRendue(accueil())).toBe('pointDuJour');
    // La réponse, telle que la carte l'écrit.
    repondreEtGarder(lirePointDuJour(), JOUR, 2, null);
    // Une nouvelle visite recalcule : le point du jour répondu n'a plus rien à montrer.
    expect(carteRendue(accueil())).toBe('aLire');
    // Pendant la visite, la carte est figée : choisie dans un état initial paresseux, sans setter, et
    // le point du jour garde son accusé (`pointDuJourAMontrer(…, vientDeRepondre)`), testé dans
    // `pointDuJour/`. Rendu statique : pas d'interaction possible ici, la preuve est dans la source.
    expect(sourceAccueil).toMatch(/const \[moment\] = useState\(\(\) => \{[\s\S]*?carteDuMoment\(/);
    expect(sourceAccueil).not.toMatch(/setMoment/);
  });
});

// ---------------------------------------------------------------------------------------
// « Je n'y suis pas encore » (P18/S1)
// ---------------------------------------------------------------------------------------

describe("Aujourd'hui — « Je n'y suis pas encore »", () => {
  /** Choisie il y a cinq jours, ses premiers pas proposés. */
  function reflexion(choisiLe = '2026-12-10'): void {
    baseRang7();
    poser(CLE_OBJECTIF, changerObjectif(objectif(), 'reflexion', choisiLe));
    poser(CLE_PREMIERS_PAS, { objectif: 'reflexion', range: false });
  }

  /** Ce qu'une personne qui n'a rien décidé ne doit jamais voir sur l'accueil. */
  const ELEMENTS_D_ARRET = [
    /depuis mon arrêt/i,
    /Mon arrêt/,
    /au départ/,
    /Pas encore de date/,
    /journées? sans tabac/i,
    /\bdans \d+ jours?\b/,
    /Choisir mes repères/,
    /défi/i,
    new RegExp(JOUR_CHOISI),
  ];

  it('le repère, puis les trois pas sous « Pour commencer à y voir clair » ; « Noter une cigarette » reste', () => {
    reflexion();
    const html = accueil();
    const t = texte(html);
    expect(carteRendue(html)).toBe('premiersPas');
    expect(t).toContain('Pour commencer à y voir clair');
    for (const pas of ['Ce qui compte pour moi', "Ce qui m'inquiète", 'Comprendre ma dépendance']) expect(t).toContain(pas);
    expect(t).toContain("Je n'y suis pas encore");
    expect(t).toContain("Prenez le temps qu'il faut. Rien ne presse ici.");
    expect(t).toContain('Changer de réponse');
    expect(t).toContain('Noter une cigarette');
    expect(html).toContain('data-repere="reflexion"');
  });

  it("aucun élément d'arrêt : ni compte à rebours, ni date, ni carte de suivi, ni défi, ni journées sans tabac", () => {
    reflexion();
    const t = texte(accueil());
    for (const motif of ELEMENTS_D_ARRET) expect(t, String(motif)).not.toMatch(motif);
    // Ni « Où en êtes-vous ? » (choisie), ni la carte des quatorze jours (pas encore due).
    expect(t).not.toContain('Où en êtes-vous');
  });

  it('même la veille de la date d\'une ancienne « je prépare » gardée : pas de carte du jour choisi', () => {
    baseRang7();
    const ancien = changerObjectif(objectif(), 'prepare', '2026-11-25', { datePrevue: JOUR });
    poser(CLE_OBJECTIF, changerObjectif(ancien, 'reflexion', '2026-12-10'));
    const html = accueil();
    expect(carteRendue(html)).not.toBe('suivi');
    expect(texte(html)).not.toContain(JOUR_CHOISI);
  });

  it("quatorze jours après : « Où en êtes-vous aujourd'hui ? », discrète, après la carte du moment, les quatre réponses", () => {
    reflexion('2026-12-01');
    const html = accueil();
    const t = texte(html);
    expect(carteRendue(html)).toBe('premiersPas');
    expect(html).toContain('data-carte="revue"');
    expect(html.indexOf('data-carte="premiersPas"')).toBeLessThan(html.indexOf('data-carte="revue"'));
    expect(t).toContain("Où en êtes-vous aujourd'hui ?");
    const revue = html.slice(html.indexOf('data-carte="revue"'));
    expect(revue.match(/<li class="/g)?.length).toBeGreaterThanOrEqual(4);
    for (const r of ["Je n'y suis pas encore", 'Je prépare un arrêt', 'Je diminue', "J'ai arrêté"]) expect(texte(revue)).toContain(r);
    expect(t).not.toContain('Plus tard');
  });

  it('treize jours après : pas encore', () => {
    reflexion('2026-12-02');
    expect(accueil()).not.toContain('data-carte="revue"');
  });

  it("montrée, elle fait repartir le délai à l'arrivée (effet sur `moment.revue`, `noterRevueMontree`)", () => {
    expect(sourceAccueil).toMatch(/if \(moment\.revue\) modifier\(noterRevueMontree\)/);
  });
});
