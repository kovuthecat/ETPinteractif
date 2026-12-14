import { borner, type DefAnimation } from '../types';
import Ciel from './Ciel';
import { FIXE_CIEL, agitation } from './modele';
import Vignette from './Vignette';

/**
 * « Le ciel qui se dégage » (P15/S9 ; `docs/patient/L3-regarder.md`) : une averse sur la prairie,
 * les nuages qui s'éclaircissent et se défont, l'arc-en-ciel, les oiseaux qui reviennent. Souche
 * posée par S8 (phrases et fonds recopiés du doc) ; scène et vignette posées par S9.
 */
const ciel: DefAnimation = {
  id: 'ciel',
  disponible: true,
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
  fixe: FIXE_CIEL,
  Vignette,
  Scene: Ciel,
};

export default ciel;
