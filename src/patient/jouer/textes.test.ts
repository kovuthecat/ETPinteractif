/**
 * Les mots de « Jouer » (P13/S6) : `textes.ts` et l'entrée `outil-jouer` de `OUTILS`, contrôlés
 * selon `docs/patient/L3-jouer.md` (« Ce que le code devra savoir », « Le contrôle ») — recopiés mot
 * pour mot du doc, aucun interdit de `controleTextes.ts`, les seules durées là où le doc les met et
 * jamais à côté de « envie », aucun mot banni, aucun texte écarté dans le dossier.
 */
import { describe, expect, it } from 'vitest';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { OUTILS } from '../../content/tabac/outils';
import { TEXTES } from './textes';

const DOC = Object.values(
  import.meta.glob<string>('/docs/patient/L3-jouer.md', { query: '?raw', import: 'default', eager: true }),
)[0];

/** Les sources du dossier `src/patient/jouer/`, sans les tests (qui citent les textes écartés). */
const SOURCES = Object.entries(
  import.meta.glob<string>('/src/patient/jouer/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
).filter(([chemin]) => !/\.test\.tsx?$/.test(chemin));

const JOUER = OUTILS.find((o) => o.id === 'outil-jouer')!;
const CHAMPS_OUTIL = {
  titre: JOUER.titre,
  accroche: JOUER.accroche,
  principe: JOUER.principe,
  proposition: JOUER.proposition,
  consigneFiche: JOUER.consigneFiche,
};

/** Tous les textes contrôlés : ceux des écrans et ceux de la carte. */
const TOUS: [string, string][] = [
  ...Object.entries(TEXTES),
  ...Object.entries(CHAMPS_OUTIL).map(([cle, texte]): [string, string] => [`outil.${cle}`, texte]),
];

/** Les phrases d'un texte (coupées après . ? ! ; et :). */
function phrases(texte: string): string[] {
  return texte
    .split(/(?<=[.?!;:])\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Une durée : chiffrée (« 3 minutes », « 2-3 min ») ou en toutes lettres (« Trois minutes »). */
const DUREE =
  /\d+(?:[,.]\d+)?\s*(?:(?:à|-|–)\s*\d+\s*)?(?:min\b|minutes?\b|s\b|sec\b|secondes?\b|h\b|heures?\b)|\b(?:une|deux|trois|quatre|cinq|dix|quelques)\s+(?:minutes?|secondes?|heures?)\b/i;

describe('les textes de « Jouer » sont ceux du doc, et seulement eux', () => {
  it('le doc est lu', () => {
    expect(DOC).toContain('Statut : validé (G1 du 2026-12-14)');
  });

  it('les clés de textes.ts sont exactement celles retenues par le doc', () => {
    expect(Object.keys(TEXTES).sort()).toEqual(
      [
        'choix-titre',
        'choix-duree',
        'nom-miroir',
        'nom-relier',
        'nom-tuiles',
        'nom-emboiter',
        'ligne-miroir',
        'ligne-relier',
        'ligne-tuiles',
        'ligne-emboiter',
        'effacer',
        'nom-surface-miroir',
        'nom-teinte-bleu',
        'nom-teinte-vert',
        'nom-teinte-ocre',
        'nom-surface-relier',
        'nom-surface-tuiles',
        'nom-tuile',
        'nom-surface-emboiter',
        'nom-bac',
        'autre-grille',
        'trois-minutes',
      ].sort(),
    );
  });

  it.each(TOUS)('%s est recopié mot pour mot du doc', (_cle, texte) => {
    expect(DOC).toContain(`« ${texte} »`);
  });

  it('les clés non retenues ne sont pas codées', () => {
    for (const cle of ['au-hasard', 'ligne-relier-retour', 'pas-garde', 'recommencer', 'fin-mot']) {
      expect(Object.keys(TEXTES)).not.toContain(cle);
    }
  });
});

describe('le contrôle des mots (L3-jouer, « Le contrôle »)', () => {
  it.each(TOUS)('%s passe les interdits de controleTextes.ts', (_cle, texte) => {
    expect(controlerTexte(texte)).toEqual([]);
  });

  it.each(TOUS)('%s : aucun mot banni', (_cle, texte) => {
    const bannis =
      /chass|dispara[iî]t|à tout prix|passée|passera|bravo|gagn[ée]|perdu|record|score|niveau|cigarette|fumée|tetris|ça marche|bien joué|réussi/i;
    expect(texte.match(bannis)?.[0] ?? null).toBeNull();
  });

  it('les seules durées sont dans `choix-duree`, `trois-minutes` et la phrase 3 de la proposition', () => {
    const avecDuree = TOUS.flatMap(([cle, texte]) =>
      phrases(texte)
        .filter((p) => DUREE.test(p))
        .map((p) => `${cle} : ${p}`),
    );
    expect(avecDuree).toEqual([
      'choix-duree : Comptez environ 3 minutes.',
      'trois-minutes : Trois minutes.',
      'outil.proposition : Comptez environ 3 minutes ;',
    ]);
  });

  it('aucune phrase qui porte une durée ne contient « envie »', () => {
    for (const [cle, texte] of TOUS) {
      for (const p of phrases(texte).filter((x) => DUREE.test(x))) expect(p, cle).not.toMatch(/envie/i);
    }
    // La phrase entière de la proposition (jusqu'au point) non plus.
    const phrase3 = JOUER.proposition.split('. ')[2];
    expect(phrase3).toMatch(/^Comptez environ 3 minutes ; vous pouvez arrêter quand vous voulez$/);
    expect(phrase3).not.toMatch(/envie/i);
  });

  it('le détecteur de durée attrape les formes écrites en chiffres et en lettres (contre-épreuve)', () => {
    for (const p of ['Trois minutes.', 'Comptez environ 3 minutes.', 'pendant 2-3 min', 'quelques minutes']) {
      expect(DUREE.test(p), p).toBe(true);
    }
    expect(DUREE.test('Un seul trait, par toutes les cases.')).toBe(false);
  });
});

describe('les textes écartés ne figurent pas dans src/patient/jouer/', () => {
  const ECARTES = [
    // Variantes non retenues (arrêt du 2026-12-14).
    'Au hasard',
    "Le dessin n'est pas gardé",
    'Recommencer',
    'Repassez dessus pour revenir',
    'Grille complète',
    // Provisoires de la maquette, remplacés.
    'Niveau de preuve : à écrire',
    'Quatre petits jeux',
    "un petit jeu, d'une main",
    'Choisissez un jeu',
    'Encore une',
    'continuer ou arrêter',
  ];

  it('les sources du dossier sont lues', () => {
    expect(SOURCES.map(([c]) => c)).toContain('/src/patient/jouer/textes.ts');
  });

  it.each(ECARTES)('« %s » absent', (ecarte) => {
    const normaliser = (s: string) => s.replace(/’/g, "'").toLowerCase();
    for (const [chemin, source] of SOURCES) {
      expect(normaliser(source).includes(normaliser(ecarte)), chemin).toBe(false);
    }
  });
});
