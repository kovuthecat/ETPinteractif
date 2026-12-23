import { useState, type ReactNode, type SyntheticEvent } from 'react';
import { Check, ChevronLeft } from 'lucide-react';
import type { Outil } from '../../content/tabac/outils';
import { J_AI_TERMINE } from '../envie/textes';
import { EtoileFavori } from '../favoris/AffichageFavoris';
import { FERMER } from '../pensees/textes';
import ecrans from './PatientSituations.module.css';
import styles from './CadreOutil.module.css';

/**
 * Mots du cadre commun d'un outil (P11/S9 ; `docs/patient/BRIEF.md`, planche 1-A des outils,
 * choisie sans remarque : mots d'habillage repris de la maquette). Inchangés en P16/S2 : « Retour »
 * est désormais le nom du « ‹ » rond, lu par le lecteur d'écran.
 */
export const RETOUR_OUTIL = 'Retour';
export const PIED_OUTIL = "L'outil compte dans Mon parcours.";

/**
 * « J'ai terminé » ne compte qu'après un geste dans l'outil (P18/S4, planche 9 ;
 * `docs/decisions/2026-12-18-app-patient-corrections-revue.md`, « Arbitrages ») : un clic, une saisie
 * ou un changement sur un de ces éléments, dans la zone de l'outil. Le « ‹ », l'étoile, « J'ai
 * terminé », l'échelle et « Autre chose ? » sont hors de cette zone : ils ne comptent pas. La sortie
 * propre à l'outil partagé (`data-sortie-outil`, masquée dans le cadre) non plus.
 */
export const SELECTEUR_GESTE = 'button, input, textarea, select, [role="button"], canvas';

/**
 * Les outils sans geste possible, ou qui ont leur propre fin : « J'ai terminé » y compte comme avant.
 * Mes raisons et les substituts se lisent ; Regarder se termine de lui-même. Liste fermée, testée : un
 * outil sans élément interactif oublié ici ne compterait plus jamais. « Mes pensées-pièges » (P19/S2)
 * n'y est pas, à dessein : hors envie on y écrit (un geste compte) ; pendant une envie, sa lecture
 * « Mes réponses » signale sa fin à l'ouverture (`finAtteinte`, `signaleSaFin`).
 */
export const EXEMPTES_GESTE: readonly string[] = ['outil-mes-raisons', 'outil-substituts', 'outil-regarder'];

/** La cible d'un événement vaut-elle un geste ? Pure : le cadre l'appelle sur chaque événement délégué. */
export function estUnGeste(cible: EventTarget | null): boolean {
  const el = cible as { closest?: (selecteur: string) => unknown } | null;
  if (!el || typeof el.closest !== 'function') return false;
  return el.closest(SELECTEUR_GESTE) !== null && el.closest('[data-sortie-outil]') === null;
}

interface CadreOutilProps {
  outil: Outil;
  favori: boolean;
  onBasculerFavori: () => void;
  /** Le « ‹ » : sort sans compter (ou ramène d'un jeu, d'une animation, à l'écran de choix). */
  onRetour: () => void;
  /**
   * « J'ai terminé » après un geste dans l'outil, sur un outil exempté (`EXEMPTES_GESTE`) ou quand
   * l'exercice a signalé sa fin : sort en comptant.
   */
  onTerminer: () => void;
  /** « J'ai terminé » sans geste (P18/S4), ou « Fermer » en fin d'exercice (P23/S5) : ferme sans compter. */
  onFermer: () => void;
  /** L'exercice a signalé sa fin : « J'ai terminé » passe de la pastille au bouton plein. */
  finAtteinte: boolean;
  /** La zone d'annonce des favoris (et l'avertissement « pas gardé »), tenue par l'écran. */
  zoneFavoris: ReactNode;
  /** Emplacement sous la barre, au-dessus de l'outil (vide en P16/S2). */
  enTete?: ReactNode;
  /** Emplacement sous l'outil, avant « J'ai terminé » (vide en P16/S2). */
  pied?: ReactNode;
  children: ReactNode;
}

/**
 * Le cadre commun d'un outil ouvert dans l'app (P16/S2 ; maquette `design/maquettes/patient-canevas.html`,
 * planche 6, « Proposition retenue ») : l'outil prend toute la hauteur de l'écran (`100dvh`), sans
 * barre d'onglets. En haut, une barre qui ne défile pas : le « ‹ » rond (sort sans compter), le
 * titre de l'outil et son étoile. En bas, « J'ai terminé » (sort en comptant après un geste, P18/S4) : une pastille discrète
 * tant que l'exercice n'a pas signalé sa fin, le bouton plein et ce qu'il fait ensuite, puis « Fermer »,
 * en lien discret, pour sortir sans compter (P23/S5).
 *
 * Un seul mot par effet : les sorties propres aux outils partagés (`data-sortie-outil`) sont
 * masquées dans le cadre (les outils partagés n'ont reçu que cet attribut : la consultation n'en voit
 * rien). La classe de portée (`.portee`) porte l'habillage des outils partagés dans l'app.
 */
export default function CadreOutil({
  outil,
  favori,
  onBasculerFavori,
  onRetour,
  onTerminer,
  onFermer,
  finAtteinte,
  zoneFavoris,
  enTete,
  pied,
  children,
}: CadreOutilProps) {
  // Un geste a-t-il eu lieu dans l'outil ouvert ? (délégation d'événements : un seul écouteur sur la
  // zone de l'outil reçoit ceux de tous ses éléments ; aucun outil n'est modifié pour cela.) Un autre
  // outil ouvert dans le même cadre (« Autre chose ? ») repart sans geste. État d'écran, jamais écrit.
  const [geste, setGeste] = useState(false);
  const [outilVu, setOutilVu] = useState(outil.id);
  const memeOutil = outilVu === outil.id;
  if (!memeOutil) {
    setOutilVu(outil.id);
    setGeste(false);
  }
  const noterGeste = (event: SyntheticEvent) => {
    if (estUnGeste(event.target)) setGeste(true);
  };
  const compte = (geste && memeOutil) || EXEMPTES_GESTE.includes(outil.id) || finAtteinte;
  const terminer = compte ? onTerminer : onFermer;
  return (
    <div className={`${ecrans.screen} ${ecrans.portee} ${styles.cadreOutil}${finAtteinte ? ` ${styles.cadreFin}` : ''}`}>
      <div className={styles.barreOutil}>
        <button type="button" className={styles.retourOutil} onClick={onRetour} aria-label={RETOUR_OUTIL}>
          <ChevronLeft size={24} aria-hidden="true" />
        </button>
        <h1 className={styles.titreOutil}>{outil.titre}</h1>
        {/* Favori (P12/S10, planche 7-C) : à 360 px, un titre long se termine par « … », jamais l'étoile. */}
        <EtoileFavori titre={outil.titre} favori={favori} onBasculer={onBasculerFavori} />
      </div>
      {zoneFavoris}
      {enTete}
      {/* En capture : le geste est noté avant qu'un outil n'arrête la propagation. */}
      <div
        className={styles.corpsOutil}
        onClickCapture={noterGeste}
        onInputCapture={noterGeste}
        onChangeCapture={noterGeste}
      >
        {children}
      </div>
      {pied}
      <div className={`${styles.piedOutil}${finAtteinte ? ` ${styles.piedPlein}` : ''}`}>
        {finAtteinte ? (
          <>
            <button type="button" className={`btn btn--primary ${styles.termine}`} onClick={terminer}>
              <Check size={18} aria-hidden="true" />
              {J_AI_TERMINE}
            </button>
            <p className={styles.piedTexte}>{PIED_OUTIL}</p>
            {/* Sortir sans compter, à la fin seulement (P23/S5) : avant elle, « J'ai terminé » sans geste le fait. */}
            <button type="button" className={styles.fermerOutil} onClick={onFermer}>
              {FERMER}
            </button>
          </>
        ) : (
          <button type="button" className={`btn btn--ghost ${styles.pastille}`} onClick={terminer}>
            <Check size={18} aria-hidden="true" />
            {J_AI_TERMINE}
          </button>
        )}
      </div>
    </div>
  );
}
