import { useState } from 'react';
import { Cigarette, Compass } from 'lucide-react';
import Compagnon from '../compagnon/Compagnon';
import { NOM_APP } from '../identite';
// Extension explicite : `cartesSuivi.ts` (les règles) et `CartesSuivi.tsx` (l'écran) ne diffèrent que par
// la casse, et sur un système de fichiers insensible à la casse `./CartesSuivi` retomberait sur le `.ts`.
import CartesSuivi from '../objectif/CartesSuivi.tsx';
import ChoixObjectif, { ConfirmationObjectif } from '../objectif/ChoixObjectif';
import type { Objectif } from '../objectif/objectif';
import RepereAccueil from '../objectif/RepereAccueil';
import { carteObjectifDue } from '../objectif/regles';
import { useObjectif } from '../objectif/useObjectif';
// Extension explicite : `pointDuJour.ts` (les règles) et `PointDuJour.tsx` (l'écran) ne diffèrent que par la casse.
import PointDuJour from '../pointDuJour/PointDuJour.tsx';
import QuestionRepartie from '../questions/QuestionRepartie';
import styles from './Aujourdhui.module.css';

interface AujourdhuiProps {
  /** « J'ai une envie de fumer » : ouvre Mes outils, liste des situations. */
  onEnvie: () => void;
  /** « Noter une cigarette » : ouvre Mon parcours, carnet. */
  onNoter: () => void;
  /** Une fiche proposée par le compagnon : ouvre son écran dans Comprendre. */
  onOuvrirFiche: (ficheId: string) => void;
  /** Un outil proposé par le compagnon : ouvre l'outil directement dans Mes outils. */
  onOuvrirOutil: (outilId: string) => void;
  /** Le repère d'accueil : ouvre Mon parcours. */
  onOuvrirParcours: () => void;
  /**
   * Ouvre « Mon objectif » (dans Mon parcours), avec un objectif ouvert d'emblée si `vers` est
   * donné : le rappel de l'arrêt (« Préparer un arrêt ») et le jour choisi (« Je diminue pour
   * l'instant »).
   */
  onOuvrirMonObjectif: (vers?: Objectif) => void;
}

/**
 * Espace Aujourd'hui : l'accueil, avec deux raccourcis, la carte « Où en êtes-vous ? » (ou, une
 * fois l'objectif choisi, son repère et, quand c'est le moment, une carte de suivi : le jour
 * choisi, la question de la semaine ou le rappel de l'arrêt), la carte du compagnon et la
 * question. Sans objectif et carte passée, l'accueil est celui d'avant L3.
 */
export default function Aujourdhui({
  onEnvie,
  onNoter,
  onOuvrirFiche,
  onOuvrirOutil,
  onOuvrirParcours,
  onOuvrirMonObjectif,
}: AujourdhuiProps) {
  const { etat, jour, ecritureImpossible, modifier, choisir, passerCarte } = useObjectif();
  /** La réponse donnée pendant cette visite : sa phrase de renvoi se dit une fois, au-dessus du repère. */
  const [reponse, setReponse] = useState<{ objectif: Objectif; de: Objectif | null } | null>(null);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className="eyebrow">Mon accompagnement</span>
        <h1 className={styles.title}>{NOM_APP}</h1>
        {/* La phrase d'accueil n'est plus affichée (P7/S1) ; sa réécriture reste au backlog. */}
      </div>
      {/* Deux gestes de même poids, côte à côte ; leur explication reste lisible au lecteur d'écran. */}
      <div className={styles.grid}>
        {/* à revalider (Thibault) : libellé et résumé du raccourci */}
        <button type="button" className={`card ${styles.geste}`} onClick={onEnvie}>
          <span className={`${styles.pastille} ${styles.nav}`} aria-hidden="true">
            <Compass size={22} strokeWidth={2} />
          </span>
          <span className={styles.libelle}>J'ai une envie de fumer</span>
          <span className={styles.masque}>Choisissez votre situation pour trouver quoi faire maintenant.</span>
        </button>
        {/* à revalider (Thibault) : libellé et résumé du raccourci */}
        <button type="button" className={`card ${styles.geste}`} onClick={onNoter}>
          <span className={`${styles.pastille} ${styles.vigilance}`} aria-hidden="true">
            <Cigarette size={22} strokeWidth={2} />
          </span>
          <span className={styles.libelle}>Noter une cigarette</span>
          <span className={styles.masque}>Ajoutez-la à votre carnet de suivi en quelques secondes.</span>
        </button>
      </div>
      {/* L'objectif : la carte tant qu'elle est due, puis le repère. Vide si la carte est passée
          sans objectif : pas de marge fantôme. */}
      <div className={styles.objectif}>
        {carteObjectifDue(etat, jour) ? (
          <ChoixObjectif
            etat={etat}
            jour={jour}
            variante="carte"
            onValider={(objectif, saisie) => {
              choisir(objectif, saisie);
              setReponse({ objectif, de: null });
            }}
            onPlusTard={passerCarte}
          />
        ) : (
          etat.objectif !== null && (
            <>
              {reponse !== null && reponse.objectif === etat.objectif && (
                <ConfirmationObjectif
                  objectif={reponse.objectif}
                  de={reponse.de}
                  dateArret={etat.dateArret}
                  jour={jour}
                  ecritureImpossible={ecritureImpossible}
                />
              )}
              <RepereAccueil etat={etat} jour={jour} onOuvrirParcours={onOuvrirParcours} />
              {/* Une seule carte de suivi à la fois, quand sa règle le dit ; sinon rien. */}
              <CartesSuivi
                etat={etat}
                jour={jour}
                ecritureImpossible={ecritureImpossible}
                modifier={modifier}
                choisir={choisir}
                onOuvrirMonObjectif={onOuvrirMonObjectif}
                onObjectifChoisi={(objectif, de) => setReponse({ objectif, de })}
              />
            </>
          )
        )}
      </div>
      {/* Le point du jour : une ligne repliée, avec ou sans objectif ; ne rend rien une fois répondu ou passé. */}
      <div className={styles.pointDuJour}>
        <PointDuJour />
      </div>
      {/* Ce que le compagnon met en avant ; ne rend rien quand il n'y a rien à proposer. */}
      <div className={styles.compagnon}>
        <Compagnon onOuvrirFiche={onOuvrirFiche} onOuvrirOutil={onOuvrirOutil} />
      </div>
      {/* Une question à la fois, tous tests confondus ; ne rend rien quand il n'y en a plus. */}
      <div className={styles.question}>
        <QuestionRepartie />
      </div>
    </div>
  );
}
