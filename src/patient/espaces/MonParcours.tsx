import { ChevronDown, DatabaseBackup, UserRound } from 'lucide-react';
import PatientCarnet from '../carnet/PatientCarnet';
import { A_PROPOS, TITRE_A_PROPOS } from '../compagnon/aPropos';
import styles from './MonParcours.module.css';

interface MonParcoursProps {
  /** Ouvre l'écran « Mes données » (sous-écran de Mon parcours, géré par PatientApp). */
  onOuvrirDonnees: () => void;
  /** Ouvre l'écran « Mon profil » (sous-écran de Mon parcours, géré par PatientApp). */
  onOuvrirProfil: () => void;
}

/**
 * Espace Mon parcours : le carnet de suivi, l'accès à « Mon profil » et à « Mes données », puis, en
 * bas, « À propos » : ce que l'app est et ne démontre pas, replié par défaut (texte : `aPropos.ts`).
 */
export default function MonParcours({ onOuvrirDonnees, onOuvrirProfil }: MonParcoursProps) {
  return (
    <>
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
      <div className={styles.apropos}>
        <details className={styles.aproposBloc}>
          <summary className={styles.aproposTitre}>
            <span>{TITRE_A_PROPOS}</span>
            <ChevronDown size={20} aria-hidden="true" className={styles.aproposChevron} />
          </summary>
          <div className={styles.aproposCorps}>
            {A_PROPOS.map((phrase) => (
              <p key={phrase} className={styles.aproposPhrase}>
                {phrase}
              </p>
            ))}
          </div>
        </details>
      </div>
    </>
  );
}
