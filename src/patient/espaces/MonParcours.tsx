import { ChevronDown, ChevronRight, DatabaseBackup, UserRound } from 'lucide-react';
import PatientCarnet from '../carnet/PatientCarnet';
import { A_PROPOS, TITRE_A_PROPOS } from '../compagnon/aPropos';
import type { CibleComprendre } from '../navigation';
import type { Objectif } from '../objectif/objectif';
import { CHANGER_D_OBJECTIF, CHOISIR_MON_OBJECTIF } from '../objectif/textes';
import { useObjectif } from '../objectif/useObjectif';
import styles from './MonParcours.module.css';

interface MonParcoursProps {
  /** Ouvre l'écran « Mes données » (sous-écran de Mon parcours, géré par PatientApp). */
  onOuvrirDonnees: () => void;
  /** Ouvre l'écran « Mon profil » (sous-écran de Mon parcours, géré par PatientApp). */
  onOuvrirProfil: () => void;
  /** Ouvre l'écran « Mon objectif », avec un objectif ouvert d'emblée si `vers` est donné. */
  onOuvrirMonObjectif: (vers?: Objectif) => void;
  /** Ouvre un outil de Mes outils (posé pour les blocs de S9 ; empile l'écran). */
  onOuvrirOutil: (outilId: string) => void;
  /** Ouvre un écran de Comprendre : liste, forme, section ou fiche (posé pour les blocs de S9). */
  onOuvrirComprendre: (cible: CibleComprendre) => void;
}

/**
 * Espace Mon parcours : le lien vers « Mon objectif », le carnet de suivi, l'accès à « Mon profil »
 * et à « Mes données », puis, en bas, « À propos » : ce que l'app est et ne démontre pas, replié
 * par défaut (texte : `aPropos.ts`).
 */
export default function MonParcours({ onOuvrirDonnees, onOuvrirProfil, onOuvrirMonObjectif }: MonParcoursProps) {
  const { etat } = useObjectif();
  return (
    <>
      <PatientCarnet
        entete={
          <>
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
            {/* Lien discret, au-dessus du carnet (L3 §B point 5). */}
            <button type="button" className={`btn btn--tertiary ${styles.lienObjectif}`} onClick={() => onOuvrirMonObjectif()}>
              {etat.objectif === null ? CHOISIR_MON_OBJECTIF : CHANGER_D_OBJECTIF}
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </>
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
