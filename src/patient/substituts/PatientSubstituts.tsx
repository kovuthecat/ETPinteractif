import { useState, type ReactNode } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { SECTIONS_PROTOCOLE, type SectionId } from '../../content/tabac/modulation';
import { FORMES_DATA, type FormeId } from '../../content/tabac/substituts';
import { toutesLesFiches } from '../compagnon/fiches';
import QuestionRepartie from '../questions/QuestionRepartie';
import styles from './PatientSubstituts.module.css';

/**
 * Le texte partagé avec la consultation renvoie à la titration (« , cf. titration) ») : côté patient,
 * ce renvoi devient un lien vers l'écran « Ajuster mon patch ». Le texte lu reste le même.
 */
const RENVOI_TITRATION = /^(.*?,\s*)(cf\. titration)(\).*)$/s;

function ItemAvecRenvoi({ texte, onOuvrirAjuster }: { texte: string; onOuvrirAjuster: () => void }): ReactNode {
  const trouve = RENVOI_TITRATION.exec(texte);
  if (!trouve) return texte;
  const [, avant, lien, apres] = trouve;
  return (
    <>
      {avant}
      <button type="button" className={styles.lien} onClick={onOuvrirAjuster}>
        {lien}
      </button>
      {apres}
    </>
  );
}

interface PatientSubstitutsProps {
  /** Fiche ouverte (état porté par PatientApp, pour l'historique du navigateur). */
  forme: string | null;
  onOpenForme: (forme: FormeId) => void;
  onCloseForme: () => void;
  /** Ouvre une section du protocole (état porté par PatientApp, pour l'historique du navigateur). */
  onOpenSection: (section: SectionId) => void;
  /** Ouvre une fiche du compagnon (état porté par PatientApp, pour l'historique du navigateur). */
  onOpenFiche: (ficheId: string) => void;
}

const FORME_IDS = Object.keys(FORMES_DATA) as FormeId[];

/**
 * Illustration locale, propre à l'app patient : `IllustrationSlot` (src/features/tabac/components/)
 * n'est pas importée ici pour ne jamais faire dépendre le bundle patient de l'arbre
 * `src/features/**` (contrainte dure du plan aide-patient, cf. index.md §Architecture cible).
 * Deux usages, deux images distinctes (E1) :
 * - `variant="produit"` → `public/illustrations/tabac/produit-<forme>.png` (visuel produit carré,
 *   lisible à 72 px, grille « Mes substituts »).
 * - `variant="schema"` → `public/illustrations/tabac/substitut-<forme>.png` (schéma multi-étapes,
 *   même convention que TechniqueIllustration côté consultation, écran de détail).
 * Fallback discret si l'image n'existe pas encore pour une forme.
 */
function FormeIllustration({
  forme,
  label,
  variant,
}: {
  forme: FormeId;
  label: string;
  variant: 'produit' | 'schema';
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className={styles.illustrationFallback} role="img" aria-label={label}>
        <span>{label}</span>
      </div>
    );
  }

  const fichier = variant === 'produit' ? `produit-${forme}` : `substitut-${forme}`;

  return (
    <img
      src={`${import.meta.env.BASE_URL}illustrations/tabac/${fichier}.png`}
      alt={label}
      className={styles.illustration}
      onError={() => setErrored(true)}
    />
  );
}

/**
 * Écran patient « Mes substituts » : liste des 6 formes → détail (bonnes pratiques / erreurs),
 * auto-portant (lisible sans soignant à côté). Contenu clinique repris tel quel de
 * `src/content/tabac/substituts.ts` ; seul l'habillage (intro, libellés de section) est ajouté ici.
 */
export default function PatientSubstituts({
  forme: formeOuverte,
  onOpenForme,
  onCloseForme,
  onOpenSection,
  onOpenFiche,
}: PatientSubstitutsProps) {
  const selectedForme = FORME_IDS.find((f) => f === formeOuverte) ?? null;

  if (selectedForme) {
    const forme = FORMES_DATA[selectedForme];
    return (
      <div className={styles.screen}>
        <button
          type="button"
          className={`btn btn--ghost ${styles.back}`}
          onClick={onCloseForme}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Retour
        </button>
        <h1 className={styles.titre}>{forme.label}</h1>
        <div className={styles.illustrationWrap}>
          <FormeIllustration forme={selectedForme} label={forme.label} variant="schema" />
        </div>
        <section className={`${styles.panel} ${styles.panelBonnes}`}>
          <h2 className={styles.panelTitle}>À faire</h2>
          <ul className={styles.panelList}>
            {forme.bonnesPratiques.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
        <section className={`${styles.panel} ${styles.panelErreurs}`}>
          <h2 className={styles.panelTitle}>À éviter</h2>
          <ul className={styles.panelList}>
            {forme.erreurs.map((item, idx) => (
              <li key={idx}>
                <ItemAvecRenvoi texte={item} onOuvrirAjuster={() => onOpenSection('ajuster')} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  }

  return (
    <div className={styles.screen}>
      <h1 className={styles.titre}>Mes substituts</h1>
      {/* à revalider (Thibault) : phrase de cadrage auto-portante (patient seul, pas de soignant présent) */}
      <p className={styles.intro}>
        Choisissez le substitut qu'on a vu ensemble pour revoir comment l'utiliser.
      </p>
      <div className={styles.grid}>
        {FORME_IDS.map((forme) => (
          <button
            key={forme}
            type="button"
            className={styles.card}
            onClick={() => onOpenForme(forme)}
          >
            <span className={styles.cardIllustration}>
              <FormeIllustration forme={forme} label={FORMES_DATA[forme].label} variant="produit" />
            </span>
            <span className={styles.cardLabel}>{FORMES_DATA[forme].label}</span>
          </button>
        ))}
      </div>
      <section className={styles.protocole}>
        {/* à revalider (Thibault) : titre du bloc */}
        <h2 className={styles.protocoleTitre}>Bien utiliser mes substituts</h2>
        <ul className={styles.protocoleListe}>
          {SECTIONS_PROTOCOLE.map((section) => (
            <li key={section.id}>
              <button
                type="button"
                className={styles.sectionCard}
                onClick={() => onOpenSection(section.id)}
              >
                <span className={styles.sectionTexte}>
                  <span className={styles.sectionTitre}>{section.titre}</span>
                  <span className={styles.sectionAccroche}>{section.accroche}</span>
                </span>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>
      {/* Toutes les fiches du compagnon, pour tout le monde : ce que la carte d'Aujourd'hui met en
          avant n'est jamais réservé. */}
      <section className={styles.protocole}>
        {/* à revalider (Thibault) : titre du bloc */}
        <h2 className={styles.protocoleTitre}>Toutes les fiches</h2>
        <ul className={styles.protocoleListe}>
          {toutesLesFiches().map((fiche) => (
            <li key={fiche.id}>
              <button type="button" className={styles.sectionCard} onClick={() => onOpenFiche(fiche.id)}>
                <span className={styles.sectionTexte}>
                  <span className={styles.sectionTitre}>{fiche.titre}</span>
                </span>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>
      {/* Questions sur la dépendance, à la racine seulement ; ne rend rien quand il n'y en a plus. */}
      <div className={styles.question}>
        <QuestionRepartie test="cds" />
      </div>
    </div>
  );
}
