import { TEXTES } from '../textes';
import type { DefJeu } from '../types';
import Miroir, { VignetteMiroir } from './Miroir';

/**
 * « Dessin en miroir » (P13/S6, T3 ; Forme arrêtée, planche 2-B). Le jeu n'a pas de fin : il
 * ne signale jamais de fin de partie, et le dessin part avec lui quand on le quitte.
 */
const miroir: DefJeu = {
  id: 'miroir',
  nom: TEXTES['nom-miroir'],
  ligne: TEXTES['ligne-miroir'],
  disponible: true,
  Vignette: VignetteMiroir,
  Partie: Miroir,
};

export default miroir;
