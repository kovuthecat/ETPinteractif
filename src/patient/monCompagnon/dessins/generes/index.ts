// GÉNÉRÉ par `scripts/generer-compagnons.mjs` — ne pas éditer, relancer `npm run generer:compagnons`.
import type { ReactElement } from 'react';
import vivant1 from './vivant-1';
import vivant2 from './vivant-2';
import vivant3 from './vivant-3';
import vivant4 from './vivant-4';
import vivant5 from './vivant-5';
import vivant6 from './vivant-6';
import plante1 from './plante-1';
import plante2 from './plante-2';
import plante3 from './plante-3';
import plante4 from './plante-4';
import plante5 from './plante-5';
import plante6 from './plante-6';
import abstrait1 from './abstrait-1';
import abstrait2 from './abstrait-2';
import abstrait3 from './abstrait-3';
import abstrait4 from './abstrait-4';
import abstrait5 from './abstrait-5';
import abstrait6 from './abstrait-6';
import lieu1 from './lieu-1';
import lieu2 from './lieu-2';
import lieu3 from './lieu-3';
import lieu4 from './lieu-4';
import lieu5 from './lieu-5';
import lieu6 from './lieu-6';
import decorsVivant from './decors-vivant';
import decorsPlante from './decors-plante';
import decorsAbstrait from './decors-abstrait';
import decorsLieu from './decors-lieu';

/** Un accessoire : son dessin, et s’il se pose sur la tige (il bouge alors avec elle). */
export interface AccessoireGenere {
  readonly element: ReactElement;
  readonly surTige: boolean;
}

/**
 * Un compagnon : ses cinq stades (1 à 5), dont les teintes sont des variables `--c<n>` ; ses trois
 * accessoires dans l’ordre de la maquette ; ses trois palettes (origine, couleur 1, couleur 2), à
 * poser en variables CSS sur le `<svg>`.
 */
export interface DessinGenere {
  readonly stades: readonly ReactElement[];
  readonly accessoires: readonly AccessoireGenere[];
  readonly palettes: readonly Readonly<Record<string, string>>[];
}

export const DESSINS_GENERES = {
  'vivant-1': vivant1,
  'vivant-2': vivant2,
  'vivant-3': vivant3,
  'vivant-4': vivant4,
  'vivant-5': vivant5,
  'vivant-6': vivant6,
  'plante-1': plante1,
  'plante-2': plante2,
  'plante-3': plante3,
  'plante-4': plante4,
  'plante-5': plante5,
  'plante-6': plante6,
  'abstrait-1': abstrait1,
  'abstrait-2': abstrait2,
  'abstrait-3': abstrait3,
  'abstrait-4': abstrait4,
  'abstrait-5': abstrait5,
  'abstrait-6': abstrait6,
  'lieu-1': lieu1,
  'lieu-2': lieu2,
  'lieu-3': lieu3,
  'lieu-4': lieu4,
  'lieu-5': lieu5,
  'lieu-6': lieu6,
} satisfies Record<string, DessinGenere>;

/** Les trois décors de chaque famille, dans l’ordre de la maquette. */
export const DECORS_GENERES = {
  vivant: decorsVivant,
  plante: decorsPlante,
  abstrait: decorsAbstrait,
  lieu: decorsLieu,
} satisfies Record<string, readonly ReactElement[]>;
