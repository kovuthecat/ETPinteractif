import { useRef, useState, type PointerEvent } from 'react';
import { pointDansToile, useToile } from '../toile';
import type { SceneProps } from '../types';
import {
  DUREE_NOTE_S,
  FORCE_NOTE,
  H,
  ROBES,
  W,
  avancer,
  creerEtat,
  graineDe,
  imageRonds,
  prendreNotes,
  toucher,
  type EtatRonds,
} from './modele';

const PI = Math.PI;

/**
 * Peint l'état du simulateur dans le repère de la scène (`W` × `H`). Le dessin est celui de la
 * maquette (`regarder.html`, l. 934-1008), trait pour trait ; les nombres viennent de `modele.ts`.
 */
export function peindreRonds(c: CanvasRenderingContext2D, etat: EtatRonds): void {
  const im = imageRonds(etat);

  const eau = c.createLinearGradient(0, 0, 0, H);
  eau.addColorStop(0, '#5d9bb8');
  eau.addColorStop(1, '#2c5f80');
  c.fillStyle = eau;
  c.fillRect(0, 0, W, H);

  // Reflets de lumière qui se déplacent lentement.
  c.fillStyle = 'rgba(255,255,255,0.06)';
  for (const r of im.reflets) {
    c.beginPath();
    c.ellipse(r.x, r.y, 90, 22, 0.2, 0, 2 * PI);
    c.fill();
  }

  // Poissons sous la surface : ils passent, et s'écartent quand l'eau est touchée près d'eux.
  for (const f of im.poissons) {
    const q = f.queue;
    c.save();
    c.translate(f.x, f.y);
    c.scale(f.dir * f.echelle, f.echelle);
    c.fillStyle = ROBES[f.robe];
    c.beginPath();
    c.ellipse(0, 0, 20, 7, 0, 0, 2 * PI);
    c.fill();
    c.beginPath();
    c.moveTo(-16, 0);
    c.lineTo(-33, -8 + q * 5);
    c.lineTo(-29, q * 5);
    c.lineTo(-33, 8 + q * 5);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(2, -5);
    c.lineTo(-6, -12);
    c.lineTo(-8, -5);
    c.closePath();
    c.fill();
    if (f.robe === 1) {
      c.fillStyle = 'rgba(232,120,60,0.8)';
      c.beginPath();
      c.ellipse(3, -1, 7, 4, 0, 0, 2 * PI);
      c.fill();
    }
    c.restore();
  }

  // Nénuphars qui tanguent, dont un en fleur.
  for (const n of im.nenuphars) {
    c.fillStyle = '#4f8f5a';
    c.beginPath();
    c.moveTo(n.x, n.y);
    c.ellipse(n.x, n.y, n.r, n.r * 0.5, 0, 0.35, 2 * PI - 0.1);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.14)';
    c.beginPath();
    c.ellipse(n.x - n.r * 0.2, n.y - n.r * 0.12, n.r * 0.5, n.r * 0.2, 0, 0, 2 * PI);
    c.fill();
    if (n.fleur) {
      c.fillStyle = '#f3b6c6';
      for (let k = 0; k < 6; k++) {
        c.beginPath();
        c.ellipse(n.x - 4 + Math.cos((k * PI) / 3) * 6, n.y - 4 + Math.sin((k * PI) / 3) * 3, 5, 2.6, (k * PI) / 3, 0, 2 * PI);
        c.fill();
      }
      c.fillStyle = '#f2c94c';
      c.beginPath();
      c.arc(n.x - 4, n.y - 4, 2.6, 0, 2 * PI);
      c.fill();
    }
  }

  // Une feuille dérive d'un bord à l'autre.
  c.save();
  c.translate(im.feuille.x, im.feuille.y);
  c.rotate(im.feuille.angle);
  c.fillStyle = '#c9962e';
  c.beginPath();
  c.ellipse(0, 0, 11, 4.5, 0, 0, 2 * PI);
  c.fill();
  c.strokeStyle = 'rgba(90,60,10,0.5)';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(-11, 0);
  c.lineTo(13, 0);
  c.stroke();
  c.restore();

  // Les ronds dans l'eau : trois anneaux par rond, blancs, qui s'élargissent et s'effacent.
  c.lineWidth = 2;
  for (const a of im.anneaux) {
    c.strokeStyle = `rgba(255,255,255,${a.alpha.toFixed(3)})`;
    c.beginPath();
    c.ellipse(a.x, a.y, a.ray, a.ray * 0.45, 0, 0, 2 * PI);
    c.stroke();
  }

  // La libellule : son ombre sur l'eau, ses ailes, son corps.
  const L = im.libellule;
  c.fillStyle = 'rgba(10,30,50,0.18)';
  c.beginPath();
  c.ellipse(L.x + 7, L.y + 13, 10, 3, 0, 0, 2 * PI);
  c.fill();
  c.save();
  c.translate(L.x, L.y + L.tangage);
  c.rotate(L.angle);
  c.fillStyle = 'rgba(255,255,255,0.62)';
  for (const a of [
    [3, -1, 0.35],
    [3, 1, -0.35],
    [-3, -1, -0.25],
    [-3, 1, 0.25],
  ]) {
    c.beginPath();
    c.ellipse(a[0], a[1] * 8 * L.vol, 3.4, 8.5 * L.vol, a[2], 0, 2 * PI);
    c.fill();
  }
  c.strokeStyle = '#e0542c';
  c.lineWidth = 3;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-14, 0);
  c.lineTo(6, 0);
  c.stroke();
  c.fillStyle = '#7a2a14';
  c.beginPath();
  c.arc(8, 0, 2.9, 0, 2 * PI);
  c.fill();
  c.restore();
}

/**
 * La scène de « Les ronds dans l'eau » (P15/S11). Elle ne lit que `temps()` : le simulateur du
 * modèle avance jusqu'à ce temps, rien de plus — en pause elle se fige, et au-delà de la durée les
 * ronds continuent de naître seuls. Le toucher n'est jamais nécessaire : un toucher sur la toile
 * (cible = toute la surface, une main) fait naître un rond avec sa note ; la note de chaque rond né
 * seul sonne aussi (celles de la libellule non). Mouvement réduit (planche 6) : une image fixe — des
 * ronds posés sur l'eau, les poissons dessous —, qui ne répond plus au doigt et ne sonne pas.
 */
export default function Ronds({ temps, mouvementReduit, hasard, son }: SceneProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [graine] = useState(() => graineDe(hasard()));
  const [sim] = useState(() => creerEtat(graine, false));
  const [repos] = useState(() => creerEtat(graine, true));

  /** Joue les notes nées depuis la dernière image (sans effet quand le son est coupé). */
  const sonner = () => {
    for (const hauteur of prendreNotes(sim)) son.note(hauteur, FORCE_NOTE, DUREE_NOTE_S);
  };

  useToile(
    ref,
    W,
    H,
    (c) => {
      if (mouvementReduit) {
        peindreRonds(c, repos);
        return;
      }
      avancer(sim, temps() / 1000);
      sonner();
      peindreRonds(c, sim);
    },
    !mouvementReduit,
  );

  const surToucher = (e: PointerEvent<HTMLCanvasElement>) => {
    if (mouvementReduit || !e.isPrimary || e.button > 0) return;
    const p = pointDansToile(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect(), W, H);
    avancer(sim, temps() / 1000);
    toucher(sim, p.x, p.y);
    sonner();
  };

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-scene="ronds"
      onPointerDown={surToucher}
      style={mouvementReduit ? undefined : { touchAction: 'manipulation' }}
    />
  );
}
