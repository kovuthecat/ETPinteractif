import { Check } from 'lucide-react';
import { useId } from 'react';
import { JALONS_ARRET } from '../../content/tabac/jalons';
import { jalonsAtteints, MINUTES_PAR_JOUR } from './regles';
import { ENTETE_FRISE, JALON_A_VENIR, JALON_ATTEINT, JALON_PROCHAIN, TITRE_FRISE } from './textes';
import styles from './reperes.module.css';

interface FriseProps {
  /** Jours civils depuis la date d'arrêt (`joursDepuisArret`), 0 le jour même. */
  jours: number;
}

/**
 * La frise des dix jalons de l'arrêt, dans le temps (maquette L3, planche 2, variante A). **Montée
 * seulement pour « j'ai arrêté »** : les deux autres objectifs ne l'importent pas. Texte commun de
 * chaque jalon (`src/content/tabac/jalons.ts`), tel quel, jamais les textes par zone de la
 * consultation (L3 §D point 2). Ancrée sur la date d'arrêt : une cigarette notée au carnet ne fait
 * reculer aucun jalon (G1 n° 10), d'où la phrase en tête.
 *
 * Trois états : atteint (rond plein, coche), le prochain (rond cerclé), à venir (rond en
 * pointillés, texte atténué). L'état est aussi dit au lecteur d'écran.
 */
export default function Frise({ jours }: FriseProps) {
  const id = useId();
  const atteints = new Set(jalonsAtteints(jours * MINUTES_PAR_JOUR, JALONS_ARRET));
  const prochain = JALONS_ARRET.find((j) => !atteints.has(j));

  return (
    <section className={`card ${styles.frise}`} aria-labelledby={`${id}-titre`}>
      <h2 id={`${id}-titre`} className={styles.blocTitre}>
        {TITRE_FRISE}
      </h2>
      <p className={styles.friseEntete}>{ENTETE_FRISE}</p>
      <ol className={styles.friseListe}>
        {JALONS_ARRET.map((j) => {
          const etat = atteints.has(j) ? 'atteint' : j === prochain ? 'prochain' : 'avenir';
          return (
            <li key={j.echeance} className={`${styles.jalon} ${styles[`jalon_${etat}`]}`} data-etat={etat}>
              <span className={styles.rond} aria-hidden="true">
                {etat === 'atteint' && <Check size={14} strokeWidth={3} />}
              </span>
              <div className={styles.jalonCorps}>
                <p className={styles.jalonEcheance}>
                  {j.echeance}
                  <span className={styles.srOnly}>
                    {' — '}
                    {etat === 'atteint' ? JALON_ATTEINT : etat === 'prochain' ? JALON_PROCHAIN : JALON_A_VENIR}
                  </span>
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
