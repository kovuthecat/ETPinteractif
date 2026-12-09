import { DatabaseBackup } from 'lucide-react';
import PatientCarnet from '../carnet/PatientCarnet';
import styles from './MonParcours.module.css';

interface MonParcoursProps {
  /** Ouvre l'écran « Mes données » (sous-écran de Mon parcours, géré par PatientApp). */
  onOuvrirDonnees: () => void;
}

/** Espace Mon parcours : le carnet de suivi, et l'accès à « Mes données ». */
export default function MonParcours({ onOuvrirDonnees }: MonParcoursProps) {
  return (
    <PatientCarnet
      entete={
        <button type="button" className={`btn btn--ghost ${styles.donnees}`} onClick={onOuvrirDonnees}>
          <DatabaseBackup size={16} aria-hidden="true" />
          Mes données
        </button>
      }
    />
  );
}
