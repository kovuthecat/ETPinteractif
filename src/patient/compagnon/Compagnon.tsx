import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { lireCarnet } from '../carnet/lireCarnet';
import { idsDossiersConnus, lireDossiers, type EtatDossiers } from '../dossiers/etat';
import { lireMotivations } from '../motivations/motivations';
import type { Jour, Objectif } from '../objectif/objectif';
import { lireEtat, valeursDe } from '../tests/reponses';
import { proposer, type Proposition } from './regles';
import styles from './Compagnon.module.css';

/**
 * L'étiquette d'un dossier sur la carte (L4-apprendre.md, « Forme arrêtée » §7 ; maquette planche
 * 6, choisie sans remarque) : le titre, puis ce mot. Pas d'accroche, pas de phrase qui dise pourquoi.
 */
// à revalider (Thibault) : mot d'interface de la maquette des dossiers
export const ETIQUETTE_DOSSIER = 'Dossier';

interface CompagnonProps {
  /** Ouvre l'écran d'une fiche (sous-écran de Comprendre, géré par PatientApp). */
  onOuvrirFiche: (ficheId: string) => void;
  /** Ouvre un outil directement (Mes outils, géré par PatientApp). */
  onOuvrirOutil: (outilId: string) => void;
  /**
   * Ouvre un dossier à son premier écran (`ouvrirDossier` de la navigation, géré par PatientApp).
   * Absent (rendus isolés de l'accueil) : aucun dossier n'est proposé, la carte est celle d'avant.
   */
  onOuvrirDossier?: (dossierId: string) => void;
  /** Objectif déclaré (`useObjectif().etat.objectif`) ; sans lui, la règle `ecart-apres-arret` reste muette. */
  objectif: Objectif | null;
  /** Date d'arrêt déclarée (`useObjectif().etat.dateArret`), lue par la même règle. */
  dateArret: Jour | undefined;
}

/**
 * Sans rappel pour ouvrir un dossier, aucun ne peut être proposé : la carte suit alors la règle du
 * §I pour « tous les dossiers déclenchés lus » (celle d'avant L4, sans coupe).
 */
function aucunDossierAProposer(): EtatDossiers {
  return { lus: Object.fromEntries(idsDossiersConnus().map((id) => [id, '1970-01-01'])) };
}

/**
 * Ce que `proposer` rend pour les entrées actuelles : réponses de L1, confiance, carnet, dossiers
 * lus, et l'objectif avec sa date d'arrêt (passés par l'écran, qui les tient de `useObjectif` : la
 * mémoire de session y prime sur le disque quand l'écriture a été refusée). Lu UNE fois,
 * à l'arrivée sur l'écran (état initial paresseux, comme `QuestionRepartie`). La date du jour est
 * passée en paramètre : `proposer` ne lit jamais l'horloge. Une lecture qui échouerait ne fait rien
 * remonter plutôt que de planter l'accueil.
 */
export function lirePropositions(objectif: Objectif | null, dateArret: Jour | undefined, avecDossiers: boolean): Proposition[] {
  try {
    return proposer({
      valeurs: valeursDe(lireEtat()),
      confiance: lireMotivations().confiance,
      carnet: lireCarnet(),
      maintenant: new Date(),
      objectif,
      dateArret,
      dossiersLus: avecDossiers ? lireDossiers() : aucunDossierAProposer(),
    });
  } catch {
    return [];
  }
}

/**
 * La carte « À lire aujourd'hui » a-t-elle quelque chose à montrer (prédicat pur, P16/S1 — seule
 * source de la condition, lue aussi par la carte du moment d'Aujourd'hui) ? Au moins une proposition.
 */
export function compagnonAMontrer(propositions: readonly Proposition[]): boolean {
  return propositions.length > 0;
}

function titreDe(p: Proposition): string {
  if (p.type === 'fiche') return p.fiche.titre;
  if (p.type === 'outil') return p.outil.titre;
  return p.dossier.titre;
}

type Rappels = Pick<CompagnonProps, 'onOuvrirFiche' | 'onOuvrirOutil' | 'onOuvrirDossier'>;

/** Le geste d'une entrée de la carte : une fiche ouvre son écran, un outil s'ouvre, un dossier aussi. */
export function ouvrirProposition(p: Proposition, { onOuvrirFiche, onOuvrirOutil, onOuvrirDossier }: Rappels): void {
  if (p.type === 'fiche') onOuvrirFiche(p.id);
  else if (p.type === 'outil') onOuvrirOutil(p.id);
  else onOuvrirDossier?.(p.id);
}

/**
 * La carte du compagnon sur Aujourd'hui : au plus trois éléments, ceux de `proposer`, dans son
 * ordre. Une fiche ouvre son écran, un outil s'ouvre directement, un dossier s'ouvre à son premier
 * écran (au plus un, en dernier, avec l'étiquette « Dossier »). Rien à proposer : rien n'est rendu
 * (ni titre, ni message vide). Elle propose, sans dire pourquoi : aucune phrase d'observation.
 */
export default function Compagnon({ onOuvrirFiche, onOuvrirOutil, onOuvrirDossier, objectif, dateArret }: CompagnonProps) {
  const [propositions] = useState<Proposition[]>(() =>
    lirePropositions(objectif, dateArret, onOuvrirDossier !== undefined),
  );

  if (!compagnonAMontrer(propositions)) return null;

  const ouvrir = (p: Proposition) => ouvrirProposition(p, { onOuvrirFiche, onOuvrirOutil, onOuvrirDossier });

  return (
    <section className={`${styles.carte} card`} aria-labelledby="compagnon-titre">
      {/* à revalider (Thibault) : titre de la carte */}
      <h2 id="compagnon-titre" className={styles.titre}>
        À lire aujourd'hui
      </h2>
      <ul className={styles.liste}>
        {propositions.map((p) => (
          <li key={p.id}>
            <button type="button" className={styles.entree} onClick={() => ouvrir(p)}>
              <span className={styles.entreeTitre}>
                {titreDe(p)}
                {p.type === 'dossier' && (
                  <>
                    {' '}
                    <span className={styles.etiquette}>{ETIQUETTE_DOSSIER}</span>
                  </>
                )}
              </span>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
