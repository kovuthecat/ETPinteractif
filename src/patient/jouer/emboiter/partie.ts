import { caseSous, distance, type Point, type RappelsGeste, type Vue } from '../geste';
import {
  COTE_EMBOITER,
  TAILLE_BAC,
  grilleVide,
  jouerCoup,
  peutPoser,
  tirerBac,
  type Forme,
  type Grille,
  type Piece,
  type Place,
} from './regles';

/**
 * Une partie d'« Emboîter » (P13/S9, T2), en fonctions pures, plus le petit moteur qui branche le geste
 * commun (`geste.ts`) et le clavier sur elles. Le composant ne fait que dessiner l'état ; les tests
 * jouent la même partie, par les mêmes gestionnaires de pointeur.
 *
 * Deux chemins pour poser une pièce (Forme arrêtée, planche 5 ; fiche S9, T2) :
 *  - **glisser** : le doigt posé sur une pièce du bac la soulève ; elle flotte `DECALAGE` px au-dessus
 *    du doigt, qui ne la cache pas ; l'endroit où elle tomberait est surligné ; lâchée sur une place
 *    libre, elle s'y pose, lâchée ailleurs, elle revient au bac, sans rien perdre ni rien signaler ;
 *  - **toucher la pièce, puis la case** (sans glisser : accessibilité, clavier) : la pièce touchée est
 *    entourée ; la case touchée ensuite la reçoit, si elle y a sa place.
 *
 * Le jeu n'a pas de fin : il n'appelle jamais `surFin()`.
 */

/** Côté d'une case de la grille dans le repère du SVG (planche 5-B : cases de 44 px). */
export const CASE = 44;
/** Coin haut-gauche de la grille (6 × 44 = 264 px, centrée dans 328). */
export const GRILLE_X = 32;
export const GRILLE_Y = 0;
export const TAILLE_GRILLE = COTE_EMBOITER * CASE;

/** Le bac, sous la grille : trois emplacements de 96 × 84, 4 px d'écart. */
export const BAC_Y = 278;
export const EMPLACEMENT_LARGEUR = 96;
export const EMPLACEMENT_HAUTEUR = 84;
export function emplacementX(k: number): number {
  return 16 + k * (EMPLACEMENT_LARGEUR + 4);
}
/** Côté d'une case d'une pièce posée dans le bac (la pièce y est montrée réduite). */
export const CASE_BAC = 20;

/** Le repère du SVG du jeu : 328 × 362, dans la hauteur jouable (371 px à 360 × 640). */
export const VUE_EMBOITER: Vue = { x: 0, y: 0, largeur: 328, hauteur: BAC_Y + EMPLACEMENT_HAUTEUR };

/** La pièce soulevée flotte au-dessus du doigt, de cette hauteur (planche 5 : 60 px). */
export const DECALAGE = 60;
/** En deçà de ce déplacement, le doigt n'a pas glissé : c'est un toucher. */
export const SEUIL_GLISSE = 8;

export interface Prise {
  /** L'emplacement du bac d'où vient la pièce. */
  k: number;
  depart: Point;
  /** Le doigt, maintenant. */
  point: Point;
  /** Le doigt a bougé : la pièce est soulevée (sinon, c'est peut-être un toucher). */
  glisse: boolean;
}

export interface EtatEmboiter {
  grille: Grille;
  /** Toujours trois pièces : une pièce posée est aussitôt remplacée. */
  bac: Piece[];
  /** La pièce touchée (toucher la pièce, puis la case), ou `null`. */
  choisie: number | null;
  /** La pièce sous le doigt, ou `null`. */
  prise: Prise | null;
  /** Le doigt posé sur une case de la grille, en attente du lever (un toucher), ou `null`. */
  touche: { i: number; depart: Point } | null;
  /** Les cases effacées au dernier coup, avec leur teinte : elles s'effacent doucement à l'écran. */
  effacees: { i: number; teinte: number }[];
  /** Nombre de coups joués (rejoue l'effacement à chaque coup ; jamais affiché). */
  coups: number;
}

export type ActionEmboiter =
  | { type: 'poser-doigt'; point: Point }
  | { type: 'glisser'; point: Point }
  | { type: 'lever' }
  | { type: 'choisir'; k: number }
  | { type: 'toucher-case'; i: number };

/** Une partie neuve : grille vide, bac tiré. */
export function etatInitial(hasard: () => number): EtatEmboiter {
  const grille = grilleVide();
  return { grille, bac: tirerBac(grille, COTE_EMBOITER, hasard), choisie: null, prise: null, touche: null, effacees: [], coups: 0 };
}

/** L'emplacement du bac sous un point, ou `null`. */
export function emplacementSous(p: Point): number | null {
  if (p.y < BAC_Y || p.y >= BAC_Y + EMPLACEMENT_HAUTEUR) return null;
  for (let k = 0; k < TAILLE_BAC; k++) {
    const x = emplacementX(k);
    if (p.x >= x && p.x < x + EMPLACEMENT_LARGEUR) return k;
  }
  return null;
}

/** La case de la grille sous un point, ou `null`. */
export function caseSousPoint(p: Point): number | null {
  const c = caseSous(p, { colonnes: COTE_EMBOITER, lignes: COTE_EMBOITER, cote: CASE, origine: { x: GRILLE_X, y: GRILLE_Y } });
  return c === null ? null : c.ligne * COTE_EMBOITER + c.colonne;
}

/** Le coin haut-gauche de la pièce qui flotte au-dessus du doigt (centrée sur lui, `DECALAGE` px plus haut). */
export function coinFlottant(point: Point, f: Forme): Point {
  return { x: point.x - (f.largeur * CASE) / 2, y: point.y - DECALAGE - f.hauteur * CASE };
}

/** Où tomberait la pièce soulevée : la place la plus proche sous elle, si elle y rentre ; sinon `null`. */
export function placeVisee(etat: EtatEmboiter): Place | null {
  const { prise } = etat;
  if (prise === null || !prise.glisse) return null;
  const f = etat.bac[prise.k].forme;
  const coin = coinFlottant(prise.point, f);
  const place = { ligne: Math.round((coin.y - GRILLE_Y) / CASE), colonne: Math.round((coin.x - GRILLE_X) / CASE) };
  return peutPoser(etat.grille, COTE_EMBOITER, f, place) ? place : null;
}

/**
 * Où poser la forme pour qu'elle couvre la case `i` touchée : sa première case sur `i` d'abord (son
 * coin, le plus souvent), puis chacune des suivantes ; la première place libre, sinon `null`.
 */
export function placeAutour(grille: Grille, f: Forme, i: number): Place | null {
  const ligne = Math.floor(i / COTE_EMBOITER);
  const colonne = i % COTE_EMBOITER;
  for (const [c, l] of f.cases) {
    const place = { ligne: ligne - l, colonne: colonne - c };
    if (peutPoser(grille, COTE_EMBOITER, f, place)) return place;
  }
  return null;
}

/** Un coup joué : la pièce `k` posée en `place` (refusé : l'état tel quel). */
function jouer(etat: EtatEmboiter, k: number, place: Place, hasard: () => number): EtatEmboiter {
  const coup = jouerCoup(etat.grille, COTE_EMBOITER, etat.bac, k, place, hasard);
  if (coup === null) return etat;
  return {
    grille: coup.grille,
    bac: coup.bac,
    choisie: null,
    prise: null,
    touche: null,
    effacees: coup.effacement.cases,
    coups: etat.coups + 1,
  };
}

export function reduireEmboiter(etat: EtatEmboiter, action: ActionEmboiter, hasard: () => number): EtatEmboiter {
  switch (action.type) {
    case 'poser-doigt': {
      const k = emplacementSous(action.point);
      if (k !== null) return { ...etat, prise: { k, depart: action.point, point: action.point, glisse: false }, touche: null };
      const i = caseSousPoint(action.point);
      return { ...etat, prise: null, touche: i === null ? null : { i, depart: action.point } };
    }
    case 'glisser': {
      const { prise, touche } = etat;
      if (prise !== null) {
        const glisse = prise.glisse || distance(action.point, prise.depart) > SEUIL_GLISSE;
        // Soulever une pièce laisse celle qu'on avait touchée.
        return { ...etat, prise: { ...prise, point: action.point, glisse }, choisie: glisse ? null : etat.choisie };
      }
      // Le doigt a bougé sur la grille : ce n'est plus un toucher.
      if (touche !== null && distance(action.point, touche.depart) > SEUIL_GLISSE) return { ...etat, touche: null };
      return etat;
    }
    case 'lever': {
      const { prise, touche } = etat;
      if (prise !== null) {
        if (!prise.glisse) return reduireEmboiter({ ...etat, prise: null }, { type: 'choisir', k: prise.k }, hasard);
        const place = placeVisee(etat);
        // Lâchée hors d'une place libre : la pièce revient au bac, rien d'autre ne change.
        return place === null ? { ...etat, prise: null } : jouer(etat, prise.k, place, hasard);
      }
      if (touche !== null) return reduireEmboiter({ ...etat, touche: null }, { type: 'toucher-case', i: touche.i }, hasard);
      return etat;
    }
    case 'choisir': {
      if (!Number.isInteger(action.k) || action.k < 0 || action.k >= etat.bac.length) return etat;
      return { ...etat, choisie: etat.choisie === action.k ? null : action.k };
    }
    case 'toucher-case': {
      const { choisie } = etat;
      if (choisie === null) return etat;
      const place = placeAutour(etat.grille, etat.bac[choisie].forme, action.i);
      // Aucune place pour elle ici : rien ne se passe, la pièce reste choisie.
      return place === null ? etat : jouer(etat, choisie, place, hasard);
    }
  }
}

export interface MoteurEmboiter {
  /** À donner au geste commun (`useGeste`, `gestionnairesGeste`). */
  rappels: RappelsGeste;
  /** Toucher une pièce du bac, sans glisser (clavier, lecteur d'écran). */
  choisir: (k: number) => void;
  /** Toucher une case de la grille, sans glisser. */
  toucherCase: (i: number) => void;
  /** L'état courant. */
  etat: () => EtatEmboiter;
}

/** Le geste et le clavier branchés sur une partie : l'état avance, `publier` reçoit chaque état neuf. */
export function moteurEmboiter(
  depart: EtatEmboiter,
  hasard: () => number,
  publier: (etat: EtatEmboiter) => void,
): MoteurEmboiter {
  let etat = depart;
  const envoyer = (action: ActionEmboiter) => {
    const avant = etat;
    etat = reduireEmboiter(etat, action, hasard);
    if (etat !== avant) publier(etat);
  };
  return {
    rappels: {
      debut: (point) => envoyer({ type: 'poser-doigt', point }),
      deplacement: (point) => envoyer({ type: 'glisser', point }),
      fin: () => envoyer({ type: 'lever' }),
    },
    choisir: (k) => envoyer({ type: 'choisir', k }),
    toucherCase: (i) => envoyer({ type: 'toucher-case', i }),
    etat: () => etat,
  };
}
