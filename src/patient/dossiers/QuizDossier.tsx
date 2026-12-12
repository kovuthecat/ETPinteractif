import { useEffect, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import type { ChoixQuiz, QuestionQuiz } from '../../content/tabac/dossiers';
import {
  debutQuiz,
  estDerniereQuestion,
  etatChoix,
  peutPasser,
  positionQuiz,
  questionCourante,
  repondre,
  retoursAffiches,
  suivant,
  type EtatChoix,
  type EtatQuiz,
} from './quiz';
import {
  CHOISIR_A_NOUVEAU,
  COMMENCER,
  PLUS_TARD,
  QUESTION_SUIVANTE,
  TERMINER_QUIZ,
  TITRE_PROPOSITION,
  compteurQuestion,
  texteProposition,
} from './textes';
import styles from './dossiers.module.css';

/** Le retour « ‹ <titre du dossier> » de la proposition et du quiz : recule d'une entrée. */
function RetourDossier({ titre, onRetour }: { titre: string; onRetour: () => void }) {
  return (
    <button type="button" className={styles.retour} onClick={onRetour} aria-label={`Retour au dossier « ${titre} »`}>
      <ChevronLeft size={18} aria-hidden="true" />
      {titre}
    </button>
  );
}

interface PropositionQuizProps {
  titre: string;
  nombreQuestions: number;
  onRetour: () => void;
  onCommencer: () => void;
  onPlusTard: () => void;
}

/** « Un quiz, si vous voulez » : facultatif, sans chronomètre (« Forme arrêtée » §3). */
export function PropositionQuiz({ titre, nombreQuestions, onRetour, onCommencer, onPlusTard }: PropositionQuizProps) {
  const titreRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titreRef.current?.focus({ preventScroll: true }), []);
  return (
    <div className={styles.ecran}>
      <div className={styles.tete}>
        <RetourDossier titre={titre} onRetour={onRetour} />
      </div>
      <h1 className={styles.titrePage} ref={titreRef} tabIndex={-1}>
        {TITRE_PROPOSITION}
      </h1>
      <p className={styles.paragraphe}>{texteProposition(nombreQuestions)}</p>
      <div className={styles.actions}>
        <button type="button" className="btn btn--primary" onClick={onCommencer}>
          {COMMENCER}
        </button>
        <button type="button" className={styles.lienTexte} onClick={onPlusTard}>
          {PLUS_TARD}
        </button>
      </div>
    </div>
  );
}

const CLASSE_CHOIX: Record<EtatChoix, string> = {
  ouvert: '',
  ecarte: styles.ecarte,
  juste: styles.juste,
  ferme: styles.ferme,
};

/** Ce qu'annonce la zone `aria-live` : le retour du dernier choix touché, et l'invitation à rechoisir. */
function annonce(dernier: ChoixQuiz | undefined): string {
  if (dernier === undefined) return '';
  return dernier.juste ? dernier.retour : `${dernier.retour} ${CHOISIR_A_NOUVEAU}`;
}

interface QuizDossierProps {
  titre: string;
  quiz: readonly QuestionQuiz[];
  /** Pour les tests de rendu : une question déjà entamée. Par défaut, le début du quiz. */
  etatInitial?: EtatQuiz;
  /** « ‹ <titre> » : recule d'une entrée (vers la proposition, ou la fin d'où l'on a refait le quiz). */
  onRetour: () => void;
  /** « Terminer » à la dernière question : vers la fin du dossier. */
  onTermine: () => void;
}

/**
 * Le quiz, une question par écran (« Forme arrêtée » §3 ; règles dans `quiz.ts`) : un choix qui
 * n'est pas le bon se grise et montre son retour, on peut choisir à nouveau ; le bon choix montre le
 * sien et ouvre la suite. Le retour de CHAQUE choix touché s'affiche juste sous lui. Ni note, ni
 * total, ni « bravo », ni « faux » ; l'état vit en mémoire, le temps de l'écran — rien n'est gardé.
 */
export default function QuizDossier({ titre, quiz, etatInitial, onRetour, onTermine }: QuizDossierProps) {
  const [etat, setEtat] = useState<EtatQuiz>(() => etatInitial ?? debutQuiz());
  const enonceRef = useRef<HTMLHeadingElement>(null);

  // Focus sur l'énoncé à chaque nouvelle question (et à l'ouverture du quiz).
  useEffect(() => enonceRef.current?.focus({ preventScroll: true }), [etat.question]);

  // Le bon choix ouvre « Question suivante » / « Terminer » : sur une question longue, le bouton
  // naît sous le pli (mesuré à 360 px) — on l'amène en vue, au-dessus de la barre d'onglets.
  const suiteRef = useRef<HTMLButtonElement>(null);
  const peutAvancer = peutPasser(etat);
  useEffect(() => {
    if (peutAvancer) suiteRef.current?.scrollIntoView?.({ block: 'nearest' });
  }, [peutAvancer, etat.question]);

  const question = questionCourante(quiz, etat);
  if (question === undefined) return null;

  const { numero, sur } = positionQuiz(quiz, etat);
  const retours = retoursAffiches(quiz, etat);
  const retourDe = new Map(retours.map((c) => [c.id, c]));
  const dernierEcarte = etat.ecartes[etat.ecartes.length - 1];
  const derniere = estDerniereQuestion(quiz, etat);

  return (
    <div className={styles.ecran}>
      <div className={styles.tete}>
        <RetourDossier titre={titre} onRetour={onRetour} />
        <span className={styles.compte}>{compteurQuestion(numero, sur)}</span>
      </div>
      <div className={styles.progres} aria-hidden="true">
        <span style={{ width: `${(numero / sur) * 100}%` }} />
      </div>
      <h1 className={styles.enonce} ref={enonceRef} tabIndex={-1}>
        {question.enonce}
      </h1>
      <ul className={styles.choix}>
        {question.choix.map((choix) => {
          const etatDuChoix = etatChoix(etat, choix.id);
          const retour = retourDe.get(choix.id);
          return (
            <li key={choix.id} className={styles.choixItem} data-etat={etatDuChoix}>
              <button
                type="button"
                className={`${styles.choixBouton} ${CLASSE_CHOIX[etatDuChoix]}`.trim()}
                aria-disabled={etatDuChoix === 'ouvert' ? undefined : true}
                onClick={() => setEtat((e) => repondre(quiz, e, choix.id))}
              >
                {choix.texte}
              </button>
              {retour && (
                <p className={`${styles.retourChoix} ${retour.juste ? styles.retourOui : styles.retourPasTout}`}>
                  {retour.retour}
                </p>
              )}
              {etat.juste === null && choix.id === dernierEcarte && <p className={styles.indice}>{CHOISIR_A_NOUVEAU}</p>}
            </li>
          );
        })}
      </ul>
      <div className={styles.annonce} aria-live="polite">
        {annonce(retours[retours.length - 1])}
      </div>
      {peutAvancer && (
        <button
          ref={suiteRef}
          type="button"
          className={`btn btn--primary ${styles.suite}`}
          onClick={() => (derniere ? onTermine() : setEtat((e) => suivant(quiz, e)))}
        >
          {derniere ? TERMINER_QUIZ : QUESTION_SUIVANTE}
        </button>
      )}
    </div>
  );
}
