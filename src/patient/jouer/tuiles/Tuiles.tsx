import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { TEXTES } from '../textes';
import type { PartieProps } from '../types';
import { BAS, COTES, COTE_TUILES, DROITE, HAUT, genererMotif, type Masque } from './motif';
import {
  COTE_TUILE,
  etatInitial,
  moteurTuiles,
  nomTuile,
  tailleGrille,
  type EtatTuiles,
  type MotifJoue,
} from './partie';
import styles from './tuiles.module.css';

/**
 * « Tuiles à pivoter » (P13/S8, T2 ; Forme arrêtée, planche 4-B). Une grille 5 × 5 de tuiles de 60 px,
 * chacune portant des bouts de bande ; un toucher tourne la tuile d'un quart de tour, toujours dans le
 * même sens, jusqu'à ce que le motif se referme. Rien ne signale une tuile bien placée ; aucun mot.
 * Le motif refermé, la bande passe au vert (d'un coup sous « réduire les animations ») et le cadre
 * montre « Une autre grille » dessous (planche 6-A).
 *
 * Le dessin est un SVG ; chaque tuile est un `button` transparent posé sur sa case, donc atteignable au
 * clavier et au lecteur d'écran. Un motif neuf à chaque partie (le cadre remonte le jeu) ; rien n'est gardé.
 */

/** Le départ d'une bande vers un côté : du centre de la tuile au milieu de ce côté. */
function versLeCote(cote: Masque): string {
  const c = COTE_TUILE / 2;
  const t = COTE_TUILE;
  const bout = cote === HAUT ? [c, 0] : cote === DROITE ? [t, c] : cote === BAS ? [c, t] : [0, c];
  return `M ${c} ${c} L ${bout[0]} ${bout[1]}`;
}

/** Les bandes d'une tuile, dans son repère (0 à 60), telle qu'elle était à l'ouverture. */
function bandes(masque: Masque): string {
  return COTES.filter((c) => masque & c)
    .map(versLeCote)
    .join(' ');
}

interface PlancheProps {
  cote: number;
  /** Les tuiles telles qu'à l'ouverture de la partie. */
  base: readonly Masque[];
  /** Les quarts de tour faits depuis, tuile par tuile. */
  quarts: readonly number[];
}

/** Le fond, les cases et les bandes : le contenu du SVG, sans état. */
function Planche({ cote, base, quarts }: PlancheProps) {
  const taille = tailleGrille(cote);
  const centre = COTE_TUILE / 2;
  const place = (i: number) => `translate(${(i % cote) * COTE_TUILE} ${Math.floor(i / cote) * COTE_TUILE})`;
  return (
    <>
      <rect className={styles.fond} x={0} y={0} width={taille} height={taille} rx={14} />
      {base.map((_, i) => (
        <rect
          key={i}
          className={styles.carreau}
          x={(i % cote) * COTE_TUILE + 2}
          y={Math.floor(i / cote) * COTE_TUILE + 2}
          width={COTE_TUILE - 4}
          height={COTE_TUILE - 4}
          rx={8}
        />
      ))}
      {base.map((masque, i) => (
        <g key={i} transform={place(i)}>
          <g
            className={styles.tourne}
            style={{ transform: `rotate(${(quarts[i] ?? 0) * 90}deg)` }}
            data-tuile={i}
            data-quarts={quarts[i] ?? 0}
          >
            {/* Un cadre invisible : la tuile tourne autour de son centre. */}
            <rect width={COTE_TUILE} height={COTE_TUILE} fill="none" />
            <path className={styles.bande} d={bandes(masque)} />
            <circle className={styles.rond} cx={centre} cy={centre} r={6} />
          </g>
        </g>
      ))}
    </>
  );
}

interface VueTuilesProps {
  motif: MotifJoue;
  etat: EtatTuiles;
  mouvementReduit: boolean;
  /** Un toucher sur la tuile `i`. */
  onTourner: (i: number) => void;
}

/** Ce que l'on voit, sans état : la grille nommée, ses bandes, et un bouton par tuile. */
export function VueTuiles({ motif, etat, mouvementReduit, onTourner }: VueTuilesProps) {
  const { cote } = motif;
  const taille = tailleGrille(cote);
  const classes = [styles.grille, etat.fini && styles.fini, !mouvementReduit && styles.anime].filter(Boolean).join(' ');
  return (
    <div
      className={classes}
      role="group"
      aria-label={TEXTES['nom-surface-tuiles']}
      data-tuiles="grille"
      data-fini={etat.fini}
    >
      <svg className={styles.dessin} viewBox={`0 0 ${taille} ${taille}`} aria-hidden="true" focusable="false">
        <Planche cote={cote} base={motif.melange} quarts={etat.quarts} />
      </svg>
      <div className={styles.boutons} style={{ '--cote': cote } as CSSProperties}>
        {motif.melange.map((_, i) => (
          <button
            key={i}
            type="button"
            className={styles.tuile}
            aria-label={nomTuile(i, cote)}
            data-bouton={i}
            onClick={() => onTourner(i)}
          />
        ))}
      </div>
    </div>
  );
}

export default function Tuiles({ hasard, mouvementReduit, surFin }: PartieProps) {
  const [motif] = useState(() => genererMotif(COTE_TUILES, hasard));
  const [etat, setEtat] = useState(() => etatInitial(motif));
  const surFinCourant = useRef(surFin);
  useEffect(() => {
    surFinCourant.current = surFin;
  });
  const [moteur] = useState(() => moteurTuiles(motif, () => surFinCourant.current(), setEtat));
  return <VueTuiles motif={motif} etat={etat} mouvementReduit={mouvementReduit} onTourner={moteur.tourner} />;
}

/** Un petit tirage reproductible, pour que l'aperçu soit toujours le même. */
function tirageApercu(): () => number {
  let a = 0x2f6b1d;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Un motif de 4 × 4 mélangé, toujours le même : l'aperçu de l'écran de choix. */
export function VignetteTuiles() {
  const motif = genererMotif(4, tirageApercu());
  const taille = tailleGrille(motif.cote);
  return (
    <svg viewBox={`0 0 ${taille} ${taille}`} aria-hidden="true" focusable="false">
      <Planche cote={motif.cote} base={motif.melange} quarts={motif.melange.map(() => 0)} />
    </svg>
  );
}
