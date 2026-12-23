import { useState } from 'react';
import { AlertTriangle, Flame, Moon, Sun } from 'lucide-react';
import { FORMES_DATA, FORMES_PONCTUELLES, type FormeId } from '../content/tabac/substituts';
import styles from './TitrationPatch.module.css';

/**
 * Outil de titration du patch nicotinique, extrait de `SubstitutsModule` (E3a, revue-chrome-2026-07)
 * pour être réutilisable par les deux bundles (`variant="consultation"` et `variant="patient"`).
 * Vit sous `src/components/` : le bundle patient n'importe jamais `src/features/**`, seul le
 * contenu sous `src/content/tabac/` (déjà utilisé par l'app patient) est importé ici.
 *
 * La dose (quarts jour/nuit + bascule jour/nuit) suit le pattern contrôlé `value`/`onChange` avec
 * repli interne (`initialDose`) si le parent ne contrôle pas : la consultation la contrôle (mémoire
 * de session), l'app patient ne la contrôle pas (le réglage n'est ni enregistré ni lu ailleurs).
 * Les toggles éphémères (envie, surdosage) et le choix de forme ponctuelle pour la fiche restent un
 * état interne autonome.
 *
 * Extension pour le patient (P4/S3) : toute additive, valeurs par défaut inchangées — le rendu de la
 * consultation est figé par `TitrationPatch.test.ts`. `labels` couvre tous les textes, `pasDemi`
 * ajoute les boutons d'un demi, `afficherChiffres={false}` retire la légende chiffrée, `plafondQuarts`
 * arrête les hausses du jour (P23/S1).
 */

export const QUARTS_PAR_PATCH = 4;

const FRACTIONS_RESTE: Record<number, string> = { 1: '1/4', 2: '1/2', 3: '3/4' };

function formatPatchs(patchsPleins: number, reste: number): string {
  if (patchsPleins === 0 && reste === 0) return '0 patch';
  const partiePleins = patchsPleins > 0 ? `${patchsPleins} patch${patchsPleins > 1 ? 's' : ''}` : '';
  const partieReste = reste > 0 ? FRACTIONS_RESTE[reste] : '';
  return [partiePleins, partieReste].filter(Boolean).join(' + ');
}

/**
 * Rendu d'une dose en grille de quarts de patch pleins/vides + légende texte. Exportée : réutilisée
 * telle quelle par la fiche imprimable de `SubstitutsModule` (« Ma dose du moment »), qui reste hors
 * de ce composant (dépend de `TechniqueIllustration`, propre au bundle consultation).
 */
export function PatchQuarts({
  quarts,
  label,
  quartsVides = 0,
  quartsParPatch = QUARTS_PAR_PATCH,
  afficherChiffres = true,
}: {
  quarts: number;
  label: string;
  quartsVides?: number;
  quartsParPatch?: number;
  /**
   * `false` (variante patient) : on voit les quarts, on ne lit aucun compteur. La grille porte alors
   * un nom accessible, et la légende disparaît tout à fait si l'étiquette est vide aussi.
   */
  afficherChiffres?: boolean;
}) {
  const patchsPleins = Math.floor(quarts / quartsParPatch);
  const reste = quarts % quartsParPatch;
  const total = quarts + quartsVides;
  const patchsAffiches = Math.max(Math.ceil(total / quartsParPatch), 1);
  const nomAccessible = afficherChiffres
    ? undefined
    : `${label ? `${label} : ` : ''}${quarts} quart${quarts === 1 ? '' : 's'} pris`;

  return (
    <div className={styles.patchBlock}>
      <div
        className={styles.patchesGrid}
        role={nomAccessible ? 'img' : undefined}
        aria-label={nomAccessible}
      >
        {Array.from({ length: patchsAffiches }, (_, patchIndex) => (
          <div key={patchIndex} className={styles.patch}>
            {Array.from({ length: quartsParPatch }, (_, i) => {
              const indexGlobal = patchIndex * quartsParPatch + i;
              return (
                <div
                  key={i}
                  className={indexGlobal < quarts ? styles.quartFilled : styles.quartEmpty}
                />
              );
            })}
          </div>
        ))}
      </div>
      {(label || afficherChiffres) && (
        <p className={styles.patchLabel}>
          <span className={styles.patchLabelMain}>{label}</span>
          {afficherChiffres && (
            <span className={styles.patchLabelDetail}>
              {formatPatchs(patchsPleins, reste)} ({quarts} quart{quarts === 1 ? '' : 's'})
            </span>
          )}
        </p>
      )}
    </div>
  );
}

/** Dose de titration : quarts de jour, quarts de nuit, bascule jour/nuit. */
export interface TitrationDose {
  quartsJour: number;
  quartsNuit: number;
  jourNuit: boolean;
}

export const DEFAULT_TITRATION_DOSE: TitrationDose = {
  quartsJour: QUARTS_PAR_PATCH,
  quartsNuit: QUARTS_PAR_PATCH,
  jourNuit: false,
};

/**
 * Tous les textes du composant. Les défauts sont ceux de la consultation, à l'identique ; la variante
 * patient les surcharge. Une chaîne vide masque l'élément concerné (`aide`, `message`,
 * `cocherEnvie`, légendes).
 */
export interface TitrationPatchLabels {
  doseJourTitre: string;
  doseNuitTitre: string;
  aide: string;
  message: string;
  /** Case « l'envie persiste ». */
  envie: string;
  /** Case « signes d'excès ». */
  exces: string;
  /** Case de bascule jour / nuit. */
  jourNuit: string;
  /** Texte de l'alerte affichée quand la case d'excès est cochée. */
  alerte: string;
  /** Bouton de l'alerte : retire un quart. */
  revenir: string;
  plusQuart: string;
  moinsQuart: string;
  plusQuartNuit: string;
  /** Boutons d'un demi (seulement avec `pasDemi`). */
  plusDemi: string;
  moinsDemi: string;
  /** Sous les boutons de jour, quand « + » n'est éteint que parce que « l'envie persiste » n'est pas cochée. */
  cocherEnvie: string;
  /** Étiquettes sous les quarts de jour et de nuit. */
  legendeJour: string;
  legendeNuit: string;
}

const DEFAULT_LABELS: TitrationPatchLabels = {
  doseJourTitre: 'Dose de jour',
  doseNuitTitre: 'Dose de nuit',
  aide: "Augmentez d'¼ tous les 3 jours tant que l'envie persiste (>3 cig/j), sans signe de surdosage.",
  message: 'Expérimentez, fiez-vous à votre ressenti.',
  envie: 'Envie de fumer persiste',
  exces: 'Signes de surdosage',
  jourNuit: 'Distinguer jour / nuit',
  alerte:
    "Signes de surdosage (impression d'avoir trop fumé, nausées, vertiges, palpitations) — revenez à la dose précédente : c'est la dose dont vous avez besoin.",
  revenir: 'Revenir en arrière (− ¼)',
  plusQuart: '+ ¼ (tous les 3 jours)',
  moinsQuart: '− ¼',
  plusQuartNuit: '+ ¼',
  plusDemi: '+ ½',
  moinsDemi: '− ½',
  cocherEnvie: '',
  legendeJour: 'Jour',
  legendeNuit: 'Nuit',
};

export interface TitrationPatchProps {
  /** `consultation` : carte complète (picker forme ponctuelle + bouton impression). `patient` : sans. */
  variant: 'consultation' | 'patient';
  /** Dose contrôlée par le parent. Si omise, la dose vit en interne (défaut `initialDose`). */
  value?: TitrationDose;
  onChange?: (dose: TitrationDose) => void;
  /** Dose de départ si non contrôlé. */
  initialDose?: TitrationDose;
  quartsParPatch?: number;
  labels?: Partial<TitrationPatchLabels>;
  /** Ajoute les boutons d'un demi-patch (± 2 quarts) à côté de ceux d'un quart. Absent : rien ne change. */
  pasDemi?: boolean;
  /** `false` : les quarts se voient, aucun compteur ne se lit (variante patient). Défaut `true`. */
  afficherChiffres?: boolean;
  /**
   * Quarts de jour à ne pas dépasser : une hausse qui irait au-delà est sans effet, et son bouton s'éteint.
   * La nuit est déjà bornée par le jour. Absent : aucune limite.
   */
  plafondQuarts?: number;
  /** La case « signes d'excès » vient d'être cochée ou décochée. */
  onExcesChange?: (coche: boolean) => void;
  /** Forme choisie pour la prise ponctuelle ajoutée à la fiche (consultation uniquement). */
  onFicheFormeChange?: (forme: FormeId | null) => void;
  /** Clic sur « Imprimer ma méthode » (consultation uniquement : ouverture de la fiche par le parent). */
  onImprimer?: () => void;
}

export default function TitrationPatch({
  variant,
  value,
  onChange,
  initialDose = DEFAULT_TITRATION_DOSE,
  quartsParPatch = QUARTS_PAR_PATCH,
  labels,
  pasDemi = false,
  afficherChiffres = true,
  plafondQuarts = Infinity,
  onExcesChange,
  onFicheFormeChange,
  onImprimer,
}: TitrationPatchProps) {
  const [internalDose, setInternalDose] = useState<TitrationDose>(initialDose);
  const dose = value ?? internalDose;
  const texts = { ...DEFAULT_LABELS, ...labels };

  const [envie, setEnvie] = useState(false);
  const [surdosage, setSurdosage] = useState(false);
  const [ficheForme, setFicheForme] = useState<FormeId | null>(null);

  const quartsNuitAffiche = Math.min(dose.quartsNuit, dose.quartsJour);

  const quartPossible = dose.quartsJour + 1 <= plafondQuarts;
  const demiPossible = dose.quartsJour + 2 <= plafondQuarts;

  function updateDose(next: TitrationDose) {
    if (value === undefined) setInternalDose(next);
    onChange?.(next);
  }

  function ajouterQuart() {
    if (!quartPossible) return;
    updateDose({ ...dose, quartsJour: dose.quartsJour + 1 });
  }

  function retirerQuart() {
    updateDose({ ...dose, quartsJour: Math.max(0, dose.quartsJour - 1) });
  }

  function ajouterDemi() {
    if (!demiPossible) return;
    updateDose({ ...dose, quartsJour: dose.quartsJour + 2 });
  }

  function retirerDemi() {
    updateDose({ ...dose, quartsJour: Math.max(0, dose.quartsJour - 2) });
  }

  function setJourNuit(actif: boolean) {
    updateDose({ ...dose, jourNuit: actif });
  }

  function retirerQuartNuit() {
    updateDose({ ...dose, quartsNuit: Math.max(0, quartsNuitAffiche - 1) });
  }

  function ajouterQuartNuit() {
    updateDose({ ...dose, quartsNuit: Math.min(dose.quartsJour, quartsNuitAffiche + 1) });
  }

  function retirerDemiNuit() {
    updateDose({ ...dose, quartsNuit: Math.max(0, quartsNuitAffiche - 2) });
  }

  function ajouterDemiNuit() {
    updateDose({ ...dose, quartsNuit: Math.min(dose.quartsJour, quartsNuitAffiche + 2) });
  }

  function cocherExces(coche: boolean) {
    setSurdosage(coche);
    onExcesChange?.(coche);
  }

  function choisirFicheForme(forme: FormeId | null) {
    setFicheForme(forme);
    onFicheFormeChange?.(forme);
  }

  return (
    <div className={styles.titrationCard}>
      <div className={styles.stateCards}>
        <label className={`${styles.stateCard} ${envie ? styles.stateCardActive : ''}`}>
          <input
            type="checkbox"
            className={styles.stateInput}
            checked={envie}
            onChange={(e) => setEnvie(e.target.checked)}
          />
          <Flame size={20} aria-hidden="true" />
          <span>{texts.envie}</span>
        </label>
        <label
          className={`${styles.stateCard} ${styles.stateCardWarn} ${surdosage ? styles.stateCardActive : ''}`}
        >
          <input
            type="checkbox"
            className={styles.stateInput}
            checked={surdosage}
            onChange={(e) => cocherExces(e.target.checked)}
          />
          <AlertTriangle size={20} aria-hidden="true" />
          <span>{texts.exces}</span>
        </label>
        <label className={`${styles.stateCard} ${dose.jourNuit ? styles.stateCardActive : ''}`}>
          <input
            type="checkbox"
            className={styles.stateInput}
            checked={dose.jourNuit}
            onChange={(e) => setJourNuit(e.target.checked)}
          />
          <Moon size={20} aria-hidden="true" />
          <span>{texts.jourNuit}</span>
        </label>
      </div>

      {surdosage && (
        <div className={`${styles.alertBanner} alert`} role="alert">
          <AlertTriangle size={22} aria-hidden="true" />
          <p className={styles.alertText}>{texts.alerte}</p>
          <button
            type="button"
            className={styles.btnWarn}
            onClick={retirerQuart}
            disabled={dose.quartsJour === 0}
          >
            {texts.revenir}
          </button>
        </div>
      )}

      <div className={styles.doseGroups}>
        <div className={styles.doseGroup}>
          <p className={styles.doseGroupTitle}>
            <Sun size={18} aria-hidden="true" />
            {texts.doseJourTitre}
          </p>
          <PatchQuarts
            quarts={dose.quartsJour}
            label={texts.legendeJour}
            quartsParPatch={quartsParPatch}
            afficherChiffres={afficherChiffres}
          />
          {pasDemi ? (
            <div className={`${styles.doseControls} ${styles.doseControlsDemi}`}>
              <button
                type="button"
                className={styles.btnNeutral}
                onClick={retirerDemi}
                disabled={dose.quartsJour < 2}
              >
                {texts.moinsDemi}
              </button>
              <button
                type="button"
                className={styles.btnNeutral}
                onClick={retirerQuart}
                disabled={dose.quartsJour === 0}
              >
                {texts.moinsQuart}
              </button>
              <button
                type="button"
                className={styles.btn}
                onClick={ajouterQuart}
                disabled={!envie || surdosage || !quartPossible}
              >
                {texts.plusQuart}
              </button>
              <button
                type="button"
                className={styles.btn}
                onClick={ajouterDemi}
                disabled={!envie || surdosage || !demiPossible}
              >
                {texts.plusDemi}
              </button>
            </div>
          ) : (
            <div className={styles.doseControls}>
              <button
                type="button"
                className={styles.btn}
                onClick={ajouterQuart}
                disabled={!envie || surdosage || !quartPossible}
              >
                {texts.plusQuart}
              </button>
              <button
                type="button"
                className={styles.btnNeutral}
                onClick={retirerQuart}
                disabled={dose.quartsJour === 0}
              >
                {texts.moinsQuart}
              </button>
            </div>
          )}
          {texts.cocherEnvie && !envie && !surdosage && quartPossible && (
            <p className={styles.message}>{texts.cocherEnvie}</p>
          )}
          {texts.aide && <p className={styles.titrationAide}>{texts.aide}</p>}
        </div>

        {dose.jourNuit && (
          <div className={styles.doseGroup}>
            <p className={styles.doseGroupTitle}>
              <Moon size={18} aria-hidden="true" />
              {texts.doseNuitTitre}
            </p>
            <PatchQuarts
              quarts={quartsNuitAffiche}
              label={texts.legendeNuit}
              quartsParPatch={quartsParPatch}
              afficherChiffres={afficherChiffres}
            />
            <div className={pasDemi ? `${styles.doseControls} ${styles.doseControlsDemi}` : styles.doseControls}>
              {pasDemi && (
                <button
                  type="button"
                  className={styles.btnNeutral}
                  onClick={retirerDemiNuit}
                  disabled={quartsNuitAffiche < 2}
                >
                  {texts.moinsDemi}
                </button>
              )}
              <button
                type="button"
                className={styles.btnNeutral}
                onClick={retirerQuartNuit}
                disabled={quartsNuitAffiche === 0}
              >
                {texts.moinsQuart}
              </button>
              <button
                type="button"
                className={styles.btn}
                onClick={ajouterQuartNuit}
                disabled={quartsNuitAffiche >= dose.quartsJour}
              >
                {texts.plusQuartNuit}
              </button>
              {pasDemi && (
                <button
                  type="button"
                  className={styles.btn}
                  onClick={ajouterDemiNuit}
                  disabled={dose.quartsJour - quartsNuitAffiche < 2}
                >
                  {texts.plusDemi}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {texts.message && <p className={styles.message}>{texts.message}</p>}

      {variant === 'consultation' && (
        <>
          <div className={styles.ficheFormeGroup}>
            <p className={styles.ficheFormeLabel}>Ajouter une prise ponctuelle à ma fiche</p>
            <div className={styles.ficheFormeOptions}>
              <button
                type="button"
                className={`${styles.ficheFormeOption} ${ficheForme === null ? styles.ficheFormeOptionActive : ''}`}
                onClick={() => choisirFicheForme(null)}
                aria-pressed={ficheForme === null}
              >
                Aucune
              </button>
              {FORMES_PONCTUELLES.map((forme) => (
                <button
                  key={forme}
                  type="button"
                  className={`${styles.ficheFormeOption} ${ficheForme === forme ? styles.ficheFormeOptionActive : ''}`}
                  onClick={() => choisirFicheForme(forme)}
                  aria-pressed={ficheForme === forme}
                >
                  {FORMES_DATA[forme].label}
                </button>
              ))}
            </div>
          </div>

          <button type="button" className={`btn btn--ghost ${styles.ficheButton}`} onClick={onImprimer}>
            Imprimer ma méthode
          </button>
        </>
      )}
    </div>
  );
}
