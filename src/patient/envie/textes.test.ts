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

  it('les mots nouveaux de l\'envie en un toucher (P16/S7) sont marqués à revalider, et l\'échelle se dit facultative', () => {
    for (const nom of ['QUESTION_ECHELLE', 'AUTRE_CHOSE', 'DIRE_CE_QUI_SE_PASSE', 'EN_FAVORI']) expect(HORS_DOC.has(nom), nom).toBe(true);
    expect(TEXTES.QUESTION_ECHELLE).toBe('Votre envie, là ? (si vous voulez)');
    expect(TEXTES.AUTRE_CHOSE).toBe('Autre chose ?');
    expect(TEXTES.DIRE_CE_QUI_SE_PASSE).toBe('Dire ce qui se passe');
    // Les textes validés de la fin d'envie ne changent pas.
    expect(TEXTES.QUESTION_APRES).toBe('Et maintenant ?');
    expect(TEXTES.J_AI_TERMINE).toBe("J'ai terminé");
  });
});
