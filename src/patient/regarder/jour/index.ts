import type { DefAnimation } from '../types';
import Jour from './Jour';
import { FIXE_JOUR, niveauOiseaux } from './modele';
import Vignette from './Vignette';

/**
 * « Le lever du jour » (P15/S10 ; `docs/patient/L3-regarder.md`) : la nuit, les étoiles et les
 * lucioles, puis la lumière qui monte jusqu'au jour. Souche posée par S8 (phrases et fond recopiés du
 * doc) ; S10 y branche la scène et la vignette, et passe le drapeau à vrai. La nappe douce (niveau
 * 0,25 + 0,75 × p, planche 3) passe par `son.nappe`, appelée par la scène.
 */
const jour: DefAnimation = {
  id: 'jour',
  disponible: true,
  // Planche 3 : les oiseaux arrivent avec le jour.
  fonds: [{ boucle: 'oiseaux', niveau: niveauOiseaux }],
  // Phrases validées (G1 du 2026-12-14), recopiées du tableau « jour ».
  phrases: [
    { cle: 'jour-1', texte: 'Rien à faire. Regardez seulement.', a: 0 },
    { cle: 'jour-2', texte: 'La lumière monte, doucement.', a: 0.35 },
    { cle: 'jour-3', texte: 'Il fait jour.', a: 0.85 },
  ],
  fixe: FIXE_JOUR,
  Vignette,
  Scene: Jour,
};

export default jour;
