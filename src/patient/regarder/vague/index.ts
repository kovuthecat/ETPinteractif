import type { DefAnimation } from '../types';
import { FIXE_VAGUE, intensite } from './modele';
import Vague from './Vague';
import Vignette from './Vignette';

/**
 * « La vague » (P15/S8, T3 ; `docs/patient/L3-regarder.md`) : la mer monte, puis redescend ; un
 * bateau suit la houle. La première animation disponible.
 */
const vague: DefAnimation = {
  id: 'vague',
  disponible: true,
  // Planche 3 : les vagues, plus fortes quand la vague est haute.
  fonds: [{ boucle: 'vagues', niveau: (p) => 0.55 + 0.45 * intensite(p) }],
  // Phrases validées (G1 du 2026-12-14), recopiées du tableau « vague ».
  phrases: [
    { cle: 'vague-1', texte: 'La mer se lève. Suivez le bateau des yeux.', a: 0 },
    { cle: 'vague-2', texte: 'La vague est haute. Le bateau monte avec elle.', a: 0.28 },
    { cle: 'vague-3', texte: 'La mer redescend. Le bateau suit la houle.', a: 0.55 },
    { cle: 'vague-4', texte: 'La mer est calme.', a: 0.88 },
  ],
  fixe: FIXE_VAGUE,
  Vignette,
  Scene: Vague,
};

export default vague;
