// Types de convertir.mjs, pour que le test generes.test.tsx (sous src/, vérifié par `tsc -b`)
// puisse l'importer : tsconfig.app.json n'autorise pas le JavaScript.

/** Ce que la source de la maquette (design/maquettes/compagnon-v2-dessins.cjs) exporte. */
export interface SourceDessins {
  FAMILLES: ReadonlyArray<{
    id: string;
    nom: string;
    compagnons: ReadonlyArray<{ id: string; nom: string; dessin: (stade: number) => string }>;
  }>;
  /** Trois accessoires par compagnon : `[nom, svg, surTige?]`. */
  SERIES: Record<string, ReadonlyArray<readonly [string, string, boolean?]>>;
  /** Deux tables « teinte d'origine → nouvelle teinte » par compagnon. */
  COULEURS: Record<string, ReadonlyArray<Record<string, string>>>;
  /** Trois décors par famille : `[nom, svg]`. */
  DECORS: Record<string, ReadonlyArray<readonly [string, string]>>;
  MOUVEMENTS: Record<string, string>;
  composer: (
    id: string,
    famille: string,
    dessin: (stade: number) => string,
    selection?: { couleur?: 0 | 1 | null; acc?: number[]; decor?: number[] },
  ) => string;
}

export interface NoeudSvg {
  balise: string;
  attributs: Array<[string, string]>;
  enfants: NoeudSvg[];
}

export const EN_TETE: string;
export function analyser(svg: string): NoeudSvg[];
export function clesDeCouleur(tables: ReadonlyArray<Record<string, string>>): { cles: string[]; egales: boolean };
export function variabiliser(svg: string, cles: readonly string[]): string;
export function palettes(tables: ReadonlyArray<Record<string, string>>, cles: readonly string[]): Array<Record<string, string>>;
export function fichiersGeneres(dessins: SourceDessins): Record<string, string>;
