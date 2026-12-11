import { ChevronRight } from 'lucide-react';
import type { EtatObjectif, Jour } from './objectif';
import { joursAvantDatePrevue, joursDepuisArret } from './regles';
import { repereArrete, repereDiminue, reperePrepare, REPONSES, VERS_MON_PARCOURS } from './textes';
import styles from './ChoixObjectif.module.css';

interface RepereAccueilProps {
  etat: EtatObjectif;
  jour: Jour;
  /** Un appui mène à Mon parcours. */
  onOuvrirParcours: () => void;
}

/** Le texte du repère par défaut de l'objectif ; `undefined` si rien à montrer (chiffre absent…). */
function texteRepere(etat: EtatObjectif, jour: Jour): string | undefined {
  switch (etat.objectif) {
    case 'arrete': {
      const n = joursDepuisArret(etat, jour);
      return n === undefined ? undefined : repereArrete(n);
    }
    case 'diminue':
      return etat.depart === undefined ? undefined : repereDiminue(etat.depart.valeur, etat.semaine?.valeur);
    case 'prepare':
      return reperePrepare(etat.datePrevue, joursAvantDatePrevue(etat, jour), jour);
    default:
      return undefined;
  }
}

/**
 * Le repère d'accueil (`L3-tenir-ajouts.md` §N, « objectif choisi, aucun indicateur choisi ») : le
 * seul repère par défaut de l'objectif — durée depuis l'arrêt, les deux chiffres, ou la date et le
 * temps restant. Un appui mène à Mon parcours. Seul indicateur d'Aujourd'hui jusqu'à la vague 7.
 * Sans objectif : rien.
 */
export default function RepereAccueil({ etat, jour, onOuvrirParcours }: RepereAccueilProps) {
  if (etat.objectif === null) return null;
  const texte = texteRepere(etat, jour);
  return (
    <button type="button" className={`card ${styles.repere}`} onClick={onOuvrirParcours}>
      <span className={styles.repereObjectif}>{REPONSES[etat.objectif].libelle}</span>
      {texte && <span className={styles.repereTexte}>{texte}</span>}
      <span className={styles.repereLien}>
        {VERS_MON_PARCOURS}
        <ChevronRight size={18} aria-hidden="true" />
      </span>
    </button>
  );
}
