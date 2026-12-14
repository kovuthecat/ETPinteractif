import type { DefAnimation } from '../types';
import { FIXE_RONDS } from './modele';
import Ronds from './Ronds';
import Vignette from './Vignette';

/**
 * « Les ronds dans l'eau » (P15/S11 ; `docs/patient/L3-regarder.md`) : des ronds naissent seuls à la
 * surface, des poissons passent et s'écartent, une libellule, des nénuphars, une feuille qui dérive ;
 * un rond naît aussi là où l'on pose le doigt (jamais nécessaire). Chaque rond sonne une note de
 * carillon, par la poignée `son.note` de la scène. Pour la retirer seule, remettre le drapeau à faux.
 */
const ronds: DefAnimation = {
  id: 'ronds',
  disponible: true,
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
  fixe: FIXE_RONDS,
  Vignette,
  Scene: Ronds,
};

export default ronds;
