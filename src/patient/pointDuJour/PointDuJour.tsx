import { ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { aujourdhui } from '../objectif/useObjectif';
import { ECRITURE_IMPOSSIBLE } from '../objectif/textes';
import { surChangementDonnees } from '../lib/storage';
import {
  ACCUSE,
  CONFIANCES,
  HUMEURS,
  MESSAGE_TRES_MAL,
  PASSER,
  QUESTION_CONFIANCE,
  QUESTION_HUMEUR,
  SOUS_TITRE,
  TITRE,
  VALIDER,
  aRepondu,
  aideAffichee,
  estDu,
  lignesAide,
  lirePointDuJour,
  passerEtGarder,
  repondreEtGarder,
  type EtatPointDuJour,
  type SegmentAide,
} from './etatPointDuJour';
import styles from './PointDuJour.module.css';

/**
 * Le point du jour a-t-il quelque chose à montrer (prédicat pur, P16/S1 — seule source de la
 * condition, lue aussi par la carte du moment d'Aujourd'hui) ? Répondu ou aide due : seulement
 * l'aide de « Très mal », ou « C'est noté. » pendant la visite où l'on vient de répondre
 * (`vientDeRepondre`, faux à l'arrivée sur l'écran). Sinon : la ligne repliée, tant qu'il est dû.
 */
export function pointDuJourAMontrer(etat: EtatPointDuJour, jour: string, vientDeRepondre = false): boolean {
  const aide = aideAffichee(etat, jour);
  if (aRepondu(etat, jour) || aide) return vientDeRepondre || aide;
  return estDu(etat, jour);
}

interface PointDuJourProps {
  /** Les questions se montrent d'emblée, sous un titre simple (carte « Ensuite » d'Aujourd'hui, P22/S7). */
  deplie?: boolean;
  /** Répondu ou passé : l'état du jour, et si l'appareil a refusé de l'écrire. */
  onFait?: (etat: EtatPointDuJour, ecritureImpossible: boolean) => void;
}

/**
 * « Le point du jour » : une ligne repliée sur Aujourd'hui (planche 5, variante A de
 * `design/maquettes/L3-tenir-ajouts.html`), qui s'ouvre sur deux questions facultatives.
 *
 * Aucun jour manqué, aucune courbe, aucune réaction qui juge la réponse : « C'est noté. », et rien
 * d'autre — sauf devant « Très mal », où le même message et les mêmes numéros s'affichent à chaque fois.
 * Disponible avec ou sans objectif ; ne rend rien quand il n'y a rien à montrer.
 */
export default function PointDuJour({ deplie = false, onFait }: PointDuJourProps) {
  const jour = aujourdhui();
  const [etat, setEtat] = useState<EtatPointDuJour>(lirePointDuJour);
  // Choix en cours, avant « Valider » : état local, jamais écrit.
  const [humeur, setHumeur] = useState<number | null>(null);
  const [confiance, setConfiance] = useState<number | null>(null);
  // Repliée à chaque affichage : état local, jamais persisté.
  const [ouverte, setOuverte] = useState(false);
  // « C'est noté. » ne se dit que pendant la visite où la personne vient de répondre.
  const [vientDeRepondre, setVientDeRepondre] = useState(false);
  const [ecritureImpossible, setEcritureImpossible] = useState(false);
  const corps = useRef<HTMLDivElement>(null);

  // Effacement ou restauration depuis « Mes données » : l'écran relit le disque.
  useEffect(
    () =>
      surChangementDonnees(() => {
        setEtat(lirePointDuJour());
        setVientDeRepondre(false);
      }),
    [],
  );

  // À l'ouverture, le focus passe sur les questions.
  useEffect(() => {
    if (ouverte) corps.current?.focus();
  }, [ouverte]);

  const repondu = aRepondu(etat, jour);
  const aide = aideAffichee(etat, jour);

  function valider() {
    if (humeur === null && confiance === null) return;
    const { etat: suivant, resultat } = repondreEtGarder(etat, jour, humeur, confiance);
    setEtat(suivant);
    setEcritureImpossible(!resultat.ok);
    setVientDeRepondre(true);
    onFait?.(suivant, !resultat.ok);
  }

  function passer() {
    const { etat: suivant, resultat } = passerEtGarder(etat, jour);
    setEtat(suivant);
    setEcritureImpossible(!resultat.ok);
    onFait?.(suivant, !resultat.ok);
  }

  // Rien à montrer : répondu (hors de la visite de la réponse) sans aide, ou « Pas aujourd'hui ».
  if (!pointDuJourAMontrer(etat, jour, vientDeRepondre)) return null;

  // Répondu : « C'est noté. » pendant la visite, et l'aide toute la journée si l'humeur est « Très mal ».
  if (repondu || aide) {
    return (
      <section className={`${styles.carte} card`} aria-label={TITRE}>
        {vientDeRepondre && (
          <p className={styles.accuse} role="status">
            {ACCUSE}
          </p>
        )}
        {aide && <AideTresMal />}
        {vientDeRepondre && ecritureImpossible && <p className={styles.explication}>{ECRITURE_IMPOSSIBLE}</p>}
      </section>
    );
  }

  // Dû : la ligne repliée (« Pas aujourd'hui » : plus rien jusqu'au lendemain, sans un mot).
  return (
    <section className={`${styles.carte} card`} aria-labelledby="point-du-jour-titre">
      {/* à revalider (Thibault) : titre de la carte (ligne repliée) */}
      <h2 id="point-du-jour-titre" className={styles.titre}>
        {deplie ? (
          TITRE
        ) : (
          <button
            type="button"
            className={styles.ligne}
            aria-expanded={ouverte}
            aria-controls="point-du-jour-corps"
            onClick={() => setOuverte((o) => !o)}
          >
            <span>{TITRE}</span>
            <ChevronRight size={20} aria-hidden="true" className={`${styles.chevron} ${ouverte ? styles.ouvert : ''}`} />
          </button>
        )}
      </h2>

      {(deplie || ouverte) && (
        <div id="point-du-jour-corps" ref={corps} tabIndex={-1} className={styles.corps}>
          <p className={styles.soustitre}>{SOUS_TITRE}</p>
          <Choix legende={QUESTION_HUMEUR} nom="point-du-jour-humeur" libelles={HUMEURS} valeur={humeur} onChange={setHumeur} />
          <Choix
            legende={QUESTION_CONFIANCE}
            nom="point-du-jour-confiance"
            libelles={CONFIANCES}
            valeur={confiance}
            onChange={setConfiance}
          />
          <div className={styles.actions}>
            <button
              type="button"
              className="btn btn--primary"
              disabled={humeur === null && confiance === null}
              onClick={valider}
            >
              {VALIDER}
            </button>
            <button type="button" className="btn btn--ghost" onClick={passer}>
              {PASSER}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

interface ChoixProps {
  legende: string;
  nom: string;
  libelles: readonly string[];
  valeur: number | null;
  onChange: (indice: number) => void;
}

/** Cinq réponses, aucune cochée d'avance : une réponse est un choix de la personne. */
function Choix({ legende, nom, libelles, valeur, onChange }: ChoixProps) {
  return (
    <fieldset className={styles.question}>
      <legend className={styles.legende}>{legende}</legend>
      <div className={styles.choix}>
        {libelles.map((libelle, i) => (
          <label key={libelle} className={styles.option} data-choisi={valeur === i}>
            <input
              type="radio"
              className={styles.radio}
              name={nom}
              checked={valeur === i}
              onChange={() => onChange(i)}
            />
            <span>{libelle}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Segment({ segment }: { segment: SegmentAide }) {
  if (typeof segment === 'string') return <>{segment}</>;
  return (
    <a className={styles.numero} href={segment.tel}>
      {segment.affichage}
    </a>
  );
}

/** « Très mal » : le message fixe, puis les numéros d'aide, qui s'appellent d'un appui. */
function AideTresMal() {
  return (
    <div className={styles.aide}>
      <p className={styles.message}>{MESSAGE_TRES_MAL}</p>
      {lignesAide().map((ligne, i) => (
        <p key={i} className={styles.message}>
          {ligne.map((segment, j) => (
            <Segment key={j} segment={segment} />
          ))}
        </p>
      ))}
    </div>
  );
}
