import { ChevronRight } from 'lucide-react';
import { jeuxDisponibles } from './jeux';
import { TEXTES } from './textes';
import type { DefJeu } from './types';
import styles from './jouer.module.css';

interface ChoixJeuProps {
  /** Tous les jeux ; seuls ceux dont le drapeau `disponible` est vrai sont proposés. */
  jeux: readonly DefJeu[];
  onChoisir: (id: DefJeu['id']) => void;
}

/**
 * L'écran de choix de « Jouer » (Forme arrêtée, planche 1-B) : le titre, la durée proposée dessous
 * (arbitrage n° 3, a), puis une liste — un aperçu, le nom, la ligne qui dit le geste, un chevron —
 * et rien d'autre. Toucher une ligne ouvre le jeu dans le même cadre.
 */
export default function ChoixJeu({ jeux, onChoisir }: ChoixJeuProps) {
  return (
    <section className={styles.choix} data-jouer="choix">
      <div className={styles.choixTete}>
        <h2 className={styles.choixTitre}>{TEXTES['choix-titre']}</h2>
        <p className={styles.choixDuree}>{TEXTES['choix-duree']}</p>
      </div>
      <ul className={styles.listeJeux}>
        {jeuxDisponibles(jeux).map((jeu) => (
          <li key={jeu.id}>
            <button type="button" className={styles.ligneJeu} data-jeu={jeu.id} onClick={() => onChoisir(jeu.id)}>
              <span className={styles.apercu} aria-hidden="true">
                <jeu.Vignette />
              </span>
              <span className={styles.texteJeu}>
                <span className={styles.nomJeu}>{jeu.nom}</span>
                <span className={styles.ligneGeste}>{jeu.ligne}</span>
              </span>
              <ChevronRight className={styles.chevron} size={20} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
