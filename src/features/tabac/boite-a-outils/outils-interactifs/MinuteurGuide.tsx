import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Play } from 'lucide-react';
import type { OutilInteractifProps } from './types';
import {
  BOUTON_GUIDE,
  GESTE_RELACHER,
  GESTE_SERRER,
  MINUTEURS,
  PRESENTATION_GUIDE,
  dureeGuide,
  etapeCourante,
  etapeGuidee,
  texteEtape,
  tourSur,
  type MinuteurOutilId,
} from './data/minuteurs';
import styles from './MinuteurGuide.module.css';

type Phase = 'idle' | 'active' | 'done';

function isMinuteurOutilId(id: unknown): id is MinuteurOutilId {
  return id === 'bouger' || id === 'surfer';
}

// Reprend le pattern de `VagueCraving.tsx` (non exporté là-bas, donc dupliqué ici plutôt
// que modifié) : formatage mm:ss du temps restant.
function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Minuteur guidé générique (S5, OI8) : sert deux outils de la boîte à outils —
 * `bouger` (effort 10 min + rappel d'exercices de repli) et `surfer` (invites d'observation de
 * l'envie qui défilent, ~3 min). Durées/étapes propres à chaque outil dans
 * `data/minuteurs.ts`. Reprend le pattern minuteur de `VagueCraving` (interval + cleanup +
 * horloge mm:ss, phases idle/active/done) sans modifier ce fichier. Aucune persistance : le
 * `store` injecté n'est pas utilisé ici (rien à mémoriser d'une session à l'autre).
 */
export default function MinuteurGuide({
  outil,
  onClose,
  formeApp = false,
  onFin,
  mot = null,
  departGuide = false,
}: OutilInteractifProps & {
  /**
   * Fin du minuteur (P16/S2) : appelé une fois chaque fois que le décompte arrive au bout — l'app y
   * fait passer « J'ai terminé » au plein. Absent (consultation, registre) : rien ne change.
   */
  onFin?: () => void;
  /**
   * Forme de l'app, « Surfer sur l'envie » (P18/S6) : le mot choisi avant de commencer, que l'invite de
   * 30 s demande de garder en tête. Absent ou vide : l'invite le dit sans mot.
   */
  mot?: string | null;
  /** Forme de l'app, « Bouger » : l'exercice guidé assis démarre au montage (sans passer par le bouton). */
  departGuide?: boolean;
}) {
  const def = isMinuteurOutilId(outil.interactif) ? MINUTEURS[outil.interactif] : undefined;
  // L'exercice guidé assis (P18/S6, planche 9) : dans la forme de l'app seulement, pour l'outil qui en a un.
  const guideDef = formeApp ? def?.guide : undefined;
  const [assis, setAssis] = useState(departGuide && guideDef !== undefined);
  const dureeSec = (assis && guideDef ? dureeGuide(guideDef) : def?.dureeSec) ?? 0;
  // Forme de l'app (P11/S11, planche 3-A) : « Surfer sur l'envie » n'a qu'un départ — le « Commencer »
  // de l'écran « nommer d'abord » (habillage patient) ; le minuteur part donc au montage.
  const departDirect = formeApp && outil.interactif === 'surfer' && def !== undefined;
  // Attribut `data-outil` posé dans la forme de l'app seulement : la consultation n'en voit rien.
  const app = (nom: string) => (formeApp ? { 'data-outil': nom } : undefined);

  const [phase, setPhase] = useState<Phase>(departDirect || (departGuide && assis) ? 'active' : 'idle');
  const [timeLeft, setTimeLeft] = useState(dureeSec);
  // Pause (S6, plans/recette-outils-2026-08) : une interruption (appel, quelqu'un qui parle)
  // ne doit plus obliger à repartir de zéro sur un minuteur de 10 min. `paused` ne coexiste
  // qu'avec `phase === 'active'` ; l'intervalle est arrêté/relancé plutôt que de sauter des
  // ticks, pour garder un décompte précis à la seconde.
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (departDirect || (departGuide && assis)) scheduleTick();
    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
    // Montage seulement : `formeApp` ne change pas pendant la vie de l'outil.
  }, []);

  // La fin du décompte, signalée à qui la demande (l'app) ; sans `onFin`, cet effet ne fait rien.
  const onFinRef = useRef(onFin);
  onFinRef.current = onFin;
  useEffect(() => {
    if (phase === 'done') onFinRef.current?.();
  }, [phase]);

  function scheduleTick() {
    intervalRef.current = window.setInterval(() => {
      setTimeLeft((t) => {
        const next = t - 1;
        if (next <= 0) {
          if (intervalRef.current !== null) clearInterval(intervalRef.current);
          intervalRef.current = null;
          setPhase('done');
          return 0;
        }
        return next;
      });
    }, 1000);
  }

  function start(guide = false) {
    if (intervalRef.current !== null) clearInterval(intervalRef.current);
    const departGuideTouche = guide && guideDef !== undefined;
    setAssis(departGuideTouche);
    setPhase('active');
    setPaused(false);
    setTimeLeft(departGuideTouche && guideDef ? dureeGuide(guideDef) : (def?.dureeSec ?? 0));
    scheduleTick();
  }

  function pause() {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setPaused(true);
  }

  function reprendre() {
    setPaused(false);
    scheduleTick();
  }

  function reset() {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setPhase('idle');
    setPaused(false);
    setAssis(false);
    setTimeLeft(def?.dureeSec ?? 0);
  }

  // Défensif : le registre (`registry.ts`) ne monte ce composant que pour `bouger`/`surfer`.
  if (!def) {
    return (
      <div className={`${styles.centerCard} card`}>
        <p className={styles.centerTitle}>{outil.titre}</p>
        <p className={styles.centerHint}>Outil interactif en préparation.</p>
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          <ChevronLeft aria-hidden="true" /> Retour
        </button>
      </div>
    );
  }

  const elapsed = dureeSec - timeLeft;
  const enGuide = assis && guideDef !== undefined;
  // Forme de l'app : « Surfer » ne repose pas la question déjà posée avant de commencer (P18/S6).
  const invite = etapeCourante(formeApp ? (def.etapesApp ?? def.etapes) : def.etapes, elapsed);
  const motUtile = mot !== null && mot.trim() !== '' ? mot.trim() : null;
  const texteInvite = invite ? texteEtape(invite, formeApp, motUtile) : undefined;
  const rappel = formeApp ? (def.rappelApp ?? def.rappel) : def.rappel;
  const cloture = formeApp ? (def.clotureTexteApp ?? def.clotureTexte) : def.clotureTexte;
  const etapeGuide = enGuide && guideDef ? etapeGuidee(guideDef, elapsed) : null;
  const progressPct = dureeSec > 0 ? Math.round((elapsed / dureeSec) * 100) : 0;

  return (
    <div className={formeApp ? `${styles.module} ${styles.moduleApp}` : styles.module}>
      <button type="button" className={styles.backBtn} onClick={onClose} data-sortie-outil="">
        <ChevronLeft aria-hidden="true" /> Retour aux outils
      </button>

      {/* Forme de l'app : le principe vient sous le bouton de départ, et seulement avant le départ. */}
      {!formeApp && <p className={styles.intro}>{outil.principe}</p>}

      {phase === 'idle' && !formeApp && (
        <div className={`${styles.centerCard} card`}>
          <p className={styles.centerTitle}>{outil.titre}</p>
          <button type="button" className="btn btn--primary" onClick={() => start()}>
            Démarrer
          </button>
          <p className={styles.centerHint}>Durée : {formatClock(dureeSec)}</p>
        </div>
      )}

      {/* Forme de l'app (planche 3-A) : la consigne d'abord, puis un seul bouton, la durée dedans. */}
      {phase === 'idle' && formeApp && (
        <div data-outil="depart">
          {rappel && <p data-outil="consigne">{rappel}</p>}
          <button type="button" className="btn btn--primary" onClick={() => start()}>
            <Play size={16} aria-hidden="true" />
            Démarrer · {formatClock(dureeSec)}
          </button>
          {/* « Je ne peux pas bouger » : l'exercice guidé assis (P18/S6), 5 × serrer 10 s, relâcher 10 s. */}
          {guideDef && (
            <>
              <button type="button" className="btn btn--ghost" data-outil="assis" onClick={() => start(true)}>
                {BOUTON_GUIDE}
              </button>
              <p data-outil="lisible">{PRESENTATION_GUIDE}</p>
            </>
          )}
          <p data-outil="principe">{outil.principe}</p>
        </div>
      )}

      {phase === 'active' && (
        <div className={`${styles.activeCard} card${formeApp ? ` ${styles.activeApp}` : ''}`}>
          <div className={styles.activeHeader}>
            <p className={styles.activeTitle}>{outil.titre}</p>
            <p className={styles.clock}>{formatClock(timeLeft)}</p>
          </div>

          {etapeGuide ? (
            // Exercice guidé assis : le geste en grand, le tour et les secondes qui restent à ce geste.
            <div className={styles.guide} data-outil="guide">
              <p className={styles.geste} role="status">
                {paused ? 'En pause.' : etapeGuide.geste === 'serrer' ? GESTE_SERRER : GESTE_RELACHER}
              </p>
              <p className={styles.tours} data-outil="tours">
                {tourSur(etapeGuide.tour, guideDef?.tours ?? 0)} · {etapeGuide.resteSec} s
              </p>
            </div>
          ) : (
            <>
              <p className={styles.invite} role="status">
                {paused ? 'En pause.' : texteInvite !== undefined ? texteInvite : rappel}
              </p>
              {/* Surfer : le mot choisi avant de commencer, sous l'invite qui demande de le garder en tête. */}
              {formeApp && !paused && invite?.avecMot && motUtile !== null && (
                <p className={`${styles.mot} texte-saisi`} data-outil="mot">
                  {motUtile}
                </p>
              )}
            </>
          )}

          <div className={styles.progressTrack}>
            <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
          </div>

          <div className={styles.buttonRow}>
            {paused ? (
              <button type="button" className="btn btn--primary" onClick={reprendre}>
                Reprendre
              </button>
            ) : (
              <button type="button" className="btn btn--ghost" onClick={pause}>
                Pause
              </button>
            )}
            {/* Forme de l'app : « Arrêter » remet à zéro sans confirmation (D23) ; « Retour » sort. */}
            {!formeApp && (
              <button type="button" className="btn btn--ghost" onClick={reset}>
                Arrêter
              </button>
            )}
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className={`${styles.centerCard} card`}>
          <p className={styles.doneTitle}>C'est terminé.</p>
          <p className={styles.doneText} {...app('lisible')}>
            {cloture}
          </p>
          <button type="button" className="btn btn--primary" onClick={reset}>
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}
