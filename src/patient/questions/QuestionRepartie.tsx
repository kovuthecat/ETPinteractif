import { ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Item, TestId, Valeurs } from '../tests/banque';
import { prochaineQuestion } from '../tests/moteur';
import { Question } from '../tests/Question';
import type { EtatReponses } from '../tests/reponses';
import { useReponses } from '../tests/useReponses';
import { jourLocal, type Jour } from '../objectif/objectif';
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

/**
 * Une question a-t-elle déjà eu sa réponse, ou été passée, ce jour-là ? Aujourd'hui n'en pose qu'une
 * par jour (P22/S7) : la suivante attend le lendemain. Lu des dates déjà enregistrées, rien de plus
 * n'est gardé ; un test rempli en entier le même jour compte aussi.
 */
export function questionFaiteLe(etat: Pick<EtatReponses, 'reponses' | 'questionsPassees'>, jour: Jour): boolean {
  const dates = [...Object.values(etat.reponses).map((r) => r.date), ...Object.values(etat.questionsPassees)];
  return dates.some((date) => jourLocal(new Date(date)) === jour);
}

// à revalider (Thibault) : titre de la carte
export const TITRE_QUESTION = 'Une question pour mieux vous connaître';
// à revalider (Thibault) : accusés de réception
export const ACCUSE_REPONDUE = "Merci, c'est noté.";
export const ACCUSE_PASSEE = "D'accord, on y reviendra peut-être une autre fois.";

interface Props {
  /** Restreint la question à un seul test ; absent : tous tests confondus (Aujourd'hui). */
  test?: TestId;
  /** La question se montre d'emblée, sous un titre simple (carte « Ensuite » d'Aujourd'hui, P22/S7). */
  depliee?: boolean;
  /** Répondue ou passée : les réponses à jour, et l'accusé à dire. */
  onFait?: (etat: EtatReponses, accuse: string) => void;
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
export default function QuestionRepartie({ test, depliee = false, onFait }: Props) {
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
    const resultat = enregistrerReponse(item, brouillon);
    if (!resultat.ok) return;
    setIssue('repondue');
    onFait?.(resultat.etat, ACCUSE_REPONDUE);
  }

  function passer() {
    if (item === null) return;
    const resultat = passerQuestion(item);
    if (!resultat.ok) return;
    setIssue('passee');
    onFait?.(resultat.etat, ACCUSE_PASSEE);
  }

  return (
    <section className={`${styles.carte} card`} aria-labelledby="question-repartie-titre">
      <h2 id="question-repartie-titre" className={styles.titre}>
        {depliee ? (
          TITRE_QUESTION
        ) : (
          <button
            type="button"
            className={styles.ligne}
            aria-expanded={ouverte}
            aria-controls="question-repartie-corps"
            onClick={() => setOuverte((o) => !o)}
          >
            <span>{TITRE_QUESTION}</span>
            <ChevronRight size={20} aria-hidden="true" className={`${styles.chevron} ${ouverte ? styles.ouvert : ''}`} />
          </button>
        )}
      </h2>

      {!depliee && !ouverte ? null : issue === null ? (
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
        <p id="question-repartie-corps" ref={accuseRef} tabIndex={-1} className={styles.accuse} role="status">
          {issue === 'repondue' ? ACCUSE_REPONDUE : ACCUSE_PASSEE}
        </p>
      )}
    </section>
  );
}
