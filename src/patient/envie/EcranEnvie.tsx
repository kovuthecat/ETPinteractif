import { useId } from 'react';
import { ChevronRight, Star, Undo2 } from 'lucide-react';
import { AUTRE_CHOSE, DIRE_CE_QUI_SE_PASSE, EN_FAVORI, QUESTION_ECHELLE, REPERE_MAX, REPERE_MIN } from './textes';
import styles from './envie.module.css';

/**
 * L'écran de l'exercice pendant une envie (P16/S7, T2 ; maquette `design/maquettes/patient-canevas.html`,
 * planche 3, « Proposition retenue ») : en haut du cadre de l'outil, une échelle de 0 à 10 qu'on peut
 * ignorer ; en bas, « Autre chose ? ». Composants sans état : la valeur et les choix viennent de l'écran
 * (`PatientSituations`), qui les garde en mémoire le temps de l'envie — jamais enregistrés.
 */

const VALEURS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
/** Les cases qui portent leur chiffre au repos (comme la maquette) ; les autres le montrent une fois choisies. */
const CHIFFRES_VISIBLES = new Set<number>([0, 5, 10]);

interface EchelleEnvieProps {
  /** `null` tant que personne n'a touché : aucune case choisie (ne pas y toucher vaut « passé »). */
  valeur: number | null;
  /** Une case touchée ; la case déjà choisie, touchée de nouveau, rend `null`. */
  onChoisir: (valeur: number | null) => void;
  /** La question posée au-dessus des cases ; absente : « Votre envie de fumer, en ce moment ? (facultatif) ». */
  question?: string;
}

/** Le repère que porte une case des deux bouts (lu avec elle par le lecteur d'écran), sinon `null`. */
function repereDe(n: number): string | null {
  return n === 0 ? REPERE_MIN : n === 10 ? REPERE_MAX : null;
}

/**
 * La question, et sa parenthèse finale (« (facultatif) ») à part, pour la dessiner plus doux (maquette
 * `pensee-sur-le-moment.html`, planche 5) : la constante reste entière, le texte lu est le même.
 */
function decouperQuestion(question: string): [string, string | null] {
  const m = /^(.*\S)\s+(\([^()]*\))$/.exec(question);
  return m ? [m[1], m[2]] : [question, null];
}

/**
 * L'échelle de l'envie, facultative : onze cases de 0 à 10, aucune choisie à l'ouverture, pas de bouton
 * « Passer ». Elle sert deux fois (P18/S5, planche 6) — « avant », sur l'exercice, et « après », à la
 * fin de l'envie (`FinEnvie`) : la même réglette, pour voir d'un coup d'œil la différence. Elle reste
 * modifiable tant que l'écran est ouvert. Aucune couleur ne dit le sens du chiffre
 * (`L3-tenir-ajouts.md` §J) : la case choisie est marquée au trait. Sous les deux bouts, « aucune » et
 * « très forte » (P21/S2, G1 du 2026-12-20), les mêmes au début et à la fin ; le lecteur d'écran les
 * entend avec la case (« 0 sur 10, aucune »), les mots visibles lui sont cachés.
 */
export function EchelleEnvie({ valeur, onChoisir, question = QUESTION_ECHELLE }: EchelleEnvieProps) {
  const id = useId();
  const [debut, parenthese] = decouperQuestion(question);
  return (
    <div className={styles.echelleBloc} role="group" aria-labelledby={id}>
      <p id={id} className={styles.echelleQuestion}>
        {debut}
        {parenthese !== null && (
          <>
            {' '}
            <span className={styles.echelleFacultatif}>{parenthese}</span>
          </>
        )}
      </p>
      <div className={styles.echelleCases}>
        {VALEURS.map((n) => {
          const choisie = valeur === n;
          const repere = repereDe(n);
          return (
            <button
              key={n}
              type="button"
              className={styles.echelleCase}
              aria-pressed={choisie}
              aria-label={repere ? `${n} sur 10, ${repere}` : `${n} sur 10`}
              onClick={() => onChoisir(choisie ? null : n)}
            >
              {choisie || CHIFFRES_VISIBLES.has(n) ? n : ''}
            </button>
          );
        })}
      </div>
      <div className={styles.echelleReperes} aria-hidden="true">
        <span>{REPERE_MIN}</span>
        <span>{REPERE_MAX}</span>
      </div>
    </div>
  );
}

// à revalider (Thibault) : le libellé (planche 7).
export const REVENIR_EXERCICE = 'Revenir à mon exercice';

/**
 * « Revenir à mon exercice » (P18/S3, T3 ; planche 7) : sur les écrans empilés dans l'envie (« Dire ce
 * qui se passe », une phrase), la barre du bas cachée, il ramène à l'exercice laissé. Bouton discret,
 * celui du « ‹ Retour » de l'écran (`btn btn--ghost`) : l'exercice reste le chemin principal, pas une
 * alerte. Sans état : `onRevenir` vient de `PatientApp`, qui sait combien d'entrées remonter.
 */
export function RevenirExercice({ onRevenir }: { onRevenir: () => void }) {
  return (
    <button type="button" className="btn btn--ghost" onClick={onRevenir}>
      <Undo2 size={18} aria-hidden="true" />
      {REVENIR_EXERCICE}
    </button>
  );
}

interface AutreChoseProps {
  /**
   * Les autres exercices lancés d'office, favoris en tête (`autresExercices`) ; « Mes réponses »
   * (P19/S2) y est inséré juste après « Mes raisons » quand une réponse est gardée (`avecMesReponses`),
   * avec son propre libellé. Chaque pastille montre le `titre` reçu, tel quel.
   */
  exercices: readonly { id: string; titre: string }[];
  /** Les identifiants en favori : leur pastille porte une étoile. */
  favoris: readonly string[];
  /** Toucher un exercice : il remplace celui en cours. */
  onChanger: (id: string) => void;
  /** « Dire ce qui se passe › » : les sept phrases, en mode envie. */
  onDire: () => void;
}

/**
 * « Autre chose ? » (emplacement `pied` du cadre) : les autres exercices en pastilles, sur une seule
 * ligne qui défile de côté — l'exercice en cours garde la place —, puis le lien « Dire ce qui se
 * passe › ».
 */
export function AutreChose({ exercices, favoris, onChanger, onDire }: AutreChoseProps) {
  const id = useId();
  return (
    <section className={`${styles.autreChose} card`} aria-labelledby={id}>
      <div className={styles.autreChoseTete}>
        <h2 id={id} className={styles.autreChoseTitre}>
          {AUTRE_CHOSE}
        </h2>
        <button type="button" className={styles.lien} onClick={onDire}>
          {DIRE_CE_QUI_SE_PASSE}
          <ChevronRight size={16} aria-hidden="true" className={styles.chevron} />
        </button>
      </div>
      {exercices.length > 0 && (
        <ul className={styles.autreChosePuces}>
          {exercices.map((o) => {
            const favori = favoris.includes(o.id);
            return (
              <li key={o.id}>
                <button type="button" className={`${styles.puce} ${styles.puceExercice}`} onClick={() => onChanger(o.id)}>
                  {o.titre}
                  {favori && (
                    <>
                      <Star size={14} aria-hidden="true" className={styles.etoile} />
                      <span className={styles.horsFlux}>, {EN_FAVORI}</span>
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
