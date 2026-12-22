import { ChevronLeft, ChevronRight } from 'lucide-react';
import { OUTILS } from '../../content/tabac/outils';
import type { SectionId } from '../../content/tabac/modulation';
import { IllustrationPatient } from '../illustrations';
import LigneSources from '../sources/LigneSources';
import { titreEcranSection } from '../substituts/titresSections';
import { trouverFiche, type Renvoi } from './fiches';
import styles from './Compagnon.module.css';

interface FicheProps {
  /** Identifiant de la fiche ouverte (état porté par PatientApp, pour l'historique du navigateur). */
  ficheId: string;
  /** « Retour » : remonte d'une entrée d'historique. */
  onBack: () => void;
  /** Un renvoi vers un outil l'ouvre dans Mes outils (la navigation empile l'entrée). */
  onOuvrirOutil: (outilId: string) => void;
  /** Un renvoi vers une section du protocole l'ouvre dans Comprendre (la navigation empile l'entrée). */
  onOuvrirSection: (section: SectionId) => void;
}

/** Libellé d'un renvoi : le titre de l'outil ou de l'écran de la section ; `null` si la cible n'existe pas. */
function libelle(renvoi: Renvoi): string | null {
  if (renvoi.type === 'outil') return OUTILS.find((o) => o.id === renvoi.id)?.titre ?? null;
  return titreEcranSection(renvoi.id);
}

/**
 * Écran d'une fiche du compagnon : titre, dessin (s'il y en a un, décoratif), corps, puis ses
 * renvois en boutons. Le texte vient de `fiches.ts`, aucun contenu médical n'est écrit ici. Fiche
 * inconnue : rien n'est rendu.
 */
export default function Fiche({ ficheId, onBack, onOuvrirOutil, onOuvrirSection }: FicheProps) {
  const fiche = trouverFiche(ficheId);
  if (!fiche) return null;

  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.ficheTitre}>{fiche.titre}</h1>
      <IllustrationPatient id={fiche.illustration} />
      <p className={styles.corps}>{fiche.corps}</p>
      <ul className={styles.renvois}>
        {fiche.renvois.map((renvoi) => {
          const texte = libelle(renvoi);
          if (texte === null) return null;
          return (
            <li key={`${renvoi.type}-${renvoi.id}`}>
              <button
                type="button"
                className={styles.entree}
                onClick={() =>
                  renvoi.type === 'outil' ? onOuvrirOutil(renvoi.id) : onOuvrirSection(renvoi.id)
                }
              >
                <span className={styles.entreeTitre}>{texte}</span>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
      <LigneSources id={fiche.id} />
    </div>
  );
}
