import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, Plus } from 'lucide-react';
import { MOTIVATION_SEED } from '../../features/tabac/motivation/data';
import { surChangementDonnees } from '../lib/storage';
import envieStyles from '../envie/envie.module.css';
import QuestionRepartie from '../questions/QuestionRepartie';
import {
  cocher,
  decocher,
  ecrireMotivations,
  lireMotivations,
  relances,
  type Motivations,
} from './motivations';
import styles from './MesMotivations.module.css';

interface MesMotivationsProps {
  /** Retour à Mes outils (« précédent »), ou à la carte « Mes raisons » depuis le parcours. */
  onBack: () => void;
  /** Libellé du bouton de retour ; « Mes outils » par défaut. */
  libelleRetour?: string;
}

/** Mention d'un curseur pas encore réglé (planche 6-A, mot de la maquette). */
export const A_REGLER = 'À régler : touchez la piste';

type Echelle = 'importance' | 'confiance';

interface EchelleDef {
  id: Echelle;
  question: string;
  label: string;
  note: 'noteImportance' | 'noteConfiance';
}

const ECHELLES: EchelleDef[] = [
  {
    id: 'importance',
    question: "À quel point est-ce important pour vous de fumer moins ou d'arrêter ?",
    label: 'Importance de changer, de 0 à 10',
    note: 'noteImportance',
  },
  {
    id: 'confiance',
    question: 'À quel point vous sentez-vous capable / confiant(e) ?',
    label: 'Confiance en sa capacité de changer, de 0 à 10',
    note: 'noteConfiance',
  },
];

/**
 * « Mes motivations » : raisons d'arrêter (graines à cocher + raisons libres) et deux échelles
 * 0-10 (importance, confiance) avec leurs relances. Gardé sur l'appareil, relu à chaque
 * changement global des données (effacement, restauration). Depuis P17/S5, c'est la vue
 * « Modifier » du parcours guidé (`ParcoursMotivations`) : décocher une raison la retire de
 * l'essentiel et garde ce qui en a été écrit (`decocher`).
 */
export default function MesMotivations({ onBack, libelleRetour = 'Mes outils' }: MesMotivationsProps) {
  const [etat, setEtat] = useState<Motivations>(() => lireMotivations());
  const [nouvelle, setNouvelle] = useState('');

  useEffect(() => surChangementDonnees(() => setEtat(lireMotivations())), []);

  const maj = useCallback((fn: (m: Motivations) => Motivations) => {
    setEtat((prev) => {
      const suivant = fn(prev);
      ecrireMotivations(suivant);
      return suivant;
    });
  }, []);

  const libres = etat.raisons.filter((r) => !MOTIVATION_SEED.includes(r));

  function basculerGraine(graine: string) {
    maj((m) => (m.raisons.includes(graine) ? decocher(m, graine) : cocher(m, graine)));
  }

  function ajouterLibre() {
    const texte = nouvelle.trim();
    if (!texte) return;
    maj((m) => cocher(m, texte));
    setNouvelle('');
  }

  function retirerLibre(raison: string) {
    maj((m) => decocher(m, raison));
  }

  return (
    <div className={styles.screen}>
      <div className={styles.backRow}>
        <button type="button" className="btn btn--ghost" onClick={onBack}>
          <ChevronLeft size={18} aria-hidden="true" />
          {libelleRetour}
        </button>
      </div>

      <h1 className={styles.titre}>Mes motivations</h1>
      {/* à revalider (Thibault) : phrase d'introduction */}
      <p className={styles.intro}>
        Vos raisons de changer, et où vous en êtes aujourd'hui. À votre rythme, sans jugement : vous pouvez
        revenir ici quand les choses changent.
      </p>

      <section className={`${styles.bloc} card`} aria-labelledby="mm-raisons">
        <h2 id="mm-raisons" className={styles.blocTitre}>
          Mes raisons
        </h2>
        <ul className={styles.liste}>
          {MOTIVATION_SEED.map((graine) => {
            const coche = etat.raisons.includes(graine);
            return (
              <li key={graine}>
                <label className={`${styles.ligne}${coche ? ` ${styles.ligneCochee}` : ''}`}>
                  <input type="checkbox" checked={coche} onChange={() => basculerGraine(graine)} />
                  <span>{graine}</span>
                </label>
              </li>
            );
          })}
          {/* Une raison ajoutée est une carte cochée, comme les autres (planche 6-A, D45) : la décocher
              la retire — elle n'a pas de place dans la liste proposée. */}
          {libres.map((raison, i) => (
            <li key={`${raison}-${i}`}>
              <label className={`${styles.ligne} ${styles.ligneCochee}`}>
                <input type="checkbox" checked onChange={() => retirerLibre(raison)} />
                <span className={styles.texteLigne}>{raison}</span>
              </label>
            </li>
          ))}
        </ul>
        <form
          className={styles.ajout}
          onSubmit={(e) => {
            e.preventDefault();
            ajouterLibre();
          }}
        >
          <input
            type="text"
            className={styles.champ}
            maxLength={80}
            value={nouvelle}
            placeholder="Une autre raison…"
            aria-label="Ajouter une raison"
            onChange={(e) => setNouvelle(e.target.value)}
          />
          <button type="submit" className="btn btn--primary" disabled={nouvelle.trim() === ''}>
            <Plus size={16} aria-hidden="true" />
            Ajouter
          </button>
        </form>
      </section>

      {ECHELLES.map((e) => {
        const valeur = etat[e.id];
        const r = valeur === undefined ? null : relances(valeur);
        return (
          <section key={e.id} className={`${styles.bloc} card`} aria-labelledby={`mm-${e.id}`}>
            <h2 id={`mm-${e.id}`} className={styles.blocTitre}>
              {e.question}
            </h2>
            <div className={styles.echelle}>
              {/* Même curseur que celui de l'envie (`envie.module.css`) : tant que la personne n'a rien
                  réglé, ni bouton sur la piste, ni chiffre (planche 6-A, D41). */}
              <input
                type="range"
                min={0}
                max={10}
                step={1}
                className={`${envieStyles.curseur}${valeur === undefined ? ` ${envieStyles.curseurVide}` : ''}`}
                value={valeur ?? 5}
                aria-label={e.label}
                aria-valuetext={valeur === undefined ? 'pas encore réglé' : `${valeur} sur 10`}
                onChange={(ev) => {
                  const v = Number(ev.target.value);
                  maj((m) => ({ ...m, [e.id]: v }));
                }}
                onClick={(ev) => {
                  // Un appui à l'endroit exact de la valeur interne ne déclenche pas `change` : le clic la prend.
                  if (valeur === undefined) {
                    const v = Number(ev.currentTarget.value);
                    maj((m) => ({ ...m, [e.id]: v }));
                  }
                }}
              />
              <p className={styles.valeur} aria-hidden="true">
                {valeur === undefined ? (
                  ''
                ) : (
                  <>
                    {valeur}
                    <span className={styles.unite}>/10</span>
                  </>
                )}
              </p>
            </div>
            <div className={styles.bornes} aria-hidden="true">
              <span>0</span>
              {valeur === undefined && <span className={styles.vide}>{A_REGLER}</span>}
              <span>10</span>
            </div>
            {r && (
              <>
                <div className={styles.relances} aria-live="polite">
                  {r.bas && <p className={styles.relance}>{r.bas}</p>}
                  {r.haut && <p className={styles.relance}>{r.haut}</p>}
                </div>
                {/* à revalider (Thibault) : zone de réponse aux relances */}
                <textarea
                  className={styles.note}
                  rows={3}
                  maxLength={400}
                  value={etat[e.note]}
                  placeholder="Vos réponses, si vous le souhaitez…"
                  aria-label="Ma réponse"
                  onChange={(ev) => {
                    const t = ev.target.value;
                    maj((m) => ({ ...m, [e.note]: t }));
                  }}
                />
              </>
            )}
          </section>
        );
      })}

      {/* Questions sur la motivation, sous les échelles ; ne rend rien quand il n'y en a plus. */}
      <div className={styles.question}>
        <QuestionRepartie test="qmat" />
      </div>
    </div>
  );
}
