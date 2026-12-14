import { memo, useReducer, type CSSProperties } from 'react';
import { Eraser } from 'lucide-react';
import { useGeste, type GestionnairesGeste } from '../geste';
import { TEXTES } from '../textes';
import type { PartieProps } from '../types';
import cadre from '../jouer.module.css';
import {
  CENTRE_MIROIR,
  DESSIN_VIDE,
  TEINTES,
  VUE_MIROIR,
  rappelsDessin,
  reduireDessin,
  type EtatDessin,
  type Teinte,
  type Trait,
} from './dessin';
import { AXES_MIROIR, anglesAxes, cheminSvg, imagesTrait } from './symetrie';
import styles from './miroir.module.css';

/**
 * « Dessin en miroir » (P13/S6, T3 ; Forme arrêtée, planche 2). On trace au doigt sur une surface
 * blanche carrée ; chaque trait se répète aussitôt par quatre axes (8 copies), les axes très pâles ne
 * sont qu'un repère. Trois pastilles de teinte (la choisie porte un anneau et `aria-pressed`) et
 * « Effacer », sur une rangée sous le dessin. Ni but ni fin : le jeu n'appelle jamais la fin de partie.
 * Rien n'est gardé : le dessin vit dans l'état du composant et part avec lui.
 */

const CLASSE_TEINTE: Record<Teinte, string> = { bleu: styles.bleu, vert: styles.vert, ocre: styles.ocre };
const NOM_TEINTE: Record<Teinte, string> = {
  bleu: TEXTES['nom-teinte-bleu'],
  vert: TEXTES['nom-teinte-vert'],
  ocre: TEXTES['nom-teinte-ocre'],
};

/** Un trait et ses copies. Mémorisé : un trait fini ne se recalcule plus quand le suivant avance. */
const TraitMiroir = memo(function TraitMiroir({ trait }: { trait: Trait }) {
  return (
    <g className={CLASSE_TEINTE[trait.teinte]} data-miroir="trait">
      {imagesTrait(trait.points, AXES_MIROIR, CENTRE_MIROIR).map((copie, i) => (
        <path key={i} d={cheminSvg(copie)} />
      ))}
    </g>
  );
});

/** Les axes pâles, d'un bord à l'autre de la surface. */
function Axes() {
  const r = VUE_MIROIR.largeur;
  return (
    <g className={styles.axes} aria-hidden="true">
      {anglesAxes(AXES_MIROIR).map((angle) => {
        const a = (angle * Math.PI) / 180;
        const dx = Math.cos(a) * r;
        const dy = Math.sin(a) * r;
        return (
          <line
            key={angle}
            x1={CENTRE_MIROIR.x - dx}
            y1={CENTRE_MIROIR.y - dy}
            x2={CENTRE_MIROIR.x + dx}
            y2={CENTRE_MIROIR.y + dy}
          />
        );
      })}
    </g>
  );
}

interface VueMiroirProps {
  etat: EtatDessin;
  /** Gestionnaires du doigt et `touch-action: none`, posés sur la seule surface. */
  geste: Partial<GestionnairesGeste> & { style?: CSSProperties };
  onTeinte: (teinte: Teinte) => void;
  onEffacer: () => void;
}

/** Ce que l'on voit, sans état : la surface, puis la rangée des pastilles et « Effacer ». */
export function VueMiroir({ etat, geste, onTeinte, onEffacer }: VueMiroirProps) {
  const { x, y, largeur, hauteur } = VUE_MIROIR;
  return (
    <div className={styles.miroir}>
      <svg
        className={styles.surface}
        viewBox={`${x} ${y} ${largeur} ${hauteur}`}
        role="img"
        aria-label={TEXTES['nom-surface-miroir']}
        data-miroir="surface"
        {...geste}
      >
        <rect className={styles.fond} x={x + 1} y={y + 1} width={largeur - 2} height={hauteur - 2} rx={16} />
        <Axes />
        <g className={styles.traits}>
          {etat.traits.map((trait, i) => (
            <TraitMiroir key={i} trait={trait} />
          ))}
        </g>
      </svg>
      <div className={styles.rangee}>
        <div className={styles.pastilles}>
          {TEINTES.map((teinte) => (
            <button
              key={teinte}
              type="button"
              className={styles.pastille}
              aria-label={NOM_TEINTE[teinte]}
              aria-pressed={etat.teinte === teinte}
              data-teinte={teinte}
              onClick={() => onTeinte(teinte)}
            >
              <span className={`${styles.pastilleCouleur} ${styles[`fond-${teinte}`]}`} aria-hidden="true" />
            </button>
          ))}
        </div>
        <button type="button" className={`btn ${cadre.boutonContour} ${styles.effacer}`} onClick={onEffacer}>
          <Eraser size={18} aria-hidden="true" />
          {TEXTES.effacer}
        </button>
      </div>
    </div>
  );
}

export default function Miroir(_props: PartieProps) {
  const [etat, envoyer] = useReducer(reduireDessin, DESSIN_VIDE);
  const geste = useGeste(VUE_MIROIR, rappelsDessin(envoyer));
  return (
    <VueMiroir
      etat={etat}
      geste={geste}
      onTeinte={(teinte) => envoyer({ type: 'teinte', teinte })}
      onEffacer={() => envoyer({ type: 'effacer' })}
    />
  );
}

/** Un petit trait fixe, répété comme dans le jeu, en trois teintes : l'aperçu de l'écran de choix. */
const APERCU: Trait[] = [
  { teinte: 'bleu', points: [{ x: 170, y: 146 }, { x: 205, y: 128 }, { x: 250, y: 132 }, { x: 236, y: 98 }] },
  { teinte: 'vert', points: [{ x: 188, y: 120 }, { x: 206, y: 96 }, { x: 226, y: 80 }] },
  { teinte: 'ocre', points: [{ x: 268, y: 142 }, { x: 282, y: 124 }, { x: 272, y: 108 }] },
];

export function VignetteMiroir() {
  return (
    <svg viewBox={`0 0 ${VUE_MIROIR.largeur} ${VUE_MIROIR.hauteur}`} aria-hidden="true" focusable="false">
      <rect className={styles.fond} width={VUE_MIROIR.largeur} height={VUE_MIROIR.hauteur} />
      <g className={`${styles.traits} ${styles.traitsApercu}`}>
        {APERCU.map((trait, i) => (
          <TraitMiroir key={i} trait={trait} />
        ))}
      </g>
    </svg>
  );
}
