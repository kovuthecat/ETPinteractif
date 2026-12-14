import { useRef } from 'react';
import { useToile } from '../toile';
import { H, P_REPOS, T_REPOS_S, W } from './modele';
import { peindrePierres } from './Pierres';

/**
 * La vignette de « Les pierres » à l'écran de choix (planche 1) : fixe, l'état de repos de la
 * maquette (progression 0,62, à 30 s : cinq pierres posées), peinte une fois. Décorative.
 */
export default function Vignette() {
  const ref = useRef<HTMLCanvasElement>(null);
  useToile(ref, W, H, (c) => peindrePierres(c, { t: T_REPOS_S, p: P_REPOS, dureeS: 180, actif: false, touchers: [] }), false);
  return <canvas ref={ref} aria-hidden="true" data-vignette="pierres" />;
}
