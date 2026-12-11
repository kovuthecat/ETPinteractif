import { useState } from 'react';
import { REMARQUE_TITRE } from '../envie/textes';
import { ECRITURE_IMPOSSIBLE } from '../objectif/textes';
import { effacerPhrase, modifierPhrase, type Phrase } from './gestes';
import { useProgression } from './useProgression';
import styles from './progression.module.css';

/** Date d'une phrase, à la française (« 11 décembre 2026 ») ; date illisible → rien. */
function dateFr(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** La plus récente en tête (date d'écriture), à date égale la dernière écrite. */
export function plusRecentesEnTete(phrases: readonly Phrase[]): Phrase[] {
  return phrases
    .map((p, rang) => ({ p, rang }))
    .sort((a, b) => (a.p.date === b.p.date ? b.rang - a.rang : a.p.date < b.p.date ? 1 : -1))
    .map(({ p }) => p);
}

/**
 * « Ce que j'ai remarqué » dans Mon parcours (`L3-tenir-ajouts.md` §K point 2) : les phrases
 * gardées en fin d'envie, la plus récente en tête, avec leur date ; chacune se modifie ou
 * s'efface. Effacer retire le texte, pas le point gagné (`gestes.ts`). Aucune règle ne lit ces
 * phrases. Rien ne s'affiche tant qu'il n'y en a aucune.
 */
export default function MesRemarques() {
  const { etat, ecritureImpossible, modifier } = useProgression();
  /** Phrase en cours de modification, et son texte ; ou en attente de confirmation d'effacement. */
  const [edition, setEdition] = useState<{ id: string; texte: string } | null>(null);
  const [aEffacer, setAEffacer] = useState<string | null>(null);
  const [aEcrit, setAEcrit] = useState(false);

  if (etat.phrases.length === 0) return null;

  function garder() {
    if (edition === null || edition.texte.trim() === '') return;
    const { id, texte } = edition;
    modifier((e) => modifierPhrase(e, id, texte));
    setEdition(null);
    setAEcrit(true);
  }

  function effacer(id: string) {
    modifier((e) => effacerPhrase(e, id));
    setAEffacer(null);
    setAEcrit(true);
  }

  return (
    <section className={`${styles.carte} card`} aria-labelledby="mes-remarques">
      <h2 id="mes-remarques" className={styles.eyebrow}>
        {REMARQUE_TITRE}
      </h2>
      <ul className={styles.remarques}>
        {plusRecentesEnTete(etat.phrases).map((p) => (
          <li key={p.id} className={styles.remarque}>
            <span className={styles.remarqueDate}>{dateFr(p.date)}</span>
            {edition?.id === p.id ? (
              <>
                <textarea
                  className={`${styles.champ} texte-saisi`}
                  rows={3}
                  maxLength={300}
                  value={edition.texte}
                  aria-label={REMARQUE_TITRE}
                  onChange={(e) => setEdition({ id: p.id, texte: e.target.value })}
                />
                <div className={styles.actions}>
                  {/* à revalider (Thibault) : boutons de modification d'une phrase */}
                  <button type="button" className="btn btn--primary" disabled={edition.texte.trim() === ''} onClick={garder}>
                    Garder
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={() => setEdition(null)}>
                    Annuler
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className={`${styles.phrase} texte-saisi`}>{p.texte}</p>
                {aEffacer === p.id ? (
                  <div className={styles.actions}>
                    {/* à revalider (Thibault) : confirmation de l'effacement d'une phrase */}
                    <span className={styles.petit}>Effacer cette phrase ?</span>
                    <button type="button" className="btn btn--ghost" onClick={() => effacer(p.id)}>
                      Effacer
                    </button>
                    <button type="button" className="btn btn--ghost" onClick={() => setAEffacer(null)}>
                      Annuler
                    </button>
                  </div>
                ) : (
                  <div className={styles.actions}>
                    <button
                      type="button"
                      className="btn btn--tertiary"
                      onClick={() => {
                        setAEffacer(null);
                        setEdition({ id: p.id, texte: p.texte });
                      }}
                    >
                      Modifier
                    </button>
                    <button
                      type="button"
                      className="btn btn--tertiary"
                      onClick={() => {
                        setEdition(null);
                        setAEffacer(p.id);
                      }}
                    >
                      Effacer
                    </button>
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
      {aEcrit && ecritureImpossible && (
        <p className={styles.ecritureImpossible} role="status">
          {ECRITURE_IMPOSSIBLE}
        </p>
      )}
    </section>
  );
}
