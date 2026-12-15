import { useEffect, useId, useState, type FormEvent } from 'react';
import { Minus, Plus } from 'lucide-react';
import { QuestionSuite } from './ChoixObjectif';
import {
  carteSuiviDue,
  CHOISIR_UNE_AUTRE_DATE,
  J_ARRETE_AUJOURD_HUI,
  JE_DIMINUE_POUR_L_INSTANT,
  JOUR_CHOISI,
  PAS_CETTE_SEMAINE,
  PAS_MAINTENANT,
  PREPARER_UN_ARRET,
  QUESTION_SEMAINE,
  RAPPEL_ARRET,
  SEMAINE_NOTEE,
} from './textesCartesSuivi';
import {
  enregistrerChiffreSemaine,
  noterSilence,
  type EtatObjectif,
  type Jour,
  type Objectif,
  type ResultatEcriture,
  type SaisieObjectif,
} from './objectif';
import { noterRappelArretMontre } from './regles';
import { cigarettesProposees, CIGARETTES_MAX, CIGARETTES_MIN, lireCigarettes } from './suite';
import { ECRITURE_IMPOSSIBLE, UNE_DE_MOINS, UNE_DE_PLUS, VALIDER } from './textes';
import styles from './CartesSuivi.module.css';

interface CartesSuiviProps {
  etat: EtatObjectif;
  jour: Jour;
  /** L'écriture a été refusée par l'appareil : la réponse vaut pour la session (une ligne le dit). */
  ecritureImpossible: boolean;
  /** `useObjectif().modifier` : applique une transformation pure à l'état et l'écrit. */
  modifier: (transformation: (etat: EtatObjectif, jour: Jour) => EtatObjectif) => ResultatEcriture;
  /** `useObjectif().choisir` : changer d'objectif (n'efface rien). */
  choisir: (objectif: Objectif, saisie?: SaisieObjectif) => ResultatEcriture;
  /** Ouvre « Mon objectif », avec un objectif ouvert d'emblée si `vers` est donné (posé par S8). */
  onOuvrirMonObjectif: (vers?: Objectif) => void;
  /** L'objectif vient de changer depuis une carte : l'accueil dit la phrase d'après, une fois. */
  onObjectifChoisi?: (objectif: Objectif, de: Objectif | null) => void;
}

/**
 * Une carte de suivi est-elle due (prédicat pur, P16/S1 — seule source de la condition, lue aussi
 * par la carte du moment d'Aujourd'hui) ? Le jour choisi, la question de la semaine ou le rappel de
 * l'arrêt (`carteSuiviDue`) ; sans objectif, jamais.
 */
export function carteSuiviAMontrer(etat: EtatObjectif, jour: Jour): boolean {
  return carteSuiviDue(etat, jour) !== null;
}

/**
 * Les cartes de suivi d'Aujourd'hui, sous le repère d'accueil : **une seule à la fois**
 * (`carteSuiviDue`). Chacune a une sortie sans conséquence — « Pas cette semaine »,
 * « Choisir une autre date », « Pas maintenant » — et aucune ne réagit au sens d'un chiffre.
 * Sans objectif, ou rien de dû : ne rend rien.
 */
export default function CartesSuivi({
  etat,
  jour,
  ecritureImpossible,
  modifier,
  choisir,
  onOuvrirMonObjectif,
  onObjectifChoisi,
}: CartesSuiviProps) {
  /** La question de la semaine vient d'être répondue : sa phrase se dit, puis la carte s'efface. */
  const [semaineNotee, setSemaineNotee] = useState(false);
  const carte = carteSuiviDue(etat, jour);

  // Le rappel de l'arrêt : on note le jour où il commence à être montré (règle des 30 jours, S6).
  const rappelAffiche = carte === 'rappelArret' && !semaineNotee;
  useEffect(() => {
    if (rappelAffiche && etat.rappelArretMontreLe !== jour) modifier((e, j) => noterRappelArretMontre(e, j));
  }, [rappelAffiche, etat.rappelArretMontreLe, jour, modifier]);

  if (semaineNotee) {
    return (
      <div className={styles.notee} role="status">
        <p className={styles.noteePhrase}>{SEMAINE_NOTEE}</p>
        {ecritureImpossible && <p className={styles.ecritureImpossible}>{ECRITURE_IMPOSSIBLE}</p>}
      </div>
    );
  }

  if (!carteSuiviAMontrer(etat, jour)) return null;

  switch (carte) {
    case 'jourChoisi':
      return (
        <JourChoisi
          etat={etat}
          jour={jour}
          choisir={choisir}
          onOuvrirMonObjectif={onOuvrirMonObjectif}
          onObjectifChoisi={onObjectifChoisi}
        />
      );
    case 'questionSemaine':
      return <QuestionSemaine etat={etat} modifier={modifier} onRepondu={() => setSemaineNotee(true)} />;
    case 'rappelArret':
      return <RappelArret modifier={modifier} onOuvrirMonObjectif={onOuvrirMonObjectif} />;
    default:
      return null;
  }
}

// ---------------------------------------------------------------------------------------
// La question de la semaine
// ---------------------------------------------------------------------------------------

function QuestionSemaine({
  etat,
  modifier,
  onRepondu,
}: {
  etat: EtatObjectif;
  modifier: CartesSuiviProps['modifier'];
  onRepondu: () => void;
}) {
  const id = useId();
  // Pré-remplie avec la dernière réponse (celle de la semaine, sinon le départ).
  const [saisie, setSaisie] = useState(() => String(cigarettesProposees(etat) ?? ''));
  const nombre = lireCigarettes(saisie);

  const pas = (delta: number) => {
    const actuel = nombre ?? (delta > 0 ? CIGARETTES_MIN - 1 : CIGARETTES_MIN + 1);
    setSaisie(String(Math.min(CIGARETTES_MAX, Math.max(CIGARETTES_MIN, actuel + delta))));
  };

  const valider = (e: FormEvent) => {
    e.preventDefault();
    if (nombre === undefined) return;
    modifier((et, j) => enregistrerChiffreSemaine(et, nombre, j));
    onRepondu();
  };

  return (
    <form className={`card ${styles.carte}`} onSubmit={valider} noValidate>
      <label className={styles.question} htmlFor={`${id}-chiffre`}>
        {QUESTION_SEMAINE}
      </label>
      <div className={styles.pas}>
        <button
          type="button"
          className={styles.pasBouton}
          onClick={() => pas(-1)}
          aria-label={UNE_DE_MOINS}
          disabled={nombre !== undefined && nombre <= CIGARETTES_MIN}
        >
          <Minus size={20} aria-hidden="true" />
        </button>
        <input
          id={`${id}-chiffre`}
          className={styles.champNombre}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          value={saisie}
          onChange={(e) => setSaisie(e.target.value)}
        />
        <button
          type="button"
          className={styles.pasBouton}
          onClick={() => pas(1)}
          aria-label={UNE_DE_PLUS}
          disabled={nombre !== undefined && nombre >= CIGARETTES_MAX}
        >
          <Plus size={20} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.actions}>
        <button type="submit" className="btn btn--primary" disabled={nombre === undefined}>
          {VALIDER}
        </button>
        {/* Rien n'est dit : le chiffre précédent reste, la question revient dans sept jours. */}
        <button
          type="button"
          className="btn btn--tertiary"
          onClick={() => modifier((et, j) => noterSilence(et, 'questionSemaine', j))}
        >
          {PAS_CETTE_SEMAINE}
        </button>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------------------
// Le jour choisi
// ---------------------------------------------------------------------------------------

function JourChoisi({
  etat,
  jour,
  choisir,
  onOuvrirMonObjectif,
  onObjectifChoisi,
}: {
  etat: EtatObjectif;
  jour: Jour;
  choisir: CartesSuiviProps['choisir'];
  onOuvrirMonObjectif: CartesSuiviProps['onOuvrirMonObjectif'];
  onObjectifChoisi?: CartesSuiviProps['onObjectifChoisi'];
}) {
  const id = useId();
  const [autreDate, setAutreDate] = useState(false);

  const arreterAujourdhui = () => {
    const de = etat.objectif;
    choisir('arrete', { dateArret: jour });
    onObjectifChoisi?.('arrete', de);
  };

  return (
    <section className={`card ${styles.carte}`} aria-labelledby={`${id}-titre`}>
      <h2 id={`${id}-titre`} className={styles.titre}>
        {JOUR_CHOISI}
      </h2>
      <div className={styles.reponses}>
        <button type="button" className="btn btn--primary" onClick={arreterAujourdhui}>
          {J_ARRETE_AUJOURD_HUI}
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          aria-expanded={autreDate}
          aria-controls={autreDate ? `${id}-date` : undefined}
          onClick={() => setAutreDate(!autreDate)}
        >
          {CHOISIR_UNE_AUTRE_DATE}
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => onOuvrirMonObjectif('diminue')}>
          {JE_DIMINUE_POUR_L_INSTANT}
        </button>
      </div>
      {autreDate && (
        <div id={`${id}-date`} className={styles.autreDate}>
          {/* La date prévue est remplacée sur place ; l'objectif reste « je prépare ». */}
          <QuestionSuite
            objectif="prepare"
            de="prepare"
            etat={etat}
            jour={jour}
            onValider={(saisie) => {
              setAutreDate(false);
              choisir('prepare', saisie);
            }}
          />
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------------------
// Le rappel de l'arrêt
// ---------------------------------------------------------------------------------------

function RappelArret({
  modifier,
  onOuvrirMonObjectif,
}: {
  modifier: CartesSuiviProps['modifier'];
  onOuvrirMonObjectif: CartesSuiviProps['onOuvrirMonObjectif'];
}) {
  const id = useId();
  return (
    <section className={`card ${styles.carte}`} aria-labelledby={`${id}-texte`}>
      <p id={`${id}-texte`} className={styles.texte}>
        {RAPPEL_ARRET}
      </p>
      <div className={styles.actions}>
        <button type="button" className="btn btn--ghost" onClick={() => onOuvrirMonObjectif('prepare')}>
          {PREPARER_UN_ARRET}
        </button>
        {/* Silence de 30 jours, sans un mot de plus. */}
        <button
          type="button"
          className="btn btn--tertiary"
          onClick={() => modifier((et, j) => noterSilence(et, 'rappelArret', j))}
        >
          {PAS_MAINTENANT}
        </button>
      </div>
    </section>
  );
}
