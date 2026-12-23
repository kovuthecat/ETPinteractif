import { useEffect, useId, useRef } from 'react';
import type { Jour } from '../objectif/objectif';
import { ENCOURAGEMENT, GESTES_PREMIER_JOUR, TITRE_PREMIER_JOUR, useJourJ } from './etatJourJ';
import styles from './PremierJour.module.css';

interface PremierJourProps {
  jour: Jour;
  /** « J'arrête aujourd'hui » vient d'être touché : sa carte a disparu, le titre reçoit le focus. */
  prendreFocus?: boolean;
}

/**
 * « Mon premier jour » (P23/S9) : le mot d'encouragement et quatre gestes à cocher, sur l'accueil
 * jusqu'au soir. Cocher ne sert qu'à la personne : rien n'est compté, rien n'est dit de ce qui reste.
 */
export default function PremierJour({ jour, prendreFocus = false }: PremierJourProps) {
  const id = useId();
  const titreRef = useRef<HTMLHeadingElement>(null);
  const { gestes, basculer } = useJourJ(jour);

  useEffect(() => {
    if (prendreFocus) titreRef.current?.focus();
  }, [prendreFocus]);

  return (
    <section className={`card ${styles.carte}`} aria-labelledby={`${id}-titre`} data-premier-jour="">
      <h2 id={`${id}-titre`} ref={titreRef} tabIndex={-1} className={styles.titre}>
        {TITRE_PREMIER_JOUR}
      </h2>
      <p className={styles.encouragement}>{ENCOURAGEMENT}</p>
      <ul className={styles.gestes}>
        {GESTES_PREMIER_JOUR.map((geste, i) => (
          <li key={geste}>
            <label className={styles.geste}>
              <input type="checkbox" checked={gestes.includes(i)} onChange={() => basculer(i)} />
              <span>{geste}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
