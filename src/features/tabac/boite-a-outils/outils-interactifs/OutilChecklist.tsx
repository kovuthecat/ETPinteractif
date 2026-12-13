import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ChevronLeft, Plus, X } from 'lucide-react';
import type { OutilInteractifProps } from './types';
import { CHECKLISTS, isChecklistInteractifId } from './data/checklists';
import type { ChecklistData, ChecklistPaire } from './data/checklists';
import styles from './OutilChecklist.module.css';

/**
 * `OutilChecklist` (OI7, plans/outils-interactifs-2026-07/S4.md, G4) : composant générique
 * « cocher + ajouter du perso → fiche », piloté par `data/checklists.ts`. Sert 4 outils :
 * - `place-nette` : items groupés (Maison / Voiture) ;
 * - `mains-bouche`, `anti-ennui` : liste plate (`anti-ennui` affiche en plus une progression
 *   indicative vers sa cible, sans jamais bloquer) ;
 * - `routine` : paires « rituel → substitution », la substitution étant éditable.
 *
 * Persistance : une seule liste de lignes de texte sous `store.get/setList(outil.id)` — la
 * fiche du module (« Ma boîte à outils », socle OI4 dans `BoiteAOutilsModule.tsx`) affiche
 * chaque ligne telle quelle. Les items cochés/édités et les ajouts libres sont donc rendus
 * sous forme de chaînes déjà lisibles (ex. « Café → Un thé, dans une autre pièce »).
 */
function formatPaireLigne(rituel: string, substitution: string): string {
  return `${rituel} → ${substitution}`;
}

function suggestedItemsOf(data: ChecklistData): string[] {
  if (data.groupes) return data.groupes.flatMap((g) => g.items);
  if (data.items) return data.items;
  return [];
}

interface PaireState {
  actif: boolean;
  substitution: string;
}

function initPaireStates(paires: ChecklistPaire[], saved: string[], formeApp: boolean): PaireState[] {
  return paires.map((p) => {
    const prefixe = `${p.rituel} → `;
    const ligne = saved.find((s) => s.startsWith(prefixe));
    // Forme de l'app (planche 4-A) : le champ part vide, la suggestion se lit à côté.
    return ligne
      ? { actif: true, substitution: ligne.slice(prefixe.length) }
      : { actif: false, substitution: formeApp ? '' : p.suggestion };
  });
}

function initCustom(data: ChecklistData, saved: string[]): string[] {
  if (data.paires) {
    const paires = data.paires;
    return saved.filter((s) => !paires.some((p) => s.startsWith(`${p.rituel} → `)));
  }
  const suggested = suggestedItemsOf(data);
  return saved.filter((s) => !suggested.includes(s));
}

export default function OutilChecklist({ outil, store, onClose, formeApp = false }: OutilInteractifProps) {
  // Attribut `data-liste` posé dans la forme de l'app seulement : la consultation n'en voit rien.
  const app = (nom: string) => (formeApp ? { 'data-liste': nom } : undefined);
  const champAjoutRef = useRef<HTMLInputElement>(null);
  const data = isChecklistInteractifId(outil.interactif) ? CHECKLISTS[outil.interactif] : undefined;
  const [saved] = useState(() => store.get(outil.id));

  const suggestedItems = data ? suggestedItemsOf(data) : [];
  const [checked, setChecked] = useState<Set<string>>(
    () => new Set(saved.filter((s) => suggestedItems.includes(s))),
  );
  const [paireStates, setPaireStates] = useState<PaireState[]>(() =>
    data?.paires ? initPaireStates(data.paires, saved, formeApp) : [],
  );
  const [custom, setCustom] = useState<string[]>(() => (data ? initCustom(data, saved) : []));
  const [nouvel, setNouvel] = useState('');

  if (!data) {
    return (
      <div className={`${styles.module} card`}>
        <p className={styles.titre}>{outil.titre}</p>
        <p className={styles.principe}>Outil interactif en préparation.</p>
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          <ChevronLeft aria-hidden="true" /> Retour
        </button>
      </div>
    );
  }

  function persist(nextChecked: Set<string>, nextPaireStates: PaireState[], nextCustom: string[]) {
    const lignesSuggerees = data!.paires
      ? nextPaireStates
          .map((state, index) =>
            state.actif ? formatPaireLigne(data!.paires![index].rituel, state.substitution) : null,
          )
          .filter((ligne): ligne is string => ligne !== null)
      : suggestedItems.filter((item) => nextChecked.has(item));
    store.setList(outil.id, [...lignesSuggerees, ...nextCustom]);
  }

  function toggleItem(item: string) {
    const next = new Set(checked);
    if (next.has(item)) next.delete(item);
    else next.add(item);
    setChecked(next);
    persist(next, paireStates, custom);
  }

  function togglePaire(index: number) {
    const next = paireStates.map((s, i) => (i === index ? { ...s, actif: !s.actif } : s));
    setPaireStates(next);
    persist(checked, next, custom);
  }

  function editSubstitution(index: number, value: string) {
    // Forme de l'app : la ligne est retenue dès que le champ dit quelque chose (pas de case à cocher).
    const next = paireStates.map((s, i) =>
      i === index ? { ...s, substitution: value, actif: formeApp ? value.trim() !== '' : s.actif } : s,
    );
    setPaireStates(next);
    persist(checked, next, custom);
  }

  function ajouterLibre(event: FormEvent) {
    event.preventDefault();
    const valeur = nouvel.trim();
    if (!valeur) return;
    const next = [...custom, valeur];
    setCustom(next);
    persist(checked, paireStates, next);
    setNouvel('');
    // Forme de l'app : le champ reste à l'écran, prêt pour une autre idée (D27).
    if (formeApp) champAjoutRef.current?.focus();
  }

  function retirerCustom(index: number) {
    const next = custom.filter((_, i) => i !== index);
    setCustom(next);
    persist(checked, paireStates, next);
  }

  const totalChoisis = (data.paires ? paireStates.filter((s) => s.actif).length : checked.size) + custom.length;

  return (
    <div className={styles.module}>
      <button type="button" className={styles.backBtn} onClick={onClose} data-sortie-outil="">
        <ChevronLeft aria-hidden="true" /> Retour aux outils
      </button>

      <div className={styles.entete}>
        <p className={styles.titre}>{outil.titre}</p>
        <p className={styles.principe}>{outil.principe}</p>
      </div>

      {data.cible && (
        <p className={styles.progression} {...app('compteur')}>
          {totalChoisis} / {data.cible} choisis
        </p>
      )}

      {data.groupes && (
        <div className={styles.groupes}>
          {data.groupes.map((groupe) => (
            <div key={groupe.label} className={`${styles.groupe} card`}>
              <span className={styles.groupeLabel} {...app('famille')}>
                {groupe.label}
              </span>
              <div className={styles.itemsList}>
                {groupe.items.map((item) => (
                  <label key={item} className={styles.item}>
                    <input type="checkbox" checked={checked.has(item)} onChange={() => toggleItem(item)} />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {data.items && (
        <div className={`${styles.itemsCard} card`}>
          <div className={styles.itemsList}>
            {data.items.map((item) => (
              <label key={item} className={styles.item}>
                <input type="checkbox" checked={checked.has(item)} onChange={() => toggleItem(item)} />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {data.paires && !formeApp && (
        <div className={styles.paires}>
          {data.paires.map((paire, index) => {
            const state = paireStates[index] as PaireState | undefined;
            return (
              <div key={paire.rituel} className={`${styles.paire} card`}>
                <label className={styles.paireHead}>
                  <input type="checkbox" checked={state?.actif ?? false} onChange={() => togglePaire(index)} />
                  <span className={styles.paireRituel}>{paire.rituel}</span>
                </label>
                <label className={styles.paireSub}>
                  <span className={styles.paireFleche} aria-hidden="true">
                    →
                  </span>
                  <input
                    type="text"
                    className={styles.paireInput}
                    value={state?.substitution ?? paire.suggestion}
                    onChange={(e) => editSubstitution(index, e.target.value)}
                    aria-label={`Ma substitution pour : ${paire.rituel}`}
                  />
                </label>
              </div>
            );
          })}
        </div>
      )}

      {/* Forme de l'app (planche 4-A) : la suggestion se lit en entier sous le rituel, hors du champ ;
          le champ est à la personne, « Reprendre cette idée » y recopie la suggestion. */}
      {data.paires && formeApp && (
        <div className={styles.paires}>
          {data.paires.map((paire, index) => {
            const substitution = paireStates[index]?.substitution ?? '';
            return (
              <div key={paire.rituel} className={`${styles.paire} card`} {...app('rituel')}>
                <p className={styles.paireRituel}>{paire.rituel}</p>
                <p {...app('idee')}>
                  <b>Idée</b> · {paire.suggestion}
                </p>
                {substitution.trim() === '' && (
                  <button
                    type="button"
                    {...app('reprendre')}
                    onClick={() => editSubstitution(index, paire.suggestion)}
                    aria-label={`Reprendre cette idée pour : ${paire.rituel}`}
                  >
                    Reprendre cette idée
                  </button>
                )}
                {/* Zone de deux lignes, pas un champ d'une ligne (D28) : une idée reprise, plus longue
                    que la colonne, se lit en entier. Le retour à la ligne devient une espace : la
                    substitution reste une ligne dans ce qui est enregistré. */}
                <textarea
                  rows={2}
                  className={styles.paireInput}
                  {...app('champ')}
                  value={substitution}
                  placeholder="Ce que je change…"
                  onChange={(e) => editSubstitution(index, e.target.value.replace(/\r?\n/g, ' '))}
                  aria-label={`Ma substitution pour : ${paire.rituel}`}
                />
              </div>
            );
          })}
        </div>
      )}

      {custom.length > 0 && !formeApp && (
        <div className={styles.customList}>
          {custom.map((item, index) => (
            <div key={`${item}-${index}`} className={styles.customItem}>
              <span>{item}</span>
              <button
                type="button"
                className={styles.customRemove}
                onClick={() => retirerCustom(index)}
                aria-label={`Retirer « ${item} »`}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Forme de l'app (planche 4-A) : une idée ajoutée est une case de la liste, cochée, suivie de
          « (mon idée) », juste au-dessus du champ d'ajout ; la décocher la retire. */}
      {custom.length > 0 && formeApp && (
        <div className={`${styles.itemsCard} card`} {...app('idees')}>
          <div className={styles.itemsList}>
            {custom.map((item, index) => (
              <label key={`${item}-${index}`} className={styles.item}>
                <input type="checkbox" checked onChange={() => retirerCustom(index)} />
                <span>
                  {item} <span {...app('mienne')}>(mon idée)</span>
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {data.ajoutLibre && (
        <form className={styles.ajoutForm} onSubmit={ajouterLibre} {...app('ajout')}>
          <input
            type="text"
            ref={champAjoutRef}
            {...app('champ')}
            className={styles.ajoutInput}
            placeholder="Ajouter mon idée…"
            value={nouvel}
            onChange={(e) => setNouvel(e.target.value)}
            aria-label="Ajouter mon idée"
          />
          <button type="submit" className="btn btn--ghost" disabled={!nouvel.trim()}>
            <Plus size={16} aria-hidden="true" /> Ajouter
          </button>
        </form>
      )}
    </div>
  );
}
