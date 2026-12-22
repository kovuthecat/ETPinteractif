import { useState } from 'react';
import { bulleAMontrer, COMPRIS, type EspaceBulle } from './bulles';
import { fermerBulle, lireBullesVues } from './etat';
import styles from './ouverture.module.css';

interface BulleProps {
  espace: EspaceBulle;
  /** Autre chose occupe l'écran (le choix du compagnon) : la bulle attend la visite suivante. */
  occupe?: boolean;
}

/**
 * La bulle d'explication d'un espace (P22/S10, planche 4 A de `design/maquettes/audit-2026-12.html`).
 * Non modale : posée dans le fil de la page, elle ne recouvre ni la carte principale ni la barre du
 * bas, et ne prend pas le focus. « Compris » la ferme pour de bon ; rien à dire : rien de rendu.
 */
export default function Bulle({ espace, occupe = false }: BulleProps) {
  const [vues, setVues] = useState(lireBullesVues);
  const texte = bulleAMontrer(espace, vues, occupe);
  if (texte === null) return null;
  return (
    <div className={styles.bulle} data-bulle={espace}>
      <p className={styles.bulleTexte} role="status">
        {texte}
      </p>
      <button type="button" className={styles.bulleCompris} onClick={() => setVues(fermerBulle(espace))}>
        {COMPRIS}
      </button>
    </div>
  );
}
