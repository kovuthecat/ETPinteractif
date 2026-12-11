import { useState } from 'react';
import { Cigarette, Compass } from 'lucide-react';
import Compagnon from '../compagnon/Compagnon';
import { NOM_APP } from '../identite';
import ChoixObjectif, { ConfirmationObjectif } from '../objectif/ChoixObjectif';
import type { Objectif } from '../objectif/objectif';
import RepereAccueil from '../objectif/RepereAccueil';
import { carteObjectifDue } from '../objectif/regles';
import { useObjectif } from '../objectif/useObjectif';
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
   * donné. Posé pour S10 (rappel de l'arrêt, jour choisi) ; pas encore utilisé ici.
   */
  onOuvrirMonObjectif: (vers?: Objectif) => void;
}

/**
 * Espace Aujourd'hui : l'accueil, avec deux raccourcis, la carte « Où en êtes-vous ? » (ou, une
 * fois l'objectif choisi, son repère), la carte du compagnon et la question. Sans objectif et
 * carte passée, l'accueil est celui d'avant L3.
 */
export default function Aujourdhui({ onEnvie, onNoter, onOuvrirFiche, onOuvrirOutil, onOuvrirParcours }: AujourdhuiProps) {
  const { etat, jour, ecritureImpossible, choisir, passerCarte } = useObjectif();
  /** La réponse donnée pendant cette visite : sa phrase de renvoi se dit une fois, au-dessus du repère. */
  const [reponse, setReponse] = useState<Objectif | null>(null);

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
              setReponse(objectif);
            }}
            onPlusTard={passerCarte}
          />
        ) : (
          etat.objectif !== null && (
            <>
              {reponse === etat.objectif && (
                <ConfirmationObjectif
                  objectif={reponse}
                  de={null}
                  jour={jour}
                  ecritureImpossible={ecritureImpossible}
                />
              )}
              <RepereAccueil etat={etat} jour={jour} onOuvrirParcours={onOuvrirParcours} />
            </>
          )
        )}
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
