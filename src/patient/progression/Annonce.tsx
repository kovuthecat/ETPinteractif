import { ChevronRight } from 'lucide-react';
import { marquerNiveauAnnonce, marquerVictoiresAnnoncees } from './gestes';
import { useProgression } from './useProgression';
import { aAnnoncer, MES_VICTOIRES, NOUVEAU_NIVEAU, NOUVELLE_VICTOIRE, OK, phraseNiveau } from './victoires';
import styles from './progression.module.css';

interface AnnonceProps {
  /** « Mes victoires » : ouvre l'écran des victoires (sous-écran de Mon parcours) ; absent : pas de lien. */
  onOuvrirVictoires?: () => void;
}

/**
 * L'annonce, une fois, sur Aujourd'hui (`L3-tenir-ajouts.md` §L, §M ; maquette
 * `L3-tenir-ajouts.html`, planche 4, variante A) : un nouveau niveau (« Niveau 3 » et « Gagné par
 * vos gestes : 9 envies traversées, 6 outils essayés, 3 défis. »), sinon une nouvelle victoire,
 * une à la fois. « OK » la ferme (le lien « Mes victoires » aussi, puisqu'il mène à ce qu'elle annonce) : elle est alors marquée annoncée (`gestes.ts`) et ne revient
 * jamais, même après un rechargement. Une annonce non fermée revient à la visite suivante.
 * Points et niveaux masqués → aucune annonce de niveau (les victoires, elles, s'annoncent).
 * Ne rend rien quand il n'y a rien à annoncer.
 */
export default function Annonce({ onOuvrirVictoires }: AnnonceProps) {
  const { etat, contexte, modifier } = useProgression();
  const { victoires, niveau } = aAnnoncer(etat, contexte);
  const niveauAnnonce = etat.afficherPoints ? niveau : null;
  const victoire = niveauAnnonce === null ? victoires[0] : undefined;

  if (niveauAnnonce !== null) {
    return (
      <section className={`card ${styles.annonce}`} aria-label={NOUVEAU_NIVEAU}>
        <span className={styles.annonceEntete}>{NOUVEAU_NIVEAU}</span>
        <span className={styles.annonceGros}>Niveau {niveauAnnonce}</span>
        <p className={styles.phrase}>{phraseNiveau(etat)}</p>
        <Actions
          onOuvrirVictoires={onOuvrirVictoires}
          onFermer={() => modifier((e) => marquerNiveauAnnonce(e, niveauAnnonce))}
        />
      </section>
    );
  }

  if (victoire === undefined) return null;
  return (
    <section className={`card ${styles.annonce}`} aria-label={NOUVELLE_VICTOIRE}>
      <span className={styles.annonceEntete}>{NOUVELLE_VICTOIRE}</span>
      <span className={styles.annonceGros}>{victoire.libelle}</span>
      <Actions
        onOuvrirVictoires={onOuvrirVictoires}
        onFermer={() => modifier((e) => marquerVictoiresAnnoncees(e, [victoire.id]))}
      />
    </section>
  );
}

function Actions({ onOuvrirVictoires, onFermer }: { onOuvrirVictoires?: () => void; onFermer: () => void }) {
  return (
    <div className={styles.annonceActions}>
      {/* Suivre le lien, c'est avoir vu l'annonce : elle ne revient pas non plus. */}
      {onOuvrirVictoires !== undefined ? (
        <button
          type="button"
          className={`btn btn--tertiary ${styles.lien}`}
          onClick={() => {
            onFermer();
            onOuvrirVictoires();
          }}
        >
          {MES_VICTOIRES}
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      ) : (
        <span />
      )}
      <button type="button" className="btn btn--ghost" onClick={onFermer}>
        {OK}
      </button>
    </div>
  );
}
