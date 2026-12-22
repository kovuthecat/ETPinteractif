import { DOSSIERS, type Dossier } from '../../content/tabac/dossiers';
import { Illustration } from './illustrations';
import { ETIQUETTE_LU, TITRE_LISTE } from './textes';
import { useDossiersLus } from './useDossiersLus';
import styles from './dossiers.module.css';

interface ListeDossiersProps {
  /** Ouvre le dossier à son premier écran (la navigation empile l'entrée). */
  onOuvrir: (id: string) => void;
  /** Les dossiers du registre, dans son ordre, par défaut ; injectable pour les tests. */
  dossiers?: readonly Dossier[];
}

/**
 * Les dossiers dans le sommaire de Comprendre (« Forme arrêtée » §6, planche 5 B) : l'intertitre
 * « Pour comprendre », puis une tuile par dossier, deux par rangée — vignette, titre, et « Lu » s'il a
 * été lu. Pas d'écran de liste à part ; tous lisibles par tous, sans verrou, dans l'ordre de
 * `DOSSIERS`. Jamais de compteur (« 1 sur 4 ») : rien à compléter. Registre vide : rien.
 */
export default function ListeDossiers({ onOuvrir, dossiers = DOSSIERS }: ListeDossiersProps) {
  const { lu } = useDossiersLus();
  if (dossiers.length === 0) return null;

  return (
    <section className={styles.liste} aria-labelledby="titre-liste-dossiers">
      <h2 className={styles.intertitre} id="titre-liste-dossiers">
        {TITRE_LISTE}
      </h2>
      <ul className={styles.grille}>
        {dossiers.map((dossier) => (
          <li key={dossier.id}>
            <button type="button" className={styles.tuile} onClick={() => onOuvrir(dossier.id)}>
              <Illustration id={dossier.vignette} cadre={false} />
              <span>{dossier.titre}</span>
              {lu(dossier.id) && <span className={styles.lu}>{ETIQUETTE_LU}</span>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
