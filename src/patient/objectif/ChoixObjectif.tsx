import { useId, useState, type FormEvent } from 'react';
import { Minus, Plus } from 'lucide-react';
import { OBJECTIFS, type EtatObjectif, type Jour, type Objectif, type SaisieObjectif } from './objectif';
import {
  cigarettesProposees,
  CIGARETTES_MAX,
  CIGARETTES_MIN,
  dateArretAcceptee,
  dateArretProposee,
  datePrevueAcceptee,
  datePrevueProposee,
  lireCigarettes,
} from './suite';
import {
  ECRITURE_IMPOSSIBLE,
  JE_NE_SAIS_PAS_ENCORE,
  passage,
  PHRASE_PLUS_TARD,
  PLUS_TARD,
  PRECISION_DATE_PREVUE,
  PRECISION_ROULEES,
  QUESTION_CIGARETTES,
  QUESTION_DATE_ARRET,
  QUESTION_DATE_PREVUE,
  renvoiPour,
  REPONSES,
  SOUS_TITRE_CARTE,
  TITRE_CARTE,
  TITRE_REVUE,
  UNE_DE_MOINS,
  UNE_DE_PLUS,
  VALIDER,
} from './textes';
import styles from './ChoixObjectif.module.css';

// ---------------------------------------------------------------------------------------
// La question de suite d'un objectif
// ---------------------------------------------------------------------------------------

interface QuestionSuiteProps {
  /** L'objectif visé. */
  objectif: Objectif;
  /** L'objectif courant : `null` au premier choix ; le même que `objectif` pour corriger sa date. */
  de: Objectif | null;
  etat: EtatObjectif;
  jour: Jour;
  onValider: (saisie: SaisieObjectif) => void;
}

/**
 * La question qui suit le choix d'un objectif (L3 §A point 5), précédée de la phrase de passage
 * quand on change d'objectif (§E). **Seul endroit qui décide des questions de suite** : la carte
 * d'Aujourd'hui et l'écran « Mon objectif » passent tous deux par lui.
 * - « je diminue » : cigarettes par jour, un entier de 1 à 200 ;
 * - « je prépare » : une date du jour ou à venir, ou « Je ne sais pas encore » ;
 * - « j'ai arrêté » : une date du jour ou passée (date proposée : `dateArretProposee`) ;
 * - « je n'y suis pas encore » : aucune (rien n'est rendu).
 */
export function QuestionSuite({ objectif, de, etat, jour, onValider }: QuestionSuiteProps) {
  const id = useId();
  const p = de !== objectif ? passage(de, objectif) : undefined;
  const [cigarettes, setCigarettes] = useState(() => String(cigarettesProposees(etat) ?? ''));
  const [date, setDate] = useState<string>(() =>
    objectif === 'arrete' ? dateArretProposee(etat, de, jour) : (datePrevueProposee(etat, jour) ?? ''),
  );

  // « Je n'y suis pas encore » : aucune question de suite (sinon elle hériterait de celle de l'arrêt).
  if (!aUneQuestionDeSuite(objectif)) return null;

  const nombre = lireCigarettes(cigarettes);
  const valide =
    objectif === 'diminue'
      ? nombre !== undefined
      : objectif === 'prepare'
        ? datePrevueAcceptee(date, jour)
        : dateArretAcceptee(date, jour);

  const soumettre = (e: FormEvent) => {
    e.preventDefault();
    if (!valide) return;
    if (objectif === 'diminue') onValider({ cigsParJour: nombre });
    else if (objectif === 'prepare') onValider({ datePrevue: date });
    else onValider({ dateArret: date });
  };

  const pas = (delta: number) => {
    const actuel = nombre ?? (delta > 0 ? CIGARETTES_MIN - 1 : CIGARETTES_MIN + 1);
    setCigarettes(String(Math.min(CIGARETTES_MAX, Math.max(CIGARETTES_MIN, actuel + delta))));
  };

  const question =
    objectif === 'diminue'
      ? QUESTION_CIGARETTES
      : (p?.question ?? (objectif === 'prepare' ? QUESTION_DATE_PREVUE : QUESTION_DATE_ARRET));

  return (
    <form className={styles.suite} onSubmit={soumettre} noValidate>
      {p && <p className={styles.annonce}>{p.annonce}</p>}
      <label className={styles.question} htmlFor={`${id}-champ`}>
        {question}
      </label>
      {objectif === 'diminue' ? (
        <>
          <p className={styles.precision} id={`${id}-precision`}>
            {PRECISION_ROULEES}
          </p>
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
              id={`${id}-champ`}
              className={`${styles.champ} ${styles.champNombre}`}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              value={cigarettes}
              onChange={(e) => setCigarettes(e.target.value)}
              aria-describedby={`${id}-precision`}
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
        </>
      ) : (
        <input
          id={`${id}-champ`}
          className={`${styles.champ} ${styles.champDate}`}
          type="date"
          aria-describedby={objectif === 'prepare' ? `${id}-precision` : undefined}
          value={date}
          min={objectif === 'prepare' ? jour : undefined}
          max={objectif === 'arrete' ? jour : undefined}
          onChange={(e) => setDate(e.target.value)}
        />
      )}
      <div className={styles.actions}>
        <button type="submit" className="btn btn--primary" disabled={!valide}>
          {VALIDER}
        </button>
        {objectif === 'prepare' && (
          <button type="button" className="btn btn--ghost" onClick={() => onValider({ datePrevue: null })}>
            {JE_NE_SAIS_PAS_ENCORE}
          </button>
        )}
      </div>
      {/* L'explication vient après les boutons : « Je ne sais pas encore » se voit sans défiler (P22/S1). */}
      {objectif === 'prepare' && (
        <p className={styles.precision} id={`${id}-precision`}>
          {PRECISION_DATE_PREVUE}
        </p>
      )}
    </form>
  );
}

// ---------------------------------------------------------------------------------------
// Le choix de l'objectif
// ---------------------------------------------------------------------------------------

/**
 * « Je n'y suis pas encore » n'a pas de question de suite (ni date, ni chiffre) : un appui la
 * valide aussitôt (P18/S1). Les trois autres ouvrent la leur.
 */
export function aUneQuestionDeSuite(objectif: Objectif): boolean {
  return objectif !== 'reflexion';
}

interface ChoixObjectifProps {
  etat: EtatObjectif;
  jour: Jour;
  /**
   * `carte` : la carte d'Aujourd'hui (titre, « Plus tard ») ; `ecran` : l'écran « Mon objectif » ;
   * `revue` : la carte discrète « Où en êtes-vous aujourd'hui ? » qui revient tous les quatorze
   * jours à « je n'y suis pas encore » — les **quatre** réponses, la courante comprise (la redonner
   * fait repartir le délai), sans « Plus tard ».
   */
  variante: 'carte' | 'ecran' | 'revue';
  /** Objectif ouvert d'emblée (ex. le rappel de l'arrêt, le jour choisi : S10). */
  preChoisi?: Objectif;
  /** Réponse validée : l'appelant l'écrit (`useObjectif().choisir`). */
  onValider: (objectif: Objectif, saisie: SaisieObjectif) => void;
  /** « Plus tard » (variante carte). */
  onPlusTard?: () => void;
}

/**
 * Les objectifs proposés, dans l'ordre de la G1 n° 9 (« Je n'y suis pas encore » en premier, P18),
 * chacun avec sa ligne ; l'objectif courant n'est pas proposé (§E), sauf sur la carte des quatorze
 * jours (`revue`). Aucune réponse mise en avant ; un appui ouvre sa question de suite sur place,
 * sans quitter l'écran — ou valide aussitôt « Je n'y suis pas encore », qui n'en a pas.
 */
export default function ChoixObjectif({ etat, jour, variante, preChoisi, onValider, onPlusTard }: ChoixObjectifProps) {
  const id = useId();
  const proposes = variante === 'revue' ? [...OBJECTIFS] : OBJECTIFS.filter((o) => o !== etat.objectif);
  const [choisi, setChoisi] = useState<Objectif | null>(() =>
    preChoisi !== undefined && preChoisi !== etat.objectif && aUneQuestionDeSuite(preChoisi) ? preChoisi : null,
  );

  const liste = (
    <ul className={styles.options}>
      {proposes.map((o) => {
        const suite = aUneQuestionDeSuite(o);
        const ouvert = suite && choisi === o;
        return (
          <li key={o} className={`${styles.option} ${ouvert ? styles.optionOuverte : ''}`}>
            <button
              type="button"
              className={styles.optionBouton}
              aria-expanded={suite ? ouvert : undefined}
              aria-controls={ouvert ? `${id}-${o}` : undefined}
              onClick={() => {
                if (!suite) {
                  setChoisi(null);
                  onValider(o, {});
                } else setChoisi(ouvert ? null : o);
              }}
            >
              <span className={styles.optionLibelle}>{REPONSES[o].libelle}</span>
              <span className={styles.optionExplication}>{REPONSES[o].explication}</span>
            </button>
            {ouvert && (
              <div id={`${id}-${o}`} className={styles.optionSuite}>
                <QuestionSuite
                  objectif={o}
                  de={etat.objectif}
                  etat={etat}
                  jour={jour}
                  onValider={(saisie) => {
                    setChoisi(null);
                    onValider(o, saisie);
                  }}
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  if (variante === 'ecran') return liste;

  if (variante === 'revue') {
    return (
      <section className={`card ${styles.carte} ${styles.carteRevue}`} aria-labelledby={`${id}-titre`}>
        <h2 id={`${id}-titre`} className={styles.titre}>
          {TITRE_REVUE}
        </h2>
        {liste}
      </section>
    );
  }

  return (
    <section className={`card ${styles.carte}`} aria-labelledby={`${id}-titre`}>
      <h2 id={`${id}-titre`} className={styles.titre}>
        {TITRE_CARTE}
      </h2>
      <p className={styles.sousTitre}>{SOUS_TITRE_CARTE}</p>
      {liste}
      {onPlusTard && (
        <div className={styles.plusTard}>
          {/* « Plus tard » en lien discret (P18, planche 1) : aucune réponse n'est mise en avant. */}
          <button type="button" className={`btn btn--tertiary ${styles.lienPlusTard}`} onClick={onPlusTard}>
            {PLUS_TARD}
          </button>
          <p className={styles.plusTardPhrase}>{PHRASE_PLUS_TARD}</p>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------------------
// Ce qui est dit une fois la réponse validée
// ---------------------------------------------------------------------------------------

interface ConfirmationObjectifProps {
  /** L'objectif qui vient d'être choisi. */
  objectif: Objectif;
  /** L'objectif d'avant (`null` au premier choix). */
  de: Objectif | null;
  /** La date d'arrêt enregistrée (pour « Vos repères comptent à partir du … »). */
  dateArret?: Jour;
  jour: Jour;
  /** L'écriture a échoué : la réponse vaut pour la session, une ligne le dit. */
  ecritureImpossible: boolean;
}

/**
 * Une fois, juste après la réponse : la phrase d'après le passage s'il y en a une (§E, vers
 * « j'ai arrêté »), puis la phrase de renvoi de l'objectif choisi (§A point 7), présentée comme
 * un outil de plus. Rien n'est gardé : elle ne revient pas au rechargement.
 */
export function ConfirmationObjectif({ objectif, de, dateArret, jour, ecritureImpossible }: ConfirmationObjectifProps) {
  const apres = de !== objectif ? passage(de, objectif)?.apres : undefined;
  const renvoi = renvoiPour(objectif);
  // « Je n'y suis pas encore » : aucune phrase de renvoi ; seule la ligne d'écriture impossible, s'il y a lieu.
  if (!renvoi && !(apres && dateArret) && !ecritureImpossible) return null;
  return (
    <div className={styles.confirmation} role="status">
      {apres && dateArret && <p className={styles.confirmationApres}>{apres(dateArret, jour)}</p>}
      {renvoi && <p className={styles.confirmationRenvoi}>{renvoi}</p>}
      {ecritureImpossible && <p className={styles.ecritureImpossible}>{ECRITURE_IMPOSSIBLE}</p>}
    </div>
  );
}
