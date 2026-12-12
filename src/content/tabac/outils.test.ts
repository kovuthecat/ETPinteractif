import { describe, expect, it } from 'vitest';

/**
 * Garde-fou du « 4D » (P11/S9, T2 ; texte validé : `docs/patient/L4-apprendre.md` §C, G1 du
 * 2026-12-12) : l'outil ne donne plus de durée à l'envie et ne promet plus sa redescente.
 *
 * On lit les SOURCES BRUTES (`import.meta.glob` + `?raw`, comme `grapheImports.test.ts`), pas
 * l'objet `OUTILS` : la moitié des phrases de l'outil sont écrites en dur dans `VagueCraving.tsx`
 * (écran, carte imprimée, libellés du décompte). Commentaires compris : une phrase fautive n'a
 * pas à survivre en commentaire, d'où elle repasserait à l'écran au premier copier-coller.
 */
const SOURCES = import.meta.glob<string>(
  ['/src/content/tabac/outils.ts', '/src/features/tabac/boite-a-outils/VagueCraving.tsx'],
  { query: '?raw', import: 'default', eager: true },
);

/** Espaces et retours à la ligne réduits à un espace, apostrophe typographique ramenée à `'`. */
function normaliser(source: string): string {
  return source.replace(/’/g, "'").replace(/\s+/g, ' ');
}

/** L'entrée `outil-vague-4d` de `outils.ts`, de son `id` à l'entrée suivante. */
function entree4D(source: string): string {
  const debut = source.indexOf("id: 'outil-vague-4d'");
  expect(debut, 'entrée outil-vague-4d introuvable dans outils.ts').toBeGreaterThanOrEqual(0);
  const suite = source.indexOf('id: ', debut + 4);
  return source.slice(debut, suite < 0 ? undefined : suite);
}

const OUTILS_SOURCE = SOURCES['/src/content/tabac/outils.ts'];
const VAGUE_SOURCE = SOURCES['/src/features/tabac/boite-a-outils/VagueCraving.tsx'];

const TEXTES: Record<string, string> = {
  'outils.ts (outil-vague-4d)': normaliser(entree4D(OUTILS_SOURCE ?? '')),
  'VagueCraving.tsx': normaliser(VAGUE_SOURCE ?? ''),
};

/** Une durée chiffrée : « 3 min », « 3 à 5 minutes », « 2-3 min », « 180 s », « 1 h »… */
const DUREE = String.raw`\d+(?:[,.]\d+)?\s*(?:(?:à|-|–)\s*\d+\s*)?(?:min\b|minutes?\b|s\b|sec\b|secondes?\b|h\b|heures?\b)`;
/** Même phrase : pas de point, ni de fin de chaîne de code, ni de balise entre les deux. */
const MEME_PHRASE = String.raw`[^.;!?"\`{}<>]{0,60}?`;
const MOT = String.raw`\b(?:envies?|vagues?)\b`;

const INTERDITS: { regle: string; motif: RegExp }[] = [
  { regle: '« 3 à 5 min »', motif: /3\s*à\s*5\s*min/i },
  { regle: '« 2 à 3 min »', motif: /2\s*à\s*3\s*min/i },
  { regle: '« redescend toujours »', motif: /redescend\s+toujours/i },
  { regle: '« en quelques minutes »', motif: /en\s+quelques\s+minutes/i },
  { regle: '« passe réellement »', motif: /passe\s+réellement/i },
  { regle: '« La vague est passée »', motif: /la\s+vague\s+est\s+passée/i },
  { regle: 'durée chiffrée après « envie »/« vague »', motif: new RegExp(MOT + MEME_PHRASE + DUREE, 'i') },
  { regle: 'durée chiffrée avant « envie »/« vague »', motif: new RegExp(DUREE + MEME_PHRASE + MOT, 'i') },
];

describe('le « 4D » ne donne plus de durée à l\'envie (sources brutes)', () => {
  it('les deux sources sont lues', () => {
    expect(OUTILS_SOURCE, 'outils.ts').toBeTypeOf('string');
    expect(VAGUE_SOURCE, 'VagueCraving.tsx').toBeTypeOf('string');
    expect(TEXTES['outils.ts (outil-vague-4d)']).toContain('Laisser passer la vague — les 4D');
  });

  for (const [fichier, texte] of Object.entries(TEXTES)) {
    for (const { regle, motif } of INTERDITS) {
      it(`${fichier} : aucune occurrence de ${regle}`, () => {
        expect(texte.match(motif)?.[0] ?? null).toBeNull();
      });
    }
  }

  it('le détecteur de durée attrape les formes connues (contrôle du garde-fou lui-même)', () => {
    const [, , , , , , apres, avant] = INTERDITS;
    for (const phrase of [
      "Une envie de fumer est une vague de 3 à 5 minutes",
      "D'eau — l'envie passe en 3 à 5 min",
      "L'envie dure 2 à 3 minutes, je peux attendre",
      'pendant les 3 min de la vague',
    ]) {
      expect(apres.motif.test(phrase) || avant.motif.test(phrase), phrase).toBe(true);
    }
    // La durée de l'exercice, elle, se dit : « L'exercice dure 3 minutes. »
    expect(apres.motif.test("L'exercice dure 3 minutes.") || avant.motif.test("L'exercice dure 3 minutes.")).toBe(false);
  });
});

describe('le texte validé est recopié (L4 §C, en bloc)', () => {
  const outil = TEXTES['outils.ts (outil-vague-4d)'];
  const vague = TEXTES['VagueCraving.tsx'];

  it('outils.ts : accroche, principe, proposition, consigne de fiche', () => {
    for (const attendu of [
      "L'envie monte, atteint un pic, puis finit par redescendre, même si elle peut revenir.",
      "Une envie de fumer monte, atteint un pic, puis finit par redescendre, même sans fumer, même si elle peut revenir. Les 4D — Différer, Détourner l'attention, se Détendre, boire De l'eau — aident à tenir pendant ce temps.",
      "Quand l'envie arrive, ne luttez pas de front : choisissez un des 4D et laissez passer le pic avec lui. Si l'envie revient, recommencez, ou essayez un autre D.",
      "Différer · Détourner · Détendre · D'eau — l'envie monte, puis finit par redescendre.",
    ]) {
      expect(outil).toContain(attendu);
    }
  });

  it('VagueCraving.tsx : écran, décompte, fin, carte imprimée', () => {
    for (const attendu of [
      "L'envie de fumer est une vague : elle monte, atteint un pic, puis finit par redescendre, même sans cigarette, même si elle peut revenir. Les 4D aident à tenir pendant ce temps.",
      "L'exercice dure 3 minutes.",
      'Laissez passer la vague',
      'Attendez encore un peu : une envie monte, puis finit par redescendre.',
      'Fin de l\'exercice.',
      "Si l'envie est encore là, vous pouvez recommencer. Elle peut revenir plus tard : à chaque fois, elle finit par redescendre.",
      'Elle finit par redescendre, même sans fumer',
      "Attendez encore un peu : l'envie finit par redescendre.",
    ]) {
      expect(vague).toContain(attendu);
    }
  });
});
