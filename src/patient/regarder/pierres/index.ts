import type { DefAnimation } from '../types';

/**
 * « Les pierres » — souche posée par P15/S8 (T2) : la phrase unique (arbitrage n° 5 b) et sa
 * variante fixe, et le fond, sont recopiés du doc (`docs/patient/L3-regarder.md`) ; la scène et la
 * vignette sont l'affaire de S12, qui passe le drapeau à vrai. Les notes des pierres posées passent
 * par `son.note`, appelée par la scène. Rien ne s'affiche tant que le drapeau est faux.
 */
function Vide() {
  return null;
}

const pierres: DefAnimation = {
  id: 'pierres',
  disponible: false,
  // Planche 3 : fond de vent, constant.
  fonds: [{ boucle: 'vent', niveau: () => 0.7 }],
  // Phrase unique validée (G1 du 2026-12-14) ; `pierres-unique-fixe` en mouvement réduit.
  phrases: [
    {
      cle: 'pierres-unique',
      texte: "Les pierres se posent, l'une sur l'autre. Touchez la pile, si vous voulez.",
      a: 0,
      fixe: { cle: 'pierres-unique-fixe', texte: "Les pierres se posent, l'une sur l'autre." },
    },
  ],
  // Planche 6 : une pierre de plus à chaque septième de la séquence, déjà posée (sept images).
  fixe: {
    bornes: [1, 2, 3, 4, 5, 6].map((i) => i / 7),
    images: [...[1, 2, 3, 4, 5, 6].map((i) => i / 7 - 0.0001), 1],
  },
  Vignette: Vide,
  Scene: Vide,
};

export default pierres;
