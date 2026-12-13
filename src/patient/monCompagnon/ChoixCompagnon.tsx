import { COMPAGNONS, descriptionCompagnon, descriptionImage, type IdCompagnon } from './catalogue';
import DessinCompagnon from './dessins/DessinCompagnon';
import type { EtatCompagnon } from './etat';
import { STADE_MAX, couleurAffichee, detailsAffiches } from './regles';
import styles from './monCompagnon.module.css';

/** Mot posé sous le compagnon actuel, dans l'écran « Changer de compagnon » (planche 8). */
export const LE_VOTRE = 'le vôtre';

interface ImageCompagnonProps {
  id: IdCompagnon;
  /** Détails choisis pour CE compagnon, dans l'ordre de choix (sa propre liste). */
  choisis: readonly number[];
  stade: number;
  animer: boolean;
  /** Option d'une grille de choix : le libellé ne dit pas « Votre compagnon ». */
  enOption?: boolean;
  className?: string;
}

/**
 * Un compagnon dessiné, avec ses propres détails : la couleur affichée et les accessoires et décors
 * se calculent par `regles.ts`, le libellé par `descriptionImage` (`descriptionCompagnon` pour une
 * option) — jamais de chiffre de niveau : l'image reste à l'écran quand points et niveaux sont masqués.
 */
export function ImageCompagnon({ id, choisis, stade, animer, enOption = false, className }: ImageCompagnonProps) {
  const couleur = couleurAffichee(choisis);
  const details = detailsAffiches(choisis);
  const stadeDessin = Math.min(STADE_MAX, Math.max(1, Math.floor(stade)));
  const decrits = couleur === null ? details : [couleur, ...details];
  return (
    <DessinCompagnon
      id={id}
      stade={stadeDessin}
      couleur={couleur}
      details={details}
      animer={animer}
      libelle={enOption ? descriptionCompagnon(id, decrits) : descriptionImage(id, decrits)}
      className={className}
    />
  );
}

interface ChoixCompagnonProps {
  etat: EtatCompagnon;
  /** Stade atteint par la personne : tous se montrent à ce stade (choisir ne fait pas repartir de zéro). */
  stade: number;
  /** L'option touchée, ou `null`. */
  selection: IdCompagnon | null;
  onSelection: (id: IdCompagnon) => void;
}

/**
 * La grille des vingt-quatre compagnons (planches 5 et 8), partagée par la carte d'Aujourd'hui et
 * l'écran de Mon parcours : dans l'ordre du catalogue, par famille, à la suite (P14/S2 ; le
 * regroupement par famille, titres compris, vient avec P14/S3). Chaque
 * option montre ce compagnon avec ses propres détails déjà choisis (rien ne se perd, cela se voit),
 * immobile. Le compagnon actuel porte « le vôtre ». Toucher une option la sélectionne ; c'est
 * l'appelant qui valide (« Choisir »).
 */
export default function ChoixCompagnon({ etat, stade, selection, onSelection }: ChoixCompagnonProps) {
  return (
    <div className={styles.choix}>
      <div className={styles.grille}>
        {COMPAGNONS.map(({ id }) => {
          const touche = selection === id;
          const actuel = etat.choisi === id;
          return (
            <button
              key={id}
              type="button"
              className={`${styles.option} ${touche ? styles.optionTouchee : ''}`}
              aria-pressed={touche}
              onClick={() => onSelection(id)}
            >
              <ImageCompagnon
                id={id}
                choisis={etat.details[id] ?? []}
                stade={stade}
                animer={false}
                enOption
                className={styles.optionDessin}
              />
              {actuel && <span className={styles.marque}>{LE_VOTRE}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
