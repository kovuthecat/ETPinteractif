import { useEffect, useId, useRef, useState } from 'react';
import { QuestionSuite } from './ChoixObjectif';
import {
  joursEntre,
  noterSilence,
  type EtatObjectif,
  type Jour,
  type ObjectifApresReprise,
  type ResultatEcriture,
  type SaisieObjectif,
} from './objectif';
import { dateRepriseAcceptee } from './suite';
import {
  C_EST_NOTE,
  ECRITURE_IMPOSSIBLE,
  J_AI_REPRIS,
  JE_CHOISIS_UNE_NOUVELLE_DATE,
  JE_CONTINUE_MON_ARRET,
  PHRASE_REPRISE_A_LA_MAIN,
  PHRASE_REPRISE_PROPOSEE,
  QUESTION_DATE_ARRET,
  renvoiSurAujourdhui,
  TITRE_CARTE,
  vousAvezTenu,
} from './textes';
import { JE_DIMINUE_POUR_L_INSTANT, PAS_MAINTENANT } from './textesCartesSuivi';
import styles from './Reprise.module.css';

interface RepriseProps {
  /** `due` : la carte de l'accueil, posée par l'app ; `main` : le lien « J'ai repris » de Mon parcours. */
  entree: 'due' | 'main';
  etat: EtatObjectif;
  jour: Jour;
  /** `due` : le premier des jours notés (`finDeReprise`). À la main, la personne donne le jour. */
  fin?: Jour;
  ecritureImpossible: boolean;
  /** `useObjectif().modifier`. */
  modifier: (transformation: (etat: EtatObjectif, jour: Jour) => EtatObjectif) => ResultatEcriture;
  /** `useObjectif().reprendre` : garde l'arrêt et change d'objectif, d'un seul geste. */
  reprendre: (objectif: ObjectifApresReprise, fin: Jour, saisie: SaisieObjectif) => ResultatEcriture;
  /** « Je continue mon arrêt » ou « Pas maintenant » : la carte part sans un mot, l'écran place le focus. */
  onPassee?: () => void;
}

/**
 * « J'ai repris » (P23/S11 ; `docs/patient/textes-p23.md`, points 7 à 10) : quatre choix, de même poids,
 * les mêmes par les deux entrées. « Je continue mon arrêt » et « Pas maintenant » ne changent rien
 * (sept jours de silence). Les deux autres déplient leur question de suite (`QuestionSuite`) : **rien
 * n'est écrit avant sa validation**, l'arrêt reste en cours si la personne s'arrête là. Ensuite, la
 * durée tenue se dit à la place des choix, et reçoit le focus.
 *
 * L'app compte des saisies : elle ne dit jamais à la personne qu'elle a repris.
 */
export default function Reprise({ entree, etat, jour, fin, ecritureImpossible, modifier, reprendre, onPassee }: RepriseProps) {
  const id = useId();
  const [ouvert, setOuvert] = useState(false);
  const [choix, setChoix] = useState<ObjectifApresReprise | null>(null);
  const [depuis, setDepuis] = useState<string>(jour);
  /** Le changement de cap vient d'être validé ici : les jours tenus, et le nouvel objectif. */
  const [change, setChange] = useState<{ jours: number; objectif: ObjectifApresReprise } | null>(null);
  const [passee, setPassee] = useState(false);
  const lienRef = useRef<HTMLButtonElement>(null);
  const phraseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (change !== null) phraseRef.current?.focus();
  }, [change]);

  if (change !== null) {
    const renvoi = entree === 'due' ? renvoiSurAujourdhui(change.objectif) : undefined;
    return (
      <div ref={phraseRef} tabIndex={-1} className={styles.apres} role="status">
        {/* Repris le jour même de l'arrêt : aucune durée à dire. */}
        <p className={styles.apresPhrase}>{change.jours > 0 ? vousAvezTenu(change.jours) : C_EST_NOTE}</p>
        {renvoi && <p className={styles.apresRenvoi}>{renvoi}</p>}
        {ecritureImpossible && <p className={styles.ecritureImpossible}>{ECRITURE_IMPOSSIBLE}</p>}
      </div>
    );
  }

  if (etat.objectif !== 'arrete' || (entree === 'due' && passee)) return null;

  const jourDeFin = entree === 'due' ? (fin ?? jour) : depuis;
  const finValide = dateRepriseAcceptee(jourDeFin, etat, jour);

  const passer = () => {
    modifier((e, j) => noterSilence(e, 'reprise', j));
    setChoix(null);
    if (entree === 'due') {
      setPassee(true);
      onPassee?.();
    } else {
      setOuvert(false);
      lienRef.current?.focus();
    }
  };

  const changer = (objectif: ObjectifApresReprise, saisie: SaisieObjectif) => {
    const jours = etat.dateArret === undefined ? 0 : joursEntre(etat.dateArret, jourDeFin);
    reprendre(objectif, jourDeFin, saisie);
    setChange({ jours, objectif });
  };

  /** Un choix qui change d'objectif : sa question se déplie dessous. */
  const choixAvecSuite = (objectif: ObjectifApresReprise, libelle: string) => {
    const deplie = choix === objectif && finValide;
    return (
      <>
        <button
          type="button"
          className="btn btn--ghost"
          aria-expanded={deplie}
          aria-controls={deplie ? `${id}-${objectif}` : undefined}
          disabled={!finValide}
          onClick={() => setChoix(deplie ? null : objectif)}
        >
          {libelle}
        </button>
        {deplie && (
          <div id={`${id}-${objectif}`} className={styles.suite}>
            <QuestionSuite
              objectif={objectif}
              de="arrete"
              etat={etat}
              jour={jour}
              onValider={(saisie) => changer(objectif, saisie)}
            />
          </div>
        )}
      </>
    );
  };

  const choixPossibles = (
    <div className={styles.choix}>
      <button type="button" className="btn btn--ghost" onClick={passer}>
        {JE_CONTINUE_MON_ARRET}
      </button>
      {choixAvecSuite('prepare', JE_CHOISIS_UNE_NOUVELLE_DATE)}
      {choixAvecSuite('diminue', JE_DIMINUE_POUR_L_INSTANT)}
      <button type="button" className="btn btn--ghost" onClick={passer}>
        {PAS_MAINTENANT}
      </button>
    </div>
  );

  if (entree === 'due') {
    return (
      <section className={`card ${styles.carte}`} aria-labelledby={`${id}-titre`}>
        <h2 id={`${id}-titre`} className={styles.titre}>
          {TITRE_CARTE}
        </h2>
        <p className={styles.texte}>{PHRASE_REPRISE_PROPOSEE}</p>
        {choixPossibles}
      </section>
    );
  }

  return (
    <>
      <button
        ref={lienRef}
        type="button"
        className={`btn btn--tertiary ${styles.lien}`}
        aria-expanded={ouvert}
        aria-controls={ouvert ? `${id}-main` : undefined}
        onClick={() => {
          setOuvert(!ouvert);
          setChoix(null);
        }}
      >
        {J_AI_REPRIS}
      </button>
      {ouvert && (
        <div id={`${id}-main`} className={`card ${styles.carte}`}>
          <p className={styles.texte}>{PHRASE_REPRISE_A_LA_MAIN}</p>
          <label className={styles.question} htmlFor={`${id}-depuis`}>
            {QUESTION_DATE_ARRET}
          </label>
          <input
            id={`${id}-depuis`}
            className={styles.champDate}
            type="date"
            value={depuis}
            min={etat.dateArret}
            max={jour}
            onChange={(e) => setDepuis(e.target.value)}
          />
          {choixPossibles}
        </div>
      )}
    </>
  );
}
