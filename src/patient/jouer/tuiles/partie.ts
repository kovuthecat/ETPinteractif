import { TEXTES } from '../textes';
import { estResolu, pivoter, type Masque, type Motif } from './motif';

/**
 * Une partie de « Tuiles à pivoter » (P13/S8, T2), en fonctions pures, plus le petit moteur qui
 * branche le toucher sur elles et signale la fin. Le composant ne fait que dessiner l'état ; les tests
 * jouent la même partie, par les mêmes boutons.
 *
 * Règles (Forme arrêtée, planche 4) : un toucher tourne la tuile d'un quart de tour, toujours dans le
 * même sens ; rien ne signale une tuile bien placée ; quand le motif se referme (`estResolu`, sur
 * l'état seul), la partie est finie : plus rien ne bouge, `surFin` est appelé une fois.
 */

/** Côté d'une tuile dans le repère du SVG (planche 4-B : tuiles de 60 px). */
export const COTE_TUILE = 60;

/** Le côté, dans le repère du SVG, d'une grille de `cote` tuiles. */
export function tailleGrille(cote: number): number {
  return cote * COTE_TUILE;
}

/**
 * L'état d'une partie. Une tuile est dessinée telle qu'elle était à l'ouverture (`melange`) ; elle a
 * tourné de `quarts[i]` quarts de tour depuis, **sans jamais revenir en arrière** : le quart de tour
 * qui suit tourne donc encore dans le même sens à l'écran, sans repasser par zéro.
 */
export interface EtatTuiles {
  quarts: readonly number[];
  /** Le motif est refermé : plus rien ne bouge. */
  fini: boolean;
}

export type MotifJoue = Pick<Motif, 'cote' | 'melange'>;

/** Les tuiles à l'ouverture : aucune n'a encore tourné. */
export function etatInitial(motif: MotifJoue): EtatTuiles {
  return { quarts: motif.melange.map(() => 0), fini: false };
}

/** Ce que montre chaque tuile : son masque d'ouverture, après ses quarts de tour. */
export function masquesDe(motif: MotifJoue, etat: EtatTuiles): Masque[] {
  return motif.melange.map((m, i) => pivoter(m, etat.quarts[i]));
}

/** Un toucher sur la tuile `i` : elle tourne d'un quart de tour. Rend l'état tel quel s'il est refusé. */
export function tourner(etat: EtatTuiles, i: number, motif: MotifJoue): EtatTuiles {
  if (etat.fini || !Number.isInteger(i) || i < 0 || i >= motif.melange.length) return etat;
  const quarts = etat.quarts.map((q, k) => (k === i ? q + 1 : q));
  const suivant: EtatTuiles = { quarts, fini: false };
  return { quarts, fini: estResolu(masquesDe(motif, suivant), motif.cote) };
}

/** Le nom lu pour une tuile : « Tourner la tuile », puis sa ligne et sa colonne (des chiffres seuls). */
export function nomTuile(i: number, cote: number): string {
  return `${TEXTES['nom-tuile']} ${Math.floor(i / cote) + 1}, ${(i % cote) + 1}`;
}

export interface MoteurTuiles {
  /** Un toucher sur la tuile `i`. */
  tourner: (i: number) => void;
  /** L'état courant. */
  etat: () => EtatTuiles;
}

/**
 * Le toucher branché sur une partie : l'état avance, `publier` reçoit chaque état neuf, et `surFin`
 * est appelé au moment où le motif se referme — une seule fois.
 */
export function moteurTuiles(
  motif: MotifJoue,
  surFin: () => void,
  publier: (etat: EtatTuiles) => void,
): MoteurTuiles {
  let etat = etatInitial(motif);
  return {
    tourner: (i) => {
      const avant = etat;
      etat = tourner(etat, i, motif);
      if (etat === avant) return;
      publier(etat);
      if (etat.fini && !avant.fini) surFin();
    },
    etat: () => etat,
  };
}
