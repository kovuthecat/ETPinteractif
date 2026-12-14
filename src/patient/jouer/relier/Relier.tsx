import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useGeste, type GestionnairesGeste } from '../geste';
import { TEXTES } from '../textes';
import type { PartieProps } from '../types';
import { COTE_RELIER, genererGrille, type GrilleRelier, type Trace } from './grille';
import { COTE_CASE, centre, etatInitial, moteurRelier, vueRelier, type EtatRelier } from './partie';
import styles from './relier.module.css';

/**
 * « Relier d'un trait » (P13/S7, T2 ; Forme arrêtée, planche 3-B). Une grille 6 × 6 de cases de
 * 50 px, quelques cases fermées (grises) à contourner, un rond plein au départ ; on trace au doigt,
 * de case en case, un seul trait qui passe par toutes les cases ouvertes. Repasser sur son trait
 * l'efface ; reprendre d'une case reliée le raccourcit. Aucun bouton, aucun mot : la grille reliée,
 * le trait passe au vert d'un bout à l'autre (en une seconde ; d'un coup sous « réduire les
 * animations ») et le cadre montre « Une autre grille » dessous (planche 6-A).
 *
 * Une grille neuve à chaque partie (le cadre remonte le jeu) ; rien n'est gardé.
 */

/** Une ligne brisée qui passe par le centre des cases du tracé. */
function cheminTrace(trace: Trace, cote: number): string {
  return trace
    .map((i, k) => {
      const p = centre(i, cote);
      return `${k === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
    })
    .join(' ');
}

interface PlancheProps {
  grille: GrilleRelier;
  trace: Trace;
  fini: boolean;
  /** Le trait passe au vert en une seconde (faux : d'un coup). */
  anime: boolean;
}

/** Les cases, le trait, le départ et le bout : le contenu du SVG, sans état. */
function Planche({ grille, trace, fini, anime }: PlancheProps) {
  const { cote } = grille;
  const depart = centre(grille.depart, cote);
  const bout = centre(trace[trace.length - 1], cote);
  const d = cheminTrace(trace, cote);
  return (
    <>
      <rect className={styles.fond} x={0} y={0} width={cote * COTE_CASE} height={cote * COTE_CASE} rx={14} />
      {Array.from({ length: cote * cote }, (_, i) => {
        const fermee = grille.fermees.includes(i);
        return (
          <rect
            key={i}
            className={fermee ? styles.fermee : styles.case}
            x={(i % cote) * COTE_CASE + 3}
            y={Math.floor(i / cote) * COTE_CASE + 3}
            width={COTE_CASE - 6}
            height={COTE_CASE - 6}
            rx={COTE_CASE * 0.2}
            data-case={i}
            data-fermee={fermee || undefined}
          />
        );
      })}
      {trace.length > 1 && <path className={styles.trait} d={d} data-relier="trait" />}
      {fini && (
        <path
          className={[styles.trait, styles.traitFini, anime && styles.anime].filter(Boolean).join(' ')}
          d={d}
          pathLength={1}
          data-relier="fini"
        />
      )}
      <circle
        className={fini ? styles.departFini : styles.depart}
        cx={depart.x}
        cy={depart.y}
        r={COTE_CASE * 0.24}
        data-relier="depart"
      />
      {!fini && trace.length > 1 && (
        <circle className={styles.bout} cx={bout.x} cy={bout.y} r={COTE_CASE * 0.17} data-relier="bout" />
      )}
    </>
  );
}

interface VueRelierProps {
  grille: GrilleRelier;
  etat: EtatRelier;
  mouvementReduit: boolean;
  /** Gestionnaires du doigt et `touch-action: none`, posés sur la seule grille. */
  geste: Partial<GestionnairesGeste> & { style?: CSSProperties };
}

/** Ce que l'on voit, sans état : la grille nommée, où le doigt trace. */
export function VueRelier({ grille, etat, mouvementReduit, geste }: VueRelierProps) {
  const { x, y, largeur, hauteur } = vueRelier(grille.cote);
  return (
    <svg
      className={styles.grille}
      viewBox={`${x} ${y} ${largeur} ${hauteur}`}
      role="img"
      aria-label={TEXTES['nom-surface-relier']}
      data-relier="grille"
      data-fini={etat.fini}
      {...geste}
    >
      <Planche grille={grille} trace={etat.trace} fini={etat.fini} anime={!mouvementReduit} />
    </svg>
  );
}

export default function Relier({ hasard, mouvementReduit, surFin }: PartieProps) {
  const [grille] = useState(() => genererGrille(COTE_RELIER, hasard));
  const [etat, setEtat] = useState(() => etatInitial(grille));
  const surFinCourant = useRef(surFin);
  useEffect(() => {
    surFinCourant.current = surFin;
  });
  const [moteur] = useState(() => moteurRelier(grille, () => surFinCourant.current(), setEtat));
  const geste = useGeste(vueRelier(grille.cote), moteur.rappels);
  return <VueRelier grille={grille} etat={etat} mouvementReduit={mouvementReduit} geste={geste} />;
}

/** Une grille fixe, à moitié reliée (celle de la maquette) : l'aperçu de l'écran de choix. */
const APERCU_GRILLE: GrilleRelier = { cote: 6, fermees: [9, 25], depart: 0 };
const APERCU_TRACE: Trace = [0, 1, 2, 3, 4, 5, 11, 10, 16, 17, 23, 29, 35, 34, 28];

export function VignetteRelier() {
  const { x, y, largeur, hauteur } = vueRelier(APERCU_GRILLE.cote);
  return (
    <svg viewBox={`${x} ${y} ${largeur} ${hauteur}`} aria-hidden="true" focusable="false">
      <Planche grille={APERCU_GRILLE} trace={APERCU_TRACE} fini={false} anime={false} />
    </svg>
  );
}
