import { useEffect, useRef, useState } from 'react';
import { preparerToile, useToile } from '../toile';
import { etapeFixe, progressionA, type SceneProps } from '../types';
import { BOSSES, FIXE_CIEL, H, SOL, SOLEIL, T_REPOS_S, W, imageCiel, type EntreeCiel } from './modele';

const PI = Math.PI;

/** Demi-fondu de l'image fixe (s) : elle s'efface, change, revient — 0,35 s en tout (maquette). */
const DEMI_FONDU_MS = 175;

/** Les six bandes de l'arc-en-ciel, de l'extérieur vers l'intérieur (maquette). */
const BANDES = ['214,80,70', '236,150,60', '240,214,90', '110,180,110', '90,150,214', '130,110,190'];

/**
 * Peint une image du « Ciel qui se dégage » dans le repère de la scène (`W` × `H`), d'après le
 * modèle. Le dessin est celui de la maquette (`animations-envie.html`, l. 485-577), trait pour
 * trait ; les nombres viennent de `modele.ts`.
 */
export function peindreCiel(c: CanvasRenderingContext2D, entree: EntreeCiel): void {
  const im = imageCiel(entree);
  const { x: sx, y: sy } = SOLEIL;

  // Le ciel : gris d'averse, puis bleu.
  const ciel = c.createLinearGradient(0, 0, 0, SOL);
  ciel.addColorStop(0, im.ciel.haut);
  ciel.addColorStop(1, im.ciel.bas);
  c.fillStyle = ciel;
  c.fillRect(0, 0, W, H);

  // Le soleil perce peu à peu.
  const halo = c.createRadialGradient(sx, sy, 8, sx, sy, 130);
  halo.addColorStop(0, `rgba(255,236,180,${im.halo.toFixed(3)})`);
  halo.addColorStop(1, 'rgba(255,236,180,0)');
  c.fillStyle = halo;
  c.fillRect(0, 0, W, SOL);
  c.fillStyle = `rgba(255,224,140,${im.soleil.toFixed(3)})`;
  c.beginPath();
  c.arc(sx, sy, 22, 0, 2 * PI);
  c.fill();

  // Rais de lumière entre les nuages, à mi-parcours.
  c.fillStyle = `rgba(255,240,196,${im.rais.alpha.toFixed(3)})`;
  im.rais.x.forEach((rx, i) => {
    c.beginPath();
    c.moveTo(sx - 12 + i * 8, sy);
    c.lineTo(sx + 2 + i * 8, sy);
    c.lineTo(rx + 34, SOL);
    c.lineTo(rx, SOL);
    c.closePath();
    c.fill();
  });

  // Un arc-en-ciel apparaît quand la pluie a cessé.
  if (im.arcEnCiel > 0) {
    c.lineWidth = 4;
    BANDES.forEach((bande, j) => {
      c.strokeStyle = `rgba(${bande},${im.arcEnCiel.toFixed(3)})`;
      c.beginPath();
      c.arc(W * 0.26, SOL + 20, 150 - j * 4, PI, 2 * PI);
      c.stroke();
    });
  }

  // Les nuages : sombres, bousculés par le vent, ils s'éclaircissent et se défont un à un.
  for (const n of im.nuages) {
    const s = n.s;
    c.globalAlpha = n.alpha;
    c.fillStyle = n.dessous;
    c.beginPath();
    c.ellipse(n.x, n.y + 7 * s, 44 * s, 11 * s, 0, 0, 2 * PI);
    c.fill();
    c.fillStyle = n.dessus;
    c.beginPath();
    BOSSES.forEach(([dx, dy, rx, ry], j) => {
      const g = n.gonfle[j];
      c.moveTo(n.x + (dx + rx * g) * s, n.y + dy * s);
      c.ellipse(n.x + dx * s, n.y + dy * s, rx * s * g, ry * s * g, 0, 0, 2 * PI);
    });
    c.fill();
    c.globalAlpha = 1;
  }

  // Une averse au début, qui s'arrête.
  if (im.pluie.alpha > 0) {
    c.strokeStyle = `rgba(214,226,238,${im.pluie.alpha.toFixed(3)})`;
    c.lineWidth = 1.2;
    c.beginPath();
    for (const g of im.pluie.gouttes) {
      c.moveTo(g.x, g.y);
      c.lineTo(g.x - 4, g.y + 11);
    }
    c.stroke();
  }

  // Les oiseaux de retour quand le ciel est dégagé.
  if (im.oiseaux.alpha > 0) {
    c.strokeStyle = `rgba(40,52,72,${im.oiseaux.alpha.toFixed(3)})`;
    c.lineWidth = 1.6;
    c.lineCap = 'round';
    for (const o of im.oiseaux.liste) {
      c.beginPath();
      c.moveTo(o.x - 7, o.y - o.battement);
      c.quadraticCurveTo(o.x - 3, o.y - 2, o.x, o.y);
      c.quadraticCurveTo(o.x + 3, o.y - 2, o.x + 7, o.y - o.battement);
      c.stroke();
    }
  }

  // La prairie : colline, arbre courbé par le vent puis redressé.
  c.fillStyle = im.prairie;
  c.beginPath();
  c.moveTo(0, H);
  c.lineTo(0, SOL - 8);
  c.bezierCurveTo(W * 0.3, SOL - 34, W * 0.6, SOL + 6, W, SOL - 20);
  c.lineTo(W, H);
  c.closePath();
  c.fill();
  c.save();
  c.translate(W * 0.74, SOL - 8);
  c.rotate(im.arbre.penche);
  c.fillStyle = im.bois;
  c.fillRect(-3, -40, 6, 42);
  c.fillStyle = im.arbre.feuillage;
  c.beginPath();
  c.arc(0, -52, 19, 0, 2 * PI);
  c.arc(-14, -42, 13, 0, 2 * PI);
  c.arc(14, -42 + im.arbre.branche, 13, 0, 2 * PI);
  c.fill();
  c.restore();

  // Un moulinet qui s'emballe dans le vent, puis tourne doucement.
  const mx = W * 0.2;
  const my = SOL - 30;
  c.strokeStyle = im.bois;
  c.lineWidth = 2.5;
  c.beginPath();
  c.moveTo(mx, H * 0.9);
  c.lineTo(mx, my);
  c.stroke();
  c.save();
  c.translate(mx, my);
  c.rotate(im.moulinet);
  for (let i = 0; i < 4; i++) {
    c.rotate(PI / 2);
    c.fillStyle = i % 2 ? '#e08a3c' : '#f6f1e6';
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(10, -16, 0, -18);
    c.quadraticCurveTo(-4, -8, 0, 0);
    c.fill();
  }
  c.restore();

  // Herbes hautes au premier plan : couchées par le vent, puis droites.
  c.strokeStyle = im.herbes.couleur;
  c.lineWidth = 2;
  c.lineCap = 'round';
  for (const b of im.herbes.brins) {
    c.beginPath();
    c.moveTo(b.x, H);
    c.quadraticCurveTo(b.x + b.pli * 0.3, H - b.h * 0.6, b.x + b.pli, H - b.h);
    c.stroke();
  }

  // Feuilles emportées tant que le vent souffle.
  if (im.feuilles.alpha > 0) {
    for (const f of im.feuilles.liste) {
      c.save();
      c.translate(f.x, f.y);
      c.rotate(f.angle);
      c.fillStyle = `rgba(201,150,46,${im.feuilles.alpha.toFixed(3)})`;
      c.beginPath();
      c.ellipse(0, 0, 5.5, 2.4, 0, 0, 2 * PI);
      c.fill();
      c.restore();
    }
  }
}

/**
 * La scène du « Ciel qui se dégage » (P15/S9). Elle ne lit que `temps()` : en pause elle se fige ;
 * au-delà de la durée, la progression reste à 1 (le ciel clair, les oiseaux) et le temps continue.
 * Un toucher ne fait rien. Mouvement réduit (planche 6) : quatre images fixes, une par phrase,
 * figées à l'instant de repos de la vignette ; l'image change par un fondu court.
 */
export default function Ciel({ temps, duree, mouvementReduit }: SceneProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const dureeS = duree / 1000;

  const etape = mouvementReduit ? etapeFixe(FIXE_CIEL, progressionA(temps(), duree)) : 0;
  const [montree, setMontree] = useState(etape);
  const [visible, setVisible] = useState(true);

  const entree = (): EntreeCiel =>
    mouvementReduit
      ? { t: T_REPOS_S, p: FIXE_CIEL.images[montree], dureeS, actif: false }
      : { t: temps() / 1000, p: progressionA(temps(), duree), dureeS, actif: true };

  useToile(ref, W, H, (c) => peindreCiel(c, entree()), !mouvementReduit);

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
    if (c) peindreCiel(c, { t: T_REPOS_S, p: FIXE_CIEL.images[montree], dureeS, actif: false });
  }, [montree, mouvementReduit, dureeS]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-scene="ciel"
      style={mouvementReduit ? { opacity: visible ? 1 : 0, transition: `opacity ${DEMI_FONDU_MS}ms ease` } : undefined}
    />
  );
}
