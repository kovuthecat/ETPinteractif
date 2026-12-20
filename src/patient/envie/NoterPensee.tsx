import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Check, PencilLine } from 'lucide-react';
import { useModalFocus } from '../../components/useModalFocus';
import { MAX_PENSEE_LIBRE } from '../pensees/pensees';
import {
  CONSIGNE_NOTER_PENSEE,
  FERMER,
  GARDER,
  INVITE_NOTER_PENSEE,
  NOTER_UNE_PENSEE,
  PENSEE_NOTEE,
} from '../pensees/textes';
import styles from './envie.module.css';

/**
 * « Noter une pensée-piège » en pleine envie (P21/S2, T2 ; décision
 * `docs/decisions/2026-12-20-app-patient-noter-pensee-sur-le-moment.md`, maquette
 * `pensee-sur-le-moment.html`, planches 1-A et 2-A ; textes `docs/patient/pensees-pieges.md`
 * § « En pleine envie : le bouton et la fenêtre »).
 *
 * Posé dans l'emplacement `enTete` du cadre, sous l'échelle — hors de la zone de l'outil : ni le bouton
 * ni la saisie ne comptent un geste de l'exercice. Le bouton ouvre une fenêtre par-dessus l'exercice,
 * qui reste monté et continue derrière. On n'y écrit que la pensée, jamais la réponse (elle se prépare à
 * froid, dans l'outil). Après « Garder », une ligne remplace le bouton tant que c'est le même exercice.
 *
 * Sans état de données : la pensée gardée part par `onGarder` (l'écran appelle `noterPensee`) ; `notee`
 * et `ouvert` viennent de l'écran (`PatientSituations`), qui retient une fin automatique de l'exercice
 * tant que la fenêtre est ouverte. Seul le brouillon vit dans la fenêtre : la fermer l'oublie.
 */
interface NoterPenseeProps {
  /** Une pensée a été gardée pendant cet exercice : la ligne remplace le bouton. */
  notee: boolean;
  /** La fenêtre est ouverte. */
  ouvert: boolean;
  onOuvrir: () => void;
  /** « Fermer » ou Échap : rien n'est gardé. */
  onFermer: () => void;
  /** « Garder » avec un texte non vide (déjà débarrassé de ses espaces de bord). */
  onGarder: (texte: string) => void;
}

export default function NoterPensee({ notee, ouvert, onOuvrir, onFermer, onGarder }: NoterPenseeProps) {
  const ligneRef = useRef<HTMLParagraphElement>(null);
  // Le bouton disparaît après « Garder » : le focus va à la ligne qui le remplace, et seulement à ce
  // moment-là (revenir à l'exercice, ligne déjà là, ne le déplace pas).
  const focusLigne = useRef(false);
  useEffect(() => {
    if (!notee || !focusLigne.current) return;
    focusLigne.current = false;
    ligneRef.current?.focus({ preventScroll: true });
  }, [notee]);

  return (
    <>
      {notee ? (
        <p ref={ligneRef} className={styles.penseeNotee} role="status" tabIndex={-1}>
          <Check size={18} aria-hidden="true" className={styles.penseeNoteeIcone} />
          {PENSEE_NOTEE}
        </p>
      ) : (
        <button type="button" className={`btn btn--ghost ${styles.noterPensee}`} aria-haspopup="dialog" onClick={onOuvrir}>
          <PencilLine size={18} aria-hidden="true" />
          {NOTER_UNE_PENSEE}
        </button>
      )}
      {ouvert && (
        <FenetrePensee
          onFermer={onFermer}
          onGarder={(texte) => {
            focusLigne.current = true;
            onGarder(texte);
          }}
        />
      )}
    </>
  );
}

/**
 * Ce que le clavier du téléphone recouvre du bas de l'écran (px) : la feuille se pose au-dessus. La
 * hauteur visible (`visualViewport`) suit le clavier, la mise en page fixe non (Chrome Android, iOS).
 */
function useBasMasque(): number {
  const [bas, setBas] = useState(0);
  useEffect(() => {
    const vue = typeof window === 'undefined' ? undefined : window.visualViewport;
    if (!vue) return;
    const suivre = () => setBas(Math.max(0, Math.round(window.innerHeight - vue.height - vue.offsetTop)));
    suivre();
    vue.addEventListener('resize', suivre);
    vue.addEventListener('scroll', suivre);
    return () => {
      vue.removeEventListener('resize', suivre);
      vue.removeEventListener('scroll', suivre);
    };
  }, []);
  return bas;
}

interface FenetrePenseeProps {
  onFermer: () => void;
  onGarder: (texte: string) => void;
}

/**
 * La fenêtre (planche 2-A) : une feuille posée en bas sur un voile, l'exercice visible au-dessus. Le
 * titre, la consigne, un champ seul (pas la liste des pensées : ne pas les faire relire en pleine envie),
 * « Garder » · « Fermer ». Fenêtre modale (`useModalFocus`) : focus initial sur le champ, Tab confiné,
 * Échap ferme, focus rendu au bouton. Toucher le voile ne ferme pas : un brouillon ne se perd pas d'un
 * geste maladroit.
 */
export function FenetrePensee({ onFermer, onGarder }: FenetrePenseeProps) {
  const idTitre = useId();
  const idConsigne = useId();
  const voileRef = useRef<HTMLDivElement>(null);
  const champRef = useRef<HTMLTextAreaElement>(null);
  const [brouillon, setBrouillon] = useState('');
  useModalFocus(voileRef, { open: true, onClose: onFermer, initialFocus: champRef });
  const bas = useBasMasque();

  const garder = (event?: FormEvent) => {
    event?.preventDefault();
    const texte = brouillon.trim();
    // À vide, rien n'est gardé et la fenêtre reste ouverte (même règle qu'« Ajouter » dans l'outil).
    if (texte === '') return;
    onGarder(texte);
  };

  return (
    <div ref={voileRef} className={styles.voilePensee}>
      <div
        className={styles.feuillePensee}
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitre}
        aria-describedby={idConsigne}
        style={bas > 0 ? { bottom: bas, maxHeight: `calc(100dvh - ${bas}px - 16px)` } : undefined}
      >
        <h2 id={idTitre} className={styles.feuillePenseeTitre}>
          {NOTER_UNE_PENSEE}
        </h2>
        <p id={idConsigne} className={styles.feuillePenseeConsigne}>
          {CONSIGNE_NOTER_PENSEE}
        </p>
        <form className={styles.feuillePenseeForm} onSubmit={garder}>
          <textarea
            ref={champRef}
            className={styles.champ}
            rows={3}
            maxLength={MAX_PENSEE_LIBRE}
            value={brouillon}
            placeholder={INVITE_NOTER_PENSEE}
            aria-label={INVITE_NOTER_PENSEE}
            onChange={(e) => setBrouillon(e.target.value)}
          />
          <div className={styles.actions}>
            <button type="submit" className="btn btn--primary" disabled={brouillon.trim() === ''}>
              {GARDER}
            </button>
            <button type="button" className="btn btn--ghost" onClick={onFermer}>
              {FERMER}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
