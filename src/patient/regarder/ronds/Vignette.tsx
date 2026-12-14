import { useRef } from 'react';
import { useToile } from '../toile';
import { H, W, creerEtat } from './modele';
import { peindreRonds } from './Ronds';

/**
 * La vignette de « Les ronds dans l'eau » à l'écran de choix (planche 1) : fixe, l'état de repos de
 * la maquette (progression 0,30, à 3,2 s : trois ronds posés sur l'eau, les poissons dessous),
 * peinte une fois. Décorative.
 */
export default function Vignette() {
  const ref = useRef<HTMLCanvasElement>(null);
  useToile(ref, W, H, (c) => peindreRonds(c, creerEtat(1, true)), false);
  return <canvas ref={ref} aria-hidden="true" data-vignette="ronds" />;
}
