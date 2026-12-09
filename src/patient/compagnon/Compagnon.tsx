import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { lireCarnet } from '../carnet/lireCarnet';
import { lireMotivations } from '../motivations/motivations';
import { lireEtat, valeursDe } from '../tests/reponses';
import { proposer, type Proposition } from './regles';
import styles from './Compagnon.module.css';

interface CompagnonProps {
  /** Ouvre l'écran d'une fiche (sous-écran de Comprendre, géré par PatientApp). */
  onOuvrirFiche: (ficheId: string) => void;
  /** Ouvre un outil directement (Mes outils, géré par PatientApp). */
  onOuvrirOutil: (outilId: string) => void;
}

/**
 * Ce que `proposer` rend pour les entrées actuelles : réponses de L1, confiance, carnet. Lu UNE fois,
 * à l'arrivée sur l'écran (état initial paresseux, comme `QuestionRepartie`). La date du jour est
 * passée en paramètre : `proposer` ne lit jamais l'horloge. Une lecture qui échouerait ne fait rien
 * remonter plutôt que de planter l'accueil.
 */
function lirePropositions(): Proposition[] {
  try {
    return proposer({
      valeurs: valeursDe(lireEtat()),
      confiance: lireMotivations().confiance,
      carnet: lireCarnet(),
      maintenant: new Date(),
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
export default function Compagnon({ onOuvrirFiche, onOuvrirOutil }: CompagnonProps) {
  const [propositions] = useState<Proposition[]>(lirePropositions);

  if (propositions.length === 0) return null;

  return (
    <section className={`${styles.carte} card`} aria-labelledby="compagnon-titre">
      {/* à revalider (Thibault) : titre de la carte */}
      <h2 id="compagnon-titre" className={styles.titre}>
        À lire aujourd'hui
      </h2>
      <ul className={styles.liste}>
        {propositions.map((p) => (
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
