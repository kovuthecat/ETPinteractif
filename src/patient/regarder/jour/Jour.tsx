import { useEffect, useRef, useState } from 'react';
import { preparerToile, useToile } from '../toile';
import { etapeFixe, progressionA, type SceneProps } from '../types';
import { FIXE_JOUR, H, HORIZON, T_REPOS_S, W, imageJour, niveauNappeA, type EntreeJour } from './modele';

const PI = Math.PI;

/** Demi-fondu de l'image fixe (s) : elle s'efface, change, revient — 0,35 s en tout (maquette). */
const DEMI_FONDU_MS = 175;

/**
 * Peint une image du « Lever du jour » dans le repère de la scène (`W` × `H`), d'après le modèle. Le
 * dessin est celui de la maquette (`animations-envie.html`, l. 592-674), trait pour trait, dans le
 * même ordre ; les nombres viennent de `modele.ts`.
 */
export function peindreJour(c: CanvasRenderingContext2D, entree: EntreeJour): void {
  const im = imageJour(entree);
  const hz = HORIZON;

  // Le ciel, de la nuit au jour.
  const fond = c.createLinearGradient(0, 0, 0, hz);
  fond.addColorStop(0, im.ciel.haut);
  fond.addColorStop(1, im.ciel.bas);
  c.fillStyle = fond;
  c.fillRect(0, 0, W, H);

  // Les étoiles.
  for (const e of im.etoiles) {
    c.fillStyle = `rgba(255,255,255,${e.alpha.toFixed(3)})`;
    c.beginPath();
    c.arc(e.x, e.y, e.rayon, 0, 2 * PI);
    c.fill();
  }

  // La lune descend et s'efface.
  const l = im.lune;
  c.fillStyle = `rgba(245,240,220,${l.alpha.toFixed(3)})`;
  c.beginPath();
  c.arc(l.x, l.y, 13, 0, 2 * PI);
  c.fill();
  c.fillStyle = l.ombre;
  c.beginPath();
  c.arc(l.x + 6, l.y - 3, 11, 0, 2 * PI);
  c.fill();

  // Le soleil monte de derrière les collines, ses rayons tournent lentement.
  const s = im.soleil;
  const halo = c.createRadialGradient(s.x, s.y, 10, s.x, s.y, 120);
  halo.addColorStop(0, `rgba(255,224,150,${s.halo.toFixed(3)})`);
  halo.addColorStop(1, 'rgba(255,224,150,0)');
  c.fillStyle = halo;
  c.fillRect(0, 0, W, hz);
  if (s.rayons > 0) {
    c.save();
    c.translate(s.x, s.y);
    c.rotate(s.angle);
    c.fillStyle = `rgba(255,226,160,${s.rayons.toFixed(3)})`;
    for (let i = 0; i < 12; i++) {
      c.rotate(PI / 6);
      c.beginPath();
      c.moveTo(34, -3);
      c.lineTo(170, -16);
      c.lineTo(170, 16);
      c.lineTo(34, 3);
      c.closePath();
      c.fill();
    }
    c.restore();
  }
  c.fillStyle = '#ffd682';
  c.beginPath();
  c.arc(s.x, s.y, 28, 0, 2 * PI);
  c.fill();

  // Les nuages dérivent et changent de teinte : sombres, puis roses, puis blancs.
  c.fillStyle = im.couleurNuages;
  for (const n of im.nuages) {
    const k = n.echelle;
    c.beginPath();
    c.ellipse(n.x, n.y, 34 * k, 9 * k, 0, 0, 2 * PI);
    c.ellipse(n.x - 16 * k, n.y - 6 * k, 16 * k, 9 * k, 0, 0, 2 * PI);
    c.ellipse(n.x + 12 * k, n.y - 8 * k, 20 * k, 11 * k, 0, 0, 2 * PI);
    c.fill();
  }

  // Les oiseaux arrivent avec le jour.
  const o = im.oiseaux;
  if (o.alpha > 0) {
    c.strokeStyle = `rgba(30,40,60,${o.alpha.toFixed(3)})`;
    c.lineWidth = 1.6;
    c.lineCap = 'round';
    for (const b of o.liste) {
      c.beginPath();
      c.moveTo(b.x - 7, b.y - b.battement);
      c.quadraticCurveTo(b.x - 3, b.y - 2, b.x, b.y);
      c.quadraticCurveTo(b.x + 3, b.y - 2, b.x + 7, b.y - b.battement);
      c.stroke();
    }
  }

  // Collines, avec un arbre.
  c.fillStyle = im.collines.loin;
  c.beginPath();
  c.moveTo(0, hz);
  c.lineTo(0, H * 0.62);
  c.bezierCurveTo(W * 0.25, H * 0.5, W * 0.45, H * 0.7, W * 0.62, H * 0.64);
  c.bezierCurveTo(W * 0.8, H * 0.58, W * 0.9, H * 0.62, W, H * 0.6);
  c.lineTo(W, hz);
  c.closePath();
  c.fill();
  c.fillStyle = im.collines.pres;
  c.beginPath();
  c.moveTo(0, hz);
  c.lineTo(0, H * 0.72);
  c.bezierCurveTo(W * 0.3, H * 0.64, W * 0.5, H * 0.76, W, H * 0.7);
  c.lineTo(W, hz);
  c.closePath();
  c.fill();
  c.fillRect(W * 0.2 - 1.5, H * 0.6, 3, 28);
  c.beginPath();
  c.arc(W * 0.2, H * 0.58, 13, 0, 2 * PI);
  c.arc(W * 0.2 - 9, H * 0.61, 9, 0, 2 * PI);
  c.arc(W * 0.2 + 9, H * 0.61, 9, 0, 2 * PI);
  c.fill();

  // Brume du matin, qui passe puis se dissipe.
  c.fillStyle = `rgba(255,255,255,${im.brume.alpha.toFixed(3)})`;
  for (const b of im.brume.bancs) {
    c.beginPath();
    c.ellipse(b.x, b.y, 110, 9, 0, 0, 2 * PI);
    c.fill();
  }

  // Le lac reflète le ciel et le soleil.
  const eau = c.createLinearGradient(0, hz, 0, H);
  eau.addColorStop(0, im.lac.haut);
  eau.addColorStop(1, im.lac.bas);
  c.fillStyle = eau;
  c.fillRect(0, hz, W, H - hz);
  for (const r of im.reflets) {
    c.fillStyle = `rgba(255,222,150,${r.alpha.toFixed(3)})`;
    c.fillRect(r.x, r.y, r.largeur, 2.5);
  }

  // Roseaux au premier plan, qui bougent avec le vent.
  c.strokeStyle = im.roseaux.couleur;
  c.lineWidth = 2.2;
  for (const r of im.roseaux.tiges) {
    c.beginPath();
    c.moveTo(r.x, H);
    c.quadraticCurveTo(r.x, H - r.hauteur * 0.6, r.x + r.pointe, H - r.hauteur);
    c.stroke();
  }

  // Lucioles de la nuit, qui s'éteignent une à une.
  for (const e of im.lucioles) {
    c.fillStyle = `rgba(255,236,140,${(e.alpha * 0.25).toFixed(3)})`;
    c.beginPath();
    c.arc(e.x, e.y, 6, 0, 2 * PI);
    c.fill();
    c.fillStyle = `rgba(255,240,170,${e.alpha.toFixed(3)})`;
    c.beginPath();
    c.arc(e.x, e.y, 1.8, 0, 2 * PI);
    c.fill();
  }
}

/**
 * La scène du « Lever du jour » (P15/S10). Elle ne lit que `temps()` : en pause elle se fige ; la
 * lumière suit `temps() / duree`, et au-delà de la durée la progression reste à 1 — il fait jour,
 * la scène y reste, le temps continue (nuages, oiseaux, roseaux). Un toucher ne fait rien.
 *
 * Le son : la boucle des oiseaux est réglée par le cadre (`fonds`) ; la nappe douce, par la poignée
 * `son.nappe`, à chaque rendu de la scène — le cadre la rend tous les 250 ms et à chaque bascule du
 * bouton du son, ce qui fait naître la nappe dès que le son s'allume. Sans effet quand il est coupé.
 *
 * Mouvement réduit (planche 6) : trois images fixes, une par phrase, figées à l'instant de repos de
 * la vignette ; l'image change par un fondu court.
 */
export default function Jour({ temps, duree, mouvementReduit, son }: SceneProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  const etape = mouvementReduit ? etapeFixe(FIXE_JOUR, progressionA(temps(), duree)) : 0;
  const [montree, setMontree] = useState(etape);
  const [visible, setVisible] = useState(true);

  const entree = (): EntreeJour =>
    mouvementReduit ? { t: T_REPOS_S, p: FIXE_JOUR.images[montree] } : { t: temps() / 1000, p: progressionA(temps(), duree) };

  useToile(ref, W, H, (c) => peindreJour(c, entree()), !mouvementReduit);

  // La nappe douce suit la lumière de l'image montrée.
  useEffect(() => {
    son.nappe(niveauNappeA(temps(), duree, mouvementReduit));
  });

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
    if (c) peindreJour(c, { t: T_REPOS_S, p: FIXE_JOUR.images[montree] });
  }, [montree, mouvementReduit]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-scene="jour"
      style={mouvementReduit ? { opacity: visible ? 1 : 0, transition: `opacity ${DEMI_FONDU_MS}ms ease` } : undefined}
    />
  );
}
