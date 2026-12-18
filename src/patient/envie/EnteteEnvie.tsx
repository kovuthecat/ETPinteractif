import { useState } from 'react';
import { UNE_AUTRE_RAISON, VOUS_AVEZ_NOTE } from './textes';
import styles from './envie.module.css';

// Le curseur « Et maintenant ? » de la fin d'envie n'est plus ici (P18/S5, planche 6) : l'envie se mesure
// avec les onze cases, au début et à la fin — `EchelleEnvie` (`EcranEnvie.tsx`), le même composant.

interface EnteteEnvieProps {
  /** Raisons notées dans Mes motivations, dans l'ordre de la liste (lecture seule). */
  raisons: readonly string[];
}

/**
 * En-tête des sept phrases en « mode envie » (P7/S11 ; depuis P16/S7, atteintes par « Dire ce qui se
 * passe › » depuis l'exercice) : une raison de la personne. Aucune raison notée : pas de bloc (la
 * ligne « Noter mes raisons » est en bas de l'écran, posée par `PatientSituations`). Le curseur
 * « avant » n'est plus ici : c'est l'échelle facultative posée sur l'exercice (`EcranEnvie.tsx`).
 */
export default function EnteteEnvie({ raisons }: EnteteEnvieProps) {
  const [rang, setRang] = useState(0);
  const raison = raisons.length > 0 ? raisons[rang % raisons.length] : null;

  if (raison === null) return null;
  return (
    <section className={`${styles.raison} card`}>
      <p className={styles.raisonLibelle}>{VOUS_AVEZ_NOTE}</p>
      <p className={styles.raisonTexte} aria-live="polite">
        «&nbsp;{raison}&nbsp;»
      </p>
      {raisons.length > 1 && (
        <button type="button" className={styles.lien} onClick={() => setRang((r) => r + 1)}>
          {UNE_AUTRE_RAISON}
        </button>
      )}
    </section>
  );
}
