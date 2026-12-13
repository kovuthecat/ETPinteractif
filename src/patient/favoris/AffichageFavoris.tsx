import { Star } from 'lucide-react';
import type { Outil } from '../../content/tabac/outils';
import styles from './AffichageFavoris.module.css';

/**
 * L'étoile d'un outil et le bloc « Mes favoris » de la racine de Mes outils (P12/S10 ;
 * `docs/patient/BRIEF.md`, bloc « Favoris »). Composants sans état : la liste, son ordre et le doublon
 * avec « Pour vous » viennent de `favoris.ts`, le câblage de `PatientSituations`.
 */

// à revalider (Thibault) : libellés des favoris (les mots de la maquette, planche 7).
export const MES_FAVORIS = 'Mes favoris';
export const AJOUTER_FAVORI = 'Ajouter aux favoris';
export const RETIRER_FAVORI = 'Retirer des favoris';
// à revalider (Thibault) : le favori ne sera pas gardé (stockage indisponible), sur le modèle de
// `ECRITURE_IMPOSSIBLE` (`objectif/textes.ts`).
export const FAVORI_NON_GARDE =
  "Ce favori n'a pas pu être enregistré sur cet appareil : il compte jusqu'à ce que vous fermiez l'app.";

/** Ce que dit la zone d'annonce après un appui sur une étoile. */
export function annonceFavori(titre: string, ajoute: boolean): string {
  return ajoute ? `« ${titre} » est ajouté à vos favoris.` : `« ${titre} » est retiré de vos favoris.`;
}

interface EtoileFavoriProps {
  /** Titre de l'outil : le nom que l'étoile dit à un lecteur d'écran. */
  titre: string;
  favori: boolean;
  onBasculer: () => void;
}

/**
 * Bouton à bascule (`aria-pressed`), cible de 44 px. Vide : « Ajouter aux favoris » ; pleine :
 * « Retirer des favoris » ; le nom de l'outil est dans le libellé. Les deux étoiles d'un même outil
 * (carte, barre) disent toujours la même chose : elles lisent la même liste.
 */
export function EtoileFavori({ titre, favori, onBasculer }: EtoileFavoriProps) {
  return (
    <button
      type="button"
      className={styles.etoile}
      aria-pressed={favori}
      aria-label={`${favori ? RETIRER_FAVORI : AJOUTER_FAVORI} : ${titre}`}
      onClick={onBasculer}
    >
      <Star size={24} aria-hidden="true" fill={favori ? 'currentColor' : 'none'} />
    </button>
  );
}

interface BlocFavorisProps {
  /** Les favoris à montrer, déjà dans l'ordre et sans ceux de « Pour vous » (`favorisAffichables`). */
  outils: readonly Outil[];
  /** Ouvre l'outil par le même chemin que « Pour vous » (qui garde le mode envie). */
  onOuvrir: (id: string) => void;
  /** L'étoile pleine d'une ligne le retire. */
  onRetirer: (outil: Outil) => void;
}

/** « Mes favoris » : une ligne par favori ; sans aucun favori à montrer, rien du tout (pas de titre vide). */
export function BlocFavoris({ outils, onOuvrir, onRetirer }: BlocFavorisProps) {
  if (outils.length === 0) return null;
  return (
    <section className={`${styles.bloc} card`} aria-labelledby="mes-favoris-titre">
      <h2 id="mes-favoris-titre" className={styles.titre}>
        {MES_FAVORIS}
      </h2>
      <ul className={styles.liste}>
        {outils.map((outil) => (
          <li key={outil.id} className={styles.ligne}>
            <button type="button" className={styles.ouvrir} onClick={() => onOuvrir(outil.id)}>
              {outil.titre}
            </button>
            <EtoileFavori titre={outil.titre} favori onBasculer={() => onRetirer(outil)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
