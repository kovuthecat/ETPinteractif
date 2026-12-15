import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import type { IdCompagnon } from '../monCompagnon/catalogue';
import ChoixDetail from '../monCompagnon/ChoixDetail';
import { choisirDetail, marquerEpuisementDit, type EtatCompagnon } from '../monCompagnon/etat';
import { annonceCompagnon, detailsProposes } from '../monCompagnon/regles';
import { PLUS_DE_DETAIL, PLUS_TARD_DETAIL, detailChoisi } from '../monCompagnon/textes';
import { useCompagnon } from '../monCompagnon/useCompagnon';
import { marquerNiveauAnnonce, marquerVictoiresAnnoncees, type EtatProgression } from './gestes';
import { useProgression } from './useProgression';
import {
  aAnnoncer,
  MES_VICTOIRES,
  NOUVEAU_NIVEAU,
  NOUVELLE_VICTOIRE,
  OK,
  phraseNiveau,
  type ContexteVictoires,
  type Victoire,
} from './victoires';
import styles from './progression.module.css';

/** Ce que l'annonce a à dire, une chose à la fois : un nouveau niveau, sinon une victoire. */
export type AnnonceDue = { niveau: number } | { victoire: Victoire };

/**
 * L'annonce due (prédicat pur, P16/S1 — seule source de la condition, lue aussi par la carte du
 * moment d'Aujourd'hui) : un nouveau niveau, si les points sont affichés ; sinon la première
 * victoire obtenue et non annoncée ; sinon `null`, et l'annonce ne rend rien.
 */
export function annonceDue(etat: EtatProgression, contexte: ContexteVictoires): AnnonceDue | null {
  const { victoires, niveau } = aAnnoncer(etat, contexte);
  if (etat.afficherPoints && niveau !== null) return { niveau };
  const victoire = victoires[0];
  return victoire === undefined ? null : { victoire };
}

interface AnnonceProps {
  /** « Mes victoires » : ouvre l'écran des victoires (sous-écran de Mon parcours) ; absent : pas de lien. */
  onOuvrirVictoires?: () => void;
}

/** Ce que l'annonce a figé après le choix d'un détail : le niveau annoncé et le détail choisi. */
interface Fige {
  niveau: number;
  numero: number;
}

/**
 * Le geste « toucher une option » de l'annonce (P10/S4) : `choisirDetail` (clé du compagnon) **et**
 * `marquerNiveauAnnonce` (clé de progression), dans le même geste — quitter sans « OK » ne fait
 * revenir ni l'annonce ni un second choix pour ce niveau. Rend `true` si le détail est choisi ;
 * détail refusé (non proposé) → rien n'est écrit.
 */
export function choisirDetailDansAnnonce(
  modifierCompagnon: (t: (e: EtatCompagnon) => EtatCompagnon) => unknown,
  modifierProgression: (t: (e: EtatProgression) => EtatProgression) => unknown,
  id: IdCompagnon,
  numero: number,
  niveau: number,
): boolean {
  let fait = false;
  modifierCompagnon((e) => {
    const suivant = choisirDetail(e, id, numero, niveau);
    fait = suivant !== e;
    return suivant;
  });
  if (fait) modifierProgression((e) => marquerNiveauAnnonce(e, niveau));
  return fait;
}

/** « OK » sous la phrase d'épuisement (planche 9) : le message est dit pour ce compagnon, le niveau annoncé. */
export function fermerEpuisement(
  modifierCompagnon: (t: (e: EtatCompagnon) => EtatCompagnon) => unknown,
  modifierProgression: (t: (e: EtatProgression) => EtatProgression) => unknown,
  id: IdCompagnon,
  niveau: number,
): void {
  modifierCompagnon((e) => marquerEpuisementDit(e, id));
  modifierProgression((e) => marquerNiveauAnnonce(e, niveau));
}

/**
 * L'annonce, une fois, sur Aujourd'hui (`L3-tenir-ajouts.md` §L, §M ; maquette
 * `L3-tenir-ajouts.html`, planche 4, variante A) : un nouveau niveau (« Niveau 3 » et « Gagné par
 * vos gestes : 9 envies traversées, 6 outils essayés, 3 défis. »), sinon une nouvelle victoire,
 * une à la fois. « OK » la ferme (le lien « Mes victoires » aussi, puisqu'il mène à ce qu'elle annonce) : elle est alors marquée annoncée (`gestes.ts`) et ne revient
 * jamais, même après un rechargement. Une annonce non fermée revient à la visite suivante.
 * Points et niveaux masqués → aucune annonce de niveau (les victoires, elles, s'annoncent).
 * Ne rend rien quand il n'y a rien à annoncer.
 *
 * Le compagnon (P10/S4, `compagnon.html` planches 7 et 9), selon `annonceCompagnon` :
 *  - `'choixDetail'` : « Choisissez un détail » et les options, « Plus tard » à la place de « OK ».
 *    Toucher une option choisit le détail et marque le niveau annoncé ; la carte se fige alors sur
 *    « Détail choisi : … » jusqu'à « OK » ou au démontage (sinon, recalculée depuis le stockage,
 *    elle disparaîtrait pendant qu'on la lit). Un seul détail par annonce, même si plusieurs sont dus.
 *  - `'epuisement'` : la phrase de la planche 9 ; « OK » marque le niveau **et** le message dit.
 *  - `'aucun'`, ou pas de compagnon : l'annonce d'avant P10, inchangée.
 */
export default function Annonce({ onOuvrirVictoires }: AnnonceProps) {
  const { etat, contexte, modifier } = useProgression();
  const { etat: compagnon, modifier: modifierCompagnon } = useCompagnon();
  const [fige, setFige] = useState<Fige | null>(null);
  const due = annonceDue(etat, contexte);
  const niveauAnnonce = due !== null && 'niveau' in due ? due.niveau : null;
  const victoire = due !== null && 'victoire' in due ? due.victoire : undefined;

  if (fige !== null) {
    return (
      <AnnonceNiveau
        niveau={fige.niveau}
        phrase={phraseNiveau(etat)}
        compagnon={{ issue: 'choisi', numero: fige.numero }}
        onOuvrirVictoires={onOuvrirVictoires}
        onFermer={() => {
          modifier((e) => marquerNiveauAnnonce(e, fige.niveau));
          setFige(null);
        }}
      />
    );
  }

  if (niveauAnnonce !== null) {
    const id = compagnon.choisi;
    const issue = id === null ? 'aucun' : annonceCompagnon(compagnon, niveauAnnonce);
    const marquer = () => {
      modifier((e) => marquerNiveauAnnonce(e, niveauAnnonce));
    };
    let partie: PartieCompagnon = { issue: 'aucun' };
    let onFermer: () => void = marquer;
    if (id !== null && issue === 'choixDetail') {
      const choisis = compagnon.details[id] ?? [];
      partie = {
        issue,
        id,
        choisis,
        proposes: detailsProposes(niveauAnnonce, choisis),
        onChoisir: (numero) => {
          if (choisirDetailDansAnnonce(modifierCompagnon, modifier, id, numero, niveauAnnonce)) {
            setFige({ niveau: niveauAnnonce, numero });
          }
        },
      };
    } else if (id !== null && issue === 'epuisement') {
      partie = { issue };
      onFermer = () => fermerEpuisement(modifierCompagnon, modifier, id, niveauAnnonce);
    }
    return (
      <AnnonceNiveau
        niveau={niveauAnnonce}
        phrase={phraseNiveau(etat)}
        compagnon={partie}
        onOuvrirVictoires={onOuvrirVictoires}
        onFermer={onFermer}
      />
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

/** Ce que la carte d'un nouveau niveau dit du compagnon. */
export type PartieCompagnon =
  | { issue: 'aucun' }
  | { issue: 'epuisement' }
  | {
      issue: 'choixDetail';
      id: IdCompagnon;
      choisis: readonly number[];
      proposes: readonly number[];
      onChoisir: (numero: number) => void;
    }
  /** Le détail vient d'être choisi : la carte figée le dit. */
  | { issue: 'choisi'; numero: number };

interface AnnonceNiveauProps {
  niveau: number;
  /** « Gagné par vos gestes : … » (`phraseNiveau`). */
  phrase: string;
  compagnon: PartieCompagnon;
  onOuvrirVictoires?: () => void;
  /** « OK », « Plus tard » ou « Mes victoires » : l'appelant marque ce qu'il faut. */
  onFermer: () => void;
}

/**
 * La carte « Nouveau niveau », sans état : « Niveau N », la phrase des gestes, puis ce que dit le
 * compagnon (planche 7 : options et « Plus tard » ; ligne « Détail choisi », qui remplace la phrase
 * des gestes, et « OK » ; planche 9 : la phrase d'épuisement et « OK »).
 */
export function AnnonceNiveau({ niveau, phrase, compagnon, onOuvrirVictoires, onFermer }: AnnonceNiveauProps) {
  return (
    <section className={`card ${styles.annonce}`} aria-label={NOUVEAU_NIVEAU}>
      <span className={styles.annonceEntete}>{NOUVEAU_NIVEAU}</span>
      <span className={styles.annonceGros}>Niveau {niveau}</span>
      <p className={styles.phrase}>{compagnon.issue === 'choisi' ? detailChoisi(compagnon.numero) : phrase}</p>
      {compagnon.issue === 'choixDetail' && (
        <div className={styles.annonceDetail}>
          <ChoixDetail
            id={compagnon.id}
            choisis={compagnon.choisis}
            proposes={compagnon.proposes}
            onChoisir={compagnon.onChoisir}
          />
        </div>
      )}
      {compagnon.issue === 'epuisement' && <p className={`${styles.phrase} ${styles.annonceFort}`}>{PLUS_DE_DETAIL}</p>}
      <Actions
        onOuvrirVictoires={onOuvrirVictoires}
        onFermer={onFermer}
        libelleFermer={compagnon.issue === 'choixDetail' ? PLUS_TARD_DETAIL : OK}
      />
    </section>
  );
}

function Actions({
  onOuvrirVictoires,
  onFermer,
  libelleFermer = OK,
}: {
  onOuvrirVictoires?: () => void;
  onFermer: () => void;
  libelleFermer?: string;
}) {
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
        {libelleFermer}
      </button>
    </div>
  );
}
