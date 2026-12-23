import { useId, useRef, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useModalFocus } from '../../components/useModalFocus';
import { FORMES_DATA, type FormeId } from '../../content/tabac/substituts';
import envieStyles from '../envie/envie.module.css';
import { FERMER } from '../pensees/textes';
import EtapesSubstitut from '../substituts/EtapesSubstitut.tsx';
import { LIGNE_FORME_RAPIDE } from '../substituts/formeRapide';
import styles from './PatientSituations.module.css';

/** Bouton sous la phrase, et titre de la fenêtre qu'il ouvre (décision du 2026-12-23, point 17). */
export const VOIR_LE_GESTE = 'Voir le geste';
/** La ligne qui déplie les plans, avec leur nombre : les mots de l'outil « Mes plans “SI… ALORS…” ». */
export const mesPlans = (n: number): string => `Mes plans (${n})`;

/** Les formes que nomme `LIGNE_FORME_RAPIDE` (gomme, pastille, spray), dans son ordre. */
export const FORMES_RAPIDES: readonly FormeId[] = ['gomme', 'pastille', 'spray'];

interface AidesEnvieProps {
  /** Les plans « SI… ALORS… » de la personne, tels qu'elle les a gardés ; aucun : pas de ligne. */
  plans: readonly string[];
  /** La fenêtre « Voir le geste » est ouverte. */
  gesteOuvert: boolean;
  onVoirGeste: () => void;
  /** « Fermer » ou Échap. */
  onFermerGeste: () => void;
}

/**
 * En tête de l'exercice pendant une envie (P23/S5 ; décision
 * `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 17) : la phrase sur la forme
 * rapide, « Voir le geste », et les plans de la personne, repliés.
 *
 * Posé dans l'emplacement `enTete` du cadre, hors de la zone de l'outil : rien d'ici ne compte un geste
 * de l'exercice. La fenêtre s'ouvre par-dessus l'exercice, qui reste monté ; `gesteOuvert` vient de
 * l'écran (`PatientSituations`), qui retient une fin automatique de l'exercice tant qu'elle est ouverte.
 * Les plans se lisent seulement : on les change dans leur outil.
 */
export default function AidesEnvie({ plans, gesteOuvert, onVoirGeste, onFermerGeste }: AidesEnvieProps) {
  const [plansOuverts, setPlansOuverts] = useState(false);
  const idPlans = useId();
  return (
    <div className={styles.aidesEnvie}>
      <p className={styles.aidesPhrase} data-substituts="forme-rapide">
        {LIGNE_FORME_RAPIDE}
      </p>
      <div className={styles.aidesActions}>
        <button type="button" className={styles.aidesLien} aria-haspopup="dialog" onClick={onVoirGeste}>
          {VOIR_LE_GESTE}
          <ChevronRight size={18} aria-hidden="true" />
        </button>
        {plans.length > 0 && (
          <button
            type="button"
            className={styles.aidesLien}
            aria-expanded={plansOuverts}
            aria-controls={idPlans}
            onClick={() => setPlansOuverts(!plansOuverts)}
          >
            {mesPlans(plans.length)}
            <ChevronDown size={18} aria-hidden="true" />
          </button>
        )}
      </div>
      {plans.length > 0 && plansOuverts && (
        <ul id={idPlans} className={styles.aidesPlans}>
          {plans.map((plan, i) => (
            <li key={i} className="texte-saisi">
              {plan}
            </li>
          ))}
        </ul>
      )}
      {gesteOuvert && <FenetreGeste onFermer={onFermerGeste} />}
    </div>
  );
}

/**
 * La fenêtre « Voir le geste » : la feuille de « Noter une pensée-piège » (`envie.module.css`), les trois
 * formes rapides en boutons, puis les étapes de celle qu'on touche. Fenêtre modale (`useModalFocus`) :
 * Tab confiné, Échap ferme, focus rendu au bouton.
 */
export function FenetreGeste({ onFermer }: { onFermer: () => void }) {
  const idTitre = useId();
  const voileRef = useRef<HTMLDivElement>(null);
  const [forme, setForme] = useState<FormeId | null>(null);
  useModalFocus(voileRef, { open: true, onClose: onFermer });
  return (
    <div ref={voileRef} className={envieStyles.voilePensee}>
      <div className={envieStyles.feuillePensee} role="dialog" aria-modal="true" aria-labelledby={idTitre}>
        <h2 id={idTitre} className={envieStyles.feuillePenseeTitre}>
          {VOIR_LE_GESTE}
        </h2>
        <div className={styles.gesteFormes}>
          {FORMES_RAPIDES.map((id) => (
            <button
              key={id}
              type="button"
              className={styles.nuance}
              aria-pressed={forme === id}
              onClick={() => setForme(id)}
            >
              {FORMES_DATA[id].label}
            </button>
          ))}
        </div>
        {forme !== null && (
          <div className={styles.gesteEtapes}>
            {/* Une clé par forme : ses étapes repartent de la première. */}
            <EtapesSubstitut key={forme} forme={forme} nom={FORMES_DATA[forme].label} />
          </div>
        )}
        <button type="button" className="btn btn--ghost" onClick={onFermer}>
          {FERMER}
        </button>
      </div>
    </div>
  );
}
