import type { DefAnimation } from '../types';
import { FIXE_PIERRES } from './modele';
import Pierres from './Pierres';
import Vignette from './Vignette';

/**
 * « Les pierres » (P15/S12 ; `docs/patient/L3-regarder.md`) : des pierres se posent l'une sur
 * l'autre, seules, au fil de la séquence ; la pile penche sous le vent et se balance après chaque
 * pose ou chaque toucher, sans jamais tomber. Les notes des pierres posées passent par `son.note`,
 * appelée par la scène. La phrase unique (arbitrage n° 5 b) et sa variante fixe sont recopiées du
 * doc, telles que S8 les a posées.
 */
const pierres: DefAnimation = {
  id: 'pierres',
  disponible: true,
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
  fixe: FIXE_PIERRES,
  Vignette,
  Scene: Pierres,
};

export default pierres;
