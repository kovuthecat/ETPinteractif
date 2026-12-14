import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { pointDansToile, preparerToile, useToile } from '../toile';
import { etapeFixe, progressionA, type SceneProps } from '../types';
import {
  FIXE_PIERRES,
  H,
  SOL,
  T_REPOS_S,
  W,
  chocDeToucher,
  imagePierres,
  notesEntre,
  type Choc,
  type EntreePierres,
} from './modele';

const PI = Math.PI;

/** Demi-fondu de l'image fixe (s) : elle s'efface, change, revient — 0,35 s en tout (maquette). */
const DEMI_FONDU_MS = 175;

/**
 * Peint une image de « Les pierres » dans le repère de la scène (`W` × `H`), d'après le modèle. Le
 * dessin est celui de la maquette (`regarder.html`, animation `cairn`, l. 1017-1081), trait pour
 * trait ; les nombres viennent de `modele.ts`.
 */
export function peindrePierres(c: CanvasRenderingContext2D, entree: EntreePierres): void {
  const im = imagePierres(entree);

  // Le ciel, clair, vers une lumière chaude près du sol.
  const ciel = c.createLinearGradient(0, 0, 0, SOL);
  ciel.addColorStop(0, '#d5e4ec');
  ciel.addColorStop(1, '#f4ead8');
  c.fillStyle = ciel;
  c.fillRect(0, 0, W, H);

  // Montagnes lointaines…
  c.fillStyle = 'rgba(150,170,186,0.5)';
  c.beginPath();
  c.moveTo(0, SOL);
  c.lineTo(0, H * 0.56);
  c.lineTo(52, H * 0.4);
  c.lineTo(104, H * 0.58);
  c.lineTo(150, H * 0.46);
  c.lineTo(214, H * 0.6);
  c.lineTo(W, H * 0.5);
  c.lineTo(W, SOL);
  c.closePath();
  c.fill();
  c.fillStyle = 'rgba(122,146,162,0.45)';
  c.beginPath();
  c.moveTo(0, SOL);
  c.lineTo(0, H * 0.68);
  c.lineTo(80, H * 0.58);
  c.lineTo(160, H * 0.7);
  c.lineTo(236, H * 0.6);
  c.lineTo(W, H * 0.68);
  c.lineTo(W, SOL);
  c.closePath();
  c.fill();

  // … et nuages qui passent.
  c.fillStyle = 'rgba(255,255,255,0.85)';
  for (const n of im.nuages) {
    c.beginPath();
    c.ellipse(n.x, n.y, 32, 8, 0, 0, 2 * PI);
    c.ellipse(n.x - 14, n.y - 6, 15, 8, 0, 0, 2 * PI);
    c.ellipse(n.x + 11, n.y - 7, 19, 10, 0, 0, 2 * PI);
    c.fill();
  }

  // Le sol et les herbes, qui bougent avec le vent.
  c.fillStyle = '#cdbfa8';
  c.beginPath();
  c.ellipse(W / 2, SOL + 20, 190, 30, 0, 0, 2 * PI);
  c.fill();
  c.fillRect(0, SOL + 20, W, H);
  c.strokeStyle = '#6f9a63';
  c.lineWidth = 2;
  c.lineCap = 'round';
  for (const b of im.herbes) {
    c.beginPath();
    c.moveTo(b.x, SOL + 12);
    c.quadraticCurveTo(b.x, SOL + 12 - b.hauteur * 0.6, b.x + b.vent, SOL + 12 - b.hauteur);
    c.stroke();
  }
  c.fillStyle = 'rgba(60,50,40,0.14)';
  c.beginPath();
  c.ellipse(W / 2, SOL + 3, 84, 9, 0, 0, 2 * PI);
  c.fill();

  // La pile : chaque pierre à sa place, penchée avec la pile ; celles qui arrivent, en chemin.
  for (const s of im.pierres) {
    const w2 = s.demiLargeur;
    const h2 = s.demiHauteur;
    c.save();
    c.translate(s.x, s.y);
    c.rotate(s.angle);
    c.fillStyle = s.couleur;
    c.beginPath();
    c.moveTo(-w2, 0);
    c.bezierCurveTo(-w2, -h2 * 1.25, -w2 * 0.2, -h2 - s.bosse, w2 * 0.4, -h2);
    c.bezierCurveTo(w2, -h2, w2 + 2, -h2 * 0.1, w2, h2 * 0.2);
    c.bezierCurveTo(w2 * 0.9, h2 * 1.15, -w2 * 0.7, h2 * 1.15, -w2, 0);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.2)';
    c.beginPath();
    c.ellipse(-w2 * 0.2, -h2 * 0.4, w2 * 0.5, h2 * 0.28, 0, 0, 2 * PI);
    c.fill();
    if (s.veine) {
      c.strokeStyle = 'rgba(255,255,255,0.35)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(-w2 * 0.7, h2 * 0.2);
      c.quadraticCurveTo(0, -h2 * 0.2, w2 * 0.8, h2 * 0.3);
      c.stroke();
    }
    c.restore();
  }

  // Un papillon tourne autour de la pile, et s'y pose à la fin.
  const { x: px, y: py, aile } = im.papillon;
  c.fillStyle = '#e08a3c';
  c.beginPath();
  c.ellipse(px - 1 - 4.5 * aile, py - 2, 0.6 + 5 * aile, 6.5, -0.3, 0, 2 * PI);
  c.ellipse(px + 1 + 4.5 * aile, py - 2, 0.6 + 5 * aile, 6.5, 0.3, 0, 2 * PI);
  c.fill();
  c.strokeStyle = '#3a2a1a';
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(px, py - 6);
  c.lineTo(px, py + 4);
  c.stroke();
}

/**
 * La scène de « Les pierres » (P15/S12). Elle ne lit que `temps()` : en pause elle se fige ; au-delà
 * de la durée, la progression reste à 1 (la pile complète, le papillon posé) et le temps continue.
 * Les pierres se posent seules ; chaque pierre posée sonne (`son.note`). Toucher la toile fait
 * seulement balancer la pile — jamais de chute, aucune note. Mouvement réduit (planche 6) : sept
 * images fixes, une pierre de plus à chaque étape, figées à l'instant de repos de la vignette ;
 * l'image change par un fondu court, et le toucher ne répond plus.
 */
export default function Pierres({ temps, duree, mouvementReduit, son }: SceneProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const dureeS = duree / 1000;
  /** Le dernier toucher : il remplace le précédent, il ne s'y ajoute pas. */
  const toucher = useRef<Choc | null>(null);
  /** L'instant de la dernière image peinte (s), pour ne sonner chaque pose qu'une fois. */
  const derniereImage = useRef(Number.NEGATIVE_INFINITY);

  const etape = mouvementReduit ? etapeFixe(FIXE_PIERRES, progressionA(temps(), duree)) : 0;
  const [montree, setMontree] = useState(etape);
  const [visible, setVisible] = useState(true);

  const imageFixe = (e: number): EntreePierres => ({ t: T_REPOS_S, p: FIXE_PIERRES.images[e], dureeS, actif: false, touchers: [] });

  useToile(
    ref,
    W,
    H,
    (c) => {
      if (mouvementReduit) {
        peindrePierres(c, imageFixe(montree));
        return;
      }
      const t = temps() / 1000;
      for (const n of notesEntre(derniereImage.current, t, dureeS)) son.note(n.hauteur, n.force, n.dureeS);
      derniereImage.current = Math.max(derniereImage.current, t);
      peindrePierres(c, {
        t,
        p: progressionA(temps(), duree),
        dureeS,
        actif: true,
        touchers: toucher.current ? [toucher.current] : [],
      });
    },
    !mouvementReduit,
  );

  // Mouvement réduit : quand l'étape change, l'image s'efface, change, puis revient.
  useEffect(() => {
    if (!mouvementReduit || etape === montree) return;
    setVisible(false);
    const id = globalThis.setTimeout(() => {
      setMontree(etape);
      setVisible(true);
    }, DEMI_FONDU_MS);
    return () => globalThis.clearTimeout(id);
  }, [etape, montree, mouvementReduit]);

  // … et se repeint quand l'image montrée a changé (la toile ne tourne pas en mouvement réduit).
  useEffect(() => {
    if (!mouvementReduit || !ref.current) return;
    const densite = (globalThis as { devicePixelRatio?: number }).devicePixelRatio ?? 1;
    const c = preparerToile(ref.current, W, H, densite);
    if (c) peindrePierres(c, { t: T_REPOS_S, p: FIXE_PIERRES.images[montree], dureeS, actif: false, touchers: [] });
  }, [montree, mouvementReduit, dureeS]);

  const surToucher = (e: PointerEvent<HTMLCanvasElement>) => {
    const { x } = pointDansToile(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect(), W, H);
    toucher.current = chocDeToucher(temps() / 1000, x);
  };

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-scene="pierres"
      onPointerDown={mouvementReduit ? undefined : surToucher}
      style={
        mouvementReduit
          ? { opacity: visible ? 1 : 0, transition: `opacity ${DEMI_FONDU_MS}ms ease` }
          : { touchAction: 'manipulation' }
      }
    />
  );
}
