import { TEXTES } from '../textes';
import type { DefJeu } from '../types';
import Emboiter, { VignetteEmboiter } from './Emboiter';

/**
 * « Emboîter » (P13/S9 ; Forme arrêtée, planche 5-B : 6 × 6, cases de 44 px, un bac de trois pièces
 * dessous ; glisser la pièce du bac à la grille, ou la toucher puis toucher la case ; le jeu propose
 * toujours au moins une pièce qui rentre — `regles.ts`). Mots : `TEXTES['nom-surface-emboiter']`,
 * `TEXTES['nom-bac']`. Le jeu n'a pas de fin : il n'appelle jamais `surFin()`. Retirer le jeu de
 * l'écran de choix : remettre `disponible` à faux.
 */
const emboiter: DefJeu = {
  id: 'emboiter',
  nom: TEXTES['nom-emboiter'],
  ligne: TEXTES['ligne-emboiter'],
  disponible: true,
  Vignette: VignetteEmboiter,
  Partie: Emboiter,
};

export default emboiter;
