import { itemsDuTest, type TestId } from '../tests/banque';
import type { Passation } from '../tests/reponses';
import CeQuiRessort, { TITRE_CE_QUI_RESSORT, ceQuiRessort } from './CeQuiRessort';
import MessageAide from './MessageAide';
import { dateLongue } from './dateLongue';
import styles from './profil.module.css';

interface ResultatTestProps {
  test: TestId;
  /** La passation STOCKÉE du test : le résultat n'est jamais calculé à partir de réponses en cours. */
  passation: Passation;
}

/**
 * Restitution d'un test passé en entier, à partir de la passation stockée et du moteur.
 * Aucun score affiché (décision du 2026-12-22, point 17) : CDS (ce qui pèse le plus, trois réponses au
 * plus), Horn (les deux dimensions dominantes, sans « type de fumeur »), Q-MAT (les quatre réponses).
 * Toujours suivi du message d'aide (docs/patient/L1-se-comprendre.md §D).
 */
export default function ResultatTest({ test, passation }: ResultatTestProps) {
  return (
    <>
      <p className={styles.date}>Passé le {dateLongue(passation.date)}</p>
      {test === 'cds' && <ResultatCds passation={passation} />}
      {test === 'horn' && <ResultatHorn passation={passation} />}
      {test === 'qmat' && <ResultatQmat passation={passation} />}
      <MessageAide />
    </>
  );
}

function ResultatCds({ passation }: { passation: Passation }) {
  const formulations = ceQuiRessort('cds', passation);

  if (formulations === null) {
    return (
      <section className={`${styles.bloc} card`} aria-labelledby="res-cds">
        <h2 id="res-cds" className={styles.blocTitre}>
          Votre résultat
        </h2>
        {/* à revalider (Thibault) : phrase « sans résultat » */}
        <p className={styles.texte}>
          Ce questionnaire a été conçu pour les personnes qui fument chaque jour des cigarettes
          manufacturées. Ce n'est pas votre cas : il ne donne donc pas de résultat.
        </p>
      </section>
    );
  }

  return (
    <section className={`${styles.bloc} card`} aria-labelledby="res-cds">
      <h2 id="res-cds" className={styles.blocTitre}>
        {TITRE_CE_QUI_RESSORT.cds}
      </h2>
      <CeQuiRessort formulations={formulations} />
      {/* à revalider (Thibault) */}
      <p className={styles.texte}>Ce n'est pas une note : c'est ce qui ressort de vos réponses.</p>
    </section>
  );
}

function ResultatHorn({ passation }: { passation: Passation }) {
  const formulations = ceQuiRessort('horn', passation);
  if (formulations === null) return null;

  return (
    <section className={`${styles.bloc} card`} aria-labelledby="res-horn">
      <h2 id="res-horn" className={styles.blocTitre}>
        {TITRE_CE_QUI_RESSORT.horn}
      </h2>
      <CeQuiRessort formulations={formulations} />
      {/* à revalider (Thibault) : garde-fou du Horn (§B) */}
      <p className={styles.texte}>
        Ce n'est pas une prédiction : ces réponses servent seulement à repérer des situations à explorer.
      </p>
    </section>
  );
}

function ResultatQmat({ passation }: { passation: Passation }) {
  return (
    <section className={`${styles.bloc} card`} aria-labelledby="res-qmat">
      <h2 id="res-qmat" className={styles.blocTitre}>
        Vos réponses
      </h2>
      <ul className={styles.reponses}>
        {itemsDuTest('qmat').map((item) => {
          const indice = passation.valeurs[item.id];
          return (
            <li key={item.id}>
              <p className={styles.reponseQuestion}>{item.texte}</p>
              <p className={styles.reponseValeur}>{item.choix?.[indice] ?? ''}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
