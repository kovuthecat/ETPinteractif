import { TEXTES } from '../textes';
import type { DefJeu } from '../types';
import Relier, { VignetteRelier } from './Relier';

/**
 * « Relier d'un trait » (P13/S7 ; Forme arrêtée, planche 3-B : 6 × 6, cases de 50 px ; une grille
 * neuve à chaque partie, toujours faisable — `grille.ts` ; on revient en arrière en repassant sur son
 * trait). Le jeu a une fin : il appelle `surFin()` quand toutes les cases ouvertes sont reliées.
 * Retirer le jeu de l'écran de choix : remettre `disponible` à faux.
 */
const relier: DefJeu = {
  id: 'relier',
  nom: TEXTES['nom-relier'],
  ligne: TEXTES['ligne-relier'],
  disponible: true,
  Vignette: VignetteRelier,
  Partie: Relier,
};

export default relier;
