import type { ComponentType } from 'react';

/**
 * Le contrat d'un mini-jeu de « Jouer » (P13/S6 ; `docs/patient/L3-jouer.md`, « Forme arrêtée »).
 *
 * Un jeu vit dans son dossier (`miroir/`, `relier/`, `tuiles/`, `emboiter/`) et s'annonce par son
 * `index.ts`, qui exporte par défaut une `DefJeu`. `jeux.ts` les importe tous les quatre : un jeu
 * se branche, ou se retire, par son seul drapeau `disponible` — sans toucher un fichier commun.
 *
 * Ce que le cadre garantit à une `Partie` :
 *  - elle est montée neuve à chaque partie (nouvelle `key`) : « Une autre grille » repart de zéro,
 *    et rien ne survit à la sortie de l'outil (aucun état de module, aucun stockage) ;
 *  - elle tient dans `LARGEUR_JOUABLE` × `HAUTEUR_JOUABLE` (360 × 640, mesuré par la maquette) :
 *    au-delà, la page défilerait sous le doigt ; le cadre ajoute « Une autre grille » (44 px, plus
 *    12 px d'écart) sous elle quand elle signale sa fin — un jeu qui finit garde cette place ;
 *  - « Retour » et « J'ai terminé » sont ceux du cadre de l'outil : un jeu n'a aucun bouton de sortie ;
 *  - le repère des trois minutes est posé par le cadre, hors du flux : il ne décale pas le jeu.
 *
 * Ce qu'une `Partie` s'interdit : lire ou écrire un stockage, importer quoi que ce soit de
 * `src/features/`, connaître l'envie ou les points, écrire un mot hors de `textes.ts`, un son, un
 * score, un chrono, une défaite.
 */
export interface PartieProps {
  /** Tirage dans [0, 1[ : `Math.random` en production, une suite fixe en test. */
  hasard: () => number;
  /** « Réduire les animations » demandé : rien ne bouge en douceur, tout change d'un coup. */
  mouvementReduit: boolean;
  /** La grille est finie (Relier, Tuiles). Un jeu sans fin (Dessin en miroir, Emboîter) ne l'appelle jamais. */
  surFin: () => void;
}

export interface DefJeu {
  /** Identifiant stable, nom du dossier du jeu. */
  id: 'miroir' | 'relier' | 'tuiles' | 'emboiter';
  /** Nom à l'écran de choix (`textes.ts`, `nom-…`). */
  nom: string;
  /** La ligne qui dit le geste, sous le nom (`textes.ts`, `ligne-…`). */
  ligne: string;
  /** Faux : le jeu n'est pas proposé à l'écran de choix (souche, ou jeu retiré). */
  disponible: boolean;
  /** Aperçu de l'écran de choix (56 px), décoratif : le nom est écrit à côté. */
  Vignette: ComponentType;
  Partie: ComponentType<PartieProps>;
}

/** Largeur jouable à 360 px de large (px CSS). */
export const LARGEUR_JOUABLE = 328;
/** Hauteur jouable sans que la page défile, à 360 × 640 (px CSS). */
export const HAUTEUR_JOUABLE = 371;
