import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import FicheOverlay from '../../../components/FicheOverlay';
import styles from './VagueCraving.module.css';

// Durée de l'exercice, en secondes (L4 §C, ligne 11) : c'est l'exercice qui se chronomètre.
const DUREE_EXERCICE = 180;

type Phase = 'idle' | 'active' | 'done';
type DKey = 'differer' | 'detourner' | 'detendre' | 'eau';

const D_ORDER: DKey[] = ['differer', 'detourner', 'detendre', 'eau'];

const D_INFO: Record<DKey, { titre: string; corps: string; couleur: string; couleurSoft: string }> = {
  differer: {
    titre: 'Différer',
    corps: 'Attendez encore un peu : une envie monte, puis finit par redescendre.',
    couleur: 'var(--color-vigilance)',
    couleurSoft: 'var(--color-vigilance-soft)',
  },
  detourner: {
    titre: "Détourner l'attention",
    corps: "Occupez vos mains ou votre tête quelques minutes : marchez un peu, appelez quelqu'un.",
    couleur: 'var(--color-nav)',
    couleurSoft: 'var(--color-nav-soft)',
  },
  detendre: {
    titre: 'Se détendre — respirez',
    corps: 'Suivez le cercle : inspirez en le regardant grandir, expirez quand il se resserre.',
    couleur: 'var(--color-confort)',
    couleurSoft: 'var(--color-confort-soft)',
  },
  eau: {
    titre: "D'eau",
    corps: "Buvez un verre d'eau, lentement, en petites gorgées.",
    couleur: 'oklch(55% 0.10 200)',
    couleurSoft: 'oklch(55% 0.10 200 / .16)',
  },
};

/**
 * Forme de l'app (P18/S4, planche 9 de `design/maquettes/corrections-revue.html`) : chaque D mène à un
 * geste. « Se détendre » lance Respirer, « Détourner l'attention » propose Jouer ou Regarder, « D'eau »
 * dit le verre à boire ; « Différer » garde sa phrase. Les outils s'ouvrent par `onOuvrirOutil`.
 */
const CORPS_EAU_APP = "Buvez un grand verre d'eau, lentement.";
const OUTIL_RESPIRER = 'outil-respiration';
// à revalider (Thibault) : libellés des deux gestes de « Détourner l'attention » (titres des outils).
const GESTES_DETOURNER: ReadonlyArray<{ id: string; libelle: string }> = [
  { id: 'outil-jouer', libelle: 'Jouer' },
  { id: 'outil-regarder', libelle: 'Regarder' },
];
// à revalider (Thibault) : le bouton qui termine l'exercice quand on veut, et le temps passé.
const TERMINER_EXERCICE = "Terminer l'exercice";
const PASSEES = 'passées';

// Consignes raccourcies pour la carte imprimée (une ligne) — distinctes du corps affiché à
// l'écran dans D_INFO. Textes de l'écran et de la carte : validés en bloc à la G1 du 2026-12-12
// (docs/patient/L4-apprendre.md §C), qui remplace le gel de plans/extensions-tabac/X2.md.
// Garde-fou : src/content/tabac/outils.test.ts (aucune durée d'envie, aucune promesse).
const FICHE_D_CONSIGNES: Record<DKey, string> = {
  differer: 'Attendez encore un peu : l’envie finit par redescendre.',
  detourner: 'Occupez vos mains ou votre tête quelques minutes.',
  detendre: 'Respirez calmement, en suivant le cercle.',
  eau: 'Buvez un verre d’eau, lentement.',
};

interface Point {
  x: number;
  y: number;
}

interface CubicSegment {
  p0: Point;
  c1: Point;
  c2: Point;
  p1: Point;
}

const WAVE_SEGMENTS: CubicSegment[] = [
  { p0: { x: 10, y: 110 }, c1: { x: 90, y: 110 }, c2: { x: 120, y: 20 }, p1: { x: 190, y: 20 } },
  { p0: { x: 190, y: 20 }, c1: { x: 280, y: 20 }, c2: { x: 300, y: 95 }, p1: { x: 400, y: 100 } },
  { p0: { x: 400, y: 100 }, c1: { x: 470, y: 103 }, c2: { x: 500, y: 108 }, p1: { x: 570, y: 110 } },
];

const WAVE_BG_PATH =
  'M10,110 C90,110 120,20 190,20 C280,20 300,95 400,100 C470,103 500,108 570,110';

function cubicPoint(seg: CubicSegment, t: number): Point {
  const mt = 1 - t;
  return {
    x: mt * mt * mt * seg.p0.x + 3 * mt * mt * t * seg.c1.x + 3 * mt * t * t * seg.c2.x + t * t * t * seg.p1.x,
    y: mt * mt * mt * seg.p0.y + 3 * mt * mt * t * seg.c1.y + 3 * mt * t * t * seg.c2.y + t * t * t * seg.p1.y,
  };
}

function wavePoint(progress: number): Point {
  const p = Math.max(0, Math.min(1, progress));
  const scaled = p * WAVE_SEGMENTS.length;
  let idx = Math.floor(scaled);
  if (idx >= WAVE_SEGMENTS.length) idx = WAVE_SEGMENTS.length - 1;
  const localT = Math.min(1, scaled - idx);
  return cubicPoint(WAVE_SEGMENTS[idx], localT);
}

function wavePathUpTo(progress: number): string {
  const steps = 40;
  const count = Math.max(1, Math.round(steps * Math.max(0.02, progress)));
  let d = '';
  for (let i = 0; i <= count; i++) {
    const p = (i / count) * progress;
    const pt = wavePoint(p);
    d += (i === 0 ? 'M' : ' L') + pt.x.toFixed(1) + ',' + pt.y.toFixed(1);
  }
  return d;
}

function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Forme de l'app seulement (P12/S15 ; `docs/patient/BRIEF.md`, « Animations à reprendre ») : sous le
 * cercle de « Se détendre », le mot de la phase, repris de « Respirer », à la place de la consigne
 * fixe. Une demi-période de `etp-breathe-outil` chacun (le cercle grandit, puis se resserre) ; monté
 * avec le cercle, il part avec lui. Sous « réduire les animations », le cercle s'arrête et les mots
 * continuent d'alterner : ce sont eux qui donnent le rythme.
 */
const MOTS_DE_LA_PHASE = ['Inspirez…', 'Expirez…'] as const;
const DEMI_PERIODE_MS = 5000;

function MotDeLaPhase() {
  const [indice, setIndice] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIndice((i) => 1 - i), DEMI_PERIODE_MS);
    return () => window.clearInterval(id);
  }, []);
  return <p data-vague="phase">{MOTS_DE_LA_PHASE[indice]}</p>;
}

interface VagueCravingProps {
  /** Retour à la grille des outils. */
  onBack: () => void;
  /**
   * Forme de l'app patient (P11/S9 ; `docs/patient/BRIEF.md`, planche 2-A des outils) : l'outil
   * s'ouvre sur l'exercice lancé (pas d'écran de repos, pas de bouton de retour : le cadre de l'app
   * porte les sorties) ; les quatre D en grille, la carte d'un D sous la grille ; à la fin,
   * « Recommencer » reçoit le focus, la carte et le numéro (lien `tel:`) ; la carte imprimable
   * enchaîne l'étape 3 sur les parades. L'aspect vient de l'app (attributs `data-vague`).
   * Absente (consultation) : rendu d'avant, inchangé (`renduConsultation.test.tsx`).
   */
  formeApp?: boolean;
  /**
   * Fin de l'exercice (P16/S2) : appelé une fois chaque fois que l'exercice arrive au bout — l'app y
   * fait passer « J'ai terminé » au plein. Dans l'app, depuis P18/S4, l'exercice se termine quand on
   * veut (« Terminer l'exercice ») : c'est là qu'il est appelé. Absent (consultation) : rien ne change.
   */
  onFin?: () => void;
  /**
   * Ouvre un autre outil de l'app (P18/S4, forme de l'app seulement) : « Se détendre » lance Respirer,
   * « Détourner l'attention » propose Jouer ou Regarder. Absent : chaque D garde sa carte d'avant.
   */
  onOuvrirOutil?: (id: string) => void;
}

/**
 * Outil interactif « Laisser passer la vague — les 4D » (`outil-vague-4d`).
 * Déplacé depuis l'ancien module `craving` (plans/boite-a-outils/S2.md) : phases idle/active/done,
 * minuteur d'exercice, 4D, animation de respiration, fiche « Ma carte anti-envie ».
 * Textes : L4 §C (G1 du 2026-12-12), le même dans l'app et en consultation.
 */
export default function VagueCraving({ onBack, formeApp = false, onFin, onOuvrirOutil }: VagueCravingProps) {
  const [phase, setPhase] = useState<Phase>(formeApp ? 'active' : 'idle');
  const [timeLeft, setTimeLeft] = useState(DUREE_EXERCICE);
  // Forme de l'app (P18/S4) : le temps passé, qui monte sans fin — jamais un compte à rebours, qui se
  // lirait comme la durée de l'envie.
  const [ecoule, setEcoule] = useState(0);
  // Un seul D actif à la fois : l'activer superpose son contenu sur la vague ;
  // le désactiver (reclic) revient à « aucun D actif » et laisse la vague dégagée.
  const [activeD, setActiveD] = useState<DKey | null>(null);
  const [selectedDs, setSelectedDs] = useState<Set<DKey>>(new Set());
  const [ficheOpen, setFicheOpen] = useState(false);
  // Pause (S6, plans/recette-outils-2026-08) : une interruption pendant l'exercice ne doit
  // plus obliger à repartir de zéro. Arrêt/relance de l'intervalle plutôt que de sauter
  // des ticks, pour garder un décompte précis.
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const recommencerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Forme de l'app : le décompte part à l'ouverture (un seul départ, planche 2-A).
    if (formeApp) scheduleTick();
    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
    // Montage seulement : `formeApp` ne change pas pendant la vie de l'outil.
  }, []);

  // Forme de l'app : à la fin du décompte, le focus va à « Recommencer » (D17).
  useEffect(() => {
    if (formeApp && phase === 'done') recommencerRef.current?.focus();
  }, [formeApp, phase]);

  // La fin du décompte, signalée à qui la demande (l'app) ; sans `onFin`, cet effet ne fait rien.
  const onFinRef = useRef(onFin);
  onFinRef.current = onFin;
  useEffect(() => {
    if (phase === 'done') onFinRef.current?.();
  }, [phase]);

  function scheduleTick() {
    intervalRef.current = window.setInterval(() => {
      // Forme de l'app : le temps passé monte ; l'exercice ne s'arrête pas de lui-même.
      if (formeApp) {
        setEcoule((s) => s + 1);
        return;
      }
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
    setTimeLeft(DUREE_EXERCICE);
    setEcoule(0);
    setActiveD(null);
    scheduleTick();
  }

  /** Forme de l'app : l'exercice se termine quand on veut (P18/S4). */
  function terminer() {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setPaused(false);
    setActiveD(null);
    setPhase('done');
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
    setTimeLeft(DUREE_EXERCICE);
    setActiveD(null);
  }

  function selectD(id: DKey) {
    setActiveD((prev) => (prev === id ? null : id));
  }

  function toggleSelectedD(id: DKey) {
    setSelectedDs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const progress = 1 - timeLeft / DUREE_EXERCICE;
  const dot = wavePoint(progress);
  const wavePath = wavePathUpTo(progress);

  const ficheParades = (
    <div className={styles.ficheDList}>
      {D_ORDER.map((id) => {
        const info = D_INFO[id];
        const checked = selectedDs.has(id);
        const itemStyle = {
          '--d-color': info.couleur,
          '--d-soft': info.couleurSoft,
        } as CSSProperties;
        return (
          <label
            key={id}
            className={`${styles.ficheDItem}${checked ? ` ${styles.ficheDItemActive}` : ''}`}
            style={itemStyle}
          >
            <input
              type="checkbox"
              data-no-print
              checked={checked}
              onChange={() => toggleSelectedD(id)}
            />
            <span className={styles.ficheDTexte}>
              <strong className={styles.ficheDTitre}>{info.titre}</strong>
              <span className={styles.ficheDConsigne}>{FICHE_D_CONSIGNES[id]}</span>
            </span>
          </label>
        );
      })}
    </div>
  );

  const ficheFooter = (
    <p className="fiche-filrouge">
      C'est la fumée qui rend malade. C'est le manque qui fait fumer. Et le manque, ça se
      traite.
    </p>
  );

  const ficheContact = (
    <div className="fiche-bloc">
      <div className="fiche-contact">
        <p>En parler — Tabac Info Service</p>
        <span className="fiche-contact-numero">39 89</span>
      </div>
    </div>
  );

  if (formeApp) {
    const indication = paused
      ? 'En pause.'
      : activeD
        ? 'Touchez à nouveau le D actif pour revenir à la vague'
        : "Touchez un D pour agir — il aide à tenir pendant le pic de l'envie";
    // « Se détendre » lance Respirer quand l'app sait l'ouvrir (P18/S4) ; sinon, sa carte d'avant.
    const toucherD = (id: DKey) => {
      if (id === 'detendre' && onOuvrirOutil) onOuvrirOutil(OUTIL_RESPIRER);
      else selectD(id);
    };
    return (
      <div className={styles.module} data-vague="app">
        {phase === 'active' && (
          <div data-vague="exercice">
            <h2 data-vague="titre">Laissez passer la vague</h2>
            {/* La courbe entière, sans repère de temps (P18/S4) : ni point qui avance, ni graduation. */}
            <div data-vague="courbe">
              <svg viewBox="0 0 580 130" preserveAspectRatio="xMidYMid meet" className={styles.svg} aria-hidden="true">
                <path d={WAVE_BG_PATH} className={styles.waveProgress} />
              </svg>
            </div>
            <p data-vague="decompte">
              {formatClock(ecoule)} {PASSEES}
            </p>

            <div data-vague="grille">
              {D_ORDER.map((id) => {
                const info = D_INFO[id];
                const dStyle = { '--d-color': info.couleur, '--d-soft': info.couleurSoft } as CSSProperties;
                return (
                  <button
                    key={id}
                    type="button"
                    data-vague="d"
                    style={dStyle}
                    onClick={() => toucherD(id)}
                    aria-pressed={activeD === id}
                  >
                    {info.titre}
                  </button>
                );
              })}
            </div>

            {activeD &&
              (() => {
                const info = D_INFO[activeD];
                const carteStyle = { '--d-color': info.couleur, '--d-soft': info.couleurSoft } as CSSProperties;
                return (
                  <div data-vague="carte-d" style={carteStyle} role="status">
                    <p data-vague="carte-d-titre">{info.titre}</p>
                    <p>{activeD === 'eau' ? CORPS_EAU_APP : info.corps}</p>
                    {activeD === 'detourner' && onOuvrirOutil && (
                      <div className={styles.gestes} data-vague="gestes">
                        {GESTES_DETOURNER.map((geste) => (
                          <button
                            key={geste.id}
                            type="button"
                            className="btn btn--ghost"
                            onClick={() => onOuvrirOutil(geste.id)}
                          >
                            {geste.libelle}
                            <ChevronRight size={18} aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    )}
                    {activeD === 'detendre' && (
                      <div className={styles.respiration} data-vague="respiration">
                        <svg viewBox="0 0 120 120" className={styles.respirationSvg} aria-hidden="true">
                          <circle cx="60" cy="60" r="42" className={styles.respirationOutline} />
                          <circle cx="60" cy="60" r="22" className={styles.respirationCercle} />
                        </svg>
                        <MotDeLaPhase />
                      </div>
                    )}
                  </div>
                );
              })()}

            <p data-vague="indication">{indication}</p>
            <div className={`${styles.ficheButtonRow} ${styles.actionsApp}`}>
              {paused ? (
                <button type="button" className="btn btn--primary" onClick={reprendre}>
                  Reprendre
                </button>
              ) : (
                <button type="button" className="btn btn--ghost" onClick={pause}>
                  Pause
                </button>
              )}
              <button type="button" className="btn btn--ghost" onClick={terminer}>
                {TERMINER_EXERCICE}
              </button>
            </div>
          </div>
        )}

        {/* Annonce de la fin au lecteur d'écran (D17) : la zone existe avant que le texte n'arrive. */}
        <div data-vague="annonce" aria-live="polite">
          {phase === 'done' && (
            <>
              <h2 data-vague="titre">Fin de l'exercice.</h2>
              <p data-vague="texte-fin">
                Si l'envie est encore là, vous pouvez recommencer. Elle peut revenir plus tard : à
                chaque fois, elle finit par redescendre.
              </p>
            </>
          )}
        </div>

        {phase === 'done' && (
          <div data-vague="fin">
            <button type="button" className="btn btn--ghost" ref={recommencerRef} onClick={start}>
              Recommencer
            </button>
            <button type="button" data-vague="lien" onClick={() => setFicheOpen(true)}>
              Préparer ma carte ›
            </button>
            <div data-vague="encart">
              <p>En parler — Tabac Info Service</p>
              <a className="btn btn--primary" href="tel:3989" data-appel="">
                Appeler le 39 89
              </a>
            </div>
          </div>
        )}

        {ficheOpen && (
          <FicheOverlay
            eyebrow="PROGRAMME ETP · SEVRAGE TABAGIQUE"
            titre="Ma carte anti-envie"
            footer={ficheFooter}
            onClose={() => setFicheOpen(false)}
          >
            {/* `data-carte-app` : l'app y accroche l'aspect de la carte (pied, lignes de consultation). */}
            <div className="fiche-bloc" data-carte-app="">
              <span className="fiche-bloc-eyebrow">La boucle de l'envie</span>
              <div className="fiche-signaletique">
                <div className="fiche-signaletique-etape">
                  <span className="fiche-signaletique-num">1</span>
                  <p>L'envie monte</p>
                </div>
                <div className="fiche-signaletique-etape">
                  <span className="fiche-signaletique-num">2</span>
                  <p>Elle finit par redescendre, même sans fumer</p>
                </div>
                <div className="fiche-signaletique-etape">
                  <span className="fiche-signaletique-num">3</span>
                  <p>Pendant ce temps :</p>
                </div>
              </div>
              {/* L'étape 3 enchaîne sur les parades, sans bloc à part (D20). */}
              <span className="fiche-bloc-eyebrow">Mes parades — cochez vos préférées</span>
              {ficheParades}
            </div>
            {ficheContact}
          </FicheOverlay>
        )}
      </div>
    );
  }

  return (
    <div className={styles.module}>
      <button type="button" className={styles.backBtn} onClick={onBack}>
        <ChevronLeft aria-hidden="true" /> Retour aux outils
      </button>

      <p className={styles.intro}>
        L'envie de fumer est une vague : elle monte, atteint un pic, puis finit par redescendre,
        même sans cigarette, même si elle peut revenir. Les 4D aident à tenir pendant ce temps.
      </p>

      {phase === 'idle' && (
        <div className={`${styles.centerCard} card`}>
          <p className={styles.centerTitle}>Une envie arrive ?</p>
          <button type="button" className="btn btn--primary" onClick={start}>
            J'ai une envie de fumer
          </button>
          <p className={styles.centerHint}>L'exercice dure 3 minutes.</p>
        </div>
      )}

      {phase === 'active' && (
        <div className={`${styles.activeCard} card`}>
          <div className={styles.activeHeader}>
            <p className={styles.activeTitle}>Laissez passer la vague</p>
            <p className={styles.clock}>{formatClock(timeLeft)}</p>
          </div>

          <div className={styles.overlayZone}>
            <div className={styles.stage}>
              <svg viewBox="0 0 580 130" preserveAspectRatio="xMidYMid meet" className={styles.svg}>
                <path d={WAVE_BG_PATH} className={styles.waveBg} />
                <path d={wavePath} className={styles.waveProgress} />
                <circle cx={dot.x} cy={dot.y} r={13} className={styles.markerHalo} />
                <circle cx={dot.x} cy={dot.y} r={7} className={styles.marker} />
              </svg>
            </div>

            {activeD &&
              (() => {
                const info = D_INFO[activeD];
                const isDetendre = activeD === 'detendre';
                const overlayStyle = {
                  '--d-color': info.couleur,
                  '--d-soft': info.couleurSoft,
                } as CSSProperties;
                return (
                  <div
                    id="vague-d-overlay"
                    className={styles.dOverlay}
                    style={overlayStyle}
                    role="status"
                  >
                    <p className={styles.dOverlayTitre}>{info.titre}</p>
                    <p className={styles.dOverlayCorps}>{info.corps}</p>
                    {isDetendre && (
                      <div className={styles.respiration}>
                        <svg viewBox="0 0 120 120" className={styles.respirationSvg} aria-hidden="true">
                          <circle cx="60" cy="60" r="42" className={styles.respirationOutline} />
                          <circle cx="60" cy="60" r="22" className={styles.respirationCercle} />
                        </svg>
                        <p className={styles.respirationHint}>
                          Inspirez 5s en le regardant grandir, expirez 5s
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}
          </div>

          <div className={styles.dRow}>
            {D_ORDER.map((id) => {
              const info = D_INFO[id];
              const active = activeD === id;
              const pillStyle = {
                '--d-color': info.couleur,
                '--d-soft': info.couleurSoft,
              } as CSSProperties;
              return (
                <button
                  key={id}
                  type="button"
                  className={`${styles.dPill}${active ? ` ${styles.dPillActive}` : ''}`}
                  style={pillStyle}
                  onClick={() => selectD(id)}
                  aria-pressed={active}
                >
                  {info.titre}
                </button>
              );
            })}
          </div>
          <p className={styles.dHint}>
            {paused
              ? 'En pause.'
              : activeD
                ? 'Touchez à nouveau le D actif pour revenir à la vague'
                : "Touchez un D pour agir — il aide à tenir pendant le pic de l'envie"}
          </p>

          <div className={styles.ficheButtonRow}>
            {paused ? (
              <button type="button" className="btn btn--primary" onClick={reprendre}>
                Reprendre
              </button>
            ) : (
              <button type="button" className="btn btn--ghost" onClick={pause}>
                Pause
              </button>
            )}
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className={`${styles.centerCard} card`}>
          <p className={styles.doneTitle}>Fin de l'exercice.</p>
          <p className={styles.doneText}>
            Si l'envie est encore là, vous pouvez recommencer. Elle peut revenir plus tard : à
            chaque fois, elle finit par redescendre.
          </p>
          <button type="button" className="btn btn--primary" onClick={reset}>
            Recommencer
          </button>
        </div>
      )}

      {phase !== 'active' && (
        <div className={styles.ficheButtonRow}>
          <button type="button" className="btn btn--ghost" onClick={() => setFicheOpen(true)}>
            Préparer ma carte
          </button>
        </div>
      )}

      <p className={styles.aparte}>
        En parler — Tabac Info Service <strong>39 89</strong>.
      </p>

      {ficheOpen && (
        <FicheOverlay
          eyebrow="PROGRAMME ETP · SEVRAGE TABAGIQUE"
          titre="Ma carte anti-envie"
          footer={ficheFooter}
          onClose={() => setFicheOpen(false)}
        >
          <div className="fiche-bloc">
            <span className="fiche-bloc-eyebrow">La boucle de l'envie</span>
            <div className="fiche-signaletique">
              <div className="fiche-signaletique-etape">
                <span className="fiche-signaletique-num">1</span>
                <p>L'envie monte</p>
              </div>
              <div className="fiche-signaletique-etape">
                <span className="fiche-signaletique-num">2</span>
                <p>Elle finit par redescendre, même sans fumer</p>
              </div>
              <div className="fiche-signaletique-etape">
                <span className="fiche-signaletique-num">3</span>
                <p>Pendant ce temps :</p>
              </div>
            </div>
          </div>

          <div className="fiche-bloc">
            <span className="fiche-bloc-eyebrow">Mes parades — cochez vos préférées</span>
            {ficheParades}
          </div>

          {ficheContact}
        </FicheOverlay>
      )}
    </div>
  );
}
