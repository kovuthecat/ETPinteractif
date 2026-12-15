import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Play } from 'lucide-react';
import type { OutilInteractifProps } from './types';
import { MINUTEURS, type EtapeMinuteur, type MinuteurOutilId } from './data/minuteurs';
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

/** Dernière invite dont `aSec` est atteint par le temps écoulé (`etapes` triées croissant). */
function etapeCourante(etapes: EtapeMinuteur[] | undefined, elapsedSec: number): EtapeMinuteur | undefined {
  if (!etapes || etapes.length === 0) return undefined;
  let courante = etapes[0];
  for (const etape of etapes) {
    if (etape.aSec <= elapsedSec) courante = etape;
    else break;
  }
  return courante;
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
}: OutilInteractifProps & {
  /**
   * Fin du minuteur (P16/S2) : appelé une fois chaque fois que le décompte arrive au bout — l'app y
   * fait passer « J'ai terminé » au plein. Absent (consultation, registre) : rien ne change.
   */
  onFin?: () => void;
}) {
  const def = isMinuteurOutilId(outil.interactif) ? MINUTEURS[outil.interactif] : undefined;
  const dureeSec = def?.dureeSec ?? 0;
  // Forme de l'app (P11/S11, planche 3-A) : « Surfer sur l'envie » n'a qu'un départ — le « Commencer »
  // de l'écran « nommer d'abord » (habillage patient) ; le minuteur part donc au montage.
  const departDirect = formeApp && outil.interactif === 'surfer' && def !== undefined;
  // Attribut `data-outil` posé dans la forme de l'app seulement : la consultation n'en voit rien.
  const app = (nom: string) => (formeApp ? { 'data-outil': nom } : undefined);

  const [phase, setPhase] = useState<Phase>(departDirect ? 'active' : 'idle');
  const [timeLeft, setTimeLeft] = useState(dureeSec);
  // Pause (S6, plans/recette-outils-2026-08) : une interruption (appel, quelqu'un qui parle)
  // ne doit plus obliger à repartir de zéro sur un minuteur de 10 min. `paused` ne coexiste
  // qu'avec `phase === 'active'` ; l'intervalle est arrêté/relancé plutôt que de sauter des
  // ticks, pour garder un décompte précis à la seconde.
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (departDirect) scheduleTick();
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

  function start() {
    if (intervalRef.current !== null) clearInterval(intervalRef.current);
    setPhase('active');
    setPaused(false);
    setTimeLeft(dureeSec);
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
    setTimeLeft(dureeSec);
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
  const invite = etapeCourante(def.etapes, elapsed);
  const progressPct = dureeSec > 0 ? Math.round((elapsed / dureeSec) * 100) : 0;

  return (
    <div className={styles.module}>
      <button type="button" className={styles.backBtn} onClick={onClose} data-sortie-outil="">
        <ChevronLeft aria-hidden="true" /> Retour aux outils
      </button>

      {/* Forme de l'app : le principe vient sous le bouton de départ, et seulement avant le départ. */}
      {!formeApp && <p className={styles.intro}>{outil.principe}</p>}

      {phase === 'idle' && !formeApp && (
        <div className={`${styles.centerCard} card`}>
          <p className={styles.centerTitle}>{outil.titre}</p>
          <button type="button" className="btn btn--primary" onClick={start}>
            Démarrer
          </button>
          <p className={styles.centerHint}>Durée : {formatClock(dureeSec)}</p>
        </div>
      )}

      {/* Forme de l'app (planche 3-A) : la consigne d'abord, puis un seul bouton, la durée dedans. */}
      {phase === 'idle' && formeApp && (
        <div data-outil="depart">
          {def.rappel && <p data-outil="consigne">{def.rappel}</p>}
          <button type="button" className="btn btn--primary" onClick={start}>
            <Play size={16} aria-hidden="true" />
            Démarrer · {formatClock(dureeSec)}
          </button>
          <p data-outil="principe">{outil.principe}</p>
        </div>
      )}

      {phase === 'active' && (
        <div className={`${styles.activeCard} card`}>
          <div className={styles.activeHeader}>
            <p className={styles.activeTitle}>{outil.titre}</p>
            <p className={styles.clock}>{formatClock(timeLeft)}</p>
          </div>

          <p className={styles.invite} role="status">
            {paused ? 'En pause.' : invite ? invite.texte : def.rappel}
          </p>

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
            {def.clotureTexte}
          </p>
          <button type="button" className="btn btn--primary" onClick={reset}>
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}
