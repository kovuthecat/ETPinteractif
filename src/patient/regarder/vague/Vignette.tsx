import { useRef } from 'react';
import { useToile } from '../toile';
import { H, P_REPOS, T_REPOS_S, W } from './modele';
import { peindreVague } from './Vague';

/**
 * La vignette de « La vague » à l'écran de choix (planche 1) : fixe, l'état de repos de la maquette
 * (progression 0,30, à 12 s), peinte une fois. Décorative.
 */
export default function Vignette() {
  const ref = useRef<HTMLCanvasElement>(null);
  useToile(ref, W, H, (c) => peindreVague(c, { t: T_REPOS_S, p: P_REPOS, dureeS: 180, graine: 0, actif: false }), false);
  return <canvas ref={ref} aria-hidden="true" data-vignette="vague" />;
}
