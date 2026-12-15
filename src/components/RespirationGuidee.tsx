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
 * rend dans le flux de l'hôte, sans voile ni capture du focus ; un seul bouton passe d'un rythme à
 * l'autre, y compris en cours d'exercice (D25). Elle est réservée à l'app patient : sans `integre`
 * (consultation), le rendu et le sélecteur d'origine sont inchangés.
 */

export type RythmeId = 'coherence' | '478';
type PhaseKey = 'inspir' | 'retenue' | 'expir';
// 'paused' (S6, plans/recette-outils-2026-08) : les deux effets ci-dessous ne tournent que sur
// `etat === 'running'`, donc y entrer les arrête proprement (cleanup des `setTimeout`/
// `setInterval`) sans code dédié. La reprise redémarre le cycle de phases à `inspir` (idx 0) —
// acceptable pour un exercice de respiration : mieux vaut reprendre un souffle propre qu'une
// rétention interrompue — mais conserve le minuteur global là où il en était.
type Etat = 'idle' | 'running' | 'paused' | 'done';

interface Phase {
  key: PhaseKey;
  duree: number; // secondes
  label: string;
}

interface RythmeDef {
  label: string;
  description: string;
  /** Libellé du bouton de bascule quand CE rythme est l'autre, celui où l'on passe (forme `integre`). */
  libelleVers: string; // à revalider (Thibault)
  phases: Phase[];
}

const RYTHMES: Record<RythmeId, RythmeDef> = {
  coherence: {
    label: 'Cohérence cardiaque — 5 s / 5 s',
    description: 'Un rythme égal : inspirez et expirez sur 5 secondes chacun.',
    libelleVers: 'Passer en 5 s / 5 s',
    phases: [
      { key: 'inspir', duree: 5, label: 'Inspirez…' },
      { key: 'expir', duree: 5, label: 'Expirez…' },
    ],
  },
  '478': {
    label: '4-7-8',
    description: 'Inspirez 4 s, retenez 7 s, soufflez lentement sur 8 s.',
    libelleVers: 'Passer en 4-7-8',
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
   * l'outil porte l'un et l'autre). Le cercle, les consignes et `onTerminer` sont les mêmes. Le
   * sélecteur à deux boutons laisse place à un seul bouton, au nom de l'autre rythme, utilisable aussi
   * en cours d'exercice : le cycle repart au début de l'inspiration du nouveau rythme, le temps écoulé
   * de la séance continue. Absente (consultation) : le rendu d'avant, à l'octet près.
   */
  integre?: boolean;
  /** Rythme affiché à l'ouverture (défaut `'coherence'`). Lu une fois, au montage. */
  rythmeInitial?: RythmeId;
  /**
   * Appelé à chaque changement de rythme, avec le nouveau. Le composant ne lit ni n'écrit le stockage :
   * il est partagé avec la consultation, qui ne garde rien (c'est l'hôte patient qui retient le choix).
   */
  onRythme?: (rythme: RythmeId) => void;
  /**
   * Une phrase d'info par rythme (forme `integre` seulement) : un bouton « i » à côté du nom du rythme
   * affiché déplie celle de ce rythme, repliée à l'ouverture. Sans cette prop, pas de bouton. Les
   * phrases viennent de l'hôte : aucune n'est écrite ici.
   */
  bulles?: Record<RythmeId, string>;
  /**
   * Fin de la séance (P16/S7) : appelé une fois chaque fois que le minuteur arrive au bout — l'app y
   * fait passer « J'ai terminé » (porté par son cadre) au plein, sans bouton de fin ici. Absent
   * (consultation) : rien ne change.
   */
  onFin?: () => void;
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
}: RespirationGuideeProps) {
  const [rythmeId, setRythmeId] = useState<RythmeId>(rythmeInitial);
  const [bulleOuverte, setBulleOuverte] = useState(false);
  const idBulle = useId();
  const [etat, setEtat] = useState<Etat>('idle');
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [totalTimeLeft, setTotalTimeLeft] = useState(dureeSeconde);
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

  // Changer de rythme : le cycle repart au début de l'inspiration du nouveau rythme (l'effet des phases
  // se relance de lui-même, `phases` changeant), le minuteur de la séance, lui, continue.
  function choisir(id: RythmeId) {
    if (id === rythmeId) return;
    setRythmeId(id);
    setPhaseIndex(0);
    onRythme?.(id);
  }

  const autreRythme: RythmeId = rythmeId === 'coherence' ? '478' : 'coherence';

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
  const cercleScale = etat === 'running' ? (phase.key === 'expir' ? 0.55 : 1) : 0.55;
  const cercleStyle = {
    transform: `scale(${cercleScale})`,
    transitionDuration: `${phase.duree}s`,
    ...(formeApp ? { transitionTimingFunction: 'ease-in-out' } : {}),
  } as CSSProperties;

  // Choix du rythme. Feuille : les deux boutons d'origine. Dans la page : le nom du rythme affiché (avec
  // son « i » si l'hôte fournit les phrases), puis un seul bouton au nom de l'autre rythme.
  const choixRythme = integre ? (
    <>
      <div className={styles.rythmeNom}>
        <span className={styles.rythmeNomTexte}>{RYTHMES[rythmeId].label}</span>
        {bulles && (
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
      {bulles && bulleOuverte && (
        <p className={styles.bulle} id={idBulle}>
          {bulles[rythmeId]}
        </p>
      )}
      <p className={styles.description}>{RYTHMES[rythmeId].description}</p>
      <button type="button" className="btn btn--ghost" onClick={() => choisir(autreRythme)}>
        {RYTHMES[autreRythme].libelleVers}
      </button>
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

  const corps = (
    <>
      {choixRythme}

      <div className={styles.stage}>
        <div className={styles.circleHalo} aria-hidden="true" />
        <div
          className={styles.circle}
          style={cercleStyle}
          aria-hidden="true"
          data-respirer={formeApp || integre ? 'cercle' : undefined}
        />
      </div>

      <div aria-live="polite">
        {etat === 'running' && <p className={styles.phaseLabel}>{phase.label}</p>}
        {etat === 'paused' && <p className={styles.phaseLabel}>En pause.</p>}
        {etat === 'idle' && <p className={styles.phaseLabel}>Prêt·e ?</p>}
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
