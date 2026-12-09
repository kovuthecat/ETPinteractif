import { useState } from 'react';
import type { Item, TestId } from '../tests/banque';
import { prochaineQuestion } from '../tests/moteur';
import { Question } from '../tests/Question';
import { useReponses } from '../tests/useReponses';
import styles from './QuestionRepartie.module.css';

interface Props {
  /** Restreint la question à un seul test ; absent : tous tests confondus (Aujourd'hui). */
  test?: TestId;
}

type Issue = 'repondue' | 'passee';

/**
 * Pose UNE question issue des tests, là où elle tombe à propos. La question est demandée à
 * `prochaineQuestion` (moteur) à l'arrivée sur l'écran puis figée : valider ou passer ne fait pas
 * surgir la suivante, qui attend la prochaine visite de l'écran.
 *
 * Aucun test nommé, aucun score, aucune restitution ici (L1-se-comprendre.md §F) : `Question`
 * porte le texte et le mode de réponse d'origine, `useReponses` l'écriture.
 */
export default function QuestionRepartie({ test }: Props) {
  const { etat, valeurs, enregistrerReponse, passerQuestion } = useReponses();
  // Figée à l'arrivée : un état initial paresseux, jamais recalculé.
  const [item] = useState<Item | null>(() => prochaineQuestion(valeurs, etat.questionsPassees, test));
  const [brouillon, setBrouillon] = useState<number | undefined>(undefined);
  const [issue, setIssue] = useState<Issue | null>(null);

  if (item === null) return null;

  function valider() {
    if (brouillon === undefined || item === null) return;
    // L'accusé n'est montré que si la réponse est réellement enregistrée.
    if (enregistrerReponse(item, brouillon).ok) setIssue('repondue');
  }

  function passer() {
    if (item === null) return;
    if (passerQuestion(item).ok) setIssue('passee');
  }

  return (
    <section className={`${styles.carte} card`} aria-labelledby="question-repartie-titre">
      {/* à revalider (Thibault) : titre de la carte */}
      <h2 id="question-repartie-titre" className={styles.titre}>
        Une question pour mieux vous connaître
      </h2>

      {issue === null ? (
        <>
          <Question item={item} valeur={brouillon} onChange={setBrouillon} />
          <div className={styles.actions}>
            <button type="button" className="btn btn--primary" disabled={brouillon === undefined} onClick={valider}>
              Valider
            </button>
            <button type="button" className="btn btn--ghost" onClick={passer}>
              Passer
            </button>
          </div>
          {/* à revalider (Thibault) : à quoi sert la réponse, et où la retrouver */}
          <p className={styles.explication}>
            Votre réponse sert à mettre en avant les outils qui vous correspondent le mieux. Elle reste sur votre
            téléphone, et vous la retrouverez dans Mon parcours, Mon profil.
          </p>
        </>
      ) : (
        // à revalider (Thibault) : accusés de réception
        <p className={styles.accuse} role="status">
          {issue === 'repondue' ? "Merci, c'est noté." : "D'accord, on y reviendra peut-être une autre fois."}
        </p>
      )}
    </section>
  );
}
