import { caseSous, type Grille, type Point, type RappelsGeste, type Vue } from '../geste';
import { estComplet, glisser, indiceCase, poser, traceInitiale, type GrilleRelier, type Trace } from './grille';

/**
 * Une partie de « Relier d'un trait » (P13/S7, T2), en fonctions pures, plus le petit moteur qui
 * branche le geste commun (`geste.ts`) sur elles et signale la fin. Le composant ne fait que dessiner
 * l'état ; les tests jouent la même partie, par les mêmes gestionnaires de pointeur.
 *
 * Règles (Forme arrêtée, planche 3) : on pose le doigt sur le trait (le départ, au début) et le trait
 * en sort ; repasser sur son trait l'efface pas à pas ; reprendre d'une case déjà reliée raccourcit le
 * trait jusque-là. La grille reliée finit la partie : le trait se fige, `surFin` est appelé une fois.
 */

/** Côté d'une case dans le repère du SVG (planche 3-B : cases de 50 px). */
export const COTE_CASE = 50;

/** Le repère du SVG d'une grille de `cote` cases. */
export function vueRelier(cote: number): Vue {
  return { x: 0, y: 0, largeur: cote * COTE_CASE, hauteur: cote * COTE_CASE };
}

function grilleGeste(cote: number): Grille {
  return { colonnes: cote, lignes: cote, cote: COTE_CASE };
}

/** Le centre d'une case, dans le repère du SVG. */
export function centre(i: number, cote: number): Point {
  return { x: (i % cote) * COTE_CASE + COTE_CASE / 2, y: Math.floor(i / cote) * COTE_CASE + COTE_CASE / 2 };
}

export interface EtatRelier {
  trace: Trace;
  /** Le doigt posé tient le trait : ses glissés le prolongent ou le reprennent. */
  accroche: boolean;
  /** Toutes les cases ouvertes sont reliées : plus rien ne bouge. */
  fini: boolean;
}

export type ActionRelier =
  | { type: 'poser'; case: number | null }
  | { type: 'glisser'; case: number | null }
  | { type: 'lever' };

export function etatInitial(grille: GrilleRelier): EtatRelier {
  return { trace: traceInitiale(grille), accroche: false, fini: false };
}

export function reduireRelier(etat: EtatRelier, action: ActionRelier, grille: GrilleRelier): EtatRelier {
  if (etat.fini) return etat;
  switch (action.type) {
    case 'poser': {
      // Le doigt posé ailleurs que sur le trait ou à côté de son bout n'accroche rien.
      const trace = action.case === null ? null : poser(etat.trace, action.case, grille);
      if (trace === null) return etat.accroche ? { ...etat, accroche: false } : etat;
      return { trace, accroche: true, fini: estComplet(trace, grille) };
    }
    case 'glisser': {
      if (!etat.accroche || action.case === null) return etat;
      const trace = glisser(etat.trace, action.case, grille);
      return trace === etat.trace ? etat : { ...etat, trace, fini: estComplet(trace, grille) };
    }
    case 'lever':
      return etat.accroche ? { ...etat, accroche: false } : etat;
  }
}

export interface MoteurRelier {
  /** À donner au geste commun (`useGeste`, `gestionnairesGeste`). */
  rappels: RappelsGeste;
  /** L'état courant. */
  etat: () => EtatRelier;
}

/**
 * Le geste branché sur une partie : chaque point devient une case (ou rien, hors de la grille),
 * l'état avance, `publier` reçoit chaque état neuf, et `surFin` est appelé au moment où la grille
 * est reliée — une seule fois.
 */
export function moteurRelier(
  grille: GrilleRelier,
  surFin: () => void,
  publier: (etat: EtatRelier) => void,
): MoteurRelier {
  let etat = etatInitial(grille);
  const g = grilleGeste(grille.cote);
  const versCase = (p: Point): number | null => {
    const c = caseSous(p, g);
    return c === null ? null : indiceCase(c.colonne, c.ligne, grille.cote);
  };
  const envoyer = (action: ActionRelier) => {
    const avant = etat;
    etat = reduireRelier(etat, action, grille);
    if (etat === avant) return;
    publier(etat);
    if (etat.fini && !avant.fini) surFin();
  };
  return {
    rappels: {
      debut: (p) => envoyer({ type: 'poser', case: versCase(p) }),
      deplacement: (p) => envoyer({ type: 'glisser', case: versCase(p) }),
      fin: () => envoyer({ type: 'lever' }),
    },
    etat: () => etat,
  };
}
