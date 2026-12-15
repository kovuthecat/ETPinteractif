import { useId } from 'react';
import { raisonsDeLaCarte, type Motivations } from './motivations';
import { D_MODIFIER, D_TITRE } from './textes';
import styles from './MesMotivations.module.css';

interface CarteMesRaisonsProps {
  /** Données de « Mes motivations », lues par l'appelant (la carte n'écrit rien). */
  motivations: Motivations;
  /**
   * « Modifier », à droite du titre. Absent au moment d'une envie : on n'y écrit pas (maquette
   * P17/S4, planche 2).
   */
  onModifier?: () => void;
}

/**
 * La carte « Mes raisons » (`motivations-guidees.md` §D ; maquette P17/S4, planches 1 et 3) : les
 * raisons mises en avant en tête, les autres dessous, plus petites ; chacune dans les mots de la
 * personne (sa précision si elle en a écrit une), **en entier** — aucune troncature, le texte passe
 * à la ligne. Aucune ligne sous le titre (choix de Thibault). Sans raison notée : rien (l'appelant
 * garde sa ligne « Noter mes raisons »).
 *
 * Réutilisable hors du module : S7 la pose comme outil « Mes raisons », à l'envie.
 */
export default function CarteMesRaisons({ motivations, onModifier }: CarteMesRaisonsProps) {
  const id = useId();
  const { enTete, autres } = raisonsDeLaCarte(motivations);
  if (enTete.length === 0) return null;
  return (
    <section className={`${styles.carte} card`} aria-labelledby={id}>
      <div className={styles.carteTete}>
        <h2 id={id} className={styles.carteTitre}>
          {D_TITRE}
        </h2>
        {onModifier && (
          <button type="button" className={styles.lien} onClick={onModifier}>
            {D_MODIFIER}
          </button>
        )}
      </div>
      <ul className={styles.enTete}>
        {enTete.map((r, i) => (
          <li key={`${r}-${i}`}>{r}</li>
        ))}
      </ul>
      {autres.length > 0 && (
        <ul className={styles.autres}>
          {autres.map((r, i) => (
            <li key={`${r}-${i}`}>{r}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
