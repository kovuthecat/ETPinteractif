import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Section « Les limites » (plan P12, S12 ; idée de la maquette, planche 5, sans correction) : une
 * main levée qui demande conseil, face à un soignant ; à côté, un téléphone, sans numéro écrit. Le
 * ton est celui de la demande de conseil, jamais celui de l'alarme : le bloc d'alerte de l'écran
 * garde seul sa couleur d'alerte, ce dessin se place avant lui (jamais entre son titre et son texte).
 *
 * Mouvement : la main se lève vers le soignant, puis l'écran du téléphone s'éclaire doucement. Image
 * fixe : la main levée, le téléphone à côté.
 */
function ProtocoleLimites({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      <rect className={styles.cSol} x="24" y="170" width="272" height="8" rx="4" />
      {/* la personne, à gauche, la main levée */}
      <rect className={styles.cBleuFonce} x="74" y="138" width="10" height="32" rx="5" />
      <rect className={styles.cBleuFonce} x="90" y="138" width="10" height="32" rx="5" />
      <rect className={styles.cBleu} x="70" y="92" width="34" height="52" rx="12" />
      <circle className={styles.cEncre} cx="87" cy="74" r="13" />
      <g className={styles.liBras}>
        <rect className={styles.cBleuFonce} x="106" y="58" width="8" height="46" rx="4" />
        <circle className={styles.cRose} cx="110" cy="54" r="8" />
      </g>
      {/* le soignant, à droite, tourné vers elle */}
      <rect className={styles.cVertFonce} x="164" y="138" width="10" height="32" rx="5" />
      <rect className={styles.cVertFonce} x="178" y="138" width="10" height="32" rx="5" />
      <rect className={styles.cVert} x="158" y="92" width="34" height="52" rx="12" />
      <rect className={styles.cFond} x="172" y="108" width="6" height="18" rx="2" />
      <rect className={styles.cFond} x="166" y="114" width="18" height="6" rx="2" />
      <circle className={styles.cEncre} cx="175" cy="74" r="13" />
      {/* le téléphone, à côté : un écran vide, aucun numéro */}
      <path className={styles.tTirets} d="M198 112 C208 108 216 112 222 122" />
      <ellipse className={`${styles.cHalo} ${styles.liHalo}`} cx="242" cy="140" rx="34" ry="44" />
      <rect className={styles.cEncre} x="226" y="112" width="32" height="58" rx="8" />
      <rect className={styles.cCiel} x="231" y="120" width="22" height="36" rx="4" />
      <circle className={styles.cGris} cx="242" cy="163" r="2.5" />
    </svg>
  );
}

/** Vignette : la main levée, le soignant et le téléphone (toute la hauteur). */
export const DESSIN_PROTOCOLE_LIMITES: DessinPatient = { Dessin: ProtocoleLimites, vignette: '62 0 196 196' };
