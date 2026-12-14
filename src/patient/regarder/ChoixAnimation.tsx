import { animationsDisponibles } from './animations';
import { TEXTES, indiceAnimation, nomAnimation } from './textes';
import type { DefAnimation } from './types';
import styles from './regarder.module.css';

interface ChoixAnimationProps {
  /** Toutes les animations ; seules celles dont le drapeau `disponible` est vrai sont proposées. */
  animations: readonly DefAnimation[];
  mouvementReduit: boolean;
  onChoisir: (animation: DefAnimation) => void;
}

/**
 * L'écran de choix de « Regarder » (Forme arrêtée, planche 1, une liste) : le titre, la durée juste
 * dessous (arbitrage n° 3, a), puis une tuile par animation — un seul bouton : la vignette fixe à
 * gauche, le nom et sa ligne à droite. Toucher une tuile lance l'animation au début de sa séquence.
 */
export default function ChoixAnimation({ animations, mouvementReduit, onChoisir }: ChoixAnimationProps) {
  return (
    <section className={styles.choix} data-regarder="choix">
      <div className={styles.choixTete}>
        <h2 className={styles.choixTitre}>{TEXTES['choix-titre']}</h2>
        <p className={styles.choixDuree}>{TEXTES['choix-duree']}</p>
      </div>
      <ul className={styles.tuiles}>
        {animationsDisponibles(animations).map((animation) => (
          <li key={animation.id}>
            <button
              type="button"
              className={styles.tuile}
              data-animation={animation.id}
              onClick={() => onChoisir(animation)}
            >
              <span className={styles.vignette} aria-hidden="true">
                <animation.Vignette />
              </span>
              <span className={styles.texteTuile}>
                <span className={styles.nomTuile}>{nomAnimation(animation.id)}</span>
                <span className={styles.indiceTuile}>{indiceAnimation(animation.id, mouvementReduit)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
