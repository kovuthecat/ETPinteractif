import { TEXTES } from '../textes';
import type { DefJeu } from '../types';

/**
 * « Emboîter » — souche posée par P13/S6, à remplir par P13/S9 **dans ce dossier seul** (Forme
 * arrêtée, planche 5 : 6 × 6, cases de 44 px, un bac de trois pièces dessous ; glisser la pièce du
 * bac à la grille ; le jeu propose toujours au moins une pièce qui rentre). Mots :
 * `TEXTES['nom-surface-emboiter']`, `TEXTES['nom-bac']`. Le jeu n'a pas de fin : il n'appelle
 * jamais `surFin()`. Tant que `disponible` est faux, l'écran de choix ne le propose pas.
 */
const emboiter: DefJeu = {
  id: 'emboiter',
  nom: TEXTES['nom-emboiter'],
  ligne: TEXTES['ligne-emboiter'],
  disponible: false,
  Vignette: () => null,
  Partie: () => null,
};

export default emboiter;
