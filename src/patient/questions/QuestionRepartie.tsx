import { ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Item, TestId, Valeurs } from '../tests/banque';
import { prochaineQuestion } from '../tests/moteur';
import { Question } from '../tests/Question';
import { useReponses } from '../tests/useReponses';
import styles from './QuestionRepartie.module.css';

/**
 * La question à poser à l'arrivée sur l'écran, ou `null` quand il n'y en a plus : la carte ne rend
 * alors rien (prédicat pur, P16/S1 — seule source de la condition, lue aussi par la carte du moment
 * d'Aujourd'hui).
 */
export function questionAPoser(
  valeurs: Valeurs,
  questionsPassees: Readonly<Record<string, string>>,
  test?: TestId,
): Item | null {
  return prochaineQuestion(valeurs, questionsPassees, test);
}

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
  const [item] = useState<Item | null>(() => questionAPoser(valeurs, etat.questionsPassees, test));
  const [brouillon, setBrouillon] = useState<number | undefined>(undefined);
  const [issue, setIssue] = useState<Issue | null>(null);
  // Repliée à chaque affichage : état local, jamais persisté.
  const [ouverte, setOuverte] = useState(false);
  const corps = useRef<HTMLDivElement>(null);

  const accuseRef = useRef<HTMLParagraphElement>(null);

  // À l'ouverture, le focus passe sur la question.
  useEffect(() => {
    if (ouverte) corps.current?.focus();
  }, [ouverte]);

  // Après « Valider » ou « Passer » (D43) : la question se replie en une ligne, la page raccourcit et
  // le bouton touché disparaît. L'accusé est ramené dans l'écran et reçoit le focus, pour être vu.
  useEffect(() => {
    if (issue === null) return;
    accuseRef.current?.scrollIntoView({ block: 'nearest' });
    accuseRef.current?.focus({ preventScroll: true });
  }, [issue]);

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
      {/* à revalider (Thibault) : titre de la carte (ligne repliée) */}
      <h2 id="question-repartie-titre" className={styles.titre}>
        <button
          type="button"
          className={styles.ligne}
          aria-expanded={ouverte}
          aria-controls="question-repartie-corps"
          onClick={() => setOuverte((o) => !o)}
        >
          <span>Une question pour mieux vous connaître</span>
          <ChevronRight size={20} aria-hidden="true" className={`${styles.chevron} ${ouverte ? styles.ouvert : ''}`} />
        </button>
      </h2>

      {!ouverte ? null : issue === null ? (
        <div id="question-repartie-corps" ref={corps} tabIndex={-1} className={styles.corps}>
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
        </div>
      ) : (
        // à revalider (Thibault) : accusés de réception
        <p id="question-repartie-corps" ref={accuseRef} tabIndex={-1} className={styles.accuse} role="status">
          {issue === 'repondue' ? "Merci, c'est noté." : "D'accord, on y reviendra peut-être une autre fois."}
        </p>
      )}
    </section>
  );
}
