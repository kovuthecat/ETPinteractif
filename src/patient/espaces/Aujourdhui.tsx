import { Cigarette, Compass } from 'lucide-react';
import Compagnon from '../compagnon/Compagnon';
import { NOM_APP } from '../identite';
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
}

/** Espace Aujourd'hui : l'accueil, avec deux raccourcis et la carte du compagnon. */
export default function Aujourdhui({ onEnvie, onNoter, onOuvrirFiche, onOuvrirOutil }: AujourdhuiProps) {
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
