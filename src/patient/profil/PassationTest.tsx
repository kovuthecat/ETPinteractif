import { useState } from 'react';
import { itemsDuTest, type Item, type TestId, type Valeurs } from '../tests/banque';
import { itemsManquants } from '../tests/moteur';
import type { ResultatEcriture } from '../tests/reponses';
import { Question } from '../tests/Question';
import styles from './profil.module.css';

interface PassationTestProps {
  test: TestId;
  /** Enregistre une réponse au fil de l'eau (rien n'est perdu si la personne quitte). */
  onReponse: (item: Item, valeur: number) => void;
  /** Écrit la passation, une fois tous les items renseignés. */
  onTerminer: (valeurs: Valeurs, conditions?: boolean) => ResultatEcriture;
  /** Appelé quand la passation a bien été écrite. */
  onTermine: () => void;
}

/**
 * Passation d'un test d'un seul tenant : tous les items dans l'ordre d'origine, SANS préremplissage
 * (le formulaire part toujours vide : les réponses données ailleurs ne sont pas reprises). La
 * passation n'est écrite qu'à la fin, tous les items renseignés ; quitter en cours ne produit ni
 * passation ni score.
 */
export default function PassationTest({ test, onReponse, onTerminer, onTermine }: PassationTestProps) {
  const items = itemsDuTest(test);
  const [valeurs, setValeurs] = useState<Valeurs>({});
  // CDS seulement : question de conditions de validité (« non » : pas de score). Les cigarettes roulées
  // comptent comme les manufacturées (décision 2026-12-23, n° 16).
  const [conditions, setConditions] = useState<boolean | undefined>(undefined);
  const [erreur, setErreur] = useState(false);

  const manquants = itemsManquants(test, valeurs).length;
  const conditionsRequises = test === 'cds';
  const complet = manquants === 0 && (!conditionsRequises || conditions !== undefined);
  const restant = manquants + (conditionsRequises && conditions === undefined ? 1 : 0);
  const total = items.length + (conditionsRequises ? 1 : 0);

  function repondre(item: Item, valeur: number) {
    setValeurs((v) => ({ ...v, [item.id]: valeur }));
    setErreur(false);
    onReponse(item, valeur);
  }

  function terminer() {
    if (!complet) return;
    const resultat = onTerminer(valeurs, conditionsRequises ? conditions : undefined);
    if (resultat.ok) onTermine();
    else setErreur(true);
  }

  return (
    <>
      {conditionsRequises && (
        // à revalider (Thibault) : question de conditions de validité (formulation de l'app, pas d'un test)
        <fieldset className={`${styles.questionCarte} card`}>
          <legend className={styles.blocTitre}>Fumez-vous des cigarettes, manufacturées ou roulées, tous les jours ?</legend>
          <div className={styles.choixConditions}>
            {([true, false] as const).map((reponse) => (
              <label
                key={String(reponse)}
                className={styles.optionConditions}
                data-choisi={conditions === reponse}
              >
                <input
                  type="radio"
                  name="conditions-cds"
                  className={styles.radioConditions}
                  checked={conditions === reponse}
                  onChange={() => setConditions(reponse)}
                />
                <span>{reponse ? 'Oui' : 'Non'}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <ol className={styles.questions}>
        {items.map((item, i) => {
          // Une consigne commune à plusieurs items n'est écrite qu'une fois, devant le premier du groupe.
          const repetee = i > 0 && items[i - 1].consigne === item.consigne;
          const affiche: Item = repetee ? { ...item, consigne: undefined } : item;
          return (
            <li key={item.id} className={`${styles.questionCarte} card`}>
              <Question item={affiche} valeur={valeurs[item.id]} onChange={(v) => repondre(item, v)} />
            </li>
          );
        })}
      </ol>

      <p className={styles.avancement} role="status">
        {complet
          ? 'Vous avez répondu à toutes les questions.'
          : `${total - restant} réponse${total - restant > 1 ? 's' : ''} sur ${total}.`}
      </p>
      {erreur && (
        // à revalider (Thibault)
        <p role="alert" className={styles.erreur}>
          Le questionnaire n'a pas pu être enregistré. Vérifiez que chaque question a une réponse, puis réessayez.
        </p>
      )}
      <button type="button" className="btn btn--primary" disabled={!complet} onClick={terminer}>
        Voir mon résultat
      </button>
    </>
  );
}
