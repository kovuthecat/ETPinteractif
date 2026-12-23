import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ECART_ACCUSE,
  ECART_SUITE,
  ECART_SUITE_COURTE,
  FICHE_ECART,
  OUVRIR_PLAN_DE_SECOURS,
  trouverFiche,
  type EcartNote,
} from '../compagnon/regles';
import { useObjectif } from '../objectif/useObjectif';
import { noterCigarette } from './entreesCarnet';
import FormulaireCigarette, { MentionConfidentialite, saisieVide, type SaisieCigarette } from './FormulaireCigarette';
import styles from './PatientCarnet.module.css';

/** Le temps pendant lequel le navigateur peut encore remettre la page où elle était (ms). */
const DELAI_DEFILEMENT = 1000;

/**
 * Ramène l'accusé dans la fenêtre s'il est dehors. Au retour, le navigateur remet la page à son
 * défilement d'avant, parfois après l'affichage : on y veille un instant, jusqu'au premier geste de la
 * personne. Rend de quoi arrêter.
 */
function garderVisible(zone: HTMLElement): () => void {
  const ramener = () => {
    const { top, bottom } = zone.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) zone.scrollIntoView({ block: 'center' });
  };
  const gestes = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
  const arreter = () => {
    window.clearTimeout(minuteur);
    window.removeEventListener('scroll', ramener);
    for (const geste of gestes) window.removeEventListener(geste, arreter);
  };
  const minuteur = window.setTimeout(arreter, DELAI_DEFILEMENT);
  window.addEventListener('scroll', ramener);
  for (const geste of gestes) window.addEventListener(geste, arreter, { passive: true });
  ramener();
  return arreter;
}

/** L'accusé, sur l'écran d'arrivée, le temps de cet écran (planche 5, A). (mot de la maquette) */
export const ACCUSE_NOTE = "C'est noté : la cigarette est dans votre carnet.";

/** Écriture refusée par l'appareil (invariant n° 1, repli) : la cigarette ne vit que pour la session. */
// à revalider (Thibault)
export const NOTE_NON_GARDEE =
  "Cette cigarette n'a pas pu être enregistrée sur cet appareil : elle reste dans votre carnet jusqu'à ce que vous fermiez l'app.";

interface SuitesEcart {
  /** « Ouvrir mon plan de secours » ; absent : pas de bouton. */
  onOuvrirPlan?: () => void;
  /** La fiche sur l'écart, après la première du jour seulement ; absent : pas de lien. */
  onOuvrirFiche?: (ficheId: string) => void;
}

/**
 * La phrase après un écart et « Ouvrir mon plan de secours » (P23/S10) : la première du jour a la phrase
 * entière (texte validé, G1 n° 4) et le lien vers la fiche ; les suivantes, la version courte.
 */
function CarteEcart({ ecart, onOuvrirPlan, onOuvrirFiche }: SuitesEcart & { ecart: Exclude<EcartNote, 'aucun'> }) {
  const fiche = trouverFiche(FICHE_ECART);
  return (
    <div className={`${styles.ecart} card`}>
      <p className={styles.ecartPhrase}>
        <strong>{ECART_ACCUSE}</strong> {ecart === 'premiere' ? ECART_SUITE : ECART_SUITE_COURTE}
      </p>
      {onOuvrirPlan !== undefined && (
        <button type="button" className={`btn btn--primary ${styles.ecartPlan}`} onClick={onOuvrirPlan}>
          {OUVRIR_PLAN_DE_SECOURS}
        </button>
      )}
      {ecart === 'premiere' && onOuvrirFiche !== undefined && fiche !== undefined && (
        <button type="button" className={`btn btn--tertiary ${styles.ecartLien}`} onClick={() => onOuvrirFiche(FICHE_ECART)}>
          Lire « {fiche.titre} »
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

interface AccuseNoteProps extends SuitesEcart {
  /** `null` : rien à dire (le conteneur reste monté, pour que l'arrivée de l'accusé soit annoncée). */
  accuse: EcartNote | null;
  /** Posé au-dessus d'un écran qui ne lui réserve pas de place : il prend lui-même les marges de l'écran. */
  horsEcran?: boolean;
}

/**
 * Ce que l'écran d'arrivée montre **en haut** après « Ajouter » (P23/S10) : la ligne « C'est noté », ou,
 * pour qui a arrêté, la phrase après un écart (qui commence elle-même par « C'est noté. »).
 */
export function AccuseNote({ accuse, horsEcran = false, onOuvrirPlan, onOuvrirFiche }: AccuseNoteProps) {
  const zoneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (accuse !== null && zoneRef.current !== null) return garderVisible(zoneRef.current);
  }, [accuse]);

  return (
    <div role="status" aria-live="polite" ref={zoneRef} className={horsEcran ? `${styles.accuseZone} ${styles.horsEcran}` : styles.accuseZone}>
      {accuse !== null &&
        (accuse === 'aucun' ? (
          <p className={styles.accuse}>{ACCUSE_NOTE}</p>
        ) : (
          <CarteEcart ecart={accuse} onOuvrirPlan={onOuvrirPlan} onOuvrirFiche={onOuvrirFiche} />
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
  /** La cigarette est gardée : l'appelant revient d'où l'on vient, avec l'accusé qui dit cet écart. */
  onNotee: (ecart: EcartNote) => void;
  /** Le plan de secours et la fiche sur l'écart : les suites de la phrase, si l'écriture a été refusée. */
  onOuvrirPlan?: () => void;
  onOuvrirFiche?: (ficheId: string) => void;
}

/**
 * Écran « Noter une cigarette » (P12/S9, R8 ; planche 5) : sous-écran de Mon parcours, ouvert
 * directement par Aujourd'hui, par l'entrée du carnet de Mon parcours et par le carnet. La saisie,
 * date et heure préremplies à maintenant ; « Ajouter » range la cigarette en tête du carnet, puis
 * l'on revient d'où l'on vient. Rien ne change à ce qui est gardé.
 *
 * Si l'appareil refuse l'écriture, on reste ici : l'écran le dit (la cigarette vaut pour la
 * session), avec la même phrase et le même bouton que sur l'écran d'arrivée.
 */
export default function NoterCigarette({ onBack, moment, onNotee, onOuvrirPlan, onOuvrirFiche }: NoterCigaretteProps) {
  const { etat: objectif } = useObjectif();
  const [saisie, setSaisie] = useState<SaisieCigarette>(() => saisieVide(moment));
  const [refusee, setRefusee] = useState<EcartNote | null>(null);
  const titreRef = useRef<HTMLHeadingElement>(null);
  const refusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    titreRef.current?.focus({ preventScroll: true });
  }, []);

  // « Ajouter » est au bas du formulaire, qui disparaît : ce qui le remplace doit être dans la fenêtre.
  useEffect(() => {
    if (refusee !== null && refusRef.current !== null) return garderVisible(refusRef.current);
  }, [refusee]);

  function ajouter(valeur: SaisieCigarette) {
    const { ecart, ok } = noterCigarette(valeur, objectif);
    if (ok) onNotee(ecart);
    else setRefusee(ecart);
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
      <div role="status" aria-live="polite" ref={refusRef} className={styles.accuseZone}>
        {refusee !== null && (
          <>
            <p className={styles.accuse}>{NOTE_NON_GARDEE}</p>
            {refusee !== 'aucun' && <CarteEcart ecart={refusee} onOuvrirPlan={onOuvrirPlan} onOuvrirFiche={onOuvrirFiche} />}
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
