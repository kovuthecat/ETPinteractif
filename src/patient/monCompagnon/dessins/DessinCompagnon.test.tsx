/**
 * Le dessin du compagnon branché sur les fichiers générés (P14/S2), vérifié sur le HTML produit par
 * `renderToStaticMarkup` (aucun jsdom).
 *
 * - « Parité de composition » : pour les 24 compagnons, chaque couleur (aucune, 1, 5) et chaque détail
 *   seul puis tous ensemble, le contenu du `<svg>` — variables `--c<n>` résolues par la palette posée
 *   sur le `<svg>` — égale `composer` de la maquette, après la normalisation de `pariteMaquette.ts`
 *   (celle de `generes.test.tsx`). Un décor peint devant, un accessoire recoloré ou oublié, une
 *   palette fausse font échouer.
 * - Ordre de peinture, attributs lus par la feuille des mouvements, accessoire sur la tige, valeurs
 *   abîmées.
 */
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { COMPAGNONS, IDS_COMPAGNONS, type IdCompagnon } from '../catalogue';
import DessinCompagnon, { type DessinCompagnonProps } from './DessinCompagnon';
import { DECORS_GENERES, DESSINS_GENERES } from './generes/index';
import mouvements from './mouvements.module.css';
import { COMPAGNONS_SOURCE, DESSINS, canonique, resoudre } from './pariteMaquette';

const STADES = [1, 2, 3, 4, 5] as const;
const TOUS_LES_DETAILS = [2, 3, 4, 6, 7, 8];
/** Numéro → indice dans la liste de la maquette (`SERIES[id]`, `DECORS[famille]`). */
const ACCESSOIRES: Record<number, number> = { 2: 0, 3: 1, 6: 2 };
const DECORS: Record<number, number> = { 4: 0, 7: 1, 8: 2 };
const COULEURS = [null, 1, 5] as const;

function base(patch: Partial<DessinCompagnonProps> = {}): DessinCompagnonProps {
  return { id: 'vivant-1', stade: 5, couleur: null, details: [], animer: false, libelle: 'Mon compagnon', ...patch };
}
function rendre(patch: Partial<DessinCompagnonProps> = {}): string {
  return renderToStaticMarkup(createElement(DessinCompagnon, base(patch)));
}
const html = (element: ReactElement) => renderToStaticMarkup(element);

/** La balise ouvrante du `<svg>`, sa palette (attribut `style`) et son contenu. */
function decouper(rendu: string): { ouvrante: string; palette: Record<string, string>; contenu: string } {
  const m = rendu.match(/^(<svg\b[^>]*>)([\s\S]*)<\/svg>$/);
  if (!m) throw new Error(`pas un <svg> : ${rendu.slice(0, 80)}`);
  const style = m[1].match(/\sstyle="([^"]*)"/)?.[1] ?? '';
  const palette = Object.fromEntries(
    style
      .split(';')
      .filter(Boolean)
      .map((d) => {
        const k = d.indexOf(':');
        return [d.slice(0, k).trim(), d.slice(k + 1).trim()];
      }),
  );
  return { ouvrante: m[1], palette, contenu: m[2] };
}

/** Contenu du `<svg>`, variables résolues par sa propre palette, sous forme canonique. */
function dessinResolu(rendu: string): string {
  const { palette, contenu } = decouper(rendu);
  return canonique(resoudre(contenu, palette));
}

function classesDuSvg(rendu: string): string[] {
  return decouper(rendu).ouvrante.match(/\sclass="([^"]*)"/)?.[1].split(/\s+/).filter(Boolean) ?? [];
}

describe('parité de composition avec la maquette', () => {
  let comparaisons = 0;

  it('le catalogue et la maquette listent les mêmes compagnons, dans le même ordre', () => {
    expect(COMPAGNONS_SOURCE.map((cp) => cp.id)).toEqual([...IDS_COMPAGNONS]);
    expect(COMPAGNONS_SOURCE.map((cp) => cp.famille)).toEqual(COMPAGNONS.map((c) => c.famille));
  });

  for (const cp of COMPAGNONS_SOURCE) {
    const id = cp.id as IdCompagnon;

    it(`${id} : les cinq stades, sans détail, égalent la maquette`, () => {
      for (const stade of STADES) {
        expect(dessinResolu(rendre({ id, stade })), `${id} stade ${stade}`).toBe(canonique(cp.dessin(stade)));
      }
    });

    it(`${id} : chaque couleur × chaque détail seul et tous ensemble égalent composer`, () => {
      const selections: number[][] = [[], ...TOUS_LES_DETAILS.map((n) => [n]), [8, 3, 7, 2, 4, 6]];
      for (const couleur of COULEURS) {
        for (const details of selections) {
          const attendu = DESSINS.composer(id, cp.famille, cp.dessin, {
            couleur: couleur === null ? null : couleur === 1 ? 0 : 1,
            acc: details.filter((n) => n in ACCESSOIRES).map((n) => ACCESSOIRES[n]).sort(),
            decor: details.filter((n) => n in DECORS).map((n) => DECORS[n]).sort(),
          });
          expect(dessinResolu(rendre({ id, couleur, details })), `${id} couleur ${couleur} détails ${details}`).toBe(
            canonique(attendu),
          );
          comparaisons += 1;
        }
      }
    });
  }

  it('a tout comparé : 24 compagnons × 3 couleurs × 8 sélections', () => {
    expect(comparaisons).toBe(24 * 3 * 8);
  });
});

describe('ordre de peinture', () => {
  it('décors derrière la forme, accessoires devant, quel que soit l’ordre de choix', () => {
    for (const id of IDS_COMPAGNONS) {
      const famille = COMPAGNONS.find((c) => c.id === id)!.famille;
      const dessin = DESSINS_GENERES[id];
      const rendu = rendre({ id, details: [6, 8, 2, 7, 3, 4] });
      expect(rendu, id).toBe(rendre({ id, details: [2, 3, 4, 6, 7, 8] }));
      const { contenu } = decouper(rendu);
      const forme = contenu.indexOf(html(dessin.stades[4]));
      expect(forme, `${id} forme`).toBeGreaterThan(0);
      const decors = DECORS_GENERES[famille].map((d) => contenu.indexOf(html(d)));
      const accessoires = dessin.accessoires.map((a) => contenu.indexOf(html(a.element)));
      expect(decors, `${id} décors`).toEqual([...decors].sort((a, b) => a - b));
      expect(decors[0], `${id} décors`).toBe(0);
      expect(decors[2], `${id} décors`).toBeLessThan(forme);
      for (const a of accessoires) expect(a, `${id} accessoires`).toBeGreaterThan(forme);
      expect(accessoires, `${id} accessoires`).toEqual([...accessoires].sort((a, b) => a - b));
    }
  });

  it('un doublon ne repeint pas le détail', () => {
    expect(rendre({ details: [4, 4, 2, 2] })).toBe(rendre({ details: [4, 2] }));
  });
});

describe('ce que lit la feuille des mouvements', () => {
  it('data-id, data-famille et data-stade sur le <svg>', () => {
    for (const c of COMPAGNONS) {
      for (const stade of STADES) {
        const { ouvrante } = decouper(rendre({ id: c.id, stade }));
        expect(ouvrante).toContain(`data-id="${c.id}"`);
        expect(ouvrante).toContain(`data-famille="${c.famille}"`);
        expect(ouvrante).toContain(`data-stade="${stade}"`);
      }
    }
  });

  it('la classe anime si et seulement si animer', () => {
    expect(mouvements.anime).toBeTruthy();
    for (const id of IDS_COMPAGNONS) {
      expect(classesDuSvg(rendre({ id, animer: true })), id).toContain(mouvements.anime);
      expect(classesDuSvg(rendre({ id, animer: false })), id).not.toContain(mouvements.anime);
      // Hors de l'animation, rien ne change : le dessin est le même.
      expect(decouper(rendre({ id, animer: true })).contenu).toBe(decouper(rendre({ id, animer: false })).contenu);
    }
  });

  it('la classe de l’appelant s’ajoute (la taille vient de lui)', () => {
    expect(classesDuSvg(rendre({ className: 'ma-taille' }))).toContain('ma-taille');
  });

  it('un accessoire posé sur la tige (plante-1, n° 2 « Ruban noué ») est dans un groupe tige', () => {
    const ruban = DESSINS_GENERES['plante-1'].accessoires[0];
    expect(ruban.surTige).toBe(true);
    expect(rendre({ id: 'plante-1', details: [2], animer: true })).toContain(
      `<g class="${mouvements.tige}">${html(ruban.element)}</g>`,
    );
  });

  it('chaque accessoire est dans un groupe tige si et seulement s’il est posé sur la tige', () => {
    for (const id of IDS_COMPAGNONS) {
      DESSINS_GENERES[id].accessoires.forEach((a, i) => {
        const numero = [2, 3, 6][i];
        const contenu = decouper(rendre({ id, details: [numero] })).contenu;
        expect(contenu.endsWith(`<g class="${mouvements.tige}">${html(a.element)}</g>`), `${id} n° ${numero}`).toBe(a.surTige);
        expect(contenu.endsWith(html(a.element)), `${id} n° ${numero}`).toBe(!a.surTige);
      });
    }
  });
});

describe('le libellé', () => {
  it('porte celui de l’appelant, sans en composer un', () => {
    const rendu = rendre({ libelle: 'Un petit être qui sourit' });
    expect(rendu).toContain('role="img"');
    expect(rendu).toContain('aria-label="Un petit être qui sourit"');
    expect(rendu).not.toMatch(/niveau/i);
  });
});

describe('valeurs abîmées', () => {
  it('un numéro inconnu est ignoré, sans exception ; les valides restent posés', () => {
    for (const id of IDS_COMPAGNONS) {
      const nu = rendre({ id });
      expect(rendre({ id, details: [9] })).toBe(nu);
      expect(rendre({ id, details: [0, -1, 1.5, 5, 1, 99, Number.NaN] })).toBe(nu);
      expect(rendre({ id, details: [9, 4] })).toBe(rendre({ id, details: [4] }));
    }
  });

  it('une couleur inconnue rend les teintes d’origine', () => {
    for (const couleur of [0, 2, 3, 4, 6, 9, 1.5, Number.NaN]) {
      expect(rendre({ couleur }), `couleur ${couleur}`).toBe(rendre({ couleur: null }));
    }
  });

  it('un stade hors bornes, un id inconnu, des détails absents ne lèvent pas d’erreur', () => {
    for (const stade of [0, 6, 9, -1, 2.5, Number.NaN]) {
      expect(() => rendre({ stade }), `stade ${stade}`).not.toThrow();
      expect(decouper(rendre({ stade })).contenu, `stade ${stade}`).toBe('');
    }
    expect(() => rendre({ id: 'dragon-1' as IdCompagnon, details: [2, 4], couleur: 1 })).not.toThrow();
    expect(() => rendre({ id: 'constructor' as IdCompagnon, details: [2, 4] })).not.toThrow();
    expect(() => rendre({ details: undefined as unknown as number[] })).not.toThrow();
  });
});

describe('aucun fichier ni réseau', () => {
  it('ni <image>, ni href, ni URL, ni <use>, ni <style>, ni <script>, dans aucun rendu', () => {
    for (const id of IDS_COMPAGNONS) for (const stade of STADES) {
      const rendu = rendre({ id, stade, couleur: 5, details: stade === 5 ? TOUS_LES_DETAILS : [], animer: true });
      expect(rendu).not.toMatch(/<image\b/i);
      expect(rendu).not.toMatch(/\bhref\s*=/i);
      expect(rendu).not.toMatch(/https?:|\/\/|url\(/i);
      expect(rendu).not.toMatch(/<use\b/i);
      expect(rendu).not.toMatch(/<style\b|<script\b/i);
    }
  });
});
