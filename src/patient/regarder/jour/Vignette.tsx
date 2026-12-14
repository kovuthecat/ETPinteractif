import { useRef } from 'react';
import { useToile } from '../toile';
import { H, P_REPOS, T_REPOS_S, W } from './modele';
import { peindreJour } from './Jour';

/**
 * La vignette du « Lever du jour » à l'écran de choix (planche 1) : fixe, l'état de repos de la
 * maquette (progression 0,55, à 20 s), peinte une fois. Décorative.
 */
export default function Vignette() {
  const ref = useRef<HTMLCanvasElement>(null);
  useToile(ref, W, H, (c) => peindreJour(c, { t: T_REPOS_S, p: P_REPOS }), false);
  return <canvas ref={ref} aria-hidden="true" data-vignette="jour" />;
}
