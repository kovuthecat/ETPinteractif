import type { FamilleId } from './victoires';
import styles from './progression.module.css';

/**
 * Un dessin simple par famille (24 × 24, au trait), posé dans le rond du badge. Écrits dans le
 * code : aucun fichier image, rien à ajouter au précache de l'app installée.
 */
const DESSINS: Record<FamilleId, string> = {
  // Une vague : l'envie qui monte et redescend.
  envies: 'M3 14c2.5 0 2.5-5 5-5s2.5 5 5 5 2.5-5 5-5 2.5 5 3 5',
  // Une boîte à outils.
  outils: 'M4 9h16v10H4z M9 9V6h6v3 M4 13h16',
  // Un fanion.
  defis: 'M7 21V4 M7 4h10l-2.5 4 2.5 4H7',
  // Un soleil.
  journees:
    'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M4.9 4.9l2.1 2.1 M17 17l2.1 2.1 M4.9 19.1L7 17 M17 7l2.1-2.1',
  // Un cadeau.
  recompense: 'M4 10h16v4H4z M6 14h12v6H6z M12 10v10 M12 10c-1.5-3.5-5-3.5-5-1.2S12 10 12 10s5-1 5-1.2-3.5-2.3-5 1.2',
  // Une feuille.
  ecologie: 'M5 19C5 11 11 5 19 5c0 8-6 14-14 14z M5 19l7-7',
};

interface BadgeProps {
  famille: FamilleId;
  /** Plein : victoire obtenue. Vide : la prochaine de la famille. */
  plein: boolean;
  /** Libellé de la victoire, lu par les lecteurs d'écran. */
  libelle: string;
}

/** Badge d'une victoire : un rond et le dessin de sa famille, plein ou vide ; `aria-label` = libellé. */
export default function Badge({ famille, plein, libelle }: BadgeProps) {
  return (
    <svg
      className={`${styles.badge} ${plein ? styles.badgePlein : styles.badgeVide}`}
      viewBox="0 0 48 48"
      width="48"
      height="48"
      role="img"
      aria-label={libelle}
      data-famille={famille}
      data-plein={plein}
    >
      <circle cx="24" cy="24" r="21" className={styles.badgeRond} />
      <path d={DESSINS[famille]} transform="translate(12 12)" className={styles.badgeDessin} />
    </svg>
  );
}
