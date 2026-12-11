import { useState } from 'react';
import { QuestionSuite } from './ChoixObjectif';
import { activerSuiviHebdo, changerObjectif, enregistrerChiffreSemaine, type EtatObjectif, type Jour } from './objectif';
import { DeuxChiffres, type Modifier } from './RepereDiminue';
import { joursAvantDatePrevue } from './regles';
import {
  arretPrevuLe,
  CHOISIR_UNE_DATE,
  dansNJours,
  DEPLACER_LA_DATE,
  DIMINUER_OU_PAS,
  PAS_ENCORE_DE_DATE,
  PHRASE_SOUS_DATE,
  SUIVRE_MES_CIGARETTES,
} from './textes';
import styles from './reperes.module.css';

interface ReperePrepareProps {
  etat: EtatObjectif;
  jour: Jour;
  modifier: Modifier;
}

/**
 * Mon parcours pour qui prépare un arrêt (L3 §C points 1, 2, 6 ; maquette des états, planche 4-A,
 * précision G1 n° 2) : la date et le temps qui reste, en jours (jamais en heures, jamais « plus que
 * 2 jours ! ») ; sans date, « Pas encore de date. » et « Choisir une date » ; date passée, la date
 * seule. Le suivi des cigarettes est **proposé** : le lien l'active et demande le chiffre du moment
 * (au plus court, critère 4 du plan). Suivi activé : les deux chiffres et les économies, comme pour
 * qui diminue (G1 ajouts n° 12). Aucun jalon, aucune frise.
 */
export default function ReperePrepare({ etat, jour, modifier }: ReperePrepareProps) {
  const [changerDate, setChangerDate] = useState(false);
  const [suivre, setSuivre] = useState(false);
  const restants = joursAvantDatePrevue(etat, jour);

  return (
    <div className={styles.repere}>
      <div className={`card ${styles.dateCarte}`}>
        {etat.datePrevue !== undefined ? (
          <p className={styles.chiffre}>
            <span className={styles.chiffreMoyen}>{arretPrevuLe(etat.datePrevue, jour)}</span>
            {restants !== undefined && <span className={styles.chiffreLegende}>{dansNJours(restants)}</span>}
          </p>
        ) : (
          <p className={styles.chiffreMoyen}>{PAS_ENCORE_DE_DATE}</p>
        )}
        {!changerDate ? (
          <button
            type="button"
            className={`btn ${etat.datePrevue === undefined ? 'btn--primary' : 'btn--ghost'} ${styles.boutonGauche}`}
            onClick={() => setChangerDate(true)}
          >
            {etat.datePrevue === undefined ? CHOISIR_UNE_DATE : DEPLACER_LA_DATE}
          </button>
        ) : (
          <QuestionSuite
            objectif="prepare"
            de="prepare"
            etat={etat}
            jour={jour}
            onValider={(saisie) => {
              modifier((e, j) => changerObjectif(e, 'prepare', j, saisie));
              setChangerDate(false);
            }}
          />
        )}
        <p className={styles.texteDoux}>{PHRASE_SOUS_DATE}</p>
      </div>

      <p className={styles.texte}>{DIMINUER_OU_PAS}</p>

      {etat.suiviHebdo ? (
        <DeuxChiffres etat={etat} jour={jour} modifier={modifier} />
      ) : !suivre ? (
        <button type="button" className={`btn btn--ghost ${styles.boutonGauche}`} onClick={() => setSuivre(true)}>
          {SUIVRE_MES_CIGARETTES}
        </button>
      ) : (
        <div className={`card ${styles.bloc}`}>
          {/* La question du chiffre « en ce moment » : départ s'il n'y en a pas, sinon chiffre de la semaine. */}
          <QuestionSuite
            objectif="diminue"
            de="diminue"
            etat={etat}
            jour={jour}
            onValider={({ cigsParJour }) => {
              if (cigsParJour === undefined) return;
              modifier((e, j) => enregistrerChiffreSemaine(activerSuiviHebdo(e, true), cigsParJour, j));
              setSuivre(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
