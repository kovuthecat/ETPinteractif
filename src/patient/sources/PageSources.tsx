import { useEffect, useRef } from 'react';
import { ChevronLeft } from 'lucide-react';
import sousEcran from '../espaces/Reglages.module.css';
import { INTRO_SOURCES, TITRE_SOURCES, listeSources } from './sources';
import styles from './sources.module.css';

/**
 * La page « Sources », ouverte depuis « À propos » (plan P22, S3) : la liste complète, sans lien
 * cliquable (l'app est hors ligne). « Retour » remonte aux Réglages.
 */
export default function PageSources({ onBack }: { onBack: () => void }) {
  const titreRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titreRef.current?.focus({ preventScroll: true }), []);

  return (
    <div className={sousEcran.screen}>
      <button type="button" className={`btn btn--ghost ${sousEcran.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={sousEcran.titre} ref={titreRef} tabIndex={-1}>
        {TITRE_SOURCES}
      </h1>
      <p className={styles.intro}>{INTRO_SOURCES}</p>
      <ul className={styles.liste}>
        {listeSources().map((source) => (
          <li key={source}>{source}</li>
        ))}
      </ul>
    </div>
  );
}
