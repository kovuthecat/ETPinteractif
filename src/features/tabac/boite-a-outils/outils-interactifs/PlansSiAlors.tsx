import { useId, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import type { OutilInteractifProps } from './types';
import styles from './PlansSiAlors.module.css';

/**
 * Outil interactif « Mes plans "SI… ALORS…" » (`outil-si-alors`, OI5,
 * plans/outils-interactifs-2026-07/S2.md). Restructure le `proposition` existant (verbatim,
 * cf. content/tabac/outils.ts) en atelier : le patient compose 3 à 5 plans à partir de ses
 * propres situations (`contexte.situationsActives`, injectées par le bundle) et de parades
 * reliées aux autres outils de la boîte, avec repli en saisie libre des deux côtés.
 *
 * Persistance : `store` (clé `outil.id` = `outil-si-alors`), une ligne par plan au format
 * `SI <déclencheur>, ALORS <parade>.` — consommée telle quelle par la fiche « Ma boîte à
 * outils » (socle OI4, BoiteAOutilsModule) qui l'affiche à la place de `consigneFiche`.
 */

// Parades suggérées (chaînes statiques, pas de navigation) — reliées aux autres outils de la
// boîte : Vague 4D (bouger, surfer), Respiration guidée, Phrase de refus. Décision G2 tranchée
// (2026-07-21), cf. plan.
const PARADES_SUGGEREES: string[] = [
  'je bouge 10 minutes',
  'je respire (4-7-8)',
  "je bois un verre d'eau",
  "j'utilise ma phrase de refus",
  "je surfe sur l'envie",
];

// Forme de l'app (P18/S4) : un seul rythme de respiration dans l'app, la parade ne nomme plus le 4-7-8.
// La consultation garde sa liste, et son sélecteur à deux rythmes.
const PARADES_APP: string[] = PARADES_SUGGEREES.map((parade) =>
  parade === 'je respire (4-7-8)' ? 'je respire' : parade,
);

// Forme de l'app (P18/S6, planche 9) : le « SI » se choisit parmi des moments concrets, que l'on reconnaît,
// plutôt que parmi le nom d'une situation clinique (« Envie irrépressible ») affiché deux fois. Chaque
// moment complète « SI … » (le plan s'enregistre « SI je prends mon café, ALORS … »).
// à revalider (Thibault) : le texte des moments (planche 9 : le café, après manger, la pause, en voiture,
// avec d'autres, quand je stresse…).
export const MOMENTS_APP: string[] = [
  'je prends mon café',
  'je viens de manger',
  "c'est la pause",
  'je suis en voiture',
  "je suis avec d'autres",
  'je stresse',
  // P23/S6 (`docs/patient/textes-p23.md`, point 12).
  "je bois de l'alcool",
];

/** Ce qui manque au « SI » dans l'app : un moment, plus une situation (P18/S6). */
export const MANQUE_MOMENT = "Choisissez d'abord un moment.";

const MAX_PLANS = 5;

export default function PlansSiAlors({ outil, store, contexte, onClose, formeApp = false }: OutilInteractifProps) {
  const situations = contexte?.situationsActives ?? [];
  // Forme de l'app (planche 5-A) : « Mes plans (n) » passe en haut ; le bouton désactivé dit ce qui
  // manque. Attributs `data-outil` posés dans cette forme seulement. Le « SI » ne part plus prérempli
  // (P18/S6) : un nom de situation n'est pas un moment que l'on reconnaît ; on choisit parmi `MOMENTS_APP`.
  const app = (nom: string) => (formeApp ? { 'data-outil': nom } : undefined);
  const idAide = useId();
  const listeRef = useRef<HTMLDivElement>(null);

  // Lu une seule fois au montage (cf. plan, étape 3) — la persistance est ensuite tenue à
  // jour localement en parallèle de chaque écriture dans `store`.
  const [plans, setPlans] = useState<string[]>(() => store.get(outil.id));
  const [si, setSi] = useState('');
  const [alors, setAlors] = useState('');

  const plein = plans.length >= MAX_PLANS;

  function ajouterPlan() {
    const declencheur = si.trim();
    const parade = alors.trim();
    if (!declencheur || !parade || plein) return;
    const ligne = `SI ${declencheur}, ALORS ${parade}.`;
    const next = [...plans, ligne];
    setPlans(next);
    store.setList(outil.id, next);
    setSi('');
    setAlors('');
    // Forme de l'app : le plan ajouté est en haut — on y ramène le regard (D32).
    if (formeApp) window.requestAnimationFrame(() => listeRef.current?.scrollIntoView?.({ block: 'nearest' }));
  }

  function supprimerPlan(index: number) {
    const next = plans.filter((_, i) => i !== index);
    setPlans(next);
    store.setList(outil.id, next);
  }

  const listePlans = (
    <ul className={styles.liste}>
      {plans.map((ligne, index) => (
        <li key={`${ligne}-${index}`} className={styles.ligne}>
          <span>{ligne}</span>
          <button
            type="button"
            className={styles.supprimerBtn}
            onClick={() => supprimerPlan(index)}
            aria-label={`Retirer le plan : ${ligne}`}
          >
            Retirer
          </button>
        </li>
      ))}
    </ul>
  );

  // Ce qui manque pour ajouter un plan : le « SI » d'abord (c'est le premier champ), puis la parade.
  const manque = !si.trim()
    ? formeApp
      ? MANQUE_MOMENT
      : "Choisissez d'abord une situation."
    : !alors.trim()
      ? "Choisissez d'abord une parade."
      : null;

  const introduction = (
    <div className={styles.intro}>
      <p className={styles.principe}>{outil.principe}</p>
      <p className={styles.cadrage}>
        Composez ci-dessous 3 à 5 plans précis, prêts à l'emploi le moment venu.
      </p>
    </div>
  );

  return (
    <div className={styles.module}>
      <button type="button" className={styles.backBtn} onClick={onClose} data-sortie-outil="">
        <ChevronLeft aria-hidden="true" /> Retour aux outils
      </button>

      {/* Forme de l'app : « Mes plans (n) » d'abord, où le nouveau plan se voit ; le titre est dans la barre. */}
      {formeApp && plans.length > 0 && (
        <div ref={listeRef} {...app('plans')}>
          <p {...app('plans-titre')}>Mes plans ({plans.length})</p>
          {listePlans}
        </div>
      )}

      {!formeApp && (
        <div className={styles.intro}>
          <p className={styles.titre}>{outil.titre}</p>
          <p className={styles.principe}>{outil.principe}</p>
          <p className={styles.cadrage}>
            Composez ci-dessous 3 à 5 plans précis, prêts à l'emploi le moment venu.
          </p>
        </div>
      )}

      {/* Forme de l'app : l'explication passe au-dessus du formulaire (P18/S6). */}
      {formeApp && introduction}

      {plein ? (
        <p className={styles.hint}>
          Vous avez déjà {MAX_PLANS} plans — retirez-en un pour en ajouter un autre.
        </p>
      ) : (
        <div className={`${styles.composer} card`}>
          <div className={styles.champ}>
            <p className={styles.champLabel}>SI…</p>
            {formeApp ? (
              <div className={styles.chipRow} role="radiogroup" aria-label="Choisir un moment">
                {MOMENTS_APP.map((moment) => {
                  const active = si === moment;
                  return (
                    <button
                      key={moment}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`chip ${styles.chipBtn}${active ? ' activeDoubled' : ''}`}
                      onClick={() => setSi(moment)}
                    >
                      {moment}
                    </button>
                  );
                })}
              </div>
            ) : situations.length > 0 ? (
              <div className={styles.chipRow} role="radiogroup" aria-label="Choisir un déclencheur">
                {situations.map((situation) => {
                  const active = si === situation.label;
                  return (
                    <button
                      key={situation.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`chip ${styles.chipBtn}${active ? ' activeDoubled' : ''}`}
                      onClick={() => setSi(situation.label)}
                    >
                      {situation.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className={styles.hint}>
                Choisissez d'abord vos situations dans Composantes, ou saisissez-en une.
              </p>
            )}
            <input
              type="text"
              className={styles.libreInput}
              maxLength={200}
              value={si}
              onChange={(event) => setSi(event.target.value)}
              placeholder="Ou décrivez votre situation…"
              aria-label="Déclencheur SI (saisie libre)"
            />
          </div>

          <div className={styles.champ}>
            <p className={styles.champLabel}>ALORS…</p>
            <div className={styles.chipRow} role="radiogroup" aria-label="Choisir une parade">
              {(formeApp ? PARADES_APP : PARADES_SUGGEREES).map((parade) => {
                const active = alors === parade;
                return (
                  <button
                    key={parade}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`chip ${styles.chipBtn}${active ? ' activeDoubled' : ''}`}
                    onClick={() => setAlors(parade)}
                  >
                    {parade}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              className={styles.libreInput}
              maxLength={200}
              value={alors}
              onChange={(event) => setAlors(event.target.value)}
              placeholder="Ou décrivez votre parade…"
              aria-label="Parade ALORS (saisie libre)"
            />
          </div>

          <button
            type="button"
            className="btn btn--primary"
            disabled={!si.trim() || !alors.trim()}
            onClick={ajouterPlan}
            aria-describedby={formeApp && manque !== null ? idAide : undefined}
          >
            Ajouter ce plan
          </button>
          {/* Forme de l'app (planche 5-A, D31) : le bouton désactivé dit ce qui manque. */}
          {formeApp && manque !== null && (
            <p id={idAide} {...app('manque')}>
              {manque}
            </p>
          )}
        </div>
      )}

      {!formeApp && plans.length > 0 && listePlans}

      <p className={styles.rappel}>{outil.consigneFiche}</p>
    </div>
  );
}
