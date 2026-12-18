import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { Cigarette, Compass } from 'lucide-react';
import { NOM_APP } from '../identite';
import ChoixObjectif from '../objectif/ChoixObjectif';
import type { Objectif, SaisieObjectif } from '../objectif/objectif';
import { PLUS_TARD, SOUS_TITRE_CARTE, TITRE_CARTE } from '../objectif/textes';
import { choisirObjectif, passerCarteObjectif, useObjectif } from '../objectif/useObjectif';
import type { SegmentAide } from '../pointDuJour/etatPointDuJour';
import { marquerPresentationVue } from './etat';
import {
  compteurPresentation,
  ECRANS_PRESENTATION,
  FERMER,
  GESTE_ENVIE,
  GESTE_NOTER,
  lignesAidePresentation,
  NOMBRE_ECRANS_PREMIERE,
  NOMBRE_ECRANS_REVUE,
  PRECEDENT,
  SUIVANT,
  type EcranPresentation,
  type IllustrationPresentation,
} from './textes';
import styles from './ouverture.module.css';

/** Comment la présentation s'est terminée, à la première ouverture : un objectif choisi, ou « Plus tard ». */
export type FinPresentation = { objectif: Objectif; de: Objectif | null } | 'plus-tard';

/**
 * Fin sur un choix d'objectif (écran 6) : l'objectif s'écrit comme partout ailleurs
 * (`choisirObjectif`), puis la marque « présentation vue » — à la fin, jamais à l'ouverture : une
 * présentation interrompue reprend au lancement suivant. Une écriture refusée n'est pas dite.
 */
export function terminerSurChoix(objectif: Objectif, saisie: SaisieObjectif, de: Objectif | null): FinPresentation {
  choisirObjectif(objectif, saisie);
  marquerPresentationVue();
  return { objectif, de };
}

/** Fin sur « Plus tard » (écran 6) : la question revient le lendemain, comme sur la carte d'aujourd'hui. */
export function terminerPlusTard(): FinPresentation {
  passerCarteObjectif();
  marquerPresentationVue();
  return 'plus-tard';
}

/**
 * Esquisses de la maquette (`design/maquettes/premier-lancement.html`), en aplats doux ; décoratives.
 * `p-app` reprend le logo de l'app (`public/patient/icons/icone.svg`, sans son fond).
 */
function Esquisse({ id }: { id: IllustrationPresentation }) {
  const commun = { className: styles.esquisse, 'aria-hidden': true, focusable: false } as const;
  switch (id) {
    case 'p-app':
      return (
        <svg viewBox="110 80 290 340" {...commun}>
          <ellipse cx="256" cy="404" rx="128" ry="11" fill="#e6dccf" />
          <path d="M128 364C128 336.4 182.6 314 250 314C324 314 384 336.4 384 364C384 385 327.6 402 253.6 402C186.2 402 128 385 128 364Z" fill="#2f5872" />
          <path d="M128 364C128 336.4 182.6 314 250 314C324 314 384 336.4 384 364C384 371.3 327.6 377.3 253.6 377.3C186.2 377.3 128 371.3 128 364Z" fill="#3b6c8c" />
          <g transform="rotate(-4 264 290)">
            <path d="M170 290C170 269 214.8 252 270 252C318.6 252 358 269 358 290C358 305.5 315 318 266.4 318C211.2 318 170 305.5 170 290Z" fill="#bf8f2c" />
            <path d="M170 290C170 269 214.8 252 270 252C318.6 252 358 269 358 290C358 295.4 315 299.8 266.4 299.8C211.2 299.8 170 295.4 170 290Z" fill="#dba73f" />
          </g>
          <path d="M252 204C249 176 259 158.5 256 134" fill="none" stroke="#2f5e3a" strokeWidth="14" strokeLinecap="round" />
          <path d="M254 146Q218 86 168 100Q196 154 254 146Z" fill="#2f5e3a" />
          <path d="M258 138Q296 74 348 90Q318 146 258 138Z" fill="#5f9a68" />
          <g transform="rotate(5 250 228)">
            <path d="M186 228C186 211.4 212.9 198 246 198C283.6 198 314 211.4 314 228C314 240.2 286 250 248.4 250C215.3 250 186 240.2 186 228Z" fill="#76a0b8" />
            <path d="M186 228C186 211.4 212.9 198 246 198C283.6 198 314 211.4 314 228C314 232.3 286 235.7 248.4 235.7C215.3 235.7 186 232.3 186 228Z" fill="#8fb8cf" />
          </g>
        </svg>
      );
    case 'p-espaces':
      return (
        <svg viewBox="0 0 320 96" {...commun}>
          <g fill="oklch(48% 0.08 230 / 0.16)">
            {[20, 94, 168, 242].map((x) => (
              <rect key={x} x={x} y="22" width="62" height="52" rx="12" />
            ))}
          </g>
          <g fill="oklch(48% 0.08 230)">
            {[43, 117, 191, 265].map((x) => (
              <rect key={x} x={x} y="40" width="16" height="16" rx="4" />
            ))}
          </g>
        </svg>
      );
    case 'p-tel':
      return (
        <svg viewBox="0 0 320 110" {...commun}>
          <rect x="128" y="12" width="64" height="88" rx="12" fill="none" stroke="oklch(45% 0.02 240)" strokeWidth="4" />
          <path
            d="M160 36 L178 43 V56 C178 67 170 74 160 77 C150 74 142 67 142 56 V43 Z"
            fill="oklch(58% 0.09 145 / 0.3)"
            stroke="oklch(38% 0.09 145)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'p-aide':
      return (
        <svg viewBox="0 0 320 96" {...commun}>
          <path
            d="M140 26 c-6 0 -10 6 -8 12 c6 22 22 38 44 44 c6 2 12 -2 12 -8 v-8 l-14 -6 l-6 6 c-8 -4 -16 -12 -20 -20 l6 -6 l-6 -14 Z"
            fill="oklch(48% 0.08 230 / 0.25)"
            stroke="oklch(48% 0.08 230)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/** Une ligne d'aide : texte et numéros, chacun un lien d'appel (comme dans « À propos »). */
function LigneAide({ ligne }: { ligne: SegmentAide[] }) {
  return (
    <p>
      {ligne.map((segment, j) =>
        typeof segment === 'string' ? (
          segment
        ) : (
          <a key={j} className={styles.numero} href={segment.tel}>
            {segment.affichage}
          </a>
        ),
      )}
    </p>
  );
}

/** Le contenu d'un des cinq écrans, sous son titre. */
function Contenu({ ecran }: { ecran: EcranPresentation }) {
  switch (ecran.id) {
    case 'gestes':
      return (
        <>
          {/* Les deux gestes d'Aujourd'hui, dessinés tels qu'on les trouvera ; leur nom est dans le texte. */}
          <div className={styles.gestes} aria-hidden="true">
            <span className={styles.geste}>
              <span className={`${styles.pastille} ${styles.nav}`}>
                <Compass size={22} strokeWidth={2} />
              </span>
              {GESTE_ENVIE}
            </span>
            <span className={styles.geste}>
              <span className={`${styles.pastille} ${styles.vigilance}`}>
                <Cigarette size={22} strokeWidth={2} />
              </span>
              {GESTE_NOTER}
            </span>
          </div>
          <div className={styles.texte}>
            {ecran.texte.map((phrase) => (
              <p key={phrase}>{phrase}</p>
            ))}
          </div>
        </>
      );
    case 'espaces':
      return (
        <div className={styles.texte}>
          {ecran.espaces.map((espace) => (
            <p key={espace.nom} className={styles.espace}>
              <b>{espace.nom}</b>
              <span>{espace.texte}</span>
            </p>
          ))}
        </div>
      );
    case 'aide':
      return (
        <div className={styles.texte}>
          {ecran.texte.map((phrase) => (
            <p key={phrase}>{phrase}</p>
          ))}
          {lignesAidePresentation().map((ligne, i) => (
            <LigneAide key={i} ligne={ligne} />
          ))}
          <p>{ecran.apres}</p>
        </div>
      );
    default:
      return (
        <div className={styles.texte}>
          {ecran.texte.map((phrase) => (
            <p key={phrase}>{phrase}</p>
          ))}
        </div>
      );
  }
}

interface PresentationProps {
  /**
   * `premiere` : à la première ouverture, six écrans, aucune sortie avant le dernier (ni « Passer »,
   * ni fermeture) ; `revue` : rouverte depuis « À propos », cinq écrans, « Fermer » en haut de chaque
   * écran et en bas du cinquième (En attente n° 2, réponse (2-i)).
   */
  mode: 'premiere' | 'revue';
  /** Index de l'écran demandé (navigation) ; ramené dans les bornes. */
  ecran: number;
  /** « Suivant » : la navigation EMPILE l'écran suivant. */
  onAller: (ecran: number) => void;
  /** « Précédent » : recule d'une entrée d'historique. */
  onPrecedent: () => void;
  /** Première ouverture : la présentation est finie (marque écrite) ; l'appelant ouvre Aujourd'hui. */
  onTerminer?: (fin: FinPresentation) => void;
  /** Rouverte : « Fermer », retour d'où l'on vient. */
  onFermer?: () => void;
}

/**
 * La présentation de l'app (R1 ; `docs/patient/premier-lancement.md` §A, forme §G.1) : plein écran
 * (la barre des espaces est retirée par `PatientApp`), un écran par entrée d'historique, « Précédent »
 * et « Suivant » en bas, comme les dossiers. En tête : le nom de l'app (`NOM_APP`) et le compteur « n sur N ».
 * Focus sur le titre à chaque écran ; aucune animation.
 *
 * Première ouverture : l'écran 6 est la question de l'objectif (ses textes actuels) ; un choix ouvre
 * sur place sa question de suite et termine la présentation ; « Plus tard » la termine aussi.
 */
export default function Presentation({ mode, ecran, onAller, onPrecedent, onTerminer, onFermer }: PresentationProps) {
  const sur = mode === 'premiere' ? NOMBRE_ECRANS_PREMIERE : NOMBRE_ECRANS_REVUE;
  const index = Math.max(0, Math.min(Number.isInteger(ecran) ? ecran : 0, sur - 1));
  const titreRef = useRef<HTMLHeadingElement>(null);
  // Focus sur le titre à chaque écran : le lecteur d'écran l'annonce.
  useEffect(() => titreRef.current?.focus({ preventScroll: true }), [index]);

  const contenu = ECRANS_PRESENTATION[index];
  const premier = index === 0;
  const dernier = index === sur - 1;

  let corps: ReactNode;
  let suite: ReactNode;
  if (contenu === undefined) {
    // L'écran de l'objectif (première ouverture seulement).
    corps = <EcranObjectif titreRef={titreRef} onTerminer={onTerminer} />;
    // « Plus tard » en lien discret (P18) : aucune réponse n'est mise en avant, celui-ci non plus.
    suite = (
      <button type="button" className="btn btn--tertiary" onClick={() => onTerminer?.(terminerPlusTard())}>
        {PLUS_TARD}
      </button>
    );
  } else {
    corps = (
      <>
        {contenu.id !== 'gestes' && <Esquisse id={contenu.illustration} />}
        <h1 className={styles.titre} ref={titreRef} tabIndex={-1}>
          {contenu.titre}
        </h1>
        <Contenu ecran={contenu} />
      </>
    );
    suite =
      dernier && mode === 'revue' ? (
        <button type="button" className="btn btn--primary" onClick={onFermer}>
          {FERMER}
        </button>
      ) : (
        <button type="button" className="btn btn--primary" onClick={() => onAller(index + 1)}>
          {SUIVANT}
        </button>
      );
  }

  return (
    <div className={styles.ecran}>
      <div className={styles.tete}>
        <span className={styles.nom}>{NOM_APP}</span>
        <span className={styles.teteDroite}>
          <span className={styles.compte}>{compteurPresentation(index + 1, sur)}</span>
          {mode === 'revue' && (
            <button type="button" className={styles.fermer} onClick={onFermer}>
              {FERMER}
            </button>
          )}
        </span>
      </div>
      {corps}
      <div className={styles.navBas}>
        <div className={styles.navBasInterieur}>
          {premier ? (
            <span />
          ) : (
            <button type="button" className="btn btn--ghost" onClick={onPrecedent}>
              {PRECEDENT}
            </button>
          )}
          {suite}
        </div>
      </div>
    </div>
  );
}

/** Écran 6 : la carte de l'objectif, avec ses textes actuels (`objectif/textes.ts`), sans un mot neuf. */
function EcranObjectif({
  titreRef,
  onTerminer,
}: {
  titreRef: RefObject<HTMLHeadingElement | null>;
  onTerminer?: (fin: FinPresentation) => void;
}) {
  const { etat, jour } = useObjectif();
  return (
    <>
      <h1 className={styles.titre} ref={titreRef} tabIndex={-1}>
        {TITRE_CARTE}
      </h1>
      <p className={styles.sousTitre}>{SOUS_TITRE_CARTE}</p>
      <ChoixObjectif
        etat={etat}
        jour={jour}
        variante="ecran"
        onValider={(objectif, saisie) => onTerminer?.(terminerSurChoix(objectif, saisie, etat.objectif))}
      />
    </>
  );
}
