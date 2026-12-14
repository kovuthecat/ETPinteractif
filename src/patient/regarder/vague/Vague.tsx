import { useEffect, useRef, useState } from 'react';
import { preparerToile, useToile } from '../toile';
import { etapeFixe, progressionA, type SceneProps } from '../types';
import {
  FIXE_VAGUE,
  H,
  T_REPOS_S,
  W,
  ecume,
  graineDe,
  hauteurEau,
  imageVague,
  teinteMer,
  type EntreeVague,
} from './modele';

const PI = Math.PI;

/** Demi-fondu de l'image fixe (s) : elle s'efface, change, revient — 0,35 s en tout (maquette). */
const DEMI_FONDU_MS = 175;

/**
 * Peint une image de « La vague » dans le repère de la scène (`W` × `H`), d'après le modèle. Le
 * dessin est celui de la maquette (`regarder.html`, l. 619-712), trait pour trait ; les nombres
 * viennent de `modele.ts`.
 */
export function peindreVague(c: CanvasRenderingContext2D, entree: EntreeVague): void {
  const { t } = entree;
  const im = imageVague(entree);
  const { I } = im;

  // Le ciel s'assombrit quand la vague est au plus fort, puis s'éclaircit.
  const ciel = c.createLinearGradient(0, 0, 0, H * 0.7);
  ciel.addColorStop(0, im.ciel.haut);
  ciel.addColorStop(1, im.ciel.bas);
  c.fillStyle = ciel;
  c.fillRect(0, 0, W, H);
  const halo = c.createRadialGradient(W * 0.74, H * 0.16, 6, W * 0.74, H * 0.16, 80);
  halo.addColorStop(0, `rgba(255,232,170,${im.halo.toFixed(3)})`);
  halo.addColorStop(1, 'rgba(255,232,170,0)');
  c.fillStyle = halo;
  c.fillRect(0, 0, W, H * 0.6);
  c.fillStyle = `rgba(255,220,130,${im.soleil.toFixed(3)})`;
  c.beginPath();
  c.arc(W * 0.74, H * 0.16, 19, 0, 2 * PI);
  c.fill();

  // Nuages : blancs et lents par temps calme, gris et rapides au sommet.
  c.fillStyle = im.couleurNuage;
  for (const n of im.nuages) {
    const s = n.echelle;
    c.beginPath();
    c.ellipse(n.x, n.y, 34 * s, 9 * s, 0, 0, 2 * PI);
    c.ellipse(n.x - 16 * s, n.y - 6 * s, 16 * s, 9 * s, 0, 0, 2 * PI);
    c.ellipse(n.x + 12 * s, n.y - 8 * s, 20 * s, 11 * s, 0, 0, 2 * PI);
    c.fill();
  }

  // Mouettes qui planent.
  c.strokeStyle = 'rgba(50,62,84,0.75)';
  c.lineWidth = 1.6;
  c.lineCap = 'round';
  for (const m of im.mouettes) {
    c.beginPath();
    c.moveTo(m.x - 8, m.y - m.battement);
    c.quadraticCurveTo(m.x - 3, m.y - 3, m.x, m.y);
    c.quadraticCurveTo(m.x + 3, m.y - 3, m.x + 8, m.y - m.battement);
    c.stroke();
  }

  // Un phare sur son rocher, à l'horizon : il s'allume quand la mer grossit.
  const { y: py, feu } = im.phare;
  if (feu > 0.01) {
    c.fillStyle = `rgba(255,236,170,${(feu * 0.3).toFixed(3)})`;
    c.beginPath();
    c.moveTo(44, py - 40);
    c.lineTo(190, py - 62);
    c.lineTo(190, py - 22);
    c.closePath();
    c.fill();
  }
  c.fillStyle = '#4a5560';
  c.beginPath();
  c.moveTo(18, py + 8);
  c.lineTo(34, py - 10);
  c.lineTo(56, py - 10);
  c.lineTo(74, py + 8);
  c.closePath();
  c.fill();
  c.fillStyle = '#f6f1e6';
  c.fillRect(39, py - 38, 10, 28);
  c.fillStyle = '#c8563c';
  c.fillRect(39, py - 30, 10, 6);
  c.fillRect(39, py - 18, 10, 6);
  c.fillStyle = '#39424c';
  c.fillRect(37, py - 44, 14, 6);
  c.fillStyle = `rgba(255,236,170,${(0.4 + 0.6 * feu).toFixed(3)})`;
  c.fillRect(41, py - 43, 6, 4);

  for (let k = 2; k >= 0; k--) {
    if (k === 0) {
      // Par mer calmée, un dauphin saute entre deux vagues.
      const d = im.dauphin;
      if (d) {
        c.save();
        c.translate(d.x, d.y);
        c.rotate(d.angle);
        c.fillStyle = '#44607a';
        c.beginPath();
        c.ellipse(0, 0, 14, 4.6, 0, 0, 2 * PI);
        c.fill();
        c.beginPath();
        c.moveTo(-12, 0);
        c.lineTo(-21, -5);
        c.lineTo(-18, 0);
        c.lineTo(-21, 5);
        c.closePath();
        c.fill();
        c.beginPath();
        c.moveTo(-2, -4);
        c.lineTo(-7, -10);
        c.lineTo(3, -4);
        c.closePath();
        c.fill();
        c.restore();
      }
      // Le bateau, sur la houle.
      const b = im.bateau;
      c.save();
      c.translate(b.x, b.y - 2);
      c.rotate(b.pente);
      c.strokeStyle = '#5a4630';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(1, -6);
      c.lineTo(1, -48);
      c.stroke();
      c.fillStyle = '#fbf7f0';
      c.beginPath();
      c.moveTo(3, -42);
      c.quadraticCurveTo(16 + I * 6, -26, 26, -9);
      c.lineTo(3, -9);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(-1, -38);
      c.lineTo(-1, -9);
      c.lineTo(-15, -9);
      c.closePath();
      c.fill();
      c.fillStyle = '#c8563c';
      c.beginPath();
      c.moveTo(1, -48);
      c.lineTo(-11, -45 + Math.sin(t * 9) * 2);
      c.lineTo(1, -42);
      c.closePath();
      c.fill();
      c.fillStyle = '#c9962e';
      c.beginPath();
      c.moveTo(-24, -6);
      c.lineTo(28, -6);
      c.lineTo(19, 8);
      c.lineTo(-15, 8);
      c.closePath();
      c.fill();
      c.fillStyle = '#8a6418';
      c.fillRect(-24, -7, 52, 2.5);
      c.restore();
    }

    // Le plan d'eau.
    c.fillStyle = teinteMer(k, I);
    c.beginPath();
    c.moveTo(0, H);
    for (let x = 0; x <= W; x += 4) c.lineTo(x, hauteurEau(x, k, t, I));
    c.lineTo(W, H);
    c.closePath();
    c.fill();

    // Écume sur les crêtes, qui court avec la vague.
    const e = ecume(k, I);
    c.strokeStyle = `rgba(255,255,255,${e.alpha.toFixed(3)})`;
    c.lineWidth = e.largeur;
    c.setLineDash([16 - k * 3, 12 + k * 4]);
    c.lineDashOffset = -t * (22 - k * 6);
    c.beginPath();
    for (let x = 0; x <= W; x += 4) {
      if (x) c.lineTo(x, hauteurEau(x, k, t, I) + 1);
      else c.moveTo(0, hauteurEau(0, k, t, I) + 1);
    }
    c.stroke();
    c.setLineDash([]);

    // Reflets du soleil sur l'eau calme : une lueur lente, sans scintillement.
    if (k === 1) {
      for (const r of im.reflets) {
        c.fillStyle = `rgba(255,244,200,${r.alpha.toFixed(3)})`;
        c.fillRect(r.x, r.y, 8, 1.6);
      }
    }
  }

  // Embruns projetés quand la vague est haute.
  for (const e of im.embruns) {
    c.fillStyle = `rgba(255,255,255,${e.alpha.toFixed(3)})`;
    c.beginPath();
    c.arc(e.x, e.y, 1.6, 0, 2 * PI);
    c.fill();
  }
}

/**
 * La scène de « La vague » (P15/S8, T3). Elle ne lit que `temps()` : en pause elle se fige ; au-delà
 * de la durée, la progression reste à 1 (la mer calme) et le temps continue. Un toucher ne fait
 * rien. Mouvement réduit (planche 6) : quatre images fixes, une par phrase, figées à l'instant de
 * repos de la vignette ; l'image change par un fondu court.
 */
export default function Vague({ temps, duree, mouvementReduit, hasard }: SceneProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [graine] = useState(() => graineDe(hasard()));
  const dureeS = duree / 1000;

  const etape = mouvementReduit ? etapeFixe(FIXE_VAGUE, progressionA(temps(), duree)) : 0;
  const [montree, setMontree] = useState(etape);
  const [visible, setVisible] = useState(true);

  const entree = (): EntreeVague =>
    mouvementReduit
      ? { t: T_REPOS_S, p: FIXE_VAGUE.images[montree], dureeS, graine, actif: false }
      : { t: temps() / 1000, p: progressionA(temps(), duree), dureeS, graine, actif: true };

  useToile(ref, W, H, (c) => peindreVague(c, entree()), !mouvementReduit);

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
    if (c) peindreVague(c, { t: T_REPOS_S, p: FIXE_VAGUE.images[montree], dureeS, graine, actif: false });
  }, [montree, mouvementReduit, dureeS, graine]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-scene="vague"
      style={mouvementReduit ? { opacity: visible ? 1 : 0, transition: `opacity ${DEMI_FONDU_MS}ms ease` } : undefined}
    />
  );
}
