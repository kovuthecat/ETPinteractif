import { useId, useState } from 'react';
import {
  BORNE_MAX,
  BORNE_MIN,
  PASSER,
  QUESTION_AVANT,
  UNE_AUTRE_RAISON,
  VOUS_AVEZ_NOTE,
} from './textes';
import styles from './envie.module.css';

interface CurseurEnvieProps {
  question: string;
  /** `null` tant que la personne n'a pas touché le curseur : aucun chiffre, aucun bouton affiché. */
  valeur: number | null;
  onChange: (valeur: number) => void;
  onPasser: () => void;
}

/**
 * Curseur de l'envie, de 0 à 10, bornes écrites, **sans réglage par défaut**
 * (`L3-tenir-ajouts.md` §J). Un `<input type="range">` a toujours une valeur : tant que la
 * personne n'a pas touché, son bouton est masqué et aucun chiffre ne s'affiche. Un appui sur la
 * piste à l'endroit exact de la valeur interne ne déclenche pas `change` : le clic la prend
 * alors comme réponse.
 */
export function CurseurEnvie({ question, valeur, onChange, onPasser }: CurseurEnvieProps) {
  const id = useId();
  return (
    <div className={`${styles.curseurBloc} card`}>
      <p id={id} className={styles.question}>
        {question}
      </p>
      <div className={styles.echelle}>
        <input
          type="range"
          min={0}
          max={10}
          step={1}
          className={`${styles.curseur}${valeur === null ? ` ${styles.curseurVide}` : ''}`}
          value={valeur ?? 5}
          aria-labelledby={id}
          aria-valuetext={valeur === null ? 'pas encore réglé' : `${valeur} sur 10`}
          onChange={(e) => onChange(Number(e.target.value))}
          onClick={(e) => {
            if (valeur === null) onChange(Number(e.currentTarget.value));
          }}
        />
        <p className={styles.valeur} aria-hidden="true">
          {valeur ?? ''}
        </p>
      </div>
      <div className={styles.bornes} aria-hidden="true">
        <span>{BORNE_MIN}</span>
        <span>{BORNE_MAX}</span>
      </div>
      <button type="button" className={styles.lien} onClick={onPasser}>
        {PASSER}
      </button>
    </div>
  );
}

interface EnteteEnvieProps {
  /** Raisons notées dans Mes motivations, dans l'ordre de la liste (lecture seule). */
  raisons: readonly string[];
  /** Curseur d'avant : valeur (ou `null`), et s'il a été passé. */
  avant: number | null;
  avantPasse: boolean;
  onAvant: (valeur: number) => void;
  onPasserAvant: () => void;
}

/**
 * En-tête de Mes outils en « mode envie » (arrivée par « J'ai une envie de fumer », P7/S11) :
 * une raison de la personne, puis le curseur « Votre envie, en ce moment ? ». Aucune raison
 * notée : pas de bloc (la ligne « Noter mes raisons » est en bas de l'écran, posée par
 * `PatientSituations`). Passer le curseur ne change rien à la suite.
 */
export default function EnteteEnvie({ raisons, avant, avantPasse, onAvant, onPasserAvant }: EnteteEnvieProps) {
  const [rang, setRang] = useState(0);
  const raison = raisons.length > 0 ? raisons[rang % raisons.length] : null;

  return (
    <>
      {raison !== null && (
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
      )}
      {!avantPasse && <CurseurEnvie question={QUESTION_AVANT} valeur={avant} onChange={onAvant} onPasser={onPasserAvant} />}
    </>
  );
}
