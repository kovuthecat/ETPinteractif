import { BookOpen, Route, Sun, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Espace } from '../navigation';
import styles from './BarreOnglets.module.css';

interface BarreOngletsProps {
  actif: Espace;
  onChange: (espace: Espace) => void;
}

// à revalider (Thibault) : libellés et icônes des quatre espaces
const ONGLETS: { espace: Espace; libelle: string; Icon: LucideIcon }[] = [
  { espace: 'aujourdhui', libelle: "Aujourd'hui", Icon: Sun },
  { espace: 'comprendre', libelle: 'Comprendre', Icon: BookOpen },
  { espace: 'outils', libelle: 'Mes outils', Icon: Wrench },
  { espace: 'parcours', libelle: 'Mon parcours', Icon: Route },
];

/** Barre d'onglets fixe en bas d'écran : visible sur tous les écrans, sous-écrans compris. */
export default function BarreOnglets({ actif, onChange }: BarreOngletsProps) {
  return (
    <nav className={styles.barre} aria-label="Espaces">
      <ul className={styles.liste}>
        {ONGLETS.map(({ espace, libelle, Icon }) => {
          const estActif = espace === actif;
          return (
            <li key={espace} className={styles.item}>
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
        })}
      </ul>
    </nav>
  );
}
