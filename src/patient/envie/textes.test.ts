import { describe, expect, it } from 'vitest';
import * as TEXTES from './textes';

/**
 * Le doc d'autorité : chaque phrase reprise doit s'y trouver mot pour mot. Les retours à la ligne
 * du Markdown (et l'indentation des listes) comptent pour une espace.
 */
const DOC = Object.values(
  import.meta.glob<string>('/docs/patient/L3-tenir-ajouts.md', { query: '?raw', import: 'default', eager: true }),
)[0].replace(/\s+/g, ' ');

/** Exports qui ne viennent pas du doc (marqués « à revalider (Thibault) » dans `textes.ts`). */
const HORS_DOC = new Set<string>(TEXTES.TEXTES_A_REVALIDER);

/** Expressions interdites (plan P7/S11, T1 étape 2 ; `L3-tenir-ajouts.md` §J, §K, §P). */
const INTERDITS = ['2 à 3 minutes', 'affaiblit', 'bravo', 'a baissé', 'craqué'];

/** Toutes les chaînes du module, tableaux compris, avec le nom de leur export. */
function chaines(): Array<[string, string]> {
  const sortie: Array<[string, string]> = [];
  for (const [nom, valeur] of Object.entries(TEXTES)) {
    if (nom === 'TEXTES_A_REVALIDER') continue;
    if (typeof valeur === 'string') sortie.push([nom, valeur]);
    else if (Array.isArray(valeur)) valeur.forEach((v, i) => typeof v === 'string' && sortie.push([`${nom}[${i}]`, v]));
  }
  return sortie;
}

describe("textes du parcours d'une envie", () => {
  it('le module expose bien des textes, et le doc est lu', () => {
    expect(chaines().length).toBeGreaterThan(5);
    expect(DOC).toContain('Votre envie, en ce moment ?');
  });

  it.each(INTERDITS)('aucun texte ne contient « %s »', (interdit) => {
    const fautifs = chaines().filter(([, t]) => t.toLowerCase().includes(interdit.toLowerCase()));
    expect(fautifs).toEqual([]);
  });

  it('chaque texte repris du doc y figure mot pour mot', () => {
    const absents = chaines().filter(([nom, t]) => !HORS_DOC.has(nom.replace(/\[\d+\]$/, '')) && !DOC.includes(t));
    expect(absents).toEqual([]);
  });

  it('la liste des textes à revalider ne nomme que des exports existants', () => {
    for (const nom of HORS_DOC) expect(Object.keys(TEXTES)).toContain(nom);
  });

  it('les mots nouveaux de l\'envie en un toucher (P16/S7) sont marqués à revalider', () => {
    for (const nom of ['AUTRE_CHOSE', 'DIRE_CE_QUI_SE_PASSE', 'EN_FAVORI']) expect(HORS_DOC.has(nom), nom).toBe(true);
    expect(TEXTES.AUTRE_CHOSE).toBe('Autre chose ?');
    expect(TEXTES.DIRE_CE_QUI_SE_PASSE).toBe('Dire ce qui se passe');
    // Les textes validés de la fin d'envie ne changent pas.
    expect(TEXTES.QUESTION_APRES).toBe('Et maintenant ?');
    expect(TEXTES.J_AI_TERMINE).toBe("J'ai terminé");
  });

  // P21/S2 · T1 — l'échelle dit ce qu'elle mesure (G1 du 2026-12-20, `L3-tenir-ajouts.md` §J point 1, amendement).
  it('l\'échelle : la question validée et ses deux repères sortent des textes à revalider, contrôlés contre le doc', () => {
    for (const nom of ['QUESTION_ECHELLE', 'REPERE_MIN', 'REPERE_MAX']) {
      expect(HORS_DOC.has(nom), nom).toBe(false);
      // Le contrôle mot pour mot ci-dessus les couvre donc ; on le redit ici, nommément.
      expect(DOC, nom).toContain((TEXTES as unknown as Record<string, string>)[nom]);
    }
    expect(TEXTES.QUESTION_ECHELLE).toBe('Votre envie de fumer, en ce moment ? (facultatif)');
    expect(DOC).toContain('« Votre envie de fumer, en ce moment ? (facultatif) »');
    expect(DOC).toContain('« aucune » sous le 0, « très forte » sous le 10');
    expect(TEXTES.REPERE_MIN).toBe('aucune');
    expect(TEXTES.REPERE_MAX).toBe('très forte');
    // Les deux anciens libellés ne sont plus exportés : ni l'ancienne question de l'exercice, ni `QUESTION_AVANT`.
    expect(chaines().map(([, t]) => t)).not.toContain('Votre envie, là ? (si vous voulez)');
    expect(chaines().map(([, t]) => t)).not.toContain('Votre envie, en ce moment ?');
    expect(Object.keys(TEXTES)).not.toContain('QUESTION_AVANT');
  });
});
