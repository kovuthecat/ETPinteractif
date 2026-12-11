import { useId } from 'react';
import type { Progression } from './points';
import styles from './progression.module.css';

/** Réglage de Mon parcours (§M, réponse G1 n° 13), mot pour mot. */
export const AFFICHER_POINTS = 'Afficher mes points et niveaux';

/** « 86 points », « 1 point », « 0 point ». */
function enPoints(n: number): string {
  return n <= 1 ? `${n} point` : `${n} points`;
}

interface CarteNiveauProps {
  progression: Progression;
  /** Réglage « Afficher mes points et niveaux » (vrai par défaut). */
  afficher: boolean;
  onReglage: (afficher: boolean) => void;
}

/**
 * La carte du niveau, dans Mon parcours (maquette `L3-tenir-ajouts.html`, planche 4, variante A) :
 * « Niveau 3 », « 86 points », une jauge vers le niveau suivant, « Prochain niveau à 175 points ».
 * Il y a toujours un niveau suivant (pas de dernier niveau) ; la jauge ne se vide jamais, puisque
 * les points ne baissent jamais (`points.ts`). Ce que débloque un niveau n'est pas cadré : rien.
 *
 * Le réglage reste sous la main dans les deux cas : masqués, points et niveau disparaissent de
 * l'écran et continuent de s'accumuler ; réaffichés, ils reviennent tels quels.
 */
export default function CarteNiveau({ progression, afficher, onReglage }: CarteNiveauProps) {
  const idReglage = useId();
  const { points, niveau, seuilNiveau, seuilSuivant } = progression;
  const part = Math.min(1, Math.max(0, (points - seuilNiveau) / (seuilSuivant - seuilNiveau)));

  const reglage = (
    <label className={styles.reglage} htmlFor={idReglage}>
      <input
        id={idReglage}
        type="checkbox"
        className={styles.reglageCase}
        checked={afficher}
        onChange={(e) => onReglage(e.target.checked)}
      />
      <span>{AFFICHER_POINTS}</span>
    </label>
  );

  if (!afficher) return <div className={`${styles.carte} card`}>{reglage}</div>;

  return (
    <section className={`${styles.carte} card`} aria-label={`Niveau ${niveau}`}>
      <div className={styles.niveauLigne}>
        <span className={styles.niveau}>Niveau {niveau}</span>
        <span className={styles.points}>{enPoints(points)}</span>
      </div>
      <div
        className={styles.jauge}
        role="progressbar"
        aria-label={`Vers le niveau ${niveau + 1}`}
        aria-valuemin={seuilNiveau}
        aria-valuemax={seuilSuivant}
        aria-valuenow={points}
      >
        <span className={styles.jaugeRemplie} style={{ width: `${Math.round(part * 100)}%` }} />
      </div>
      <p className={styles.petit}>Prochain niveau à {enPoints(seuilSuivant)}</p>
      {reglage}
    </section>
  );
}
