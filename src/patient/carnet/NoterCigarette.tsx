import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ECART_ACCUSE, ECART_SUITE, FICHE_ECART, trouverFiche } from '../compagnon/regles';
import { useObjectif } from '../objectif/useObjectif';
import { noterCigarette } from './entreesCarnet';
import FormulaireCigarette, { MentionConfidentialite, saisieVide, type SaisieCigarette } from './FormulaireCigarette';
import styles from './PatientCarnet.module.css';

/** L'accusé, sur l'écran d'arrivée, le temps de cet écran (planche 5, A). (mot de la maquette) */
export const ACCUSE_NOTE = "C'est noté : la cigarette est dans votre carnet.";

/** Écriture refusée par l'appareil (invariant n° 1, repli) : la cigarette ne vit que pour la session. */
// à revalider (Thibault)
export const NOTE_NON_GARDEE =
  "Cette cigarette n'a pas pu être enregistrée sur cet appareil : elle reste dans votre carnet jusqu'à ce que vous fermiez l'app.";

/** La phrase après un écart (texte validé, G1 n° 4) et son lien vers la fiche sur l'écart. */
function CarteEcart({ onOuvrirFiche }: { onOuvrirFiche?: (ficheId: string) => void }) {
  const fiche = trouverFiche(FICHE_ECART);
  return (
    <div className={`${styles.ecart} card`}>
      <p className={styles.ecartPhrase}>
        <strong>{ECART_ACCUSE}</strong> {ECART_SUITE}
      </p>
      {onOuvrirFiche !== undefined && fiche !== undefined && (
        <button type="button" className={`btn btn--tertiary ${styles.ecartLien}`} onClick={() => onOuvrirFiche(FICHE_ECART)}>
          Lire « {fiche.titre} »
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

interface AccuseNoteProps {
  /** `null` : rien à dire (le conteneur reste monté, pour que l'arrivée de l'accusé soit annoncée). */
  accuse: { ecart: boolean } | null;
  onOuvrirFiche?: (ficheId: string) => void;
}

/**
 * Ce que l'écran d'arrivée montre après « Ajouter » (Aujourd'hui, Mon parcours ou le carnet) : la
 * ligne « C'est noté », ou, pour qui a arrêté et quand elle est due, la phrase après un écart (qui
 * commence elle-même par « C'est noté. ») avec le lien vers la fiche.
 */
export function AccuseNote({ accuse, onOuvrirFiche }: AccuseNoteProps) {
  return (
    <div role="status" aria-live="polite" className={styles.accuseZone}>
      {accuse !== null &&
        (accuse.ecart ? (
          <CarteEcart onOuvrirFiche={onOuvrirFiche} />
        ) : (
          <p className={styles.accuse}>{ACCUSE_NOTE}</p>
        ))}
    </div>
  );
}

interface NoterCigaretteProps {
  /** « ‹ Retour » et « Annuler » : revient d'où l'on vient, sans rien noter. */
  onBack: () => void;
  /**
   * Le moment déjà touché à l'ouverture (identifiant de phrase, P18/S5) : celui dit pendant l'envie qui
   * vient de finir. Absent ou inconnu : aucune pastille touchée.
   */
  moment?: string;
  /** La cigarette est gardée : l'appelant revient d'où l'on vient, avec l'accusé (`ecart` : la phrase est due). */
  onNotee: (ecart: boolean) => void;
  /** Ouvre une fiche de Comprendre : le lien de la phrase après un écart, si l'écriture a été refusée. */
  onOuvrirFiche?: (ficheId: string) => void;
}

/**
 * Écran « Noter une cigarette » (P12/S9, R8 ; planche 5) : sous-écran de Mon parcours, ouvert
 * directement par Aujourd'hui, par l'entrée du carnet de Mon parcours et par le carnet. La saisie,
 * date et heure préremplies à maintenant ; « Ajouter » range la cigarette en tête du carnet, puis
 * l'on revient d'où l'on vient. Rien ne change à ce qui est gardé.
 *
 * Si l'appareil refuse l'écriture, on reste ici : l'écran le dit (la cigarette vaut pour la
 * session), avec la phrase après un écart quand elle est due.
 */
export default function NoterCigarette({ onBack, moment, onNotee, onOuvrirFiche }: NoterCigaretteProps) {
  const { etat: objectif } = useObjectif();
  const [saisie, setSaisie] = useState<SaisieCigarette>(() => saisieVide(moment));
  const [refusee, setRefusee] = useState<{ ecart: boolean } | null>(null);
  const titreRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    titreRef.current?.focus({ preventScroll: true });
  }, []);

  function ajouter(valeur: SaisieCigarette) {
    const { ecart, ok } = noterCigarette(valeur, objectif);
    if (ok) onNotee(ecart);
    else setRefusee({ ecart });
  }

  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titre} ref={titreRef} tabIndex={-1}>
        Noter une cigarette
      </h1>
      <div role="status" aria-live="polite" className={styles.accuseZone}>
        {refusee !== null && (
          <>
            <p className={styles.accuse}>{NOTE_NON_GARDEE}</p>
            {refusee.ecart && <CarteEcart onOuvrirFiche={onOuvrirFiche} />}
          </>
        )}
      </div>
      {refusee === null && (
        <FormulaireCigarette mode="ajout" valeur={saisie} onChange={setSaisie} onValider={ajouter} onAnnuler={onBack} />
      )}
      <MentionConfidentialite />
    </div>
  );
}
