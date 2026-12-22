import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Check, Info, Play, Square, X } from 'lucide-react';
import { useModalFocus } from './useModalFocus';
import styles from './RespirationGuidee.module.css';

/**
 * Exercice de respiration guidée (E6, plans/revue-chrome-2026-07/S15.md), déclenché depuis
 * l'outil « Respirer pour redescendre » (`outil-respiration`). Composant autonome, sans
 * dépendance à `src/features/**` : peut être monté aussi bien côté app patient que côté
 * consultation. Zéro persistance — tout l'état vit en mémoire du composant.
 *
 * Décision TRANCHÉE (index.md « Gates / décisions ») : les DEUX rythmes sont proposés au
 * choix, sélecteur en tête — cohérence cardiaque 5 s / 5 s (2 phases) et 4-7-8 (3 phases,
 * déjà décrit dans `outils.ts`). Le sélecteur est verrouillé une fois l'exercice démarré
 * (changer de rythme en cours de cycle n'aurait pas de sens pédagogique).
 *
 * Forme « dans la page » (`integre`, P16/S6 ; `docs/patient/L3-respirer.md`) : le composant se
 * rend dans le flux de l'hôte, sans voile ni capture du focus. Depuis P18/S4 (« un seul style d'outil
 * de respiration », `docs/decisions/2026-12-18-app-patient-corrections-revue.md`), elle n'a plus de
 * bascule : un seul rythme, celui de l'ouverture (`rythmeInitial`, la cohérence cardiaque dans l'app).
 * Elle est réservée à l'app patient : sans `integre` (consultation), le rendu et le sélecteur à deux
 * rythmes d'origine sont inchangés.
 */

export type RythmeId = 'coherence' | '478';
type PhaseKey = 'inspir' | 'retenue' | 'expir';
// 'paused' (S6, plans/recette-outils-2026-08) : les deux effets ci-dessous ne tournent que sur
// `etat === 'running'`, donc y entrer les arrête proprement (cleanup des `setTimeout`/
// `setInterval`) sans code dédié. La reprise redémarre le cycle de phases à `inspir` (idx 0) —
// acceptable pour un exercice de respiration : mieux vaut reprendre un souffle propre qu'une
// rétention interrompue — mais conserve le minuteur global là où il en était.
type Etat = 'idle' | 'running' | 'paused' | 'done';

/** Où en est la séance : de quoi la retrouver après un démontage (`onSeance`, `reprise`). */
export interface SeanceRespiration {
  etat: Etat;
  /** Secondes qui restent à la séance. */
  restant: number;
}

interface Phase {
  key: PhaseKey;
  duree: number; // secondes
  label: string;
}

interface RythmeDef {
  label: string;
  description: string;
  phases: Phase[];
}

const RYTHMES: Record<RythmeId, RythmeDef> = {
  coherence: {
    label: 'Cohérence cardiaque — 5 s / 5 s',
    description: 'Un rythme égal : inspirez et expirez sur 5 secondes chacun.',
    phases: [
      { key: 'inspir', duree: 5, label: 'Inspirez…' },
      { key: 'expir', duree: 5, label: 'Expirez…' },
    ],
  },
  '478': {
    label: '4-7-8',
    description: 'Inspirez 4 s, retenez 7 s, soufflez lentement sur 8 s.',
    phases: [
      { key: 'inspir', duree: 4, label: 'Inspirez…' },
      { key: 'retenue', duree: 7, label: 'Retenez…' },
      { key: 'expir', duree: 8, label: 'Soufflez…' },
    ],
  },
};

const DUREE_DEFAUT = 120; // 2 minutes

function formatMinuteur(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export interface RespirationGuideeProps {
  onClose: () => void;
  /** Durée totale de la séance, en secondes (défaut 2 min). */
  dureeSeconde?: number;
  /**
   * Sortie « en comptant » (D24, `docs/patient/revue-outils-2026-12.md`) : la feuille recouvre le
   * cadre de l'hôte, donc son bouton de fin doit vivre ici. Posée, la fin de l'exercice porte ce
   * bouton (plein, sous « Recommencer », qui passe en contour) et le focus y va. Absente
   * (consultation) : le rendu d'avant, à l'octet près.
   */
  onTerminer?: () => void;
  /** Libellé du bouton de fin (défaut « J'ai terminé »). */
  libelleTerminer?: string;
  /**
   * Forme de l'app patient (P12/S15 ; `docs/patient/BRIEF.md`, « Animations à reprendre ») : le
   * cercle ralentit en fin de souffle (courbe `ease-in-out` au lieu de `linear` ; durées, tailles et
   * rythmes inchangés) et porte `data-respirer="cercle"`, où l'app accroche son image fixe sous
   * « réduire les animations » (`PatientSituations.module.css`). Absente (consultation) : le rendu
   * d'avant, à l'octet près.
   */
  formeApp?: boolean;
  /**
   * Forme « dans la page » (P16/S6) : le composant se rend dans le flux de l'hôte — pas de voile, pas
   * de capture du focus, pas de fermeture au toucher du fond, pas de croix ni de titre (le cadre de
   * l'outil porte l'un et l'autre). Le cercle, les consignes et `onTerminer` sont les mêmes. Pas de
   * sélecteur (P18/S4) : le seul rythme est celui de l'ouverture, nommé au-dessus du cercle. Absente
   * (consultation) : le rendu d'avant, à l'octet près.
   */
  integre?: boolean;
  /** Rythme affiché à l'ouverture (défaut `'coherence'`). Lu une fois, au montage. */
  rythmeInitial?: RythmeId;
  /**
   * Appelé à chaque changement de rythme, avec le nouveau (feuille de la consultation : son sélecteur).
   * Le composant ne lit ni n'écrit le stockage : il est partagé avec la consultation, qui ne garde rien.
   */
  onRythme?: (rythme: RythmeId) => void;
  /**
   * Une phrase d'info par rythme (forme `integre` seulement) : un bouton « i » à côté du nom du rythme
   * affiché déplie celle de ce rythme, repliée à l'ouverture. Sans phrase pour le rythme affiché, pas
   * de bouton. Les phrases viennent de l'hôte : aucune n'est écrite ici.
   */
  bulles?: Partial<Record<RythmeId, string>>;
  /**
   * Fin de la séance (P16/S7) : appelé une fois chaque fois que le minuteur arrive au bout — l'app y
   * fait passer « J'ai terminé » (porté par son cadre) au plein, sans bouton de fin ici. Absent
   * (consultation) : rien ne change.
   */
  onFin?: () => void;
  /**
   * L'exercice est déjà en marche au premier rendu (P22/S5, bouton « Envie » ; même nom et même sens que
   * dans `MinuteurGuide`) : ni « Prêt·e ? » ni « Démarrer l'exercice » ; le rythme et sa consigne passent
   * sous les boutons. Lu au montage ; l'hôte ne le change pas en cours de route. Sous « réduire les
   * animations », rien de plus : le cercle reste l'image fixe de l'app. Absent (consultation, Outils) :
   * le rendu d'avant, à l'octet près.
   */
  departDirect?: boolean;
  /**
   * Séance laissée (celle que `onSeance` a donnée en dernier), à retrouver au montage : l'exercice reprend
   * où il en était, sur une inspiration. Passe avant `departDirect`. Lue une fois, au montage.
   */
  reprise?: SeanceRespiration | null;
  /** Appelé quand la séance avance ou change d'état ; l'hôte la garde en mémoire s'il veut la reprendre. */
  onSeance?: (seance: SeanceRespiration) => void;
}

/**
 * Cercle qui se dilate (inspir/retenue) et se contracte (expir), au rythme choisi. Le
 * minuteur décompte la durée totale de la séance ; à zéro, la séance se termine d'elle-même
 * (état `done`), comme `VagueCraving` (idle/active/done).
 */
export default function RespirationGuidee({
  onClose,
  dureeSeconde = DUREE_DEFAUT,
  onTerminer,
  libelleTerminer = "J'ai terminé",
  formeApp = false,
  integre = false,
  rythmeInitial = 'coherence',
  onRythme,
  bulles,
  onFin,
  departDirect = false,
  reprise,
  onSeance,
}: RespirationGuideeProps) {
  const [rythmeId, setRythmeId] = useState<RythmeId>(rythmeInitial);
  const [bulleOuverte, setBulleOuverte] = useState(false);
  const idBulle = useId();
  const [etat, setEtat] = useState<Etat>(reprise?.etat ?? (departDirect ? 'running' : 'idle'));
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [totalTimeLeft, setTotalTimeLeft] = useState(reprise?.restant ?? dureeSeconde);
  // Exercice en marche dès le montage : le cercle est d'abord peint contracté, puis se dilate. Rendu
  // dilaté d'emblée, il n'aurait rien à animer et resterait immobile toute la première inspiration.
  const [avantPremierSouffle, setAvantPremierSouffle] = useState(etat === 'running');
  const cercleRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Lire la mise en page fixe la taille de départ : la transition part de là.
    cercleRef.current?.getBoundingClientRect();
    setAvantPremierSouffle(false);
  }, []);
  const fermerRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const terminerRef = useRef<HTMLButtonElement>(null);

  // Fin de l'exercice avec sortie « en comptant » : le bouton « Pause » qui avait le focus disparaît,
  // le focus va au bouton de fin (le clavier et le lecteur d'écran ne retombent pas sur la page).
  useEffect(() => {
    if (etat === 'done') terminerRef.current?.focus();
  }, [etat]);

  // La fin de la séance, signalée à qui la demande (l'app) ; sans `onFin`, cet effet ne fait rien.
  const onFinRef = useRef(onFin);
  onFinRef.current = onFin;
  useEffect(() => {
    if (etat === 'done') onFinRef.current?.();
  }, [etat]);

  // La séance, donnée à qui veut la reprendre après un démontage (l'app) ; sans `onSeance`, rien.
  const onSeanceRef = useRef(onSeance);
  onSeanceRef.current = onSeance;
  useEffect(() => {
    onSeanceRef.current?.({ etat, restant: totalTimeLeft });
  }, [etat, totalTimeLeft]);

  const phases = RYTHMES[rythmeId].phases;
  const phase = phases[phaseIndex] ?? phases[0];

  // Forme intégrée : aucun confinement du focus, ni Échap, ni focus rendu (le hook reste appelé, à
  // vide — l'ordre des hooks ne dépend pas de la forme).
  useModalFocus(overlayRef, { open: !integre, onClose, initialFocus: fermerRef });

  // Boucle des phases (inspir/retenue/expir) : reprogrammée à chaque phase pour rester
  // calée sur la durée exacte de chacune (évite la dérive d'un décompte accumulé au tick).
  useEffect(() => {
    if (etat !== 'running') return undefined;
    let cancelled = false;
    let idx = 0;
    let timeoutId: number | undefined;

    const runPhase = () => {
      if (cancelled) return;
      setPhaseIndex(idx);
      timeoutId = window.setTimeout(() => {
        idx = (idx + 1) % phases.length;
        runPhase();
      }, phases[idx].duree * 1000);
    };
    runPhase();

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [etat, phases]);

  // Minuteur global de la séance, indépendant du cycle des phases.
  useEffect(() => {
    if (etat !== 'running') return undefined;
    const intervalId = window.setInterval(() => {
      setTotalTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [etat]);

  useEffect(() => {
    if (etat === 'running' && totalTimeLeft <= 0) {
      setEtat('done');
    }
  }, [etat, totalTimeLeft]);

  // Changer de rythme (sélecteur de la feuille, verrouillé pendant l'exercice) : le cycle repart au
  // début de l'inspiration du nouveau rythme.
  function choisir(id: RythmeId) {
    if (id === rythmeId) return;
    setRythmeId(id);
    setPhaseIndex(0);
    onRythme?.(id);
  }

  const bulle = bulles?.[rythmeId];

  function start() {
    setPhaseIndex(0);
    setTotalTimeLeft(dureeSeconde);
    setEtat('running');
  }

  function stop() {
    setEtat('idle');
    setPhaseIndex(0);
    setTotalTimeLeft(dureeSeconde);
  }

  function pause() {
    setEtat('paused');
  }

  function reprendre() {
    setEtat('running');
  }

  // Contracté au repos (idle/done) et pendant l'expir ; dilaté pendant l'inspir/la
  // retenue — l'oscillation est continue d'un cycle au suivant (cf. commentaire de tête).
  const cercleScale = etat === 'running' && !avantPremierSouffle ? (phase.key === 'expir' ? 0.55 : 1) : 0.55;
  const cercleStyle = {
    transform: `scale(${cercleScale})`,
    transitionDuration: `${phase.duree}s`,
    ...(formeApp ? { transitionTimingFunction: 'ease-in-out' } : {}),
  } as CSSProperties;

  // Choix du rythme. Feuille : les deux boutons d'origine. Dans la page : le nom du seul rythme (avec son
  // « i » si l'hôte fournit sa phrase), sans bascule (P18/S4).
  const choixRythme = integre ? (
    <>
      <div className={styles.rythmeNom}>
        <span className={styles.rythmeNomTexte}>{RYTHMES[rythmeId].label}</span>
        {bulle !== undefined && (
          <button
            type="button"
            className={styles.infoBtn}
            aria-expanded={bulleOuverte}
            aria-controls={idBulle}
            aria-label="À propos de ce rythme"
            onClick={() => setBulleOuverte((ouverte) => !ouverte)}
          >
            <Info size={20} aria-hidden="true" />
          </button>
        )}
      </div>
      {bulle !== undefined && bulleOuverte && (
        <p className={styles.bulle} id={idBulle}>
          {bulle}
        </p>
      )}
      <p className={styles.description}>{RYTHMES[rythmeId].description}</p>
    </>
  ) : (
    <>
      <div className={styles.rythmeRow} role="group" aria-label="Choisir un rythme">
        {(Object.keys(RYTHMES) as RythmeId[]).map((id) => (
          <button
            key={id}
            type="button"
            className={`${styles.rythmeBtn}${rythmeId === id ? ` ${styles.rythmeBtnActive}` : ''}`}
            aria-pressed={rythmeId === id}
            disabled={etat === 'running'}
            onClick={() => choisir(id)}
          >
            {RYTHMES[id].label}
          </button>
        ))}
      </div>
      <p className={styles.description}>{RYTHMES[rythmeId].description}</p>
    </>
  );

  // Départ direct (maquette du 2026-12-22, planche 1-A) : le cercle et « Pause » d'abord, le rythme et sa
  // consigne dessous — sur un petit téléphone, « Pause » passait sinon derrière le pied de l'écran.
  const corps = (
    <>
      {!departDirect && choixRythme}

      <div className={styles.stage}>
        <div className={styles.circleHalo} aria-hidden="true" />
        <div
          className={styles.circle}
          ref={cercleRef}
          style={cercleStyle}
          aria-hidden="true"
          data-respirer={formeApp || integre ? 'cercle' : undefined}
        />
      </div>

      <div aria-live="polite">
        {etat === 'running' && <p className={styles.phaseLabel}>{phase.label}</p>}
        {etat === 'paused' && <p className={styles.phaseLabel}>En pause.</p>}
        {etat === 'idle' && (
          // `pret` : masqué sur écran court dans la forme « dans la page » seulement (la feuille de la
          // consultation garde son rendu d'avant, à l'octet près).
          <p className={integre ? `${styles.phaseLabel} ${styles.pret}` : styles.phaseLabel}>Prêt·e ?</p>
        )}
        {etat === 'done' && <p className={styles.phaseLabel}>Bien joué.</p>}
      </div>

      {(etat === 'running' || etat === 'paused') && (
        <p className={styles.minuteur}>{formatMinuteur(totalTimeLeft)}</p>
      )}

      {etat === 'idle' && (
        <button type="button" className="btn btn--primary" onClick={start}>
          <Play size={18} aria-hidden="true" />
          Démarrer l'exercice
        </button>
      )}

      {etat === 'running' && (
        <div className={styles.runningActions}>
          <button type="button" className="btn btn--ghost" onClick={pause}>
            Pause
          </button>
          <button type="button" className="btn btn--ghost" onClick={stop}>
            <Square size={18} aria-hidden="true" />
            Arrêter
          </button>
        </div>
      )}

      {etat === 'paused' && (
        <div className={styles.runningActions}>
          <button type="button" className="btn btn--primary" onClick={reprendre}>
            <Play size={18} aria-hidden="true" />
            Reprendre
          </button>
          <button type="button" className="btn btn--ghost" onClick={stop}>
            <Square size={18} aria-hidden="true" />
            Arrêter
          </button>
        </div>
      )}

      {etat === 'done' && (
        <div className={styles.doneActions}>
          <p className={styles.doneText}>
            Vous pouvez recommencer autant de fois que nécessaire, tant que l'envie ou le stress
            sont là.
          </p>
          <button type="button" className={onTerminer ? 'btn btn--ghost' : 'btn btn--primary'} onClick={start}>
            <Play size={18} aria-hidden="true" />
            Recommencer
          </button>
          {onTerminer && (
            <button type="button" className="btn btn--primary" ref={terminerRef} onClick={onTerminer}>
              <Check size={18} aria-hidden="true" />
              {libelleTerminer}
            </button>
          )}
        </div>
      )}

      {departDirect && choixRythme}
    </>
  );

  if (integre) {
    return (
      <div className={styles.integre} role="group" aria-label="Exercice de respiration guidée">
        {corps}
      </div>
    );
  }

  return createPortal(
    <div
      className={styles.overlay}
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Exercice de respiration guidée"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={`${styles.sheet} card`}>
        <div className={styles.header}>
          <h2 className={styles.titre}>Respirer pour redescendre</h2>
          <button type="button" className={styles.closeBtn} ref={fermerRef} onClick={onClose} aria-label="Fermer">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {corps}
      </div>
    </div>,
    document.body,
  );
}
