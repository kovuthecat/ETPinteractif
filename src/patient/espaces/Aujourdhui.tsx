import { Cigarette, Compass } from 'lucide-react';
import ModuleCard from '../../components/ModuleCard';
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
        {/* à revalider (Thibault) : phrase de cadrage auto-portante (patient seul, pas de soignant présent) */}
        <p className={styles.exergue}>
          Retrouvez ici, à votre rythme, de quoi vous accompagner entre deux consultations.
        </p>
      </div>
      <div className={styles.grid}>
        <ModuleCard
          titre="J'ai une envie de fumer"
          // à revalider (Thibault) : libellé et résumé du raccourci
          resume="Choisissez votre situation pour trouver quoi faire maintenant."
          Icon={Compass}
          hue="nav"
          onClick={onEnvie}
        />
        <ModuleCard
          titre="Noter une cigarette"
          // à revalider (Thibault) : libellé et résumé du raccourci
          resume="Ajoutez-la à votre carnet de suivi en quelques secondes."
          Icon={Cigarette}
          hue="vigilance"
          onClick={onNoter}
        />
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
