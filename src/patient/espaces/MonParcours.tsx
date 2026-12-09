import { DatabaseBackup, UserRound } from 'lucide-react';
import PatientCarnet from '../carnet/PatientCarnet';
import styles from './MonParcours.module.css';

interface MonParcoursProps {
  /** Ouvre l'écran « Mes données » (sous-écran de Mon parcours, géré par PatientApp). */
  onOuvrirDonnees: () => void;
  /** Ouvre l'écran « Mon profil » (sous-écran de Mon parcours, géré par PatientApp). */
  onOuvrirProfil: () => void;
}

/** Espace Mon parcours : le carnet de suivi, et l'accès à « Mon profil » et à « Mes données ». */
export default function MonParcours({ onOuvrirDonnees, onOuvrirProfil }: MonParcoursProps) {
  return (
    <PatientCarnet
      entete={
        <div className={styles.acces}>
          <button type="button" className="btn btn--ghost" onClick={onOuvrirProfil}>
            <UserRound size={16} aria-hidden="true" />
            Mon profil
          </button>
          <button type="button" className="btn btn--ghost" onClick={onOuvrirDonnees}>
            <DatabaseBackup size={16} aria-hidden="true" />
            Mes données
          </button>
        </div>
      }
    />
  );
}
