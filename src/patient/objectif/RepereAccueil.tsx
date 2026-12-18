import { ChevronRight } from 'lucide-react';
import type { EtatObjectif, Jour } from './objectif';
import { joursAvantDatePrevue, joursDepuisArret } from './regles';
import {
  CHANGER_DE_REPONSE,
  repereArrete,
  repereDiminue,
  reperePrepare,
  REPERE_REFLEXION,
  REPONSES,
  VERS_MON_PARCOURS,
} from './textes';
import styles from './ChoixObjectif.module.css';

interface RepereAccueilProps {
  etat: EtatObjectif;
  jour: Jour;
  /** Un appui mène à Mon parcours. */
  onOuvrirParcours: () => void;
  /** « Je n'y suis pas encore » : « Changer de réponse » ouvre « Mon objectif » ; absent, Mon parcours. */
  onChangerReponse?: () => void;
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
    case 'reflexion':
      return REPERE_REFLEXION;
    default:
      return undefined;
  }
}

/**
 * Le repère de « je n'y suis pas encore » (P18, planche 2 de `design/maquettes/corrections-revue.html`) :
 * sans date ni chiffre — le libellé de la réponse, « Prenez le temps qu'il faut. Rien ne presse
 * ici. », puis « Changer de réponse › ». Le même sur Aujourd'hui et dans Mon parcours, à la place
 * du compte à rebours. Un appui ouvre « Mon objectif ».
 */
export function RepereReflexion({ onChangerReponse }: { onChangerReponse: () => void }) {
  return (
    <button type="button" className={`card ${styles.repere}`} data-repere="reflexion" onClick={onChangerReponse}>
      <span className={styles.repereObjectif}>{REPONSES.reflexion.libelle}</span>
      <span className={styles.repereTexte}>{REPERE_REFLEXION}</span>
      <span className={styles.repereLien}>
        {CHANGER_DE_REPONSE}
        <ChevronRight size={18} aria-hidden="true" />
      </span>
    </button>
  );
}

/**
 * Le repère d'accueil (`L3-tenir-ajouts.md` §N, « objectif choisi, aucun indicateur choisi ») : le
 * seul repère par défaut de l'objectif — durée depuis l'arrêt, les deux chiffres, ou la date et le
 * temps restant ; pour « je n'y suis pas encore », `RepereReflexion`. Un appui mène à Mon parcours.
 * Sans objectif : rien.
 */
export default function RepereAccueil({ etat, jour, onOuvrirParcours, onChangerReponse }: RepereAccueilProps) {
  if (etat.objectif === null) return null;
  if (etat.objectif === 'reflexion') return <RepereReflexion onChangerReponse={onChangerReponse ?? onOuvrirParcours} />;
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
