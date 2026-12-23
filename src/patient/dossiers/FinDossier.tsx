import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DOSSIERS, type Dossier } from '../../content/tabac/dossiers';
import LigneSources from '../sources/LigneSources';
import { aUnQuiz } from './lecture';
import { quizFait } from './quizFaits';
import {
  AUTRES_DOSSIERS,
  FAIRE_LE_QUIZ,
  REFAIRE_LE_QUIZ,
  RETOUR_AUX_DOSSIERS,
  RETOUR_COMPRENDRE,
  TITRE_FIN,
  texteFinLu,
  texteFinNonRetenu,
} from './textes';
import { useDossiersLus } from './useDossiersLus';
import styles from './dossiers.module.css';

interface FinDossierProps {
  dossier: Dossier;
  /** « ‹ Comprendre » et « Retour aux dossiers » : ramènent à Comprendre. */
  onRetour: () => void;
  /** « Faire le quiz » ou « Refaire le quiz » : rouvre la première question (dossier avec quiz seulement). */
  onRefaire: () => void;
  /** Un des autres dossiers, ouvert à son premier écran. */
  onOuvrirDossier: (id: string) => void;
  /** Les dossiers du registre, par défaut ; injectable pour les tests. */
  dossiers?: readonly Dossier[];
}

/**
 * Fin d'un dossier (« Forme arrêtée » §4 et §5, branche « dossier lu ») : la barre des quatre
 * espaces revient. La marque « Lu » s'écrit plus tôt, à l'affichage du dernier écran
 * (`LecteurDossier`) ; cet écran dit seulement ce qui a été retenu — et, stockage indisponible,
 * ne prétend pas l'avoir retenu. Aucune réponse du quiz n'est montrée ni gardée.
 */
export default function FinDossier({ dossier, onRetour, onRefaire, onOuvrirDossier, dossiers = DOSSIERS }: FinDossierProps) {
  const { lu } = useDossiersLus();
  const titreRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titreRef.current?.focus({ preventScroll: true }), []);

  const autres = dossiers.filter((d) => d.id !== dossier.id);

  return (
    <div className={styles.ecran}>
      <div className={styles.tete}>
        <button type="button" className={styles.retour} onClick={onRetour} aria-label="Retour à Comprendre">
          <ChevronLeft size={18} aria-hidden="true" />
          {RETOUR_COMPRENDRE}
        </button>
      </div>
      <h1 className={styles.titrePage} ref={titreRef} tabIndex={-1}>
        {TITRE_FIN}
      </h1>
      <p className={styles.paragraphe}>{lu(dossier.id) ? texteFinLu(dossier.titre) : texteFinNonRetenu(dossier.titre)}</p>
      <div className={styles.actions}>
        <button type="button" className="btn btn--primary" onClick={onRetour}>
          {RETOUR_AUX_DOSSIERS}
        </button>
        {aUnQuiz(dossier) && (
          <button type="button" className="btn btn--ghost" onClick={onRefaire}>
            {quizFait(dossier.id) ? REFAIRE_LE_QUIZ : FAIRE_LE_QUIZ}
          </button>
        )}
      </div>
      {autres.length > 0 && (
        <>
          <h2 className={styles.intertitre}>{AUTRES_DOSSIERS}</h2>
          <ul className={styles.autres}>
            {autres.map((autre) => (
              <li key={autre.id}>
                <button type="button" className={styles.entree} onClick={() => onOuvrirDossier(autre.id)}>
                  <span>{autre.titre}</span>
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <LigneSources id={dossier.id} />
    </div>
  );
}
