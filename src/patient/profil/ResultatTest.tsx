import { DIMENSIONS_HORN, NOMS_DIMENSIONS_HORN, itemsDuTest, type TestId } from '../tests/banque';
import { scoreCds, sousScoresHorn } from '../tests/moteur';
import type { Passation } from '../tests/reponses';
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
 * Seul endroit de l'app qui affiche un score : CDS (total sur 60, sans palier), Horn (six lignes
 * de 3 à 15, sans « type de fumeur »), Q-MAT (les quatre réponses, aucun nombre).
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
  const score = scoreCds(passation.valeurs, passation.conditions);

  if (score === null) {
    return (
      <section className={`${styles.bloc} card`} aria-labelledby="res-cds">
        <h2 id="res-cds" className={styles.blocTitre}>
          Votre résultat
        </h2>
        {/* à revalider (Thibault) : phrase « sans score » */}
        <p className={styles.texte}>
          Ce test a été conçu pour les personnes qui fument chaque jour des cigarettes manufacturées. Ce
          n'est pas votre cas : il ne donne donc pas de score.
        </p>
      </section>
    );
  }

  return (
    <section className={`${styles.bloc} card`} aria-labelledby="res-cds">
      <h2 id="res-cds" className={styles.blocTitre}>
        Votre score
      </h2>
      <p className={styles.score}>
        {score} <span className={styles.scoreSur}>sur 60</span>
      </p>
      {/* à revalider (Thibault) : phrase neutre, validée en G1 */}
      <p className={styles.texte}>Plus le score est élevé, plus la cigarette tient de place.</p>
    </section>
  );
}

function ResultatHorn({ passation }: { passation: Passation }) {
  const sousScores = sousScoresHorn(passation.valeurs);
  if (sousScores === null) return null;

  return (
    <section className={`${styles.bloc} card`} aria-labelledby="res-horn">
      <h2 id="res-horn" className={styles.blocTitre}>
        Ce que la cigarette vous apporte
      </h2>
      <ul className={styles.lignes}>
        {DIMENSIONS_HORN.map((dimension) => (
          <li key={dimension} className={styles.ligne}>
            <span className={styles.ligneNom}>{NOMS_DIMENSIONS_HORN[dimension]}</span>
            <span className={styles.ligneValeur}>{sousScores[dimension]} sur 15</span>
          </li>
        ))}
      </ul>
      {/* à revalider (Thibault) : les deux phrases ci-dessous (garde-fous du Horn, §B) */}
      <p className={styles.texte}>
        Dans la brochure de ce test, plus de 10 sur une ligne est un repère : une piste à explorer, pas
        un seuil.
      </p>
      <p className={styles.texte}>
        Ce classement n'est pas une prédiction. Il sert seulement à repérer des situations à explorer.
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
