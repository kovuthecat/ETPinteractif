import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { lireCarnet } from '../carnet/lireCarnet';
import { lireMotivations } from '../motivations/motivations';
import type { Jour, Objectif } from '../objectif/objectif';
import { lireEtat, valeursDe } from '../tests/reponses';
import { proposer, type Proposition } from './regles';
import styles from './Compagnon.module.css';

interface CompagnonProps {
  /** Ouvre l'écran d'une fiche (sous-écran de Comprendre, géré par PatientApp). */
  onOuvrirFiche: (ficheId: string) => void;
  /** Ouvre un outil directement (Mes outils, géré par PatientApp). */
  onOuvrirOutil: (outilId: string) => void;
  /** Objectif déclaré (`useObjectif().etat.objectif`) ; sans lui, la règle `ecart-apres-arret` reste muette. */
  objectif: Objectif | null;
  /** Date d'arrêt déclarée (`useObjectif().etat.dateArret`), lue par la même règle. */
  dateArret: Jour | undefined;
}

/**
 * Ce que `proposer` rend pour les entrées actuelles : réponses de L1, confiance, carnet, et
 * l'objectif avec sa date d'arrêt (passés par l'écran, qui les tient de `useObjectif` : la mémoire
 * de session y prime sur le disque quand l'écriture a été refusée). Lu UNE fois,
 * à l'arrivée sur l'écran (état initial paresseux, comme `QuestionRepartie`). La date du jour est
 * passée en paramètre : `proposer` ne lit jamais l'horloge. Une lecture qui échouerait ne fait rien
 * remonter plutôt que de planter l'accueil.
 */
function lirePropositions(objectif: Objectif | null, dateArret: Jour | undefined): Proposition[] {
  try {
    return proposer({
      valeurs: valeursDe(lireEtat()),
      confiance: lireMotivations().confiance,
      carnet: lireCarnet(),
      maintenant: new Date(),
      objectif,
      dateArret,
    });
  } catch {
    return [];
  }
}

/**
 * La carte du compagnon sur Aujourd'hui : au plus trois éléments, ceux de `proposer`, dans son
 * ordre. Une fiche ouvre son écran, un outil s'ouvre directement. Rien à proposer : rien n'est rendu
 * (ni titre, ni message vide). Elle propose, sans dire pourquoi : aucune phrase d'observation.
 */
export default function Compagnon({ onOuvrirFiche, onOuvrirOutil, objectif, dateArret }: CompagnonProps) {
  const [propositions] = useState<Proposition[]>(() => lirePropositions(objectif, dateArret));

  if (propositions.length === 0) return null;

  return (
    <section className={`${styles.carte} card`} aria-labelledby="compagnon-titre">
      {/* à revalider (Thibault) : titre de la carte */}
      <h2 id="compagnon-titre" className={styles.titre}>
        À lire aujourd'hui
      </h2>
      <ul className={styles.liste}>
        {/* P11/S15/T1 : les propositions de dossier s'affichent avec T2 (écran) ; d'ici là, écartées. */}
        {propositions.flatMap((p) => (p.type === 'dossier' ? [] : [p])).map((p) => (
          <li key={p.id}>
            <button
              type="button"
              className={styles.entree}
              onClick={() => (p.type === 'fiche' ? onOuvrirFiche(p.id) : onOuvrirOutil(p.id))}
            >
              <span className={styles.entreeTitre}>{p.type === 'fiche' ? p.fiche.titre : p.outil.titre}</span>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
