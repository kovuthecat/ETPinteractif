import { describe, expect, it } from 'vitest';

/**
 * Le bundle patient n'importe pas l'arbre `src/features/` (contrainte d'architecture du projet),
 * sauf une liste connue et figée d'exceptions. Ce test parcourt les imports à partir de
 * `src/patient/main.tsx`, transitivement (un test qui ne lisait que `src/patient/` ne verrait pas
 * ce que `TitrationPatch` ou le contenu importent), et échoue si la liste des fichiers de
 * `src/features/` atteints GRANDIT. Si elle rétrécit, mettre la liste à jour : c'est une bonne nouvelle.
 *
 * Lecture des sources via `import.meta.glob` (?raw) : pas de dépendance à `node:fs`.
 */
const SOURCES = import.meta.glob<string>('/src/**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const ENTREE = '/src/patient/main.tsx';
const EXTENSIONS = ['', '.ts', '.tsx', '/index.ts', '/index.tsx'];

/** Normalise `a/b/../c` en `a/c`. */
function normaliser(chemin: string): string {
  const sortie: string[] = [];
  for (const segment of chemin.split('/')) {
    if (segment === '' || segment === '.') continue;
    if (segment === '..') sortie.pop();
    else sortie.push(segment);
  }
  return `/${sortie.join('/')}`;
}

function resoudre(depuis: string, specifieur: string): string | null {
  if (!specifieur.startsWith('.')) return null; // paquet npm : hors sujet
  const dossier = depuis.slice(0, depuis.lastIndexOf('/'));
  const base = normaliser(`${dossier}/${specifieur}`);
  for (const ext of EXTENSIONS) {
    if (base + ext in SOURCES) return base + ext;
  }
  return null; // CSS, image… : pas un module source
}

const MOTIF_IMPORT = /(?:\bfrom|\bimport)\s*\(?\s*['"]([^'"]+)['"]/g;

function specifieurs(source: string): string[] {
  return Array.from(source.matchAll(MOTIF_IMPORT), (m) => m[1]);
}

/** Tous les fichiers sources atteints depuis l'entrée, transitivement. */
function atteints(entree: string): Set<string> {
  const vus = new Set<string>([entree]);
  const aTraiter = [entree];
  while (aTraiter.length > 0) {
    const courant = aTraiter.pop()!;
    for (const spec of specifieurs(SOURCES[courant] ?? '')) {
      const cible = resoudre(courant, spec);
      if (cible && !vus.has(cible)) {
        vus.add(cible);
        aTraiter.push(cible);
      }
    }
  }
  return vus;
}

/** Fichiers de `src/features/` atteints aujourd'hui depuis le bundle patient (liste figée). */
const FEATURES_ATTEINTES_ATTENDUES: string[] = [
  '/src/features/tabac/boite-a-outils/VagueCraving.tsx',
  '/src/features/tabac/boite-a-outils/outils-interactifs/GabaritJournal.tsx',
  '/src/features/tabac/boite-a-outils/outils-interactifs/MinuteurGuide.tsx',
  '/src/features/tabac/boite-a-outils/outils-interactifs/OutilChecklist.tsx',
  '/src/features/tabac/boite-a-outils/outils-interactifs/PhraseRefus.tsx',
  '/src/features/tabac/boite-a-outils/outils-interactifs/PlanSecours.tsx',
  '/src/features/tabac/boite-a-outils/outils-interactifs/PlansSiAlors.tsx',
  '/src/features/tabac/boite-a-outils/outils-interactifs/Tirelire.tsx',
  '/src/features/tabac/boite-a-outils/outils-interactifs/data/checklists.ts',
  '/src/features/tabac/boite-a-outils/outils-interactifs/data/minuteurs.ts',
  '/src/features/tabac/boite-a-outils/outils-interactifs/registry.ts',
  '/src/features/tabac/boite-a-outils/outils-interactifs/tirelireCalcul.ts',
  '/src/features/tabac/boite-a-outils/outils-interactifs/types.ts',
  '/src/features/tabac/motivation/data.ts',
  '/src/features/types.ts',
];

describe('graphe d\'imports du bundle patient', () => {
  it('atteint bien des fichiers (le parcours n\'est pas vide)', () => {
    const tous = atteints(ENTREE);
    expect(tous.has('/src/patient/PatientApp.tsx')).toBe(true);
    expect(tous.has('/src/content/tabac/outils.ts')).toBe(true);
    expect(tous.size).toBeGreaterThan(30);
  });

  it('suit les imports transitifs (PatientApp → composants partagés → contenu)', () => {
    const tous = atteints(ENTREE);
    // `TitrationPatch` est importé par Protocole : un parcours limité à src/patient/ ne le verrait pas.
    expect(tous.has('/src/components/TitrationPatch.tsx')).toBe(true);
  });

  it('« Mes pensées-pièges » est branché dans le bundle patient (P19/S2), sans rien atteindre de src/features/', () => {
    const tous = atteints(ENTREE);
    expect(tous.has('/src/patient/pensees/MesPenseesPieges.tsx')).toBe(true);
    // Depuis le module seul, aucun fichier de src/features/ : le branchement n'allonge pas la liste figée.
    const depuisOutil = [...atteints('/src/patient/pensees/MesPenseesPieges.tsx')];
    expect(depuisOutil.filter((f) => f.startsWith('/src/features/') && f !== '/src/features/types.ts')).toEqual([]);
  });

  it("aucun fichier de src/features/ hors de la liste figée n'est atteint (la liste ne grandit pas)", () => {
    const features = [...atteints(ENTREE)].filter((f) => f.startsWith('/src/features/'));
    const nouveaux = features.filter((f) => !FEATURES_ATTEINTES_ATTENDUES.includes(f)).sort();
    expect(nouveaux).toEqual([]);
  });
});
