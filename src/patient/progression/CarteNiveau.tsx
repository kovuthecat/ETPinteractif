import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { ChoixDetailParcours } from '../monCompagnon/ChoixDetail';
import type { Progression } from './points';
import styles from './progression.module.css';

/** Réglage de Mon parcours (§M, réponse G1 n° 13), mot pour mot. */
export const AFFICHER_POINTS = 'Afficher mes points et niveaux';

/** La ligne repliée, après « Niveau n · » (P16/S4, mot de la maquette, planche 7). */
// à revalider (Thibault)
export const AFFICHER_MES_POINTS = 'afficher mes points';

/** « 86 points », « 1 point », « 0 point ». */
function enPoints(n: number): string {
  return n <= 1 ? `${n} point` : `${n} points`;
}

interface CarteNiveauProps {
  progression: Progression;
  /** Réglage « Afficher mes points et niveaux » (vrai par défaut). */
  afficher: boolean;
  onReglage: (afficher: boolean) => void;
  /** Le titre de la carte (`h2`), en tête ; absent : pas de titre. */
  titre?: string;
  /** Une phrase sous le titre ; absente : rien. */
  phrase?: string;
  /** Le compagnon choisi, déjà dessiné : la figure principale de la carte ; absent sans compagnon. */
  compagnon?: ReactNode;
  /** La ligne « Changer de compagnon › » ou « Choisir mon compagnon › », sous le compagnon. */
  ligneCompagnon?: ReactNode;
  /** La ligne des points dépliée d'emblée (rendus de test) ; repliée par défaut. */
  deplieeAuDepart?: boolean;
}

/**
 * La carte du compagnon et du niveau, sur la dernière pierre de Mon parcours (P16/S4, planche 7 de
 * `patient-canevas.html` ; décision du 2026-12-15, `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`).
 *
 * Le compagnon est la figure principale (P10/S3 le tenait à gauche des chiffres) : en grand, animé,
 * avec le choix des détails dus sous lui (P10/S4, `ChoixDetailParcours`, qui lit lui-même la mémoire
 * du compagnon) et sa ligne de choix ou de changement.
 *
 * **Niveau et points sont repliés par défaut** (le choix du 2026-12-11, visibles d'office, est
 * défait) : une ligne « Niveau 3 · afficher mes points ⌄ » (`aria-expanded`) déplie le chiffre des
 * points, la jauge vers le niveau suivant, « Prochain niveau à 175 points » et le réglage
 * « Afficher mes points et niveaux ». Replier est une affaire d'affichage : le réglage et sa valeur
 * enregistrée ne changent pas. Repliés, les points ne sont pas dans le rendu.
 *
 * Réglage à faux : comportement d'avant conservé — ni niveau ni points, seulement le réglage, sous
 * la main pour les rouvrir ; le compagnon et sa ligne restent (aucun chiffre dans l'image). Masqués,
 * les points continuent de s'accumuler ; réaffichés, ils reviennent tels quels.
 *
 * Il y a toujours un niveau suivant (pas de dernier niveau) ; la jauge ne se vide jamais, puisque
 * les points ne baissent jamais (`points.ts`).
 */
export default function CarteNiveau({
  progression,
  afficher,
  onReglage,
  titre,
  phrase,
  compagnon,
  ligneCompagnon,
  deplieeAuDepart = false,
}: CarteNiveauProps) {
  const id = useId();
  const [depliee, setDepliee] = useState(deplieeAuDepart);
  const { points, niveau, seuilNiveau, seuilSuivant } = progression;
  const part = Math.min(1, Math.max(0, (points - seuilNiveau) / (seuilSuivant - seuilNiveau)));

  const reglage = (
    <label className={styles.reglage} htmlFor={`${id}-reglage`}>
      <input
        id={`${id}-reglage`}
        type="checkbox"
        className={styles.reglageCase}
        checked={afficher}
        onChange={(e) => onReglage(e.target.checked)}
      />
      <span>{AFFICHER_POINTS}</span>
    </label>
  );

  return (
    <section className={`${styles.carte} card`} aria-labelledby={titre !== undefined ? `${id}-titre` : undefined}>
      {titre !== undefined && (
        <h2 id={`${id}-titre`} className={styles.carteTitre}>
          {titre}
        </h2>
      )}
      {phrase !== undefined && <p className={styles.petit}>{phrase}</p>}
      {compagnon && (
        <>
          <div className={styles.compagnonGrand}>{compagnon}</div>
          {/* Les détails dus, sous le compagnon (P10/S4), chiffres masqués compris. */}
          <ChoixDetailParcours />
        </>
      )}
      {ligneCompagnon}
      {afficher ? (
        <>
          <button
            type="button"
            className={styles.repli}
            aria-expanded={depliee}
            aria-controls={depliee ? `${id}-points` : undefined}
            onClick={() => setDepliee((d) => !d)}
          >
            <span>
              Niveau {niveau} · {AFFICHER_MES_POINTS}
            </span>
            <ChevronDown size={18} aria-hidden="true" className={styles.repliChevron} />
          </button>
          {depliee && (
            <div id={`${id}-points`} className={styles.pile}>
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
            </div>
          )}
        </>
      ) : (
        reglage
      )}
    </section>
  );
}
