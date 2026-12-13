import type { FormEvent, Ref } from 'react';
import { Plus, ShieldCheck, X } from 'lucide-react';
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

/** Les trois champs d'une cigarette notée (rien d'autre n'est gardé, cf. `CarnetEntry`). */
export interface SaisieCigarette {
  dateHeure: string;
  contexte: string;
  ressenti: string;
}

/** `datetime-local` attend `YYYY-MM-DDTHH:mm` en heure locale (jamais UTC). */
export function maintenantLocal(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Une saisie neuve : date et heure préremplies à maintenant, le reste vide. */
export function saisieVide(): SaisieCigarette {
  return { dateHeure: maintenantLocal(), contexte: '', ressenti: '' };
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
