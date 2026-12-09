import { Cigarette, Compass } from 'lucide-react';
import ModuleCard from '../../components/ModuleCard';
import { NOM_APP } from '../identite';
import QuestionRepartie from '../questions/QuestionRepartie';
import styles from './Aujourdhui.module.css';

interface AujourdhuiProps {
  /** « J'ai une envie de fumer » : ouvre Mes outils, liste des situations. */
  onEnvie: () => void;
  /** « Noter une cigarette » : ouvre Mon parcours, carnet. */
  onNoter: () => void;
}

/** Espace Aujourd'hui : l'accueil, avec deux raccourcis. Volontairement sobre en L0. */
export default function Aujourdhui({ onEnvie, onNoter }: AujourdhuiProps) {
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
      {/* Une question à la fois, tous tests confondus ; ne rend rien quand il n'y en a plus. */}
      <div className={styles.question}>
        <QuestionRepartie />
      </div>
    </div>
  );
}
