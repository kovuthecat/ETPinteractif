import { useId, type FormEvent, type Ref } from 'react';
import { Plus, ShieldCheck, X } from 'lucide-react';
import { estMoment, MOMENT_AUTRE, MOMENTS_CARNET } from '../lib/carnetSynthese';
import { MAX_PENSEE_LIBRE } from '../pensees/pensees';
import { AIDE_PENSEE_CARNET, EXEMPLE_PENSEE_CARNET, TITRE_PENSEE_CARNET } from '../pensees/textes';
import styles from './PatientCarnet.module.css';

/** La mention de confidentialité du carnet, sur l'écran du carnet et sur l'écran « Noter ». */
export function MentionConfidentialite() {
  return (
    <div className={styles.confidentiel}>
      <ShieldCheck size={20} aria-hidden="true" />
      <p className={styles.confidentielText}>
        Ces données restent uniquement sur cet appareil : elles ne sont jamais envoyées ni partagées.
      </p>
    </div>
  );
}

/** Les champs d'une cigarette notée (rien d'autre n'est gardé, cf. `CarnetEntry`). */
export interface SaisieCigarette {
  dateHeure: string;
  contexte: string;
  ressenti: string;
  /** Le moment touché (identifiant de `MOMENTS_CARNET`), ou absent : facultatif (P18/S5). */
  moment?: string;
  /**
   * Le texte écrit sous « autre chose » (P23/S6). Il reste dans la saisie si l'on change de pastille, mais
   * n'est rangé que sous « autre chose » (`texteMomentLibre`).
   */
  momentLibre?: string;
  /**
   * La pensée juste avant (P21/S3), vide si rien. **Obligatoire** à dessein : chaque endroit qui construit
   * une saisie (`saisieVide`, la modification d'une entrée) doit la fournir, sinon changer l'heure d'une
   * cigarette effacerait sa pensée.
   */
  pensee: string;
}

// Mots de la planche 5 : le titre du groupe de pastilles (le « (facultatif) » est écrit à côté).
export const TITRE_MOMENTS = "C'était plutôt…";
export const FACULTATIF = 'facultatif';
/** Le champ sous « autre chose » (P23/S6, `docs/patient/textes-p23.md`, point 11). */
export const LIBELLE_MOMENT_LIBRE = 'Avec vos mots, si vous voulez';

/** `datetime-local` attend `YYYY-MM-DDTHH:mm` en heure locale (jamais UTC). */
export function maintenantLocal(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/**
 * Une saisie neuve : date et heure préremplies à maintenant, le reste vide — sauf le moment, déjà touché
 * si on le sait (P18/S5 : la phrase choisie pendant l'envie qui vient de finir). Un identifiant inconnu
 * est écarté.
 */
export function saisieVide(moment?: string): SaisieCigarette {
  return {
    dateHeure: maintenantLocal(),
    contexte: '',
    ressenti: '',
    pensee: '',
    ...(estMoment(moment) ? { moment } : {}),
  };
}

interface FormulaireCigaretteProps {
  /**
   * `ajout` (écran « Noter une cigarette ») : sans titre, le bouton « Ajouter ». `modification`
   * (sur place, dans le carnet) : titre « Modifier l'entrée », le bouton « Enregistrer ».
   */
  mode: 'ajout' | 'modification';
  valeur: SaisieCigarette;
  onChange: (valeur: SaisieCigarette) => void;
  /** Appelé à la validation, date et heure présentes. */
  onValider: (valeur: SaisieCigarette) => void;
  onAnnuler: () => void;
  formRef?: Ref<HTMLFormElement>;
  premierChampRef?: Ref<HTMLInputElement>;
}

/**
 * Le formulaire d'une cigarette (date et heure, contexte, ressenti), le seul de l'app : l'écran
 * « Noter une cigarette » s'en sert pour une entrée neuve, le carnet pour modifier une entrée sur
 * place. Contrôlé : l'écran qui le monte garde la saisie et décide de ce qu'on en fait.
 */
export default function FormulaireCigarette({
  mode,
  valeur,
  onChange,
  onValider,
  onAnnuler,
  formRef,
  premierChampRef,
}: FormulaireCigaretteProps) {
  const idMoments = useId();
  const idPensee = useId();
  const idAidePensee = useId();
  function soumettre(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valeur.dateHeure) return;
    onValider(valeur);
  }

  return (
    <form ref={formRef} className={`${styles.form} card`} onSubmit={soumettre}>
      {mode === 'modification' && <p className={styles.formTitle}>Modifier l'entrée</p>}
      <label className={styles.field}>
        <span className={styles.fieldLabel}>Date et heure</span>
        <input
          ref={premierChampRef}
          type="datetime-local"
          className={styles.input}
          value={valeur.dateHeure}
          onChange={(e) => onChange({ ...valeur, dateHeure: e.target.value })}
          required
        />
      </label>
      {/* Les moments à toucher (P18/S5, planche 5 ; P23/S6) : les sept phrases de « Qu'est-ce qui se passe ? »,
          puis l'alcool et « autre chose » — facultatifs, un seul à la fois, le toucher de nouveau le décoche. */}
      <div className={styles.field} role="group" aria-labelledby={idMoments}>
        <span id={idMoments} className={styles.fieldLabel}>
          {TITRE_MOMENTS} <span className={styles.facultatif}>({FACULTATIF})</span>
        </span>
        <div className={styles.moments}>
          {MOMENTS_CARNET.map((m) => {
            const choisi = valeur.moment === m.id;
            return (
              <button
                key={m.id}
                type="button"
                className={styles.moment}
                aria-pressed={choisi}
                onClick={() => onChange({ ...valeur, moment: choisi ? undefined : m.id })}
              >
                {m.libelle}
              </button>
            );
          })}
        </div>
        {valeur.moment === MOMENT_AUTRE && (
          <label className={`${styles.field} ${styles.momentLibre}`}>
            <span className={styles.fieldLabel}>{LIBELLE_MOMENT_LIBRE}</span>
            <input
              type="text"
              className={styles.input}
              value={valeur.momentLibre ?? ''}
              onChange={(e) => onChange({ ...valeur, momentLibre: e.target.value })}
            />
          </label>
        )}
      </div>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>Contexte</span>
        <input
          type="text"
          className={styles.input}
          placeholder="Ex. pause café, stress au travail…"
          value={valeur.contexte}
          onChange={(e) => onChange({ ...valeur, contexte: e.target.value })}
        />
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>Ressenti</span>
        <input
          type="text"
          className={styles.input}
          placeholder="Ex. envie forte, soulagement…"
          value={valeur.ressenti}
          onChange={(e) => onChange({ ...valeur, ressenti: e.target.value })}
        />
      </label>
      {/* La pensée d'avant (P21/S3, planche 3, A) : en dernier, facultative ; sa ligne d'aide dit qu'une copie
          part dans « Mes pensées-pièges ». */}
      <div className={styles.field}>
        <label htmlFor={idPensee} className={styles.fieldLabel}>
          {TITRE_PENSEE_CARNET} <span className={styles.facultatif}>({FACULTATIF})</span>
        </label>
        <input
          id={idPensee}
          type="text"
          className={styles.input}
          placeholder={EXEMPLE_PENSEE_CARNET}
          maxLength={MAX_PENSEE_LIBRE}
          aria-describedby={idAidePensee}
          value={valeur.pensee}
          onChange={(e) => onChange({ ...valeur, pensee: e.target.value })}
        />
        <span id={idAidePensee} className={styles.aidePensee}>
          {AIDE_PENSEE_CARNET}
        </span>
      </div>
      <div className={styles.formActions}>
        <button type="submit" className="btn btn--primary">
          <Plus size={16} aria-hidden="true" />
          {mode === 'modification' ? 'Enregistrer' : 'Ajouter'}
        </button>
        <button type="button" className="btn btn--ghost" onClick={onAnnuler}>
          <X size={16} aria-hidden="true" />
          Annuler
        </button>
      </div>
    </form>
  );
}
