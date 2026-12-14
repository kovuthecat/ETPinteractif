import { Volume2, VolumeX } from 'lucide-react';
import { TEXTES } from './textes';
import styles from './regarder.module.css';

interface BoutonSonProps {
  allume: boolean;
  onBasculer: () => void;
}

/**
 * Le bouton du son (Forme arrêtée, planche 2) : un vrai bouton à bascule — l'icône et un mot
 * (« Son coupé » / « Son allumé »), nom accessible constant « Son », état porté par `aria-pressed`.
 * Pastille d'au moins 44 × 44 px, sur l'image, en bas à droite.
 */
export default function BoutonSon({ allume, onBasculer }: BoutonSonProps) {
  return (
    <button
      type="button"
      className={`${styles.son} ${allume ? styles.sonAllume : ''}`}
      aria-pressed={allume}
      aria-label={TEXTES['son-nom']}
      data-regarder="son"
      onClick={onBasculer}
    >
      {allume ? <Volume2 size={22} aria-hidden="true" /> : <VolumeX size={22} aria-hidden="true" />}
      <span>{allume ? TEXTES['son-allume'] : TEXTES['son-coupe']}</span>
    </button>
  );
}
