import { ChevronLeft, ArrowRight } from 'lucide-react';
import { OUTILS } from '../../content/tabac/outils';
import { NOMS_A_L_ECRAN, trouverItem, type TestId } from '../tests/banque';
import { observations } from '../tests/moteur';
import { Question } from '../tests/Question';
import { useReponses } from '../tests/useReponses';
import CeQuiRessort, { TITRE_CE_QUI_RESSORT, ceQuiRessort } from './CeQuiRessort';
import MessageAide from './MessageAide';
import { dateLongue } from './dateLongue';
import styles from './profil.module.css';

interface MonProfilProps {
  /** Retour à Mon parcours (« précédent »). */
  onBack: () => void;
  /** Ouvre un outil de Mes outils par son identifiant (empile l'écran). */
  onOuvrirOutil: (id: string) => void;
  /** Ouvre un test passé en entier (passation, ou dernier résultat s'il a déjà été passé). */
  onOuvrirTest: (test: TestId) => void;
}

const TESTS: readonly TestId[] = ['cds', 'horn', 'qmat'];

// à revalider (Thibault) : une phrase par test, sans palier ni jugement
const DESCRIPTION_TEST: Record<TestId, string> = {
  cds: 'La place que la cigarette prend dans votre vie.',
  horn: 'Ce que la cigarette vous apporte, pour repérer des situations à explorer.',
  qmat: 'Votre envie d\'arrêter, aujourd\'hui.',
};

/**
 * « Mon profil » : des observations tirées des RÉPONSES (jamais d'un score, aucun score ici), les
 * outils qui s'y rattachent, le message d'aide (quel que soit le profil), et l'entrée vers les
 * trois questionnaires, où le résultat d'un questionnaire déjà passé est rappelé en mots. Une réponse se modifie sur place : c'est la voie de mise à jour hors test, les
 * questions répondues n'étant jamais reproposées. Les règles de restitution viennent de `moteur.ts`.
 */
export default function MonProfil({ onBack, onOuvrirOutil, onOuvrirTest }: MonProfilProps) {
  const { etat, valeurs, enregistrerReponse } = useReponses();
  const liste = observations(valeurs);

  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titre}>Mon profil</h1>
      {/* à revalider (Thibault) : tous les textes de cet écran */}
      <p className={styles.intro}>
        Ce que vos réponses disent de votre façon de fumer. La dépendance vient de la nicotine, pas de
        vous : rien ici n'est un jugement, et vous pouvez corriger vos réponses quand vous voulez.
      </p>

      {liste.length === 0 ? (
        <section className={`${styles.bloc} card`} aria-labelledby="mp-vide">
          <h2 id="mp-vide" className={styles.blocTitre}>
            Bienvenue
          </h2>
          <p className={styles.texte}>
            Votre profil se construit à partir de vos réponses, au fil des questions. Il est encore vide :
            vous pouvez aussi passer un questionnaire en entier, plus bas.
          </p>
        </section>
      ) : (
        <section className={`${styles.bloc} card`} aria-labelledby="mp-obs">
          <h2 id="mp-obs" className={styles.blocTitre}>
            Ce que j'ai répondu
          </h2>
          <ul className={styles.observations}>
            {liste.map((obs) => (
              <li key={obs.id} className={styles.observation}>
                <p className={styles.texte}>{obs.texte}</p>
                {obs.outils.map((id) => {
                  const outil = OUTILS.find((o) => o.id === id);
                  if (outil === undefined) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`btn btn--ghost ${styles.lienOutil}`}
                      onClick={() => onOuvrirOutil(id)}
                    >
                      <ArrowRight size={16} aria-hidden="true" />
                      Essayer : {outil.titre}
                    </button>
                  );
                })}
                <details className={styles.modifier}>
                  <summary className={styles.modifierTitre}>Modifier ma réponse</summary>
                  <div className={styles.modifierCorps}>
                    {obs.itemIds.map((itemId) => {
                      const item = trouverItem(itemId);
                      if (item === undefined) return null;
                      return (
                        <Question
                          key={itemId}
                          item={item}
                          valeur={valeurs[itemId]}
                          onChange={(v) => enregistrerReponse(item, v)}
                        />
                      );
                    })}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      )}

      <MessageAide />

      <section className={`${styles.bloc} card`} aria-labelledby="mp-tests">
        <h2 id="mp-tests" className={styles.blocTitre}>
          Les questionnaires, en entier
        </h2>
        <ul className={styles.tests}>
          {TESTS.map((test) => {
            const passation = etat.passations[test];
            const formulations = passation === undefined || test === 'qmat' ? null : ceQuiRessort(test, passation);
            return (
              <li key={test} className={styles.testLigne}>
                <div className={styles.testTexte}>
                  <p className={styles.testNom}>{NOMS_A_L_ECRAN[test]}</p>
                  <p className={styles.date}>{DESCRIPTION_TEST[test]}</p>
                  <p className={styles.date}>
                    {passation === undefined ? 'À passer' : `Passé le ${dateLongue(passation.date)}`}
                  </p>
                  {test !== 'qmat' && formulations !== null && (
                    <div className={styles.testRessort}>
                      <p className={styles.testRessortTitre}>{TITRE_CE_QUI_RESSORT[test]}</p>
                      <CeQuiRessort formulations={formulations} />
                    </div>
                  )}
                </div>
                <button type="button" className="btn btn--ghost" onClick={() => onOuvrirTest(test)}>
                  {passation === undefined ? 'Passer le questionnaire' : 'Voir mon résultat'}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
