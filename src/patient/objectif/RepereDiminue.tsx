import { useId, useState, type FormEvent } from 'react';
import { ChevronDown, ChevronRight, Plus } from 'lucide-react';
import type { CibleComprendre } from '../navigation';
import Economies from './Economies';
import { ajouterJourneeSansTabac, enregistrerPrix, jourLocal, type EtatObjectif, type Jour } from './objectif';
import { cigarettesDeMoinsParJour, journeesCompteesDepuis, nombreJourneesSansTabac } from './regles';
import { dateArretAcceptee } from './suite';
import {
  AJOUTER_JOURNEE,
  AUJOURD_HUI,
  BIEN_UTILISER_MES_SUBSTITUTS,
  CHIFFRES_VOTRES,
  cigarettesDeMoins,
  DEFINITION_JOURNEE,
  depuisLe,
  HIER,
  journeesSansTabac,
  leJour,
  PAR_JOUR_AU_DEPART,
  PAR_JOUR_CETTE_SEMAINE,
  QUELLE_JOURNEE,
  RECHERCHE_DIMINUE,
  RENVOI_DIMINUE,
  SUBSTITUTS_EN_FUMANT,
  TITRE_RECHERCHE,
  TITRE_SUBSTITUTS_EN_FUMANT,
  UN_AUTRE_JOUR,
  VALIDER,
} from './textes';
import styles from './reperes.module.css';

/** Une transformation pure de l'état (`objectif.ts`), appliquée et écrite par Mon parcours. */
export type Modifier = (transformation: (etat: EtatObjectif, jour: Jour) => EtatObjectif) => void;

/** La veille d'un jour civil local. */
function veille(jour: Jour): Jour {
  const [a, m, d] = jour.split('-').map(Number);
  return jourLocal(new Date(a, m - 1, d - 1));
}

// ---------------------------------------------------------------------------------------
// Les deux chiffres (servent aussi à « je prépare », suivi activé)
// ---------------------------------------------------------------------------------------

interface DeuxChiffresProps {
  etat: EtatObjectif;
  jour: Jour;
  modifier: Modifier;
}

/**
 * Les deux chiffres déclarés, côte à côte, chacun avec sa date (L3 §B point 1 ; maquette des
 * états, planche 2-A) ; « N cigarettes de moins par jour qu'au départ » et les économies par mois
 * **seulement si le chiffre a baissé** — sinon rien de plus que les deux chiffres : ni signe, ni
 * couleur, ni montant (G1 n° 7). Le carnet n'en est jamais la source. Aucun pourcentage, aucune
 * courbe, aucun historique (G1 n° 4).
 */
export function DeuxChiffres({ etat, jour, modifier }: DeuxChiffresProps) {
  if (etat.depart === undefined) return null;
  const enMoins = cigarettesDeMoinsParJour(etat);
  return (
    <>
      <div className={styles.duo}>
        <div className={`card ${styles.chiffreCarte}`}>
          <p className={styles.chiffre}>
            <span className={styles.chiffreGros}>{etat.depart.valeur}</span>{' '}
            <span className={styles.chiffreLegende}>{PAR_JOUR_AU_DEPART}</span>{' '}
            <span className={styles.chiffreDate}>{leJour(etat.depart.date, jour)}</span>
          </p>
        </div>
        {etat.semaine !== undefined && (
          <div className={`card ${styles.chiffreCarte}`}>
            <p className={styles.chiffre}>
              <span className={styles.chiffreGros}>{etat.semaine.valeur}</span>{' '}
              <span className={styles.chiffreLegende}>{PAR_JOUR_CETTE_SEMAINE}</span>{' '}
              <span className={styles.chiffreDate}>{leJour(etat.semaine.date, jour)}</span>
            </p>
          </div>
        )}
      </div>
      {enMoins !== undefined && <p className={styles.texte}>{cigarettesDeMoins(enMoins)}</p>}
      <Economies etat={etat} jour={jour} onEnregistrer={(saisie) => modifier((e) => enregistrerPrix(e, saisie))} />
    </>
  );
}

// ---------------------------------------------------------------------------------------
// Les journées sans tabac
// ---------------------------------------------------------------------------------------

/**
 * Le compteur des journées sans tabac déclarées (il ne baisse jamais), « depuis le … », la
 * définition, et « Ajouter une journée sans tabac » : aujourd'hui, hier ou un autre jour passé.
 * Redéclarer une date déjà notée ne change rien (`ajouterJourneeSansTabac`).
 */
function JourneesSansTabac({ etat, jour, modifier }: DeuxChiffresProps) {
  const id = useId();
  const [ouvert, setOuvert] = useState(false);
  const [autre, setAutre] = useState(false);
  const [date, setDate] = useState('');
  const n = nombreJourneesSansTabac(etat);
  const depuis = journeesCompteesDepuis(etat);

  const ajouter = (j: Jour) => {
    modifier((e, aujourdhui) => ajouterJourneeSansTabac(e, j, aujourdhui));
    setOuvert(false);
    setAutre(false);
    setDate('');
  };
  const soumettre = (e: FormEvent) => {
    e.preventDefault();
    if (dateArretAcceptee(date, jour)) ajouter(date);
  };

  return (
    <div className={`card ${styles.journees}`}>
      <p className={styles.chiffre}>
        <span className={styles.chiffreMoyen}>{journeesSansTabac(n)}</span>
        {depuis !== undefined && <span className={styles.chiffreLegende}>{depuisLe(depuis, jour)}</span>}
      </p>
      <p className={styles.texteDoux}>{DEFINITION_JOURNEE}</p>
      {!ouvert ? (
        <button
          type="button"
          className={`btn btn--ghost ${styles.boutonGauche}`}
          onClick={() => setOuvert(true)}
          aria-expanded={false}
        >
          <Plus size={16} aria-hidden="true" />
          {AJOUTER_JOURNEE}
        </button>
      ) : (
        <div className={styles.ajout} role="group" aria-labelledby={`${id}-quelle`}>
          <p id={`${id}-quelle`} className={styles.champLibelle}>
            {QUELLE_JOURNEE}
          </p>
          <div className={styles.choixJour}>
            <button type="button" className="btn btn--ghost" onClick={() => ajouter(jour)}>
              {AUJOURD_HUI}
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => ajouter(veille(jour))}>
              {HIER}
            </button>
            <button type="button" className="btn btn--ghost" aria-expanded={autre} onClick={() => setAutre(!autre)}>
              {UN_AUTRE_JOUR}
            </button>
          </div>
          {autre && (
            <form className={styles.formulaire} onSubmit={soumettre} noValidate>
              <label className={styles.srOnly} htmlFor={`${id}-date`}>
                {UN_AUTRE_JOUR}
              </label>
              <input
                id={`${id}-date`}
                className={`${styles.champ} ${styles.champDate}`}
                type="date"
                max={jour}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <button type="submit" className={`btn btn--primary ${styles.boutonGauche}`} disabled={!dateArretAcceptee(date, jour)}>
                {VALIDER}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------
// Le repère de « je diminue »
// ---------------------------------------------------------------------------------------

interface RepereDiminueProps {
  etat: EtatObjectif;
  jour: Jour;
  modifier: Modifier;
  /** Ouvre « Bien utiliser mes substituts » (Comprendre), posé par S8. */
  onOuvrirComprendre: (cible: CibleComprendre) => void;
}

/**
 * Mon parcours pour qui diminue (L3 §B points 1, 3, 4 ; maquette des états, planche 2-A) : ses deux
 * chiffres, ses journées sans tabac, la phrase fixe, le bloc replié « Ce que montre la recherche »
 * et le bloc ouvert sur les substituts. **Aucun jalon, aucune frise, aucun bénéfice santé** : la
 * frise n'est même pas importée ici. La tendance du carnet vient dessous, à côté, jamais la source.
 */
export default function RepereDiminue({ etat, jour, modifier, onOuvrirComprendre }: RepereDiminueProps) {
  const id = useId();
  return (
    <div className={styles.repere}>
      <DeuxChiffres etat={etat} jour={jour} modifier={modifier} />
      <JourneesSansTabac etat={etat} jour={jour} modifier={modifier} />
      <p className={styles.texteDoux}>{CHIFFRES_VOTRES}</p>

      <details className={`card ${styles.replie}`}>
        <summary className={styles.replieTitre}>
          <span>{TITRE_RECHERCHE}</span>
          <ChevronDown size={20} aria-hidden="true" className={styles.replieChevron} />
        </summary>
        <div className={styles.replieCorps}>
          {RECHERCHE_DIMINUE.map((phrase) => (
            <p key={phrase} className={styles.texte}>
              {phrase}
            </p>
          ))}
        </div>
      </details>

      <section className={`card ${styles.bloc}`} aria-labelledby={`${id}-substituts`}>
        <h2 id={`${id}-substituts`} className={styles.blocTitre}>
          {TITRE_SUBSTITUTS_EN_FUMANT}
        </h2>
        {SUBSTITUTS_EN_FUMANT.map((phrase) => (
          <p key={phrase} className={styles.texte}>
            {phrase}
          </p>
        ))}
        <p className={styles.texte}>{RENVOI_DIMINUE}</p>
        <button
          type="button"
          className={`btn btn--tertiary ${styles.lienDiscret}`}
          onClick={() => onOuvrirComprendre({ liste: 'protocole' })}
        >
          {BIEN_UTILISER_MES_SUBSTITUTS}
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
