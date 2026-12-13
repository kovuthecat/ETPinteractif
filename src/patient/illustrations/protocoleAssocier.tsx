import type { DessinPatient } from '.';
import styles from './illustrations.module.css';

/**
 * Section « Associer deux formes » (plan P12, S12 ; dessin de la maquette, planche 4) : un patch et
 * une pastille ; sous le patch, une bande calme et continue ; quand une flamme d'envie surgit, la
 * pastille répond par une petite vague rapide. Un seul patch, une seule pastille : le dessin ne dit
 * rien d'une quantité.
 *
 * Mouvement : la flamme d'envie naît, puis la vague se trace sous la pastille. Image fixe : la bande,
 * la flamme posée et la vague.
 */
function ProtocoleAssocier({ vue }: { vue: string }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      <rect className={styles.cFond} width="320" height="196" />
      {/* le patch : le fond stable */}
      <rect className={styles.cCig} x="46" y="28" width="62" height="62" rx="14" />
      <rect className={styles.cSol} x="57" y="39" width="40" height="40" rx="9" />
      {/* la pastille : la réponse à l'envie */}
      <rect className={styles.cBleu} x="176" y="44" width="54" height="32" rx="16" />
      <path className={styles.tTirets} d="M77 98 V136" />
      <path className={styles.tTirets} d="M205 82 L196 108" />
      {/* la bande calme du patch, et la vague rapide de la pastille */}
      <path className={styles.tCalme} d="M24 154 H296" />
      <path
        className={`${styles.tVite} ${styles.paVague}`}
        pathLength="1"
        d="M130 154 C154 154 160 122 180 122 C200 122 206 154 230 154"
      />
      {/* la petite flamme d'envie */}
      <g className={styles.paFlamme}>
        <path className={styles.cFlamme} d="M156 116 C144 110 144 98 156 82 C168 98 168 110 156 116 Z" />
        <path className={styles.cFlammeInt} d="M156 114 C150 110 150 104 156 96 C162 104 162 110 156 114 Z" />
      </g>
    </svg>
  );
}

/** Vignette : le patch, la pastille, la flamme et les deux lignes (toute la hauteur). */
export const DESSIN_PROTOCOLE_ASSOCIER: DessinPatient = { Dessin: ProtocoleAssocier, vignette: '38 0 196 196' };
