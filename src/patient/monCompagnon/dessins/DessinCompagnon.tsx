import type { ReactElement } from 'react';
import type { Famille } from '../catalogue';
import { ACCESSOIRES, DECORS, DETAILS, SUR_TIGE } from './details';
import { FORMES, type StadeDessin, type VarianteDessin } from './formes';
import styles from './dessins.module.css';

export type { FamilleDessin, StadeDessin, VarianteDessin } from './formes';

export interface DessinCompagnonProps {
  /** La famille du catalogue (`catalogue.ts`). */
  famille: Famille;
  /** 1 = premier compagnon de la famille (ids maquette c-<famille>-b-*), 2 = second (c-<famille>2-b-*). */
  variante: VarianteDessin;
  stade: StadeDessin;
  /** Numéro du détail « couleur » affiché ; null = teintes d'origine. Une autre valeur est ignorée. */
  couleur: 1 | 5 | null;
  /** Numéros des accessoires et décors choisis (2, 3, 4, 6, 7, 8). Un autre numéro est ignoré. */
  details: readonly number[];
  /** false dans les grilles de choix, true en tête d'Aujourd'hui et dans Mon parcours. */
  animer: boolean;
  /** `aria-label`, fourni par l'appelant : le dessin ne compose jamais de libellé (pas de « niveau » ici). */
  libelle: string;
  /** La taille vient de l'appelant. */
  className?: string;
}

const TEINTES: Record<Famille, Record<1 | 5, string>> = {
  vivant: { 1: styles.teinteVivant1, 5: styles.teinteVivant5 },
  plante: { 1: styles.teintePlante1, 5: styles.teintePlante5 },
  abstrait: { 1: styles.teinteAbstrait1, 5: styles.teinteAbstrait5 },
};

const ANIMATIONS: Record<Famille, string> = {
  vivant: styles.animeVivant,
  plante: styles.animePlante,
  abstrait: styles.animeAbstrait,
};

/**
 * Le compagnon, en SVG inline : une famille, l'un de ses deux compagnons, l'un de ses cinq stades,
 * une couleur et des détails. Il ne sait rien des niveaux, des points ni de ce que la personne a
 * choisi : l'appelant lui passe des numéros. Aucune prop ne permet un état triste, malade ou
 * affaibli (`docs/patient/L3-tenir-ajouts.md` §0, §M).
 *
 * Ordre de peinture fixe : la forme, puis les décors (4, 7, 8), puis les accessoires (2, 3, 6), quel
 * que soit l'ordre de choix des détails : l'image ne dépend pas de l'ordre dans lequel la personne a
 * choisi. Un numéro ou une couleur inconnus sont ignorés sans erreur : les données viennent du
 * téléphone, une valeur abîmée ne doit jamais casser l'écran.
 */
export default function DessinCompagnon({
  famille,
  variante,
  stade,
  couleur,
  details,
  animer,
  libelle,
  className,
}: DessinCompagnonProps) {
  const forme = FORMES[famille]?.[variante]?.[stade] ?? null;
  const catalogue = DETAILS[famille] ?? {};
  const choisis = new Set(Array.isArray(details) ? details : []);
  const teinte = couleur === 1 || couleur === 5 ? TEINTES[famille]?.[couleur] : undefined;
  const classes = [styles.dessin, teinte, animer ? ANIMATIONS[famille] : undefined, className]
    .filter(Boolean)
    .join(' ');

  const poser = (numero: number): ReactElement | null => {
    if (!choisis.has(numero) || !catalogue[numero]) return null;
    const detail = catalogue[numero];
    // Un détail posé sur la tige se rend dans son propre groupe de tige, pour bouger avec elle.
    return SUR_TIGE[famille]?.includes(numero) ? (
      <g key={numero} className={styles.planteTige}>
        {detail}
      </g>
    ) : (
      <g key={numero}>{detail}</g>
    );
  };

  return (
    <svg
      className={classes}
      viewBox="0 0 64 64"
      role="img"
      aria-label={libelle}
      data-famille={famille}
      data-variante={variante}
      data-stade={stade}
    >
      {forme}
      {DECORS.map(poser)}
      {ACCESSOIRES.map(poser)}
    </svg>
  );
}
