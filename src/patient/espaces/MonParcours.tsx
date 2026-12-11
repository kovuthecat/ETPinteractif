import { useState } from 'react';
import { ChevronDown, ChevronRight, DatabaseBackup, UserRound } from 'lucide-react';
import PatientCarnet from '../carnet/PatientCarnet';
import { A_PROPOS, TITRE_A_PROPOS } from '../compagnon/aPropos';
import Defis from '../defis/Defis.tsx';
import type { CibleComprendre } from '../navigation';
import { enregistrerPrix, type Objectif, type SaisiePrix } from '../objectif/objectif';
import RepereArrete from '../objectif/RepereArrete';
import RepereDiminue from '../objectif/RepereDiminue';
import ReperePrepare from '../objectif/ReperePrepare';
import { CHANGER_D_OBJECTIF, CHOISIR_MON_OBJECTIF, ECRITURE_IMPOSSIBLE } from '../objectif/textes';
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
 * Espace Mon parcours : le lien vers « Mon objectif », le repère de l'objectif déclaré (P7/S9),
 * au-dessus de la tendance du carnet, puis les défis (un à la fois, P7/S12), le carnet de suivi,
 * l'accès à « Mon profil » et à « Mes données », puis, en bas, « À propos » : ce que l'app est et ne
 * démontre pas, replié par défaut (texte : `aPropos.ts`). Sans objectif : aucun repère ni défi,
 * l'écran de la vague 1 plus le lien. Le carnet ouvre la fiche sur l'écart (`onOuvrirComprendre`)
 * après une cigarette notée par qui a arrêté.
 */
export default function MonParcours({
  onOuvrirDonnees,
  onOuvrirProfil,
  onOuvrirMonObjectif,
  onOuvrirOutil,
  onOuvrirComprendre,
}: MonParcoursProps) {
  const { etat, jour, ecritureImpossible, modifier } = useObjectif();
  const [aEcrit, setAEcrit] = useState(false);
  /** Toute écriture depuis un repère passe par ici : la ligne « pas enregistré » ne suit qu'un geste. */
  const ecrire = (transformation: Parameters<typeof modifier>[0]) => {
    modifier(transformation);
    setAEcrit(true);
  };
  const enregistrerChiffres = (saisie: SaisiePrix) => ecrire((e) => enregistrerPrix(e, saisie));

  return (
    <>
      <PatientCarnet
        onOuvrirFiche={(ficheId) => onOuvrirComprendre({ fiche: ficheId })}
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
            {/* Le repère de l'objectif, au-dessus de la tendance du carnet (une seule branche montée). */}
            {etat.objectif === 'arrete' && (
              <RepereArrete etat={etat} jour={jour} onEnregistrerPrix={enregistrerChiffres} />
            )}
            {etat.objectif === 'diminue' && (
              <RepereDiminue etat={etat} jour={jour} modifier={ecrire} onOuvrirComprendre={onOuvrirComprendre} />
            )}
            {etat.objectif === 'prepare' && <ReperePrepare etat={etat} jour={jour} modifier={ecrire} />}
            {/* Un défi à la fois, sous le repère (P7/S12) ; sans objectif, aucun défi. */}
            {etat.objectif !== null && (
              <Defis
                key={etat.objectif}
                objectif={etat.objectif}
                onOuvrirOutil={onOuvrirOutil}
                onOuvrirComprendre={onOuvrirComprendre}
              />
            )}
            {aEcrit && ecritureImpossible && (
              <p className={styles.ecritureImpossible} role="status">
                {ECRITURE_IMPOSSIBLE}
              </p>
            )}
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
