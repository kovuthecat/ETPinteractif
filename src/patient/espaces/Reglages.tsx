import { ChevronDown, ChevronLeft, ChevronRight, DatabaseBackup, UserRound } from 'lucide-react';
import {
  A_PROPOS,
  MENTIONS,
  TITRE_A_PROPOS,
  TITRE_MENTIONS,
  mentionsAffichees,
  type Mention,
} from '../compagnon/aPropos';
import { TITRE_REGLAGES } from '../navigation';
import { REVOIR_LA_PRESENTATION } from '../ouverture/textes';
import { LIEN_SOURCES } from '../sources/sources';
import styles from './Reglages.module.css';

interface ReglagesProps {
  /** Retour à Mon parcours (géré par PatientApp). */
  onBack: () => void;
  /** Ouvre « Mon profil » (empilé sur les Réglages : « précédent » y ramène). */
  onOuvrirProfil: () => void;
  /** Ouvre « Mes données » (empilé sur les Réglages : « précédent » y ramène). */
  onOuvrirDonnees: () => void;
  /** « Revoir la présentation », en bas d'« À propos » (P12/S14) ; absent : pas de lien. */
  onRevoirPresentation?: () => void;
  /** « Sources », en bas d'« À propos » (P22/S3) : empilé sur les Réglages ; absent : pas de lien. */
  onOuvrirSources?: () => void;
  /** Les lignes de « Qui est derrière l'app » ; par défaut `MENTIONS`. */
  mentions?: readonly Mention[];
}

/**
 * L'écran derrière la roue de Mon parcours (P16/S4, planche 7 de `patient-canevas.html`) : « Mon
 * profil », « Mes données », puis « À propos » — qui est derrière l'app (P23/S2), ce qu'elle est et ne
 * démontre pas, les auteurs des sons, « Sources », « Revoir la présentation » —, replié par défaut
 * comme il l'était sur Mon parcours.
 *
 * Les numéros d'aide ne passent PAS ici : ils restent en permanence sur Mon parcours (réponse G1
 * n° 7).
 */
export default function Reglages({
  onBack,
  onOuvrirProfil,
  onOuvrirDonnees,
  onRevoirPresentation,
  onOuvrirSources,
  mentions = MENTIONS,
}: ReglagesProps) {
  const lignes = mentionsAffichees(mentions);
  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titre}>{TITRE_REGLAGES}</h1>
      <ul className={`card ${styles.liste}`}>
        <li>
          <button type="button" className={styles.ligne} onClick={onOuvrirProfil}>
            <UserRound size={20} aria-hidden="true" className={styles.icone} />
            <span className={styles.libelle}>Mon profil</span>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </li>
        <li>
          <button type="button" className={styles.ligne} onClick={onOuvrirDonnees}>
            <DatabaseBackup size={20} aria-hidden="true" className={styles.icone} />
            <span className={styles.libelle}>Mes données</span>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </li>
      </ul>
      <details className={styles.aproposBloc}>
        <summary className={styles.aproposTitre}>
          <span>{TITRE_A_PROPOS}</span>
          <ChevronDown size={20} aria-hidden="true" className={styles.aproposChevron} />
        </summary>
        <div className={styles.aproposCorps}>
          {lignes.length > 0 && (
            <>
              <h2 className={styles.mentionsTitre}>{TITRE_MENTIONS}</h2>
              <dl className={styles.mentions}>
                {lignes.map(([libelle, contenu]) => (
                  <div key={libelle}>
                    <dt>{libelle}</dt>
                    <dd>{contenu}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {A_PROPOS.map((phrase) => (
            <p key={phrase} className={styles.aproposPhrase}>
              {phrase}
            </p>
          ))}
          {onOuvrirSources && (
            <button type="button" className={`btn btn--tertiary ${styles.lien}`} onClick={onOuvrirSources}>
              {LIEN_SOURCES}
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          )}
          {onRevoirPresentation && (
            <button type="button" className={`btn btn--tertiary ${styles.lien}`} onClick={onRevoirPresentation}>
              {REVOIR_LA_PRESENTATION}
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </details>
    </div>
  );
}
