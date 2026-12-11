import { useId, useState } from 'react';
import {
  COMMENCER,
  JE_NE_SAIS_PAS,
  MOTS_A_NOMMER,
  NOMMER_CHAMP,
  NOMMER_CONSIGNE,
  NOMMER_QUESTION,
} from './textes';
import styles from './envie.module.css';

interface NommerDabordProps {
  /** Titre de l'outil (« Surfer sur l'envie »). */
  titre: string;
  /** La personne a nommé ce qui vient avec l'envie : le minuteur démarre, le mot rappelé au-dessus. */
  onCommencer: (mot: string) => void;
  /** « Je ne sais pas » : le minuteur, tel qu'il est. */
  onPasser: () => void;
}

/**
 * « Nommer d'abord » (planche 6, variante A ; mots de `L3-tenir-ajouts.md` §P) : avant le
 * minuteur de « Surfer sur l'envie », dans l'app patient seulement, la personne choisit ou écrit
 * ce qui vient avec l'envie. Le composant partagé (`MinuteurGuide`) ne change pas : le mot est
 * rappelé au-dessus de lui, dans l'habillage patient. Le mot n'est pas enregistré.
 */
export default function NommerDabord({ titre, onCommencer, onPasser }: NommerDabordProps) {
  // Un mot proposé OU un mot écrit : choisir l'un efface l'autre.
  const [puce, setPuce] = useState<string | null>(null);
  const [libre, setLibre] = useState('');
  const idQuestion = useId();
  const choisi = libre.trim() || puce || '';

  return (
    <section className={`${styles.curseurBloc} card`} aria-labelledby={idQuestion}>
      <p className={styles.raisonLibelle}>{titre}</p>
      <h2 id={idQuestion} className={styles.question}>
        {NOMMER_QUESTION}
      </h2>
      <p className={styles.consigne}>{NOMMER_CONSIGNE}</p>
      <div className={styles.puces}>
        {MOTS_A_NOMMER.map((m) => (
          <button
            key={m}
            type="button"
            className={styles.puce}
            aria-pressed={puce === m}
            onClick={() => {
              setPuce(puce === m ? null : m);
              setLibre('');
            }}
          >
            {m}
          </button>
        ))}
      </div>
      <input
        type="text"
        className={styles.champ}
        maxLength={40}
        value={libre}
        placeholder={NOMMER_CHAMP}
        aria-label={NOMMER_CHAMP}
        onChange={(e) => {
          setLibre(e.target.value);
          setPuce(null);
        }}
      />
      <div className={styles.actions}>
        <button type="button" className="btn btn--primary" disabled={choisi === ''} onClick={() => onCommencer(choisi)}>
          {COMMENCER}
        </button>
        <button type="button" className={styles.lien} onClick={onPasser}>
          {JE_NE_SAIS_PAS}
        </button>
      </div>
    </section>
  );
}
