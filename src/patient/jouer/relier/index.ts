import { TEXTES } from '../textes';
import type { DefJeu } from '../types';

/**
 * « Relier d'un trait » — souche posée par P13/S6, à remplir par P13/S7 **dans ce dossier seul**
 * (Forme arrêtée, planche 3 : 6 × 6, cases de 50 px ; une grille neuve à chaque partie, toujours
 * faisable ; on revient en arrière en repassant sur son trait). Mots : `TEXTES['nom-surface-relier']`.
 * Le jeu a une fin : il appelle `surFin()` quand toutes les cases ouvertes sont reliées.
 * Tant que `disponible` est faux, l'écran de choix ne le propose pas.
 */
const relier: DefJeu = {
  id: 'relier',
  nom: TEXTES['nom-relier'],
  ligne: TEXTES['ligne-relier'],
  disponible: false,
  Vignette: () => null,
  Partie: () => null,
};

export default relier;
