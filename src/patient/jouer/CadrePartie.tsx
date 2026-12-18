import { TEXTES } from './textes';
import type { DefJeu, PartieProps } from './types';
import styles from './jouer.module.css';

interface CadrePartieProps extends PartieProps {
  jeu: DefJeu;
  /** Numéro de la partie : `key` du jeu, une partie neuve à chaque changement. */
  partie: number;
  /** La grille est finie : le motif achevé reste à l'écran, « Une autre grille » dessous. */
  fini: boolean;
  /** La phrase des trois minutes est à l'écran. */
  repere: boolean;
  onAutreGrille: () => void;
}

/**
 * Le cadre d'une partie (P13/S6 ; Forme arrêtée, planches 6-A et 7-B) : la zone de jeu dans la
 * hauteur jouable, sous la consigne du jeu (P18/S6 : la ligne de l'écran de choix, `jeu.ligne`, redite en
 * tête de chaque jeu, qui s'ouvrait sans dire quoi faire) ; à la fin d'une grille, le motif achevé seul, et « Une autre grille » (bouton
 * contour) dessous — aucun mot, ni score, ni temps ; la phrase des trois minutes, hors du flux,
 * sous le jeu sans le décaler. Aucun bouton de sortie : « Retour » et « J'ai terminé » sont ceux
 * du cadre de l'outil. Sans état : tout vient de `Jouer`.
 */
export default function CadrePartie({
  jeu,
  partie,
  fini,
  repere,
  hasard,
  mouvementReduit,
  surFin,
  onAutreGrille,
}: CadrePartieProps) {
  const Partie = jeu.Partie;
  return (
    <section className={styles.partie} data-jouer="partie" data-jeu={jeu.id} aria-label={jeu.nom}>
      <p className={styles.consigne} data-jouer="consigne">
        {jeu.ligne}
      </p>
      <div className={styles.zoneJeu}>
        <Partie key={partie} hasard={hasard} mouvementReduit={mouvementReduit} surFin={surFin} />
      </div>
      {fini && (
        <button type="button" className={`btn ${styles.boutonContour} ${styles.autreGrille}`} onClick={onAutreGrille}>
          {TEXTES['autre-grille']}
        </button>
      )}
      {/* Annoncée au lecteur d'écran quand elle paraît ; vide, elle ne prend aucune place. */}
      <p className={styles.repere} role="status" data-jouer="repere">
        {repere ? TEXTES['trois-minutes'] : ''}
      </p>
    </section>
  );
}
