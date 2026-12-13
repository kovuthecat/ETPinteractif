import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { ChevronRight, Pencil, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { ECART_ACCUSE, ECART_SUITE, FICHE_ECART, phraseApresEcartDue, trouverFiche } from '../compagnon/regles';
import { useObjectif } from '../objectif/useObjectif';
import { readJSON, surChangementDonnees, writeJSON } from '../lib/storage';
import {
  syntheseCarnet,
  TRANCHE_ORDER,
  TRANCHE_LABELS,
  type CarnetEntry,
} from '../lib/carnetSynthese';
import { CLE_CARNET as STORAGE_KEY } from './lireCarnet';
import styles from './PatientCarnet.module.css';

interface PatientCarnetProps {
  /** Emplacement en tête d'écran (ex. accès à « Mes données », fourni par l'espace Mon parcours). */
  entete?: ReactNode;
  /**
   * Ouvre une fiche de Comprendre (P7/S12) : le lien de la phrase après un écart. Sans lui, la phrase
   * s'affiche sans lien.
   */
  onOuvrirFiche?: (ficheId: string) => void;
}

interface FormState {
  dateHeure: string;
  contexte: string;
  ressenti: string;
}

function genId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/** `datetime-local` attend `YYYY-MM-DDTHH:mm` en heure locale (jamais UTC). */
function nowLocalDateTime(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function emptyForm(): FormState {
  return { dateHeure: nowLocalDateTime(), contexte: '', ressenti: '' };
}

/** Une chaîne `datetime-local` sans décalage est interprétée en heure locale par `Date` (spec ES2015). */
function formatDateHeure(value: string): string {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
}

/**
 * Écran patient « Mon carnet de suivi » (E7, revue-chrome-2026-07) : saisie rapide d'une
 * consommation (date/heure, contexte, ressenti), historique chronologique, édition/suppression
 * d'une entrée, effacement global. Persistance strictement locale (`storage.ts`, créé en S12) —
 * jamais de réseau. Si `localStorage` est indisponible (mode privé strict, quota), `readJSON`/
 * `writeJSON` retombent silencieusement : l'écran reste utilisable, l'état vit alors uniquement
 * en mémoire React le temps de la session (pas de crash, cf. S16 « Si bloqué »).
 *
 * P7/S12 : pour qui a déclaré avoir arrêté, une cigarette notée à un jour postérieur à la date
 * d'arrêt fait apparaître, juste après la saisie, une phrase et le lien vers la fiche sur l'écart
 * (au plus une fois par jour). Pour « je diminue », « je prépare » ou sans objectif : le carnet note
 * sans rien dire. Rien ne baisse : durée, frise, points et compteurs ne dépendent pas de cette saisie.
 */
/** Identifiant du titre du carnet : l'arrivée « au carnet » de Mon parcours (D29) s'y cale. */
export const ID_TITRE_CARNET = 'mon-carnet';

export default function PatientCarnet({ entete, onOuvrirFiche }: PatientCarnetProps) {
  const { etat: objectif } = useObjectif();
  const [entries, setEntries] = useState<CarnetEntry[]>(() => readJSON<CarnetEntry[]>(STORAGE_KEY, []));
  // La phrase après un écart, montrée juste après la saisie qui la déclenche, jusqu'au geste suivant.
  const [ecart, setEcart] = useState(false);
  const [form, setForm] = useState<FormState>(() => emptyForm());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  // Formulaire replié par défaut : l'écran s'ouvre sur la tendance, « Noter » est un bouton.
  const [ouvert, setOuvert] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const premierChampRef = useRef<HTMLInputElement>(null);

  // Effacement complet ou restauration d'une sauvegarde : le miroir en mémoire repart du disque,
  // sinon la saisie suivante réécrirait les anciennes entrées (cf. `storage.ts`).
  useEffect(
    () =>
      surChangementDonnees(() => {
        setEntries(readJSON<CarnetEntry[]>(STORAGE_KEY, []));
        setEditingId(null);
        setConfirmClear(false);
        setOuvert(false);
        setEcart(false);
        setForm(emptyForm());
      }),
    [],
  );

  // Le formulaire d'édition n'existe dans le DOM qu'une fois ouvert : on le ramène dans la vue et
  // on y place le focus après le rendu qui le monte.
  useEffect(() => {
    if (!editingId) return;
    formRef.current?.scrollIntoView({ block: 'center' });
    premierChampRef.current?.focus({ preventScroll: true });
  }, [editingId]);

  function persist(next: CarnetEntry[]) {
    setEntries(next);
    writeJSON(STORAGE_KEY, next);
  }

  function resetForm() {
    setForm(emptyForm());
    setEditingId(null);
    setOuvert(false);
  }

  function ouvrirSaisie() {
    setConfirmClear(false);
    setEcart(false);
    setOuvert(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.dateHeure) return;
    const contexte = form.contexte.trim();
    const ressenti = form.ressenti.trim();

    if (editingId) {
      persist(
        entries.map((entry) =>
          entry.id === editingId ? { ...entry, dateHeure: form.dateHeure, contexte, ressenti } : entry,
        ),
      );
    } else {
      const entry: CarnetEntry = { id: genId(), dateHeure: form.dateHeure, contexte, ressenti };
      setEcart(
        phraseApresEcartDue({
          objectif: objectif.objectif,
          dateArret: objectif.dateArret,
          autres: entries,
          saisie: entry,
        }),
      );
      persist([entry, ...entries]);
    }
    resetForm();
  }

  function startEdit(entry: CarnetEntry) {
    setConfirmClear(false);
    setEcart(false);
    setEditingId(entry.id);
    setForm({ dateHeure: entry.dateHeure, contexte: entry.contexte, ressenti: entry.ressenti });
    setOuvert(true);
  }

  function removeEntry(id: string) {
    persist(entries.filter((entry) => entry.id !== id));
    if (editingId === id) resetForm();
  }

  function clearAll() {
    persist([]);
    setConfirmClear(false);
    setEcart(false);
    resetForm();
  }

  // Liste chronologique, la plus récente en tête (v1 = liste ; courbe d'évolution = option ultérieure).
  const triees = [...entries].sort((a, b) => (a.dateHeure < b.dateHeure ? 1 : -1));

  // Synthèse « mes moments à risque » (S5, plans/recette-outils-2026-08, gate G-carnet) : la
  // liste seule ne tenait pas la promesse du libellé d'intro. `null` tant que le volume de
  // saisies (7 jours glissants) est trop faible pour qu'un agrégat ait du sens.
  const synthese = syntheseCarnet(entries);

  return (
    <div className={styles.screen}>
      {entete}
      {/* Point d'arrivée de « Noter une cigarette » et « Ouvrir mon carnet » (D29) : défilement et focus. */}
      <h1 className={styles.titre} id={ID_TITRE_CARNET} tabIndex={-1}>
        Mon carnet de suivi
      </h1>
      {/* à revalider (Thibault) : phrase de cadrage auto-portante */}
      <p className={styles.intro}>
        Notez chaque cigarette pour mieux repérer vos moments à risque, à votre rythme.
      </p>

      <div className={styles.confidentiel}>
        <ShieldCheck size={20} aria-hidden="true" />
        <p className={styles.confidentielText}>
          Ces données restent uniquement sur cet appareil : elles ne sont jamais envoyées ni partagées.
        </p>
      </div>

      {synthese ? (
        <div className={`${styles.synthese} card`} aria-live="polite">
          <p className={styles.syntheseTitre}>Vos tendances — 7 derniers jours</p>
          <p className={styles.syntheseTotal}>
            {synthese.total7Jours} consommation{synthese.total7Jours > 1 ? 's' : ''} notée
            {synthese.total7Jours > 1 ? 's' : ''}.
          </p>
          <div className={styles.syntheseTranches}>
            {TRANCHE_ORDER.map((tranche) => (
              <div key={tranche} className={styles.trancheItem}>
                <span className={styles.trancheLabel}>{TRANCHE_LABELS[tranche]}</span>
                <span className={styles.trancheValeur}>{synthese.parTranche[tranche]}</span>
              </div>
            ))}
          </div>
          {synthese.topContextes.length > 0 && (
            <p className={styles.syntheseContextes}>
              Contextes les plus fréquents :{' '}
              {synthese.topContextes
                .map((c) => `${c.libelle} (${c.count})`)
                .join(' · ')}
            </p>
          )}
        </div>
      ) : (
        entries.length === 0 && (
          <p className={styles.empty}>Aucune entrée pour l'instant. Notez votre première consommation avec le bouton ci-dessous.</p>
        )
      )}

      {/* Après un écart (« j'ai arrêté » seulement, au plus une fois par jour) : une phrase et la fiche.
          Le conteneur annonce, toujours monté ; la carte n'apparaît qu'après la saisie qui la déclenche. */}
      <div role="status" aria-live="polite">
        {ecart && !ouvert && (
          <div className={`${styles.ecart} card`}>
            <p className={styles.ecartPhrase}>
              <strong>{ECART_ACCUSE}</strong> {ECART_SUITE}
            </p>
            {onOuvrirFiche !== undefined && trouverFiche(FICHE_ECART) !== undefined && (
              <button
                type="button"
                className={`btn btn--tertiary ${styles.ecartLien}`}
                onClick={() => onOuvrirFiche(FICHE_ECART)}
              >
                Lire « {trouverFiche(FICHE_ECART)?.titre} »
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {!ouvert && (
        <button type="button" className={`btn btn--primary ${styles.noter}`} onClick={ouvrirSaisie}>
          <Plus size={16} aria-hidden="true" />
          Noter une cigarette
        </button>
      )}

      {ouvert && (
      <form ref={formRef} className={`${styles.form} card`} onSubmit={handleSubmit}>
        <p className={styles.formTitle}>{editingId ? "Modifier l'entrée" : 'Ajouter une consommation'}</p>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Date et heure</span>
          <input
            ref={premierChampRef}
            type="datetime-local"
            className={styles.input}
            value={form.dateHeure}
            onChange={(e) => setForm({ ...form, dateHeure: e.target.value })}
            required
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Contexte</span>
          <input
            type="text"
            className={styles.input}
            placeholder="Ex. pause café, stress au travail…"
            value={form.contexte}
            onChange={(e) => setForm({ ...form, contexte: e.target.value })}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Ressenti</span>
          <input
            type="text"
            className={styles.input}
            placeholder="Ex. envie forte, soulagement…"
            value={form.ressenti}
            onChange={(e) => setForm({ ...form, ressenti: e.target.value })}
          />
        </label>
        <div className={styles.formActions}>
          <button type="submit" className="btn btn--primary">
            <Plus size={16} aria-hidden="true" />
            {editingId ? 'Enregistrer' : 'Ajouter'}
          </button>
          <button type="button" className="btn btn--ghost" onClick={resetForm}>
            <X size={16} aria-hidden="true" />
            Annuler
          </button>
        </div>
      </form>
      )}

      <div className={styles.listHead}>
        <span className={styles.listTitle}>Historique</span>
        {entries.length > 0 &&
          (confirmClear ? (
            <div className={styles.confirmRow}>
              <span className={styles.confirmText}>Effacer tout le carnet ?</span>
              <button type="button" className="btn btn--ghost" onClick={() => setConfirmClear(false)}>
                Annuler
              </button>
              <button type="button" className={`btn ${styles.btnDanger}`} onClick={clearAll}>
                Confirmer
              </button>
            </div>
          ) : (
            <button
              type="button"
              className={`btn btn--ghost ${styles.clearBtn}`}
              onClick={() => setConfirmClear(true)}
            >
              <Trash2 size={16} aria-hidden="true" />
              Effacer le carnet
            </button>
          ))}
      </div>

      {triees.length === 0 ? null : (
        <ul className={styles.list}>
          {triees.map((entry) => (
            <li key={entry.id} className={`${styles.entry} card`}>
              <div className={styles.entryHead}>
                <span className={styles.entryDate}>{formatDateHeure(entry.dateHeure)}</span>
                <div className={styles.entryActions}>
                  <button
                    type="button"
                    className={styles.iconBtn}
                    onClick={() => startEdit(entry)}
                    aria-label={`Modifier l'entrée du ${formatDateHeure(entry.dateHeure)}`}
                  >
                    <Pencil size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className={styles.iconBtn}
                    onClick={() => removeEntry(entry.id)}
                    aria-label={`Supprimer l'entrée du ${formatDateHeure(entry.dateHeure)}`}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
              {entry.contexte && (
                <p className={styles.entryLine}>
                  <span className={styles.entryLabel}>Contexte —</span> {entry.contexte}
                </p>
              )}
              {entry.ressenti && (
                <p className={styles.entryLine}>
                  <span className={styles.entryLabel}>Ressenti —</span> {entry.ressenti}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
