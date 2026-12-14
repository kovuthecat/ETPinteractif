import { TEXTES } from '../textes';
import type { DefJeu } from '../types';

/**
 * « Dessin en miroir » — souche posée avec le cadre (P13/S6, T2), remplie par T3 dans ce dossier.
 * Le jeu n'a pas de fin : il n'appelle jamais `surFin()`.
 */
const miroir: DefJeu = {
  id: 'miroir',
  nom: TEXTES['nom-miroir'],
  ligne: TEXTES['ligne-miroir'],
  disponible: false,
  Vignette: () => null,
  Partie: () => null,
};

export default miroir;
