import type { DefAnimation } from '../types';

/**
 * « La vague » (P15/S8 ; `docs/patient/L3-regarder.md`). Souche posée par T2 : la scène et la
 * vignette arrivent en T3, qui passe le drapeau à vrai.
 */
function Vide() {
  return null;
}

/** Hauteur de la vague (0 à 1) selon la progression : la mer monte, puis redescend (maquette). */
function intensite(p: number): number {
  return Math.exp(-(((p - 0.42) / 0.24) ** 2));
}

const vague: DefAnimation = {
  id: 'vague',
  disponible: false,
  // Planche 3 : les vagues, plus fortes quand la vague est haute.
  fonds: [{ boucle: 'vagues', niveau: (p) => 0.55 + 0.45 * intensite(p) }],
  // Phrases validées (G1 du 2026-12-14), recopiées du tableau « vague ».
  phrases: [
    { cle: 'vague-1', texte: 'La mer se lève. Suivez le bateau des yeux.', a: 0 },
    { cle: 'vague-2', texte: 'La vague est haute. Le bateau monte avec elle.', a: 0.28 },
    { cle: 'vague-3', texte: 'La mer redescend. Le bateau suit la houle.', a: 0.55 },
    { cle: 'vague-4', texte: 'La mer est calme.', a: 0.88 },
  ],
  fixe: { bornes: [0.28, 0.55, 0.88], images: [0.14, 0.42, 0.72, 0.95] },
  Vignette: Vide,
  Scene: Vide,
};

export default vague;
