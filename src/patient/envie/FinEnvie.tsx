import { useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CurseurEnvie } from './EnteteEnvie';
import { avancer, enregistrerGestes, fleche, questionVisible, type ActionFin, type EtatFin } from './parcours';
import {
  DEBUTS_DE_PHRASE,
  GARDER,
  OUI,
  PAS_CETTE_FOIS,
  PAS_MAINTENANT,
  PHRASE_ENVIE,
  PHRASE_OUI,
  PHRASE_PAS_CETTE_FOIS,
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
}

/** Un début de phrase placé dans le champ : sans ses points de suspension, prêt à être continué. */
function amorce(debut: string): string {
  return `${debut.replace(/…$/, '')} `;
}

/**
 * Fin d'une envie (P7/S11, `L3-tenir-ajouts.md` §J points 2-3, §K point 2), après « J'ai
 * terminé » ou le retour d'un outil ouvert en mode envie. Deux écrans :
 *  1. le second curseur « Et maintenant ? » (ou « Passer ») ; « 6 → 3 » et la phrase unique si les
 *     deux curseurs ont une valeur ; puis « Cette envie, vous l'avez laissée passer sans fumer ? » ;
 *  2. la phrase de la réponse, puis « Ce que j'ai remarqué » (« Garder », « Pas maintenant »), le
 *     même après « Oui » et après « Pas cette fois ».
 * Les gestes s'enregistrent à chaque pas (`parcours.ts`) ; les chiffres du curseur restent ici,
 * le temps de l'écran.
 */
export default function FinEnvie({ depart, onFini }: FinEnvieProps) {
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
        <p className={`${styles.phrase} ${styles.carte} card`} role="status">
          {etat.reponse === 'oui' ? PHRASE_OUI : PHRASE_PAS_CETTE_FOIS}
        </p>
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
      {!etat.apresPasse && (
        <CurseurEnvie
          question={QUESTION_APRES}
          valeur={etat.apres}
          onChange={(valeur) => agir({ type: 'regler', valeur })}
          onPasser={() => agir({ type: 'passer' })}
        />
      )}
      {deuxChiffres !== null && (
        <div className={`${styles.carte} card`} aria-live="polite">
          <p className={styles.fleche}>{deuxChiffres}</p>
          <p className={styles.phrase}>{PHRASE_ENVIE}</p>
        </div>
      )}
      {questionVisible(etat) && (
        <section className={`${styles.carte} card`} aria-labelledby={idQuestion}>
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
