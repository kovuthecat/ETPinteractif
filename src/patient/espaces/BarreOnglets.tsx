import { BookOpen, Compass, Route, Sun, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Espace } from '../navigation';
import styles from './BarreOnglets.module.css';

interface BarreOngletsProps {
  actif: Espace;
  onChange: (espace: Espace) => void;
  /**
   * « Envie », la case centrale (P16/S1) : un bouton d'action, pas un espace — il EMPILE l'écran
   * d'envie sur l'écran courant (`ouvrirEnvie`), pour que la fin de l'envie ramène d'où l'on vient.
   */
  onEnvie: () => void;
}

interface Onglet {
  espace: Espace;
  libelle: string;
  Icon: LucideIcon;
}

// Libellés de la barre (décision du 2026-12-22, « Écrans » point 8) : « Accueil » ouvre Aujourd'hui,
// « Outils » et « Parcours » sont les noms courts de « Mes outils » et « Mon parcours » (titres des écrans).
const AVANT: readonly Onglet[] = [
  { espace: 'aujourdhui', libelle: 'Accueil', Icon: Sun },
  { espace: 'comprendre', libelle: 'Comprendre', Icon: BookOpen },
];
const APRES: readonly Onglet[] = [
  { espace: 'outils', libelle: 'Outils', Icon: Wrench },
  { espace: 'parcours', libelle: 'Parcours', Icon: Route },
];

// à revalider (Thibault) : libellé de la case centrale
export const LIBELLE_ENVIE = 'Envie';

/**
 * Barre fixe en bas d'écran, cinq cases : Accueil · Comprendre · Envie · Outils · Parcours.
 * Visible sur tous les écrans, sous-écrans compris, sauf ceux que `barreVisible` exclut
 * (présentation, dossier en plein écran, outil ouvert). « Envie » n'a jamais `aria-current` : ce
 * n'est pas un endroit où l'on est, c'est un geste.
 */
export default function BarreOnglets({ actif, onChange, onEnvie }: BarreOngletsProps) {
  const onglet = ({ espace, libelle, Icon }: Onglet) => {
    const estActif = espace === actif;
    return (
      <li key={espace} className={styles.item} data-espace={espace}>
        <button
          type="button"
          className={`${styles.onglet}${estActif ? ` ${styles.actif}` : ''}`}
          aria-current={estActif ? 'page' : undefined}
          onClick={() => onChange(espace)}
        >
          <Icon size={22} strokeWidth={estActif ? 2.4 : 2} aria-hidden="true" />
          <span className={styles.libelle}>{libelle}</span>
        </button>
      </li>
    );
  };

  return (
    <nav className={styles.barre} aria-label="Espaces">
      <ul className={styles.liste}>
        {AVANT.map(onglet)}
        <li className={styles.item}>
          <button type="button" className={styles.envie} onClick={onEnvie}>
            <Compass size={22} strokeWidth={2.4} aria-hidden="true" />
            <span className={styles.libelle}>{LIBELLE_ENVIE}</span>
          </button>
        </li>
        {APRES.map(onglet)}
      </ul>
    </nav>
  );
}
