import { TEXTES } from '../textes';
import type { DefJeu } from '../types';
import Tuiles, { VignetteTuiles } from './Tuiles';

/**
 * « Tuiles à pivoter » (P13/S8 ; Forme arrêtée, planche 4-B : 5 × 5, tuiles de 60 px ; des lignes qui
 * se rejoignent ; rien avant la fin ; un motif neuf à chaque partie, toujours faisable — `motif.ts`).
 * Le jeu a une fin : il appelle `surFin()` quand le motif se referme. Retirer le jeu de l'écran de
 * choix : remettre `disponible` à faux.
 */
const tuiles: DefJeu = {
  id: 'tuiles',
  nom: TEXTES['nom-tuiles'],
  ligne: TEXTES['ligne-tuiles'],
  disponible: true,
  Vignette: VignetteTuiles,
  Partie: Tuiles,
};

export default tuiles;
