import { useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ChevronRight, Plus } from 'lucide-react';
import { EchelleEnvie } from './EcranEnvie';
import { avancer, enregistrerGestes, fleche, questionVisible, type ActionFin, type EtatFin } from './parcours';
import {
  DEBUTS_DE_PHRASE,
  GARDER,
  MON_PLAN_DE_SECOURS,
  NOTER_CETTE_CIGARETTE,
  OUI,
  PAS_CETTE_FOIS,
  PAS_MAINTENANT,
  PHRASE_ENVIE,
  PHRASE_OUI,
  PHRASE_PAS_CETTE_FOIS,
  PHRASE_PENSEES,
  QUESTION_APRES,
  QUESTION_TRAVERSEE,
  REMARQUE_SOUS_TITRE,
  REMARQUE_TITRE,
} from './textes';
import styles from './envie.module.css';

interface FinEnvieProps {
  /** État de départ, rendu par `sortirOutil` (étape `mesure`). */
  depart: EtatFin;
  /** Le parcours est fini : l'appelant ramène la personne d'où elle est partie. */
  onFini: () => void;
  /**
   * La phrase choisie pendant l'envie (identifiant de `PHRASES`), si elle en a dit une : elle devient le
   * moment déjà touché du carnet (P18/S5). Absente : le carnet s'ouvre sans pastille touchée.
   */
  momentChoisi?: string;
  /**
   * « Noter cette cigarette dans mon carnet » (après « Pas cette fois ») : ouvre le carnet, moment en
   * main. Absent : pas de proposition (un rendu qui n'a nulle part où mener ne montre pas le bouton).
   */
  onNoterCigarette?: (moment?: string) => void;
  /** « Mon plan de secours › » : absent si l'objectif n'est pas « J'ai arrêté » — alors pas de lien. */
  onPlanDeSecours?: () => void;
}

/** Un début de phrase placé dans le champ : sans ses points de suspension, prêt à être continué. */
function amorce(debut: string): string {
  return `${debut.replace(/…$/, '')} `;
}

/**
 * Fin d'une envie (P7/S11, `L3-tenir-ajouts.md` §J points 2-3, §K point 2), après « J'ai
 * terminé » ou le retour d'un outil ouvert en mode envie. Deux écrans :
 *  1. la seconde échelle « Et maintenant ? » — les mêmes onze cases qu'au début (P18/S5), facultatives ;
 *     « 6 → 3 » et la phrase unique si les deux échelles ont une valeur ; et, sans attendre,
 *     « Cette envie, vous l'avez laissée passer sans fumer ? » ;
 *  2. la phrase de la réponse, puis « Ce que j'ai remarqué » (« Garder », « Pas maintenant »), le
 *     même après « Oui » et après « Pas cette fois ». Après « Pas cette fois » seulement (P18/S5,
 *     planche 6), deux propositions facultatives sous la phrase : noter la cigarette (carnet ouvert
 *     avec le moment dit pendant l'envie) et, pour « J'ai arrêté », le plan de secours.
 * Les gestes s'enregistrent à chaque pas (`parcours.ts`) ; les chiffres de l'échelle restent ici,
 * le temps de l'écran.
 */
export default function FinEnvie({ depart, onFini, momentChoisi, onNoterCigarette, onPlanDeSecours }: FinEnvieProps) {
  const [etat, setEtat] = useState<EtatFin>(depart);
  const [texte, setTexte] = useState('');
  const idQuestion = useId();
  const idRemarque = useId();
  const champRef = useRef<HTMLTextAreaElement>(null);

  /**
   * Une amorce touchée (D44) : placée dans le champ, focus dedans et curseur au bout, pour que le
   * clavier du téléphone s'ouvre. Le focus se donne pendant le geste (sinon iOS n'ouvre pas le
   * clavier) : `flushSync` écrit la valeur avant, pour poser le curseur après elle.
   */
  function placerAmorce(debut: string) {
    const valeur = amorce(debut);
    flushSync(() => setTexte(valeur));
    const champ = champRef.current;
    if (!champ) return;
    champ.focus();
    champ.setSelectionRange(valeur.length, valeur.length);
  }

  function agir(action: ActionFin) {
    const pas = avancer(etat, action);
    enregistrerGestes(pas.gestes);
    setEtat(pas.etat);
    if (pas.etat.etape === 'fini') onFini();
  }

  if (etat.etape === 'remarque') {
    return (
      <>
        <div className={`${styles.carte} card`}>
          <p className={styles.phrase} role="status">
            {etat.reponse === 'oui' ? PHRASE_OUI : PHRASE_PAS_CETTE_FOIS}
          </p>
          {/* « Pas cette fois » : deux propositions, facultatives (planche 6) ; « Ce que j'ai remarqué » reste dessous. */}
          {etat.reponse === 'pas-cette-fois' && (onNoterCigarette !== undefined || onPlanDeSecours !== undefined) && (
            <div className={styles.propositions}>
              {onNoterCigarette !== undefined && (
                <button type="button" className="btn btn--primary" onClick={() => onNoterCigarette(momentChoisi)}>
                  <Plus size={16} aria-hidden="true" />
                  {NOTER_CETTE_CIGARETTE}
                </button>
              )}
              {onPlanDeSecours !== undefined && (
                <button type="button" className={`${styles.lien} ${styles.lienPlan}`} onClick={onPlanDeSecours}>
                  {MON_PLAN_DE_SECOURS}
                  <ChevronRight size={16} aria-hidden="true" className={styles.chevron} />
                </button>
              )}
            </div>
          )}
        </div>
        <section className={`${styles.carte} card`} aria-labelledby={idRemarque}>
          <h2 id={idRemarque} className={styles.question}>
            {REMARQUE_TITRE}
          </h2>
          <p className={styles.consigne}>{REMARQUE_SOUS_TITRE}</p>
          <div className={styles.puces}>
            {DEBUTS_DE_PHRASE.map((debut) => (
              <button key={debut} type="button" className={styles.puce} onClick={() => placerAmorce(debut)}>
                {debut}
              </button>
            ))}
          </div>
          <textarea
            ref={champRef}
            className={`${styles.champ} texte-saisi`}
            rows={3}
            maxLength={300}
            value={texte}
            aria-label={REMARQUE_TITRE}
            onChange={(e) => setTexte(e.target.value)}
          />
          <div className={styles.actions}>
            <button
              type="button"
              className="btn btn--primary"
              disabled={texte.trim() === ''}
              onClick={() => agir({ type: 'garder', texte })}
            >
              {GARDER}
            </button>
            <button type="button" className={styles.lien} onClick={() => agir({ type: 'pas-maintenant' })}>
              {PAS_MAINTENANT}
            </button>
          </div>
        </section>
      </>
    );
  }

  const deuxChiffres = fleche(etat);
  return (
    <>
      {/* La même échelle qu'au début (onze cases, facultative) : on voit d'un coup d'œil la différence. */}
      <div className={`${styles.carte} card`}>
        <EchelleEnvie question={QUESTION_APRES} valeur={etat.apres} onChoisir={(valeur) => agir({ type: 'regler', valeur })} />
      </div>
      {deuxChiffres !== null && (
        <div className={`${styles.carte} card`} aria-live="polite">
          <p className={styles.fleche}>{deuxChiffres}</p>
          <p className={styles.phrase}>{PHRASE_ENVIE}</p>
        </div>
      )}
      {questionVisible(etat) && (
        <section className={`${styles.carte} card`} aria-labelledby={idQuestion}>
          {/* Toujours là, curseurs remplis ou passés (`L3-tenir-ajouts.md` §J point 3, ajout du 2026-12-18). */}
          <p className={styles.phrase}>{PHRASE_PENSEES}</p>
          <h2 id={idQuestion} className={styles.question}>
            {QUESTION_TRAVERSEE}
          </h2>
          <div className={styles.actions}>
            {/* Deux réponses de même poids : « Pas cette fois » n'est pas un échec (§J point 3). */}
            <button type="button" className="btn btn--ghost" onClick={() => agir({ type: 'repondre', reponse: 'oui' })}>
              {OUI}
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => agir({ type: 'repondre', reponse: 'pas-cette-fois' })}
            >
              {PAS_CETTE_FOIS}
            </button>
          </div>
        </section>
      )}
    </>
  );
}
