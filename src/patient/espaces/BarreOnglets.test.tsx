/**
 * La barre du bas à cinq cases (P16/S1, contrôlée à la passe d'ensemble P16/S9) : « Envie » au centre,
 * entre deux espaces de chaque côté, jamais « courant ». L'état de navigation (`barreVisible`, `ouvrirEnvie`)
 * est prouvé par `navigation.test.ts` ; ici, ce que la barre dessine.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ESPACES, type Espace } from '../navigation';
import BarreOnglets, { LIBELLE_ENVIE } from './BarreOnglets';

const rien = () => {};

function rendre(actif: Espace): string {
  return renderToStaticMarkup(createElement(BarreOnglets, { actif, onChange: rien, onEnvie: rien }));
}

/** Les libellés des cases, dans l'ordre où la barre les montre. */
function libelles(html: string): string[] {
  return [...html.matchAll(/<span class="[^"]*">([^<]+)<\/span><\/button>/g)].map((m) => m[1].replace(/&#x27;/g, "'"));
}

describe('la barre du bas', () => {
  it('cinq cases, dans l\'ordre : Accueil · Comprendre · Envie · Outils · Parcours', () => {
    expect(libelles(rendre('aujourdhui'))).toEqual(['Accueil', 'Comprendre', LIBELLE_ENVIE, 'Outils', 'Parcours']);
    expect(LIBELLE_ENVIE).toBe('Envie');
  });

  it('la case d\'Aujourd\'hui s\'annonce « Accueil » : aucun autre nom, à l\'écran ou au lecteur d\'écran', () => {
    const html = rendre('aujourdhui');
    expect(html).not.toMatch(/Aujourd/);
    expect(html).toMatch(/aria-current="page"[^>]*>(?:(?!<\/button>).)*Accueil/);
  });

  it('« Envie » est la case du milieu, et n\'est pas un espace', () => {
    const cases = libelles(rendre('aujourdhui'));
    expect(cases[Math.floor(cases.length / 2)]).toBe(LIBELLE_ENVIE);
    expect(ESPACES).toHaveLength(4);
  });

  it('seul l\'espace actif porte aria-current ; « Envie » ne le porte jamais', () => {
    for (const espace of ESPACES) {
      const html = rendre(espace);
      expect(html.match(/aria-current="page"/g) ?? [], espace).toHaveLength(1);
      expect(html, espace).not.toMatch(/aria-current="page"[^>]*>(?:(?!<\/button>).)*Envie/);
    }
  });
});
