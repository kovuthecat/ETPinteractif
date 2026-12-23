import { useEffect, useRef, useState } from 'react';
import type { ReactNode, Ref } from 'react';
import { ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from 'lucide-react';
import { surChangementDonnees } from '../lib/storage';
import {
  libelleMoment,
  momentFrequent,
  syntheseCarnet,
  texteMomentLibre,
  TRANCHE_ORDER,
  TRANCHE_LABELS,
  type CarnetEntry,
} from '../lib/carnetSynthese';
import { ecrireEntrees, lireEntrees, modifierEtCopier, saisieDepuisEntree } from './entreesCarnet';
import FormulaireCigarette, { MentionConfidentialite, type SaisieCigarette } from './FormulaireCigarette';
import { PREFIXE_PENSEE_CARNET } from '../pensees/textes';
import { outilDuMoment } from './outilDuMoment';
import styles from './PatientCarnet.module.css';

/** Le moment le plus fréquent de la semaine (P18/S5, planche 5) : « Le plus souvent cette semaine : le stress (3 fois) ». */
export function phraseMomentFrequent(libelle: string, count: number): string {
  return `Le plus souvent cette semaine : ${libelle} (${count} fois)`;
}

// à revalider (Thibault) : l'introduction du bouton qui ouvre l'outil proposé pour ce moment.
export const OUTIL_QUI_VA_AVEC = 'Un outil qui va avec :';

interface PatientCarnetProps {
  /** « ‹ Retour » (« précédent ») : revient d'où l'on vient. */
  onBack: () => void;
  /** « + Noter une cigarette » : ouvre l'écran « Noter une cigarette » (empilé sur le carnet). */
  onNoter: () => void;
  /** L'accusé d'une cigarette notée depuis le carnet, au retour (`AccuseNote`) ; absent : rien. */
  accuse?: ReactNode;
  /** Ouvre l'outil proposé pour le moment le plus fréquent (identifiant de l'outil) ; absent : pas de bouton. */
  onOuvrirOutil?: (id: string) => void;
}

/** Une chaîne `datetime-local` sans décalage est interprétée en heure locale par `Date` (spec ES2015). */
function formatDateHeure(value: string): string {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
}

/**
 * Écran « Mon carnet » (un seul nom depuis P18, planche 5 ; E7, revue-chrome-2026-07 ; écran à part depuis P12/S9, R9,
 * planche 6) : sous-écran de Mon parcours. La phrase du carnet, la mention de confidentialité, les
 * tendances des 7 derniers jours, « + Noter une cigarette » (qui ouvre l'écran de saisie),
 * l'historique chronologique, la modification d'une entrée **sur place** (le formulaire s'ouvre sous
 * elle, une seule à la fois), la suppression d'une entrée et l'effacement global. Persistance
 * strictement locale, jamais de réseau ; stockage indisponible : les entrées vivent en mémoire le
 * temps de la session (`entreesCarnet.ts`).
 *
 * Modifier une entrée ne dit jamais la phrase après un écart (P7/S12) : elle ne suit qu'une
 * cigarette neuve, notée sur l'écran « Noter une cigarette ».
 */
export default function PatientCarnet({ onBack, onNoter, accuse, onOuvrirOutil }: PatientCarnetProps) {
  const [entries, setEntries] = useState<CarnetEntry[]>(lireEntrees);
  const [form, setForm] = useState<SaisieCigarette | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const titreRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const premierChampRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titreRef.current?.focus({ preventScroll: true });
  }, []);

  // Effacement complet ou restauration d'une sauvegarde : le miroir en mémoire repart du disque,
  // sinon la saisie suivante réécrirait les anciennes entrées (cf. `storage.ts`).
  useEffect(
    () =>
      surChangementDonnees(() => {
        setEntries(lireEntrees());
        setEditingId(null);
        setForm(null);
        setConfirmClear(false);
      }),
    [],
  );

  // Le formulaire d'édition n'existe dans le DOM qu'une fois ouvert, sous son entrée : on le ramène
  // dans la vue et on y place le focus après le rendu qui le monte.
  useEffect(() => {
    if (!editingId) return;
    formRef.current?.scrollIntoView({ block: 'center' });
    premierChampRef.current?.focus({ preventScroll: true });
  }, [editingId]);

  function persist(next: CarnetEntry[]) {
    setEntries(next);
    ecrireEntrees(next);
  }

  function fermerEdition() {
    setEditingId(null);
    setForm(null);
  }

  function startEdit(entry: CarnetEntry) {
    setConfirmClear(false);
    setEditingId(entry.id);
    setForm(saisieDepuisEntree(entry));
  }

  function enregistrer(saisie: SaisieCigarette) {
    if (editingId) persist(modifierEtCopier(entries, editingId, saisie));
    fermerEdition();
  }

  function removeEntry(id: string) {
    persist(entries.filter((entry) => entry.id !== id));
    if (editingId === id) fermerEdition();
  }

  function clearAll() {
    persist([]);
    setConfirmClear(false);
    fermerEdition();
  }

  // Liste chronologique, la plus récente en tête (v1 = liste ; courbe d'évolution = option ultérieure).
  const triees = [...entries].sort((a, b) => (a.dateHeure < b.dateHeure ? 1 : -1));

  // Synthèse « mes moments à risque » (S5, plans/recette-outils-2026-08, gate G-carnet) : la
  // liste seule ne tenait pas la promesse du libellé d'intro. `null` tant que le volume de
  // saisies (7 jours glissants) est trop faible pour qu'un agrégat ait du sens.
  const synthese = syntheseCarnet(entries);
  // Le moment le plus fréquent de la semaine (P18/S5) : dès deux entrées qui en portent un, sans attendre
  // le volume de la synthèse ; l'outil qui va avec est le premier « Maintenant » de la phrase du même nom.
  const frequent = momentFrequent(entries);
  const outilFrequent = frequent ? outilDuMoment(frequent.id) : null;

  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titre} ref={titreRef} tabIndex={-1}>
        Mon carnet
      </h1>
      {/* à revalider (Thibault) : phrase de cadrage auto-portante */}
      <p className={styles.intro}>
        Notez chaque cigarette pour mieux repérer vos moments à risque, à votre rythme.
      </p>

      <MentionConfidentialite />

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

      {frequent && (
        <div className={`${styles.momentFrequent} card`}>
          <p className={styles.momentFrequentTexte}>{phraseMomentFrequent(frequent.libelle, frequent.count)}</p>
          {outilFrequent && onOuvrirOutil && (
            <button
              type="button"
              className={`btn btn--tertiary ${styles.momentFrequentOutil}`}
              onClick={() => onOuvrirOutil(outilFrequent.id)}
            >
              {OUTIL_QUI_VA_AVEC} {outilFrequent.titre}
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Au retour de l'écran « Noter » : « C'est noté », ou la phrase après un écart quand elle est due. */}
      {accuse}

      <button type="button" className={`btn btn--primary ${styles.noter}`} onClick={onNoter}>
        <Plus size={16} aria-hidden="true" />
        Noter une cigarette
      </button>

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
            <EntreeCarnet
              key={entry.id}
              entree={entry}
              edition={editingId === entry.id ? form : null}
              onModifier={() => startEdit(entry)}
              onSupprimer={() => removeEntry(entry.id)}
              onChangeEdition={setForm}
              onEnregistrer={enregistrer}
              onAnnulerEdition={fermerEdition}
              formRef={formRef}
              premierChampRef={premierChampRef}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

interface EntreeCarnetProps {
  entree: CarnetEntry;
  /** La saisie en cours si l'entrée est en modification (formulaire ouvert sous elle), sinon `null`. */
  edition: SaisieCigarette | null;
  onModifier: () => void;
  onSupprimer: () => void;
  onChangeEdition: (saisie: SaisieCigarette) => void;
  onEnregistrer: (saisie: SaisieCigarette) => void;
  onAnnulerEdition: () => void;
  formRef?: Ref<HTMLFormElement>;
  premierChampRef?: Ref<HTMLInputElement>;
}

/**
 * Une entrée de l'historique, et, quand on la modifie, le formulaire **sous elle**, dans le même
 * élément de liste : « Modifier » se fait sur place, sans quitter le carnet.
 */
export function EntreeCarnet({
  entree,
  edition,
  onModifier,
  onSupprimer,
  onChangeEdition,
  onEnregistrer,
  onAnnulerEdition,
  formRef,
  premierChampRef,
}: EntreeCarnetProps) {
  const date = formatDateHeure(entree.dateHeure);
  // Les mots de la personne remplacent « autre chose » (P23/S6). Un identifiant de moment inconnu
  // (sauvegarde retouchée) ne s'affiche pas.
  const libelleMomentEntree =
    texteMomentLibre(entree.moment, entree.momentLibre) ??
    (entree.moment === undefined ? undefined : libelleMoment(entree.moment));
  return (
    <li className={styles.entryBloc}>
      <div className={`${styles.entry} card`}>
        <div className={styles.entryHead}>
          <span className={styles.entryDate}>{date}</span>
          <div className={styles.entryActions}>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={onModifier}
              aria-label={`Modifier l'entrée du ${date}`}
              aria-expanded={edition !== null}
            >
              <Pencil size={16} aria-hidden="true" />
            </button>
            <button type="button" className={styles.iconBtn} onClick={onSupprimer} aria-label={`Supprimer l'entrée du ${date}`}>
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        {entree.contexte && (
          <p className={styles.entryLine}>
            <span className={styles.entryLabel}>Contexte —</span> {entree.contexte}
          </p>
        )}
        {entree.ressenti && (
          <p className={styles.entryLine}>
            <span className={styles.entryLabel}>Ressenti —</span> {entree.ressenti}
          </p>
        )}
        {libelleMomentEntree !== undefined && (
          <p className={styles.entryLine}>
            <span className={styles.entryLabel}>C'était plutôt —</span> {libelleMomentEntree}
          </p>
        )}
        {entree.pensee && (
          <p className={styles.entryLine}>
            <span className={styles.entryLabel}>{PREFIXE_PENSEE_CARNET}</span> {entree.pensee}
          </p>
        )}
      </div>
      {edition !== null && (
        <FormulaireCigarette
          mode="modification"
          valeur={edition}
          onChange={onChangeEdition}
          onValider={onEnregistrer}
          onAnnuler={onAnnulerEdition}
          formRef={formRef}
          premierChampRef={premierChampRef}
        />
      )}
    </li>
  );
}
