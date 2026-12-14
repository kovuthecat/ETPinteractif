import { borner, type DefAnimation } from '../types';

/**
 * « Le ciel qui se dégage » — souche posée par P15/S8 (T2) : les phrases et les fonds sont recopiés
 * du doc (`docs/patient/L3-regarder.md`) ; la scène et la vignette sont l'affaire de S9, qui passe
 * le drapeau à vrai. Rien ne s'affiche tant qu'il est faux.
 */
function Vide() {
  return null;
}

/** Agitation du ciel, de 1 (averse) à 0 (ciel clair) : A = 1 − doux(p / 0,9) (planche 3). */
function agitation(p: number): number {
  return 1 - (0.5 - 0.5 * Math.cos(Math.PI * borner(p / 0.9)));
}

const ciel: DefAnimation = {
  id: 'ciel',
  disponible: false,
  // Planche 3 : la pluie qui s'efface, puis les oiseaux.
  fonds: [
    { boucle: 'pluie', niveau: (p) => borner((agitation(p) - 0.2) * 1.6) },
    { boucle: 'oiseaux', niveau: (p) => borner((0.35 - agitation(p)) * 3) },
  ],
  // Phrases validées (G1 du 2026-12-14), recopiées du tableau « ciel ».
  phrases: [
    { cle: 'ciel-1', texte: 'Le ciel est chargé, il pleut. Regardez les nuages bouger.', a: 0 },
    { cle: 'ciel-2', texte: "Les nuages s'éclaircissent, un à un.", a: 0.3 },
    { cle: 'ciel-3', texte: 'Le ciel se dégage.', a: 0.62 },
    { cle: 'ciel-4', texte: 'Le ciel est clair. Les oiseaux sont là.', a: 0.9 },
  ],
  fixe: { bornes: [0.3, 0.62, 0.9], images: [0.15, 0.46, 0.76, 0.96] },
  Vignette: Vide,
  Scene: Vide,
};

export default ciel;
