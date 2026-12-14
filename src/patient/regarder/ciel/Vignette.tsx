import { useRef } from 'react';
import { useToile } from '../toile';
import { H, P_REPOS, T_REPOS_S, W } from './modele';
import { peindreCiel } from './Ciel';

/**
 * La vignette du « Ciel qui se dégage » à l'écran de choix (planche 1) : fixe, l'état de repos de
 * la maquette (progression 0,35, à 14 s), peinte une fois. Décorative.
 */
export default function Vignette() {
  const ref = useRef<HTMLCanvasElement>(null);
  useToile(ref, W, H, (c) => peindreCiel(c, { t: T_REPOS_S, p: P_REPOS, dureeS: 180, actif: false }), false);
  return <canvas ref={ref} aria-hidden="true" data-vignette="ciel" />;
}
