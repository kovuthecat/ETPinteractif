import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Section « Ajuster » (plan P12, S12 ; idée de la maquette, planche 5, sans correction) : une balance
 * douce qui penche, puis retrouve son équilibre après un petit ajout de patch d'un côté. D'un côté
 * la flamme de l'envie, de l'autre UN petit patch : ni graduation, ni série de patchs, rien qui dise
 * une dose — seulement l'équilibre que l'on cherche.
 *
 * Mouvement : la balance penche du côté de la flamme ; un patch arrive sur l'autre plateau et le
 * fléau se redresse. Image fixe : la balance à l'équilibre, le patch posé.
 */
function ProtocoleAjuster({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* le pied */}
      <rect className={styles.cSol} x="154" y="56" width="12" height="102" rx="4" />
      <rect className={styles.cSol} x="126" y="154" width="68" height="10" rx="5" />
      {/* le fléau */}
      <rect className={`${styles.cEncre} ${styles.ajFleau}`} x="90" y="53" width="140" height="6" rx="3" />
      <circle className={styles.cOr} cx="160" cy="56" r="7" />
      {/* le plateau de gauche : la flamme d'envie */}
      <g className={styles.ajPanG}>
        <path className={styles.tAiguille} d="M90 56 L72 112 M90 56 L108 112" />
        <rect className={styles.cBleuFonce} x="64" y="110" width="52" height="9" rx="4.5" />
        <path className={styles.cFlamme} d="M90 108 C78 102 78 90 90 74 C102 90 102 102 90 108 Z" />
        <path className={styles.cFlammeInt} d="M90 106 C84 102 84 96 90 88 C96 96 96 102 90 106 Z" />
      </g>
      {/* le plateau de droite : le petit patch ajouté */}
      <g className={styles.ajPanD}>
        <path className={styles.tAiguille} d="M230 56 L212 112 M230 56 L248 112" />
        <rect className={styles.cBleuFonce} x="204" y="110" width="52" height="9" rx="4.5" />
        <g className={styles.ajPetit}>
          <rect className={styles.cCig} x="219" y="88" width="22" height="22" rx="5" />
          <rect className={styles.cSol} x="225" y="94" width="10" height="10" rx="3" />
        </g>
      </g>
    </svg>
  );
}

/** Vignette : la balance, ses deux plateaux et son pied (toute la hauteur). */
export const DESSIN_PROTOCOLE_AJUSTER: DessinPatient = { Dessin: ProtocoleAjuster, vignette: '62 0 196 196' };
