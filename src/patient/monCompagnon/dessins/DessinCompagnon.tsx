import { Fragment, type CSSProperties, type ReactElement } from 'react';
import { compagnonPour, estIdCompagnon, rangDansSorte, sorteDuDetail, type IdCompagnon } from '../catalogue';
import { DECORS_GENERES, DESSINS_GENERES } from './generes/index';
import mouvements from './mouvements.module.css';
import styles from './dessins.module.css';

export interface DessinCompagnonProps {
  /** Le compagnon du catalogue (`catalogue.ts`). */
  id: IdCompagnon;
  /** Stade dessiné, de 1 à 5. Hors de ces bornes, rien n'est dessiné (sans erreur). */
  stade: number;
  /** Numéro du détail « couleur » affiché (1 ou 5) ; null = teintes d'origine. Une autre valeur est ignorée. */
  couleur: number | null;
  /** Numéros des accessoires et décors choisis (2, 3, 4, 6, 7, 8). Un autre numéro est ignoré. */
  details: readonly number[];
  /** false dans les grilles de choix, true en tête d'Aujourd'hui et dans Mon parcours. */
  animer: boolean;
  /** `aria-label`, fourni par l'appelant : le dessin ne compose jamais de libellé (pas de « niveau » ici). */
  libelle: string;
  /** La taille vient de l'appelant. */
  className?: string;
}

/** Ordre de peinture des détails, quel que soit l'ordre de choix : celui des numéros. */
const DECORS = [4, 7, 8];
const ACCESSOIRES = [2, 3, 6];

/**
 * Le compagnon, en SVG inline, dessiné par les fichiers générés depuis la maquette (`generes/`,
 * P14/S1) : l'un de ses cinq stades, une couleur et des détails. Il ne sait rien des niveaux, des
 * points ni de ce que la personne a choisi : l'appelant lui passe des numéros. Aucune prop ne permet
 * un état triste, malade ou affaibli (`docs/patient/L3-tenir-ajouts.md` §0, §M).
 *
 * Ordre de peinture fixe, celui de `composer` dans la maquette : les décors (4, 7, 8) derrière, puis
 * la forme, puis les accessoires (2, 3, 6) ; un accessoire posé sur la tige se rend dans un groupe
 * `tige`, pour bouger avec elle. La palette (origine, couleur 1 ou 5) se pose en variables `--c<n>`
 * sur le `<svg>`. `data-id` et `data-famille` servent la feuille des mouvements, qui n'anime qu'un
 * `<svg>` portant la classe `anime`.
 *
 * Un id, un stade, un numéro ou une couleur inconnus sont ignorés sans erreur : les données viennent
 * du téléphone, une valeur abîmée ne doit jamais casser l'écran.
 */
export default function DessinCompagnon({ id, stade, couleur, details, animer, libelle, className }: DessinCompagnonProps) {
  const connu = estIdCompagnon(id);
  const dessin = connu ? DESSINS_GENERES[id] : undefined;
  const famille = connu ? compagnonPour(id).famille : undefined;
  const decors = famille ? DECORS_GENERES[famille] : [];
  const choisis = new Set(Array.isArray(details) ? details : []);

  const forme = Number.isInteger(stade) ? (dessin?.stades[stade - 1] ?? null) : null;
  const rangCouleur = typeof couleur === 'number' && sorteDuDetail(couleur) === 'couleur' ? rangDansSorte(couleur) : null;
  const palette = dessin?.palettes[rangCouleur === null ? 0 : rangCouleur + 1];

  const peindre = (numeros: readonly number[], rendu: (rang: number) => ReactElement | null) =>
    numeros.map((numero) => {
      const rang = rangDansSorte(numero);
      const element = choisis.has(numero) && rang !== null ? rendu(rang) : null;
      return element && <Fragment key={numero}>{element}</Fragment>;
    });

  const classes = [styles.dessin, animer ? mouvements.anime : undefined, className].filter(Boolean).join(' ');

  return (
    <svg
      className={classes}
      viewBox="0 0 64 64"
      role="img"
      aria-label={libelle}
      data-id={connu ? id : undefined}
      data-famille={famille}
      data-stade={stade}
      style={palette as CSSProperties | undefined}
    >
      {peindre(DECORS, (rang) => decors[rang] ?? null)}
      {forme}
      {peindre(ACCESSOIRES, (rang) => {
        const accessoire = dessin?.accessoires[rang];
        if (!accessoire) return null;
        return accessoire.surTige ? <g className={mouvements.tige}>{accessoire.element}</g> : accessoire.element;
      })}
    </svg>
  );
}
