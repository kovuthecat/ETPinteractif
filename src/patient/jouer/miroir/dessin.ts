import { distance, type Point, type RappelsGeste, type Vue } from '../geste';

/**
 * L'état du dessin de « Dessin en miroir » (P13/S6, T3), en fonctions pures. Il vit le temps du jeu
 * (état du composant) : quitter efface, rien n'est gardé (Forme arrêtée, planche 2 : « il disparaît,
 * sans un mot »). Pas de but, pas de fin.
 */

/** Le repère de la surface carrée (SVG). */
export const VUE_MIROIR: Vue = { x: 0, y: 0, largeur: 300, hauteur: 300 };
export const CENTRE_MIROIR: Point = { x: 150, y: 150 };

/** Trois pastilles : le bleu, le vert et l'ocre de l'app (planche 2). */
export const TEINTES = ['bleu', 'vert', 'ocre'] as const;
export type Teinte = (typeof TEINTES)[number];

/**
 * Un point n'est ajouté que s'il s'éloigne assez du précédent (repère de 300) : le tracé reste
 * léger sans que l'œil voie la différence (le trait fait 6 d'épaisseur).
 */
export const PAS_MIN = 2.5;
/** Plafond de points par trait : au-delà, le trait continue dans un nouveau, sans coupure visible. */
export const POINTS_MAX_PAR_TRAIT = 200;

export interface Trait {
  teinte: Teinte;
  points: Point[];
}

export interface EtatDessin {
  traits: Trait[];
  /** La teinte des traits suivants. */
  teinte: Teinte;
  /** Un doigt est posé. */
  enCours: boolean;
}

export const DESSIN_VIDE: EtatDessin = { traits: [], teinte: 'bleu', enCours: false };

export type ActionDessin =
  | { type: 'poser'; point: Point }
  | { type: 'tracer'; point: Point }
  | { type: 'lever' }
  | { type: 'effacer' }
  | { type: 'teinte'; teinte: Teinte };

/** Un point ramené dans la surface (le doigt capturé peut en sortir). */
function borner(p: Point): Point {
  const x = Math.min(VUE_MIROIR.x + VUE_MIROIR.largeur, Math.max(VUE_MIROIR.x, p.x));
  const y = Math.min(VUE_MIROIR.y + VUE_MIROIR.hauteur, Math.max(VUE_MIROIR.y, p.y));
  return { x, y };
}

export function reduireDessin(etat: EtatDessin, action: ActionDessin): EtatDessin {
  switch (action.type) {
    case 'poser':
      return { ...etat, enCours: true, traits: [...etat.traits, { teinte: etat.teinte, points: [borner(action.point)] }] };
    case 'tracer': {
      const dernier = etat.traits[etat.traits.length - 1];
      if (!etat.enCours || !dernier) return etat;
      const point = borner(action.point);
      const precedent = dernier.points[dernier.points.length - 1];
      if (distance(precedent, point) < PAS_MIN) return etat;
      if (dernier.points.length >= POINTS_MAX_PAR_TRAIT) {
        // Le trait plein reste tel quel (il ne se redessine plus) ; la suite part de son dernier point.
        return { ...etat, traits: [...etat.traits, { teinte: dernier.teinte, points: [precedent, point] }] };
      }
      const prolonge: Trait = { ...dernier, points: [...dernier.points, point] };
      return { ...etat, traits: [...etat.traits.slice(0, -1), prolonge] };
    }
    case 'lever':
      return etat.enCours ? { ...etat, enCours: false } : etat;
    case 'effacer':
      return { ...etat, traits: [], enCours: false };
    case 'teinte':
      return etat.teinte === action.teinte ? etat : { ...etat, teinte: action.teinte };
  }
}

/** Le geste branché sur le dessin : poser, glisser, lever. Utilisé tel quel par le composant. */
export function rappelsDessin(envoyer: (action: ActionDessin) => void): RappelsGeste {
  return {
    debut: (point) => envoyer({ type: 'poser', point }),
    deplacement: (point) => envoyer({ type: 'tracer', point }),
    fin: () => envoyer({ type: 'lever' }),
  };
}
