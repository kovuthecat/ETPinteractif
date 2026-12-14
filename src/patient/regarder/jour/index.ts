import { borner, type DefAnimation } from '../types';

/**
 * « Le lever du jour » — souche posée par P15/S8 (T2) : les phrases et le fond sont recopiés du doc
 * (`docs/patient/L3-regarder.md`) ; la scène et la vignette sont l'affaire de S10, qui passe le
 * drapeau à vrai. La nappe douce (niveau 0,25 + 0,75 × p, planche 3) passe par `son.nappe`, appelée
 * par la scène. Rien ne s'affiche tant que le drapeau est faux.
 */
function Vide() {
  return null;
}

const jour: DefAnimation = {
  id: 'jour',
  disponible: false,
  // Planche 3 : les oiseaux arrivent avec le jour.
  fonds: [{ boucle: 'oiseaux', niveau: (p) => 0.9 * borner((p - 0.35) * 2.2) }],
  // Phrases validées (G1 du 2026-12-14), recopiées du tableau « jour ».
  phrases: [
    { cle: 'jour-1', texte: 'Rien à faire. Regardez seulement.', a: 0 },
    { cle: 'jour-2', texte: 'La lumière monte, doucement.', a: 0.35 },
    { cle: 'jour-3', texte: 'Il fait jour.', a: 0.85 },
  ],
  fixe: { bornes: [0.35, 0.85], images: [0.17, 0.6, 0.94] },
  Vignette: Vide,
  Scene: Vide,
};

export default jour;
