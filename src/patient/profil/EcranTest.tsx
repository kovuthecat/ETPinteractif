import { useState } from 'react';
import { ChevronLeft, RotateCcw } from 'lucide-react';
import { NOMS_A_L_ECRAN, type TestId } from '../tests/banque';
import { useReponses } from '../tests/useReponses';
import PassationTest from './PassationTest';
import ResultatTest from './ResultatTest';
import styles from './profil.module.css';

interface EcranTestProps {
  test: TestId;
  /** Retour à l'écran d'où l'on vient (« précédent », géré par PatientApp). */
  onBack: () => void;
}

// à revalider (Thibault) : phrases d'introduction. Le nom des questionnaires n'est écrit que dans la banque.
const INTRO: Record<TestId, string> = {
  cds: 'Quelques questions sur la place que la cigarette prend dans votre vie.',
  horn: 'Quelques questions sur ce que la cigarette vous apporte, pour repérer des situations à explorer.',
  qmat: 'Quatre questions sur votre envie d\'arrêter, aujourd\'hui.',
};

/**
 * Un test passé en entier : son dernier résultat daté s'il a déjà été passé (avec un bouton pour le
 * repasser), sinon sa passation. Le résultat vient toujours de la passation STOCKÉE, jamais des
 * réponses en cours : une passation abandonnée en cours de route ne produit rien.
 */
export default function EcranTest({ test, onBack }: EcranTestProps) {
  const { etat, enregistrerReponse, enregistrerPassation } = useReponses();
  const [repasse, setRepasse] = useState(false);
  const passation = etat.passations[test];
  const enPassation = passation === undefined || repasse;

  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titre}>{NOMS_A_L_ECRAN[test]}</h1>
      <p className={styles.intro}>{INTRO[test]}</p>

      {enPassation ? (
        // `key` : repasser repart d'un formulaire neuf, sans trace de la passation précédente.
        <PassationTest
          key={passation?.date ?? 'premiere'}
          test={test}
          onReponse={(item, valeur) => enregistrerReponse(item, valeur)}
          onTerminer={(valeurs, conditions) => enregistrerPassation(test, valeurs, conditions)}
          onTermine={() => {
            setRepasse(false);
            window.scrollTo(0, 0);
          }}
        />
      ) : (
        <>
          <ResultatTest test={test} passation={passation} />
          <div className={styles.actions}>
            <button type="button" className="btn btn--ghost" onClick={() => setRepasse(true)}>
              <RotateCcw size={16} aria-hidden="true" />
              Repasser le questionnaire
            </button>
          </div>
        </>
      )}
    </div>
  );
}
