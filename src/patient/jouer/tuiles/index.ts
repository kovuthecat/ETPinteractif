import { TEXTES } from '../textes';
import type { DefJeu } from '../types';

/**
 * « Tuiles à pivoter » — souche posée par P13/S6, à remplir par P13/S8 **dans ce dossier seul**
 * (Forme arrêtée, planche 4 : 5 × 5, tuiles de 60 px ; des lignes qui se rejoignent en boucles
 * fermées ; rien avant la fin ; un motif neuf à chaque partie, toujours faisable). Mots :
 * `TEXTES['nom-surface-tuiles']`, `TEXTES['nom-tuile']`. Le jeu a une fin : il appelle `surFin()`
 * quand le motif se referme. Tant que `disponible` est faux, l'écran de choix ne le propose pas.
 */
const tuiles: DefJeu = {
  id: 'tuiles',
  nom: TEXTES['nom-tuiles'],
  ligne: TEXTES['ligne-tuiles'],
  disponible: false,
  Vignette: () => null,
  Partie: () => null,
};

export default tuiles;
