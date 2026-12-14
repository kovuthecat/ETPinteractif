import type { DefAnimation } from '../types';

/**
 * « Les ronds dans l'eau » — souche posée par P15/S8 (T2) : la phrase (et sa variante fixe) et le
 * fond sont recopiés du doc (`docs/patient/L3-regarder.md`) ; la scène et la vignette sont l'affaire
 * de S11, qui passe le drapeau à vrai. Les notes de carillon passent par `son.note`, appelée par la
 * scène. Rien ne s'affiche tant que le drapeau est faux.
 */
function Vide() {
  return null;
}

const ronds: DefAnimation = {
  id: 'ronds',
  disponible: false,
  // Planche 3 : le ruisseau, constant.
  fonds: [{ boucle: 'ruisseau', niveau: () => 0.8 }],
  // Phrase validée (G1 du 2026-12-14), recopiée du tableau « ronds » ; `ronds-1-fixe` en mouvement réduit.
  phrases: [
    {
      cle: 'ronds-1',
      texte: "Regardez les ronds s'élargir. Touchez l'eau, si vous voulez.",
      a: 0,
      fixe: { cle: 'ronds-1-fixe', texte: "Des ronds sur l'eau, des poissons dessous." },
    },
  ],
  fixe: { bornes: [], images: [0.3] },
  Vignette: Vide,
  Scene: Vide,
};

export default ronds;
