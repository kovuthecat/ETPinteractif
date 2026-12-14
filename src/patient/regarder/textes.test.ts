/**
 * Les mots de « Regarder » (P15/S8) : `textes.ts`, les phrases de **toutes** les animations de
 * `animations.ts` (souches `disponible: false` comprises), l'entrée `outil-regarder` de `OUTILS` et
 * la mention des auteurs des sons, contrôlés selon `docs/patient/L3-regarder.md` (« Ce que le code
 * devra savoir », « Le contrôle de S8 »).
 *
 * La liste des phrases retenues est **recopiée du doc** ci-dessous (relecture G1 du 2026-12-14),
 * jamais tirée de `textes.ts` ni des définitions : c'est elle qui juge le code.
 */
import { describe, expect, it } from 'vitest';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { OUTILS } from '../../content/tabac/outils';
import { SONS_REGARDER } from '../compagnon/aPropos';
import { ANIMATIONS } from './animations';
import { TEXTES } from './textes';

const DOC = Object.values(
  import.meta.glob<string>('/docs/patient/L3-regarder.md', { query: '?raw', import: 'default', eager: true }),
)[0];

/** Les sources du dossier `src/patient/regarder/`, sans les tests (qui citent les textes écartés). */
const SOURCES = Object.entries(
  import.meta.glob<string>('/src/patient/regarder/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
).filter(([chemin]) => !/\.test\.tsx?$/.test(chemin));

/**
 * Phrases des animations validées à la G1 du 2026-12-14 (doc, « Les phrases des animations »), avec
 * leur moment `a` — recopiées du doc, clé par clé.
 */
const PHRASES_VALIDEES_G1_2026_12_14: Record<string, { texte: string; a: number }> = {
  'vague-1': { texte: 'La mer se lève. Suivez le bateau des yeux.', a: 0 },
  'vague-2': { texte: 'La vague est haute. Le bateau monte avec elle.', a: 0.28 },
  'vague-3': { texte: 'La mer redescend. Le bateau suit la houle.', a: 0.55 },
  'vague-4': { texte: 'La mer est calme.', a: 0.88 },
  'ciel-1': { texte: 'Le ciel est chargé, il pleut. Regardez les nuages bouger.', a: 0 },
  'ciel-2': { texte: "Les nuages s'éclaircissent, un à un.", a: 0.3 },
  'ciel-3': { texte: 'Le ciel se dégage.', a: 0.62 },
  'ciel-4': { texte: 'Le ciel est clair. Les oiseaux sont là.', a: 0.9 },
  'jour-1': { texte: 'Rien à faire. Regardez seulement.', a: 0 },
  'jour-2': { texte: 'La lumière monte, doucement.', a: 0.35 },
  'jour-3': { texte: 'Il fait jour.', a: 0.85 },
  'ronds-1': { texte: "Regardez les ronds s'élargir. Touchez l'eau, si vous voulez.", a: 0 },
  'pierres-unique': { texte: "Les pierres se posent, l'une sur l'autre. Touchez la pile, si vous voulez.", a: 0 },
};

/** Variantes en mouvement réduit, validées à la même G1 (`…-fixe`). */
const FIXES_VALIDEES_G1_2026_12_14: Record<string, string> = {
  'ronds-1-fixe': "Des ronds sur l'eau, des poissons dessous.",
  'pierres-unique-fixe': "Les pierres se posent, l'une sur l'autre.",
};

/** Refusées ou écartées (doc, « Ce qui ne s'affiche pas ») : aucune ne doit figurer dans le code. */
const ECARTEES = [
  'Pierre 1 sur 7',
  'Pierre 2 sur 7',
  'Pierre 3 sur 7',
  'Pierre 4 sur 7',
  'Pierre 5 sur 7',
  'Pierre 6 sur 7',
  'Les sept pierres sont posées.',
  'sur 7',
  "Où en est l'envie ?",
  'Encore',
  "ou « J'ai terminé », en bas.",
  "Le son est allumé : vous l'aviez choisi.",
  "L'envie monte. Laissez-la venir.",
  'Elle est au plus fort.',
  'Vous êtes resté à flot.',
  'Elle est passée.',
  "L'envie passe de la même façon.",
  'Le jour se lève, tout seul.',
  'Ça a tenu.',
  'Ça vacille, ça tient.',
  'Laissez passer.',
  "Les nuages s'en vont un à un",
  'Le bateau tient.',
  'Regardez-la venir.',
  'Le bateau est toujours à flot.',
  "les poissons s'écartent.",
  'Une pile de pierres. On peut toucher.',
  'Une animation à regarder, avec ou sans son',
  'Niveau de preuve',
  'Fin de la séquence.',
  "Vous pouvez rester, ou terminer.",
  "Remarquez-la, puis revenez à l'image.",
  'Pause',
  'Reprendre',
  "n'a pas encore été étudié",
  'Aide à se détendre — effet sur l\'envie peu étudié',
];

const REGARDER = OUTILS.find((o) => o.id === 'outil-regarder')!;
const CHAMPS_OUTIL = {
  titre: REGARDER.titre,
  accroche: REGARDER.accroche,
  principe: REGARDER.principe,
  proposition: REGARDER.proposition,
  consigneFiche: REGARDER.consigneFiche,
};

const PHRASES_CODEES = ANIMATIONS.flatMap((a) =>
  a.phrases.flatMap((p) => [
    { cle: p.cle, texte: p.texte, a: p.a, animation: a.id },
    ...(p.fixe ? [{ cle: p.fixe.cle, texte: p.fixe.texte, a: p.a, animation: a.id }] : []),
  ]),
);

/** Tous les textes contrôlés : écrans, phrases, carte, mention des sons. */
const TOUS: [string, string][] = [
  ...Object.entries(TEXTES),
  ...PHRASES_CODEES.map((p): [string, string] => [p.cle, p.texte]),
  ...Object.entries(CHAMPS_OUTIL).map(([cle, texte]): [string, string] => [`outil.${cle}`, texte]),
  ...SONS_REGARDER.map((texte, i): [string, string] => [`sons.${i}`, texte]),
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

describe('le doc est lu, et validé', () => {
  it('statut G1 du 2026-12-14', () => {
    expect(DOC).toContain('Statut : texte validé (G1 du 2026-12-14)');
  });
});

describe('les mots des écrans sont ceux du doc, et seulement eux', () => {
  it('les clés de textes.ts sont exactement celles retenues par le doc', () => {
    expect(Object.keys(TEXTES).sort()).toEqual(
      [
        'choix-titre',
        'choix-duree',
        'nom-vague',
        'nom-ciel',
        'nom-jour',
        'nom-ronds',
        'nom-pierres',
        'indice-vague',
        'indice-ciel',
        'indice-jour',
        'indice-ronds',
        'indice-pierres',
        'indice-ronds-fixe',
        'indice-pierres-fixe',
        'son-coupe',
        'son-allume',
        'son-nom',
        'fin-titre',
        'fin-hors-suite',
      ].sort(),
    );
  });

  it('les clés en attente ou écartées ne sont pas codées', () => {
    for (const cle of ['son-retenu', 'fin-envie-bouton', 'fin-encore-bouton', 'fin-encore-aide']) {
      expect(Object.keys(TEXTES)).not.toContain(cle);
    }
  });

  it.each(TOUS)('%s est recopié mot pour mot du doc', (_cle, texte) => {
    expect(DOC).toContain(`« ${texte} »`);
  });
});

describe('les phrases de toutes les animations (disponibles ou non) sont les phrases validées', () => {
  it('chaque animation a ses phrases, aux clés attendues', () => {
    const cles = Object.fromEntries(ANIMATIONS.map((a) => [a.id, a.phrases.map((p) => p.cle)]));
    expect(cles).toEqual({
      vague: ['vague-1', 'vague-2', 'vague-3', 'vague-4'],
      ciel: ['ciel-1', 'ciel-2', 'ciel-3', 'ciel-4'],
      jour: ['jour-1', 'jour-2', 'jour-3'],
      ronds: ['ronds-1'],
      pierres: ['pierres-unique'],
    });
  });

  it.each(PHRASES_CODEES.filter((p) => !p.cle.endsWith('-fixe')))(
    '$cle : texte et moment validés (G1 du 2026-12-14)',
    ({ cle, texte, a }) => {
      expect(PHRASES_VALIDEES_G1_2026_12_14[cle], cle).toEqual({ texte, a });
    },
  );

  it.each(PHRASES_CODEES.filter((p) => p.cle.endsWith('-fixe')))('$cle : variante validée', ({ cle, texte }) => {
    expect(FIXES_VALIDEES_G1_2026_12_14[cle], cle).toBe(texte);
  });

  it('toutes les phrases validées sont codées (aucune oubliée)', () => {
    const codees = new Set(PHRASES_CODEES.map((p) => p.cle));
    for (const cle of [...Object.keys(PHRASES_VALIDEES_G1_2026_12_14), ...Object.keys(FIXES_VALIDEES_G1_2026_12_14)]) {
      expect(codees.has(cle), cle).toBe(true);
    }
  });
});

describe('le contrôle des mots (L3-regarder, « Ce que le code devra savoir »)', () => {
  it.each(TOUS)('%s passe les interdits de controleTextes.ts', (_cle, texte) => {
    expect(controlerTexte(texte)).toEqual([]);
  });

  it.each(TOUS)('%s : aucun motif banni', (_cle, texte) => {
    const bannis = /est passée|passera|sera partie|chasser|à tout prix|fumée|cigarette/i;
    expect(texte.match(bannis)?.[0] ?? null).toBeNull();
  });

  it('la seule durée est dans `choix-duree`, qui ne contient pas « envie »', () => {
    const avecDuree = TOUS.flatMap(([cle, texte]) =>
      phrases(texte)
        .filter((p) => DUREE.test(p))
        .map((p) => `${cle} : ${p}`),
    );
    expect(avecDuree).toEqual(['choix-duree : Chaque séquence dure 3 minutes.']);
    expect(TEXTES['choix-duree']).not.toMatch(/envie/i);
  });

  it('aucun nombre de minutes à côté du mot « envie », dans aucun texte', () => {
    for (const [cle, texte] of TOUS) {
      for (const p of phrases(texte)) {
        if (/envie/i.test(p)) expect(DUREE.test(p), `${cle} : ${p}`).toBe(false);
      }
    }
  });

  it('le détecteur de durée attrape les formes écrites en chiffres et en lettres (contre-épreuve)', () => {
    for (const p of ['Trois minutes.', 'dure 3 minutes', 'pendant 2-3 min', 'quelques minutes']) {
      expect(DUREE.test(p), p).toBe(true);
    }
    expect(DUREE.test('La mer est calme.')).toBe(false);
  });
});

describe('les textes refusés ou écartés ne figurent pas dans src/patient/regarder/', () => {
  it('les sources du dossier sont lues, souches comprises', () => {
    const chemins = SOURCES.map(([c]) => c);
    expect(chemins).toContain('/src/patient/regarder/textes.ts');
    for (const id of ['vague', 'ciel', 'jour', 'ronds', 'pierres']) expect(chemins).toContain(`/src/patient/regarder/${id}/index.ts`);
  });

  it.each(ECARTEES)('« %s » absent', (ecarte) => {
    const normaliser = (s: string) => s.replace(/’/g, "'").toLowerCase();
    for (const [chemin, source] of SOURCES) {
      // « Encore », « Pause », « Reprendre » : des mots, pas des phrases — cherchés comme textes affichés.
      const motif = /^[A-Z][a-z]+$/.test(ecarte) ? new RegExp(`['">]${ecarte}['"<]`) : null;
      if (motif) expect(motif.test(source), chemin).toBe(false);
      else expect(normaliser(source).includes(normaliser(ecarte)), chemin).toBe(false);
    }
  });
});
