import { useEffect, useRef } from 'react';
import { ChevronDown, ChevronLeft } from 'lucide-react';
import { DOSSIERS } from '../../content/tabac/dossiers';
import { FICHES } from '../compagnon/fiches';
import sousEcran from '../espaces/Reglages.module.css';
import { INTRO_SOURCES, TITRE_SOURCES, documentsDe, type DocumentSource } from './sources';
import styles from './sources.module.css';

/** « Organisme · date · site » ; sans titre, la forme courte tient lieu de titre et il reste le site. */
function Document({ titre, organisme, precision, date, annee, site }: DocumentSource) {
  const nom = precision ? `${organisme} (${precision})` : organisme;
  return (
    <li>
      <span className={styles.titreDocument}>{titre ?? `${organisme}, ${annee}`}</span>
      <span className={styles.meta}>{(titre ? [nom, date, site] : [site]).join(' · ')}</span>
    </li>
  );
}

/**
 * La page « Sources », ouverte depuis « À propos » (plan P22, S3 ; P23, S2) : pour chaque dossier puis
 * chaque fiche, repliés, les documents avec titre, organisme, date et site — sans lien cliquable (l'app
 * est hors ligne). « Retour » remonte aux Réglages.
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
      <ul className={styles.rubriques}>
        {[...DOSSIERS, ...FICHES].map(({ id, titre }) => {
          const documents = documentsDe(id);
          if (documents.length === 0) return null;
          return (
            <li key={id}>
              <details className={styles.rubrique}>
                <summary className={styles.rubriqueTitre}>
                  <span>{titre}</span>
                  <ChevronDown size={20} aria-hidden="true" className={styles.chevron} />
                </summary>
                <ul className={styles.documents}>
                  {documents.map((document, i) => (
                    <Document key={i} {...document} />
                  ))}
                </ul>
              </details>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
