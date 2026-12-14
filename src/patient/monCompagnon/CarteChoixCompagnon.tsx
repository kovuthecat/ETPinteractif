import { useId, useState } from 'react';
import type { IdCompagnon } from './catalogue';
import ChoixCompagnon from './ChoixCompagnon';
import type { EtatCompagnon } from './etat';
import styles from './monCompagnon.module.css';

export const TITRE_CARTE_COMPAGNON = 'Choisir un compagnon';
export const PHRASE_CARTE_COMPAGNON = 'Il grandit avec vos niveaux. Vous pourrez en changer sans rien perdre.';
export const CHOISIR = 'Choisir';
export const PLUS_TARD_COMPAGNON = 'Plus tard';

interface CarteChoixCompagnonProps {
  etat: EtatCompagnon;
  /** Stade atteint : les vingt-quatre options se montrent à ce stade. */
  stade: number;
  /** « Choisir », une option touchée : l'appelant écrit le choix (`choisirCompagnon`). */
  onChoisir: (id: IdCompagnon) => void;
  /** « Plus tard » : l'appelant écrit le report (`reporterChoix`) ; la carte ne revient plus. */
  onPlusTard: () => void;
}

/**
 * La carte « Choisir un compagnon », sur Aujourd'hui (planche 5, choix A) : même gabarit que la
 * carte « Où en êtes-vous ? » de l'objectif. Proposée, jamais imposée : « Plus tard » la retire de
 * l'accueil pour de bon, le choix attend dans Mon parcours. Aucun chiffre : rien ne change quand
 * points et niveaux sont masqués.
 */
export default function CarteChoixCompagnon({ etat, stade, onChoisir, onPlusTard }: CarteChoixCompagnonProps) {
  const id = useId();
  const [selection, setSelection] = useState<IdCompagnon | null>(null);

  return (
    <section className={`card ${styles.carte}`} aria-labelledby={`${id}-titre`} data-carte-compagnon="">
      <h2 id={`${id}-titre`} className={styles.titre}>
        {TITRE_CARTE_COMPAGNON}
      </h2>
      <p className={styles.phrase}>{PHRASE_CARTE_COMPAGNON}</p>
      <ChoixCompagnon etat={etat} stade={stade} selection={selection} onSelection={setSelection} />
      <div className={styles.actions}>
        <button
          type="button"
          className="btn btn--primary"
          disabled={selection === null}
          onClick={() => selection !== null && onChoisir(selection)}
        >
          {CHOISIR}
        </button>
        <button type="button" className="btn btn--tertiary" onClick={onPlusTard}>
          {PLUS_TARD_COMPAGNON}
        </button>
      </div>
    </section>
  );
}
