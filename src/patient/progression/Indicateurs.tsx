import { ChevronRight } from 'lucide-react';
import type { EtatObjectif, Jour } from '../objectif/objectif';
import RepereAccueil from '../objectif/RepereAccueil';
import { useSourcesIndicateurs } from './useSourcesIndicateurs';
import { valeursIndicateurs } from './valeursIndicateurs';
import { CHOISIR_MES_REPERES, reperesAffiches } from './victoires';
import styles from './progression.module.css';

interface IndicateursProps {
  etat: EtatObjectif;
  jour: Jour;
  /** Un appui sur le repère par défaut mène à Mon parcours. */
  onOuvrirParcours: () => void;
  /**
   * « Choisir mes repères » : Mon parcours, ouvert sur la liste des repères ; absent, pas de lien.
   * Aujourd'hui n'en passe plus (P18, planche 3) : le choix vit dans Mon parcours, sous « Ce que je
   * veux voir en ouvrant l'app ».
   */
  onChoisirReperes?: () => void;
}

/**
 * Les repères de l'accueil (`L3-tenir-ajouts.md` §N ; maquette `L3-tenir-ajouts.html`, planche 1,
 * variante C), sous les deux gestes : ceux que la personne a épinglés depuis Mon parcours, trois
 * au plus, que l'objectif courant propose et qui ont quelque chose à dire. Tant qu'aucun n'est
 * montrable (rien d'épinglé, ou plus rien que l'objectif propose), le seul repère par défaut de
 * l'objectif ; sans objectif, rien. Le lien « Choisir mes repères », s'il est passé, accompagne les deux cas.
 *
 * Le choix gardé n'est jamais modifié ici : un repère que l'objectif ne propose pas disparaît
 * sans un mot, et revient avec l'objectif d'avant.
 */
export default function Indicateurs({ etat, jour, onOuvrirParcours, onChoisirReperes }: IndicateursProps) {
  const { gestes, proposes, sources } = useSourcesIndicateurs(etat, jour);
  if (etat.objectif === null) return null;

  const ids = reperesAffiches(gestes.indicateurs, proposes);
  const lignes = valeursIndicateurs(ids, sources).filter((l) => l.valeur !== null);

  return (
    <>
      {lignes.length === 0 ? (
        <RepereAccueil etat={etat} jour={jour} onOuvrirParcours={onOuvrirParcours} />
      ) : (
        <section className={`card ${styles.reperes}`} aria-label="Mes repères">
          <dl className={styles.reperesListe}>
            {lignes.map((l) => (
              <div key={l.id} className={styles.repereLigne}>
                <dt className={styles.repereLibelle}>{l.libelle}</dt>
                <dd className={styles.repereValeur}>{l.valeur}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {onChoisirReperes && (
        <button type="button" className={`btn btn--tertiary ${styles.lienReperes}`} onClick={onChoisirReperes}>
          {CHOISIR_MES_REPERES}
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
