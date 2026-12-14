import { useState, type CSSProperties, type MouseEvent } from 'react';
import { useGeste, type GestionnairesGeste, type Point } from '../geste';
import { TEXTES } from '../textes';
import type { PartieProps } from '../types';
import {
  BAC_Y,
  CASE,
  CASE_BAC,
  EMPLACEMENT_HAUTEUR,
  EMPLACEMENT_LARGEUR,
  GRILLE_X,
  GRILLE_Y,
  TAILLE_GRILLE,
  VUE_EMBOITER,
  coinFlottant,
  emplacementX,
  etatInitial,
  moteurEmboiter,
  placeVisee,
  type EtatEmboiter,
} from './partie';
import { COTE_EMBOITER, type Forme, type Grille, type Piece } from './regles';
import styles from './emboiter.module.css';

/**
 * « Emboîter » (P13/S9, T2 ; Forme arrêtée, planche 5-B). Une grille 6 × 6 de cases de 44 px, et
 * dessous un bac de trois pièces ; on glisse une pièce du bac à la grille — elle flotte 60 px au-dessus
 * du doigt, l'endroit où elle tomberait est surligné ; lâchée ailleurs, elle revient au bac, sans
 * signal. Une ligne ou une colonne pleine s'efface doucement (d'un coup sous « réduire les
 * animations ») ; la place laissée dans le bac est aussitôt remplie, et une pièce au moins y a
 * toujours sa place (`regles.ts`). Ni chute, ni chrono, ni compteur, ni fin : le jeu n'appelle jamais
 * `surFin()`. Aucun mot à l'écran.
 *
 * Le dessin est un SVG ; par-dessus, un bouton transparent par case et par pièce, pour le chemin sans
 * glisser (toucher la pièce, puis la case) au clavier et au lecteur d'écran. Un toucher du doigt passe
 * par le geste ; un bouton n'agit que sur un clic sans pointeur (`detail === 0` : Entrée, Espace), pour
 * qu'un toucher ne compte jamais deux fois. Rien n'est gardé : une partie neuve à chaque ouverture.
 */

const NOMS_TEINTE = ['', styles.t1, styles.t2, styles.t3];

/** Une boîte du repère du SVG, en pourcentages de la surface (pour poser les boutons sur le dessin). */
function boite(x: number, y: number, largeur: number, hauteur: number): CSSProperties {
  const { largeur: L, hauteur: H } = VUE_EMBOITER;
  return {
    left: `${(x / L) * 100}%`,
    top: `${(y / H) * 100}%`,
    width: `${(largeur / L) * 100}%`,
    height: `${(hauteur / H) * 100}%`,
  };
}

/** Une case pleine ou vide de la grille, en (x, y), de côté `cote`. */
function Carre({ x, y, cote, teinte, ...data }: { x: number; y: number; cote: number; teinte: number } & Record<`data-${string}`, unknown>) {
  return (
    <rect
      className={teinte ? NOMS_TEINTE[teinte] : styles.vide}
      x={x + 2}
      y={y + 2}
      width={cote - 4}
      height={cote - 4}
      rx={Math.min(6, cote * 0.18)}
      {...data}
    />
  );
}

/** La grille, case par case, dans le repère du SVG, coin en (`ox`, `oy`). */
function Plateau({ grille, ox, oy }: { grille: Grille; ox: number; oy: number }) {
  return (
    <>
      <rect className={styles.fond} x={ox} y={oy} width={TAILLE_GRILLE} height={TAILLE_GRILLE} rx={12} />
      {grille.map((teinte, i) => (
        <Carre
          key={i}
          x={ox + (i % COTE_EMBOITER) * CASE}
          y={oy + Math.floor(i / COTE_EMBOITER) * CASE}
          cote={CASE}
          teinte={teinte}
          data-case={i}
          data-teinte={teinte}
        />
      ))}
    </>
  );
}

/** Une forme dessinée, coin en (`ox`, `oy`), cases de côté `cote`. */
function Cases({ forme, teinte, ox, oy, cote }: { forme: Forme; teinte: number; ox: number; oy: number; cote: number }) {
  return (
    <>
      {forme.cases.map(([c, l]) => (
        <Carre key={`${c},${l}`} x={ox + c * cote} y={oy + l * cote} cote={cote} teinte={teinte} />
      ))}
    </>
  );
}

/** Un emplacement du bac : son cadre, et sa pièce montrée réduite, centrée (sauf soulevée). */
function Emplacement({ k, piece, choisie, soulevee }: { k: number; piece: Piece; choisie: boolean; soulevee: boolean }) {
  const x = emplacementX(k);
  const { forme } = piece;
  const ox = x + (EMPLACEMENT_LARGEUR - forme.largeur * CASE_BAC) / 2;
  const oy = BAC_Y + (EMPLACEMENT_HAUTEUR - forme.hauteur * CASE_BAC) / 2;
  const cadre = [styles.emplacement, choisie && styles.choisie, soulevee && styles.soulevee].filter(Boolean).join(' ');
  return (
    <g data-emplacement={k} data-forme={forme.id} data-choisie={choisie || undefined} data-soulevee={soulevee || undefined}>
      <rect className={cadre} x={x} y={BAC_Y} width={EMPLACEMENT_LARGEUR} height={EMPLACEMENT_HAUTEUR} rx={12} />
      {!soulevee && <Cases forme={forme} teinte={piece.teinte} ox={ox} oy={oy} cote={CASE_BAC} />}
    </g>
  );
}

/** La pièce soulevée, à la taille de la grille, au-dessus du doigt, avec son ombre. */
function Flottante({ piece, point }: { piece: Piece; point: Point }) {
  const coin = coinFlottant(point, piece.forme);
  return (
    <g className={styles.flottante} data-flottante={piece.forme.id} data-x={coin.x} data-y={coin.y}>
      {piece.forme.cases.map(([c, l]) => (
        <rect
          key={`o${c},${l}`}
          className={styles.ombre}
          x={coin.x + c * CASE + 6}
          y={coin.y + l * CASE + 8}
          width={CASE - 4}
          height={CASE - 4}
          rx={6}
        />
      ))}
      <Cases forme={piece.forme} teinte={piece.teinte} ox={coin.x} oy={coin.y} cote={CASE} />
    </g>
  );
}

interface VueEmboiterProps {
  etat: EtatEmboiter;
  mouvementReduit: boolean;
  /** Gestionnaires du doigt et `touch-action: none`, posés sur la seule surface du jeu. */
  geste: Partial<GestionnairesGeste> & { style?: CSSProperties };
  /** Toucher une pièce du bac sans glisser (clavier). */
  onChoisir: (k: number) => void;
  /** Toucher une case de la grille sans glisser (clavier). */
  onToucherCase: (i: number) => void;
}

/** Un clic sans pointeur (Entrée, Espace) : le seul que les boutons écoutent. */
function auClavier(e: Pick<MouseEvent, 'detail'>): boolean {
  return e.detail === 0;
}

/** Ce que l'on voit, sans état : la grille, le bac, la pièce soulevée, et les boutons posés dessus. */
export function VueEmboiter({ etat, mouvementReduit, geste, onChoisir, onToucherCase }: VueEmboiterProps) {
  const { x, y, largeur, hauteur } = VUE_EMBOITER;
  const { prise } = etat;
  const soulevee = prise !== null && prise.glisse ? prise.k : null;
  const visee = placeVisee(etat);
  const pieceVisee = soulevee === null ? null : etat.bac[soulevee];
  return (
    <div className={styles.jeu} data-emboiter="jeu" {...geste}>
      <svg className={styles.dessin} viewBox={`${x} ${y} ${largeur} ${hauteur}`} aria-hidden="true" focusable="false">
        <Plateau grille={etat.grille} ox={GRILLE_X} oy={GRILLE_Y} />
        {!mouvementReduit && etat.effacees.length > 0 && (
          <g key={etat.coups} className={styles.effacement} data-effacement={etat.effacees.length}>
            {etat.effacees.map(({ i, teinte }) => (
              <Carre
                key={i}
                x={GRILLE_X + (i % COTE_EMBOITER) * CASE}
                y={GRILLE_Y + Math.floor(i / COTE_EMBOITER) * CASE}
                cote={CASE}
                teinte={teinte}
                data-efface={i}
              />
            ))}
          </g>
        )}
        {visee !== null && pieceVisee !== null && (
          <g className={styles.visee} data-visee={`${visee.ligne},${visee.colonne}`}>
            {pieceVisee.forme.cases.map(([c, l]) => (
              <rect
                key={`${c},${l}`}
                x={GRILLE_X + (visee.colonne + c) * CASE + 2}
                y={GRILLE_Y + (visee.ligne + l) * CASE + 2}
                width={CASE - 4}
                height={CASE - 4}
                rx={6}
              />
            ))}
          </g>
        )}
        {etat.bac.map((piece, k) => (
          <Emplacement key={k} k={k} piece={piece} choisie={etat.choisie === k} soulevee={soulevee === k} />
        ))}
        {prise !== null && prise.glisse && <Flottante piece={etat.bac[prise.k]} point={prise.point} />}
      </svg>
      {/* Le bac d'abord dans l'ordre du clavier : on choisit la pièce, puis la case. */}
      <div className={styles.boutonsBac} role="group" aria-label={TEXTES['nom-bac']} style={boite(emplacementX(0), BAC_Y, emplacementX(2) + EMPLACEMENT_LARGEUR - emplacementX(0), EMPLACEMENT_HAUTEUR)}>
        {etat.bac.map((_, k) => (
          <button
            key={k}
            type="button"
            className={styles.bouton}
            aria-label={`${k + 1}`}
            aria-pressed={etat.choisie === k}
            data-bouton-piece={k}
            onClick={(e) => {
              if (auClavier(e)) onChoisir(k);
            }}
          />
        ))}
      </div>
      <div className={styles.boutons} role="group" aria-label={TEXTES['nom-surface-emboiter']} style={boite(GRILLE_X, GRILLE_Y, TAILLE_GRILLE, TAILLE_GRILLE)}>
        {etat.grille.map((_, i) => (
          <button
            key={i}
            type="button"
            className={styles.bouton}
            aria-label={`${Math.floor(i / COTE_EMBOITER) + 1}, ${(i % COTE_EMBOITER) + 1}`}
            data-bouton-case={i}
            onClick={(e) => {
              if (auClavier(e)) onToucherCase(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Emboiter({ hasard, mouvementReduit }: PartieProps) {
  const [depart] = useState(() => etatInitial(hasard));
  const [etat, setEtat] = useState(depart);
  const [moteur] = useState(() => moteurEmboiter(depart, hasard, setEtat));
  const geste = useGeste(VUE_EMBOITER, moteur.rappels);
  return (
    <VueEmboiter
      etat={etat}
      mouvementReduit={mouvementReduit}
      geste={geste}
      onChoisir={moteur.choisir}
      onToucherCase={moteur.toucherCase}
    />
  );
}

/** Une grille à moitié pleine, toujours la même (celle de la maquette) : l'aperçu de l'écran de choix. */
const APERCU: Grille = ['......', '......', '..o...', '.oo..b', 'vv.bbb', 'vvvvb.']
  .join('')
  .split('')
  .map((c) => ({ o: 1, v: 2, b: 3 })[c as 'o' | 'v' | 'b'] ?? 0);

export function VignetteEmboiter() {
  return (
    <svg viewBox={`0 0 ${TAILLE_GRILLE} ${TAILLE_GRILLE}`} aria-hidden="true" focusable="false">
      <Plateau grille={APERCU} ox={0} oy={0} />
    </svg>
  );
}
