import Economies from './Economies';
import Frise from './Frise';
import type { EtatObjectif, Jour, SaisiePrix } from './objectif';
import { joursDepuisArret } from './regles';
import { dureeArretLegende, dureeArretNombre, repereArrete } from './textes';
import styles from './reperes.module.css';

interface RepereArreteProps {
  etat: EtatObjectif;
  jour: Jour;
  /** Dernière cigarette notée qui est un écart après l'arrêt, lue au carnet par l'appelant. */
  dernierEcart?: Date;
  onEnregistrerPrix: (saisie: SaisiePrix) => void;
}

/**
 * Mon parcours pour qui a déclaré avoir arrêté (L3 §D ; maquette L3, planches 1 et 2, variante A) :
 * la durée depuis la date d'arrêt, les euros non dépensés (ou l'invitation à donner ses chiffres),
 * puis la frise des dix jalons. Une cigarette notée ne change ni la durée ni les euros (G1 n° 10) ;
 * seule la frise en tient compte, pendant 72 h (« En cours », décision du 2026-12-23, point 9).
 */
export default function RepereArrete({ etat, jour, dernierEcart, onEnregistrerPrix }: RepereArreteProps) {
  const jours = joursDepuisArret(etat, jour);
  if (jours === undefined || etat.dateArret === undefined) return null;
  return (
    <div className={styles.repere}>
      <div className={styles.duo}>
        <div className={`card ${styles.chiffreCarte} ${styles.chiffreConfort}`}>
          {jours === 0 ? (
            <p className={styles.chiffreSeul}>{repereArrete(0)}</p>
          ) : (
            <p className={styles.chiffre}>
              <span className={styles.chiffreGros}>{dureeArretNombre(jours)}</span>{' '}
              <span className={styles.chiffreLegende}>{dureeArretLegende(etat.dateArret, jour)}</span>
            </p>
          )}
        </div>
        <Economies etat={etat} jour={jour} onEnregistrer={onEnregistrerPrix} />
      </div>
      <Frise jours={jours} dernierEcart={dernierEcart} />
    </div>
  );
}
