import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CibleLien, Dossier, EcranDossier } from '../../content/tabac/dossiers';
import { SECTIONS_PROTOCOLE } from '../../content/tabac/modulation';
import { TITRE_FRISE } from '../objectif/textes';
import { useObjectif } from '../objectif/useObjectif';
import FinDossier from './FinDossier';
import { Illustration } from './illustrations';
import {
  avancer,
  ecranCourant,
  estDernierEcran,
  lienMontre,
  peutRevenir,
  positionEcran,
  type ActionLecture,
  type EtatLecture,
  type ObjectifLecture,
} from './lecture';
import QuizDossier, { PropositionQuiz } from './QuizDossier';
import { noterQuizFait } from './quizFaits';
import { PRECEDENT, RETOUR_COMPRENDRE, SUIVANT, TERMINER, compteurEcran } from './textes';
import { useDossiersLus } from './useDossiersLus';
import styles from './dossiers.module.css';

/**
 * Libellé du lien de sécurité : l'accroche déjà en place de la section « Les limites » du protocole
 * de L2 — aucune phrase nouvelle (`L4-apprendre.md` §A, « Le lien de sécurité »).
 */
// à revalider (Thibault) : choix du libellé fait en S5 (L4-apprendre.md, En attente n° 6)
const LIBELLE_SECURITE = SECTIONS_PROTOCOLE.find((s) => s.id === 'limites')?.accroche ?? '';

/** Bouclier marqué « ! » (planche 1 de la maquette) : décoratif, le libellé est écrit à côté. */
function Bouclier() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 2 L17 5 V10 C17 14 14 17 10 18 C6 17 3 14 3 10 V5 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 7 V11 M10 13.5 V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function LienEcran({ cible, onOuvrir }: { cible: CibleLien; onOuvrir: (cible: CibleLien) => void }) {
  if (cible === 'securite') {
    return (
      <button type="button" className={styles.lienSecurite} onClick={() => onOuvrir(cible)}>
        <Bouclier />
        <span>{LIBELLE_SECURITE}</span>
      </button>
    );
  }
  return (
    <button type="button" className={styles.lienFrise} onClick={() => onOuvrir(cible)}>
      <span>{TITRE_FRISE}</span>
      <ChevronRight size={20} aria-hidden="true" />
    </button>
  );
}

interface EcranLectureProps {
  ecran: EcranDossier;
  position: { numero: number; sur: number };
  lien: CibleLien | null;
  premier: boolean;
  dernier: boolean;
  onQuitter: () => void;
  onPrecedent: () => void;
  onSuivant: () => void;
  onOuvrirLien: (cible: CibleLien) => void;
}

/** Un écran du dossier (« Forme arrêtée » §1, planche 1 A) : de haut en bas, tout vient des données. */
function EcranLecture({ ecran, position, lien, premier, dernier, onQuitter, onPrecedent, onSuivant, onOuvrirLien }: EcranLectureProps) {
  const titreRef = useRef<HTMLHeadingElement>(null);
  // Focus sur le titre de l'écran à chaque changement d'écran : le lecteur d'écran l'annonce.
  useEffect(() => titreRef.current?.focus({ preventScroll: true }), [ecran.id]);

  return (
    <div className={`${styles.ecran} ${styles.ecranLecture}`}>
      <div className={styles.tete}>
        <button type="button" className={styles.retour} onClick={onQuitter} aria-label="Retour à Comprendre">
          <ChevronLeft size={18} aria-hidden="true" />
          {RETOUR_COMPRENDRE}
        </button>
        <span className={styles.compte}>{compteurEcran(position.numero, position.sur)}</span>
      </div>
      <div className={styles.progres} aria-hidden="true">
        <span style={{ width: `${(position.numero / position.sur) * 100}%` }} />
      </div>
      <Illustration id={ecran.illustration} />
      <h1 className={styles.titreEcran} ref={titreRef} tabIndex={-1}>
        {ecran.titre}
      </h1>
      <div className={styles.texte}>
        {ecran.texte.map((phrase, i) => (
          <p key={i}>{phrase}</p>
        ))}
      </div>
      {lien !== null && <LienEcran cible={lien} onOuvrir={onOuvrirLien} />}
      <nav className={styles.navBas} aria-label="Écrans du dossier">
        <div className={styles.navBasInterieur}>
          {premier ? (
            <span />
          ) : (
            <button type="button" className="btn btn--ghost" onClick={onPrecedent}>
              {PRECEDENT}
            </button>
          )}
          <button type="button" className="btn btn--primary" onClick={onSuivant}>
            {dernier ? TERMINER : SUIVANT}
          </button>
        </div>
      </nav>
    </div>
  );
}

interface LecteurDossierProps {
  dossier: Dossier;
  /** Position de lecture, portée par la navigation (une entrée d'historique par pas). */
  etat: EtatLecture;
  /** Un pas en avant : la navigation EMPILE la nouvelle position. */
  onAller: (etat: EtatLecture) => void;
  /** « Précédent » et « ‹ <titre> » du quiz : recule d'une entrée d'historique. */
  onPrecedent: () => void;
  /** « ‹ Comprendre » et « Retour aux dossiers » : sortir du dossier, vers Comprendre. */
  onQuitter: () => void;
  /** Lien d'un écran : la section « Les limites » (`securite`) ou Mon parcours (`frise`). */
  onOuvrirLien: (cible: CibleLien) => void;
  /** Un autre dossier, depuis la fin. */
  onOuvrirDossier: (id: string) => void;
  /** Pour les tests de rendu : l'objectif déclaré ; par défaut, celui de la personne. */
  objectif?: ObjectifLecture;
}

/**
 * Le lecteur d'un dossier, quel qu'il soit : il ne connaît que les types (`Dossier`), jamais un
 * titre ni un nombre d'écrans. Déroulé (`lecture.ts`) : les écrans montrés pour l'objectif déclaré →
 * proposition du quiz → questions → fin. Plein écran jusqu'à la fin (la barre des espaces est
 * retirée par `PatientApp`).
 *
 * « Lu » s'écrit à l'affichage du dernier écran, quiz fait ou non (« Forme arrêtée » §5) ; rien
 * d'autre n'est gardé — ni écran en cours, ni réponse. Le quiz mené jusqu'à « Terminer » n'est
 * retenu qu'en mémoire, le temps de la séance (`quizFaits.ts`).
 */
export default function LecteurDossier({
  dossier,
  etat,
  onAller,
  onPrecedent,
  onQuitter,
  onOuvrirLien,
  onOuvrirDossier,
  objectif: objectifImpose,
}: LecteurDossierProps) {
  const { etat: etatObjectif } = useObjectif();
  const objectif: ObjectifLecture = objectifImpose !== undefined ? objectifImpose : etatObjectif.objectif;
  const { marquer } = useDossiersLus();

  // Un écran demandé qui n'est plus montré (l'objectif a changé, aucun écran pour lui) : la suite.
  const affiche = etat.phase === 'ecran' && ecranCourant(dossier, objectif, etat) === null ? avancer(dossier, objectif, etat, 'suivant') : etat;
  const dernierEcran = estDernierEcran(dossier, objectif, affiche);

  useEffect(() => {
    if (dernierEcran) marquer(dossier.id);
  }, [dernierEcran, dossier.id, marquer]);

  const pas = (action: ActionLecture) => onAller(avancer(dossier, objectif, affiche, action));

  if (affiche.phase === 'proposition') {
    return (
      <PropositionQuiz
        titre={dossier.titre}
        nombreQuestions={dossier.quiz.length}
        onRetour={onPrecedent}
        onCommencer={() => pas('commencer')}
        onPlusTard={() => pas('plus-tard')}
      />
    );
  }
  if (affiche.phase === 'quiz') {
    const terminer = () => {
      noterQuizFait(dossier.id);
      pas('quiz-termine');
    };
    return <QuizDossier titre={dossier.titre} quiz={dossier.quiz} onRetour={onPrecedent} onTermine={terminer} />;
  }
  if (affiche.phase === 'fin') {
    return <FinDossier dossier={dossier} onRetour={onQuitter} onRefaire={() => pas('refaire')} onOuvrirDossier={onOuvrirDossier} />;
  }

  const ecran = ecranCourant(dossier, objectif, affiche);
  const position = positionEcran(dossier, objectif, affiche);
  if (ecran === null || position === null) return null;
  return (
    <EcranLecture
      ecran={ecran}
      position={position}
      lien={lienMontre(ecran, objectif)}
      premier={!peutRevenir(dossier, objectif, affiche)}
      dernier={dernierEcran}
      onQuitter={onQuitter}
      onPrecedent={onPrecedent}
      onSuivant={() => pas('suivant')}
      onOuvrirLien={onOuvrirLien}
    />
  );
}
