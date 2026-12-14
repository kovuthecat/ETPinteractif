/**
 * Le contrat des cinq animations, vérifié ensemble (P15/S13, passe d'ensemble). Les cinq dossiers
 * ont été écrits en parallèle sans se voir : ce fichier est ce qui les tient au même contrat, que
 * leur drapeau `disponible` soit vrai ou faux (une animation retirée garde un contrat sain).
 *   - les fonds : boucles connues, niveaux toujours entre 0 et 1 sur toute la séquence ;
 *   - les phrases : la première paraît au début, chacune à son étape ;
 *   - le mouvement réduit : une image par étape, et l'image d'une étape est bien dans cette étape ;
 *   - les sources : aucune horloge, aucun tirage, aucun son, aucun stockage dans une scène, et rien
 *     d'importé hors de `../types`, `../toile` et son propre dossier.
 */
import { describe, expect, it } from 'vitest';
import { ANIMATIONS, animationsDisponibles } from './animations';
import { DUREE_SEQUENCE_MS, etatSequence } from './sequence';
import { NOMS_BOUCLES, etapeFixe, progressionAffichee } from './types';

const ORDRE = ['vague', 'ciel', 'jour', 'ronds', 'pierres'];

/** La progression de 0 à 1 par pas de 0,5 %, bornes comprises. */
const PROGRESSIONS = Array.from({ length: 201 }, (_, i) => i / 200);

describe('les cinq animations, dans l\'ordre de la décision', () => {
  it('toujours le même ordre : la vague, le ciel, le lever du jour, les ronds, les pierres', () => {
    expect(ANIMATIONS.map((a) => a.id)).toEqual(ORDRE);
  });

  it('l\'écran de choix garde cet ordre quels que soient les drapeaux', () => {
    const sansLeJour = ANIMATIONS.map((a) => ({ ...a, disponible: a.id !== 'jour' }));
    expect(animationsDisponibles(sansLeJour).map((a) => a.id)).toEqual(['vague', 'ciel', 'ronds', 'pierres']);
  });

  it('chaque animation a une scène et une vignette', () => {
    for (const a of ANIMATIONS) {
      expect(typeof a.Scene, a.id).toBe('function');
      expect(typeof a.Vignette, a.id).toBe('function');
    }
  });
});

describe('les fonds sonores (planche 3)', () => {
  it('chaque animation a au moins un fond, d\'une boucle livrée, sans doublon', () => {
    for (const a of ANIMATIONS) {
      expect(a.fonds.length, a.id).toBeGreaterThan(0);
      const boucles = a.fonds.map((f) => f.boucle);
      for (const b of boucles) expect(NOMS_BOUCLES, `${a.id} : ${b}`).toContain(b);
      expect(new Set(boucles).size, a.id).toBe(boucles.length);
    }
  });

  it('chaque niveau reste entre 0 et 1, sur toute la séquence', () => {
    for (const a of ANIMATIONS) {
      for (const fond of a.fonds) {
        for (const p of PROGRESSIONS) {
          const n = fond.niveau(p);
          expect(Number.isFinite(n), `${a.id} ${fond.boucle} p=${p}`).toBe(true);
          expect(n, `${a.id} ${fond.boucle} p=${p}`).toBeGreaterThanOrEqual(0);
          expect(n, `${a.id} ${fond.boucle} p=${p}`).toBeLessThanOrEqual(1);
        }
      }
    }
  });

  it('chaque animation se fait entendre : au moins un fond audible quelque part dans la séquence', () => {
    for (const a of ANIMATIONS) {
      const maximum = Math.max(...a.fonds.flatMap((f) => PROGRESSIONS.map((p) => f.niveau(p))));
      expect(maximum, a.id).toBeGreaterThan(0.2);
    }
  });
});

describe('les phrases (planche 4)', () => {
  it('la première paraît dès le début, les autres dans l\'ordre, toutes avant la fin', () => {
    for (const a of ANIMATIONS) {
      expect(a.phrases.length, a.id).toBeGreaterThan(0);
      const debuts = a.phrases.map((p) => p.a);
      expect(debuts[0], a.id).toBe(0);
      for (let i = 1; i < debuts.length; i++) {
        expect(debuts[i], a.id).toBeGreaterThan(debuts[i - 1]);
        expect(debuts[i], a.id).toBeLessThan(1);
      }
    }
  });

  it('une phrase à tout instant, de la première image à la dernière', () => {
    for (const a of ANIMATIONS) {
      for (const p of PROGRESSIONS) {
        const { phrase } = etatSequence(p * DUREE_SEQUENCE_MS, DUREE_SEQUENCE_MS, a.phrases);
        expect(phrase, `${a.id} p=${p}`).not.toBeNull();
        expect(phrase!.texte.length, `${a.id} p=${p}`).toBeGreaterThan(0);
      }
    }
  });

  it('les clés sont uniques, d\'une animation à l\'autre', () => {
    const cles = ANIMATIONS.flatMap((a) => a.phrases.flatMap((p) => [p.cle, ...(p.fixe ? [p.fixe.cle] : [])]));
    expect(new Set(cles).size).toBe(cles.length);
  });
});

describe('le mouvement réduit (planche 6)', () => {
  it('une image de plus que de bornes, les bornes croissantes entre 0 et 1', () => {
    for (const a of ANIMATIONS) {
      const { bornes, images } = a.fixe;
      expect(images.length, a.id).toBe(bornes.length + 1);
      for (let i = 0; i < bornes.length; i++) {
        expect(bornes[i], a.id).toBeGreaterThan(0);
        expect(bornes[i], a.id).toBeLessThan(1);
        if (i > 0) expect(bornes[i], a.id).toBeGreaterThan(bornes[i - 1]);
      }
    }
  });

  it('l\'image montrée à l\'étape e est bien dans l\'étape e : l\'image ne contredit pas sa phrase', () => {
    for (const a of ANIMATIONS) {
      a.fixe.images.forEach((image, e) => {
        expect(image, `${a.id} image ${e}`).toBeGreaterThanOrEqual(0);
        expect(image, `${a.id} image ${e}`).toBeLessThanOrEqual(1);
        expect(etapeFixe(a.fixe, image), `${a.id} image ${e}`).toBe(e);
      });
    }
  });

  it('quand l\'animation a plusieurs phrases, elles changent aux mêmes instants que l\'image', () => {
    for (const a of ANIMATIONS) {
      if (a.phrases.length < 2) continue;
      expect(a.phrases.slice(1).map((p) => p.a), a.id).toEqual([...a.fixe.bornes]);
    }
  });

  it('sur toute la séquence, l\'image montrée est toujours l\'une des images fixes', () => {
    for (const a of ANIMATIONS) {
      for (const p of PROGRESSIONS) {
        expect(a.fixe.images, `${a.id} p=${p}`).toContain(progressionAffichee(a.fixe, p, true));
      }
    }
  });

  it('en mouvement ordinaire, la progression est montrée telle quelle', () => {
    for (const a of ANIMATIONS) {
      for (const p of PROGRESSIONS) expect(progressionAffichee(a.fixe, p, false)).toBe(p);
    }
  });
});

const DOSSIERS = ['vague', 'ciel', 'jour', 'ronds', 'pierres'];
const SOURCES = Object.entries(
  import.meta.glob<string>('/src/patient/regarder/{vague,ciel,jour,ronds,pierres}/*.{ts,tsx}', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
).filter(([chemin]) => !/\.test\.tsx?$/.test(chemin));

/** Le texte d'un fichier sans ses commentaires : un commentaire peut nommer ce qui est interdit. */
function sansCommentaires(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

describe('les sources des cinq dossiers : une scène ne connaît que son cadre', () => {
  it('chaque dossier est lu, avec ses quatre fichiers (modèle, scène, vignette, annonce)', () => {
    for (const d of DOSSIERS) {
      const fichiers = SOURCES.filter(([chemin]) => chemin.includes(`/regarder/${d}/`));
      expect(fichiers.length, d).toBe(4);
    }
  });

  it('aucune horloge, aucun tirage, aucun son, aucun stockage, aucun réseau', () => {
    for (const [chemin, source] of SOURCES) {
      expect(sansCommentaires(source), chemin).not.toMatch(
        /performance\.now|Date\.now|new Date|Math\.random|AudioContext|createOscillator|localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|https?:\/\//,
      );
    }
  });

  it('rien d\'importé hors de React, `../types`, `../toile` et son propre dossier', () => {
    for (const [chemin, source] of SOURCES) {
      for (const [, de] of source.matchAll(/from '([^']+)'/g)) {
        expect(['react', '../types', '../toile'].includes(de) || de.startsWith('./'), `${chemin} : ${de}`).toBe(true);
      }
    }
  });

  it('seul le cadre pose une boucle d\'images ou une minuterie de séquence : les scènes passent par `useToile`', () => {
    for (const [chemin, source] of SOURCES) {
      expect(sansCommentaires(source), chemin).not.toMatch(/requestAnimationFrame|setInterval/);
    }
  });
});
