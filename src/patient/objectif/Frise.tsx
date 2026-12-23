import { Check } from 'lucide-react';
import { useId } from 'react';
import { JALONS_ARRET } from '../../content/tabac/jalons';
import { jalonsAtteints, jalonsEnCours, MINUTES_PAR_JOUR } from './regles';
import {
  ENTETE_FRISE,
  JALON_A_VENIR,
  JALON_ATTEINT,
  JALON_EN_COURS,
  JALON_PROCHAIN,
  TITRE_FRISE,
} from './textes';
import styles from './reperes.module.css';

interface FriseProps {
  /** Jours civils depuis la date d'arrêt (`joursDepuisArret`), 0 le jour même. */
  jours: number;
  /** Date et heure de la dernière cigarette notée qui est un écart après l'arrêt ; absente : aucune. */
  dernierEcart?: Date;
}

/**
 * La frise des dix jalons de l'arrêt, dans le temps (maquette L3, planche 2, variante A). **Montée
 * seulement pour « j'ai arrêté »** : les deux autres objectifs ne l'importent pas. Texte commun de
 * chaque jalon (`src/content/tabac/jalons.ts`), tel quel, jamais les textes par zone de la
 * consultation (L3 §D point 2). Ancrée sur la date d'arrêt (G1 n° 10), d'où la phrase en tête :
 * une cigarette notée ne fait reculer ni le compte ni le prochain repère ; pendant 72 h, les
 * repères des trois premiers jours déjà atteints disent seulement « En cours » (`jalonsEnCours`,
 * décision du 2026-12-23, point 9).
 *
 * Quatre états : atteint (rond plein, coche), en cours (rond cerclé de vert, sans coche, dit « En
 * cours » à côté de l'échéance), le prochain (rond cerclé), à venir (rond en pointillés, texte
 * atténué). L'état est aussi dit au lecteur d'écran.
 */
export default function Frise({ jours, dernierEcart }: FriseProps) {
  const id = useId();
  const listeAtteints = jalonsAtteints(jours * MINUTES_PAR_JOUR, JALONS_ARRET);
  const atteints = new Set(listeAtteints);
  const enCours = new Set(jalonsEnCours(listeAtteints, dernierEcart, new Date()));
  const prochain = JALONS_ARRET.find((j) => !atteints.has(j));

  return (
    <section className={`card ${styles.frise}`} aria-labelledby={`${id}-titre`}>
      <h2 id={`${id}-titre`} className={styles.blocTitre}>
        {TITRE_FRISE}
      </h2>
      <p className={styles.friseEntete}>{ENTETE_FRISE}</p>
      <ol className={styles.friseListe}>
        {JALONS_ARRET.map((j) => {
          const etat = enCours.has(j)
            ? 'encours'
            : atteints.has(j)
              ? 'atteint'
              : j === prochain
                ? 'prochain'
                : 'avenir';
          return (
            <li key={j.echeance} className={`${styles.jalon} ${styles[`jalon_${etat}`]}`} data-etat={etat}>
              <span className={styles.rond} aria-hidden="true">
                {etat === 'atteint' && <Check size={14} strokeWidth={3} />}
              </span>
              <div className={styles.jalonCorps}>
                <p className={styles.jalonEcheance}>
                  {j.echeance}
                  {etat === 'encours' ? (
                    <>
                      <span className={styles.srOnly}>{' — '}</span>
                      <span className={styles.etiquetteEnCours}>{JALON_EN_COURS}</span>
                    </>
                  ) : (
                    <span className={styles.srOnly}>
                      {' — '}
                      {etat === 'atteint' ? JALON_ATTEINT : etat === 'prochain' ? JALON_PROCHAIN : JALON_A_VENIR}
                    </span>
                  )}
                </p>
                <p className={styles.jalonTexte}>{j.texte}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
