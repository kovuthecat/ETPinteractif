import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { CHOISIR, PHRASE_CARTE_COMPAGNON } from './CarteChoixCompagnon';
import type { IdCompagnon } from './catalogue';
import ChoixCompagnon from './ChoixCompagnon';
import { choisirCompagnon } from './etat';
import { useVueCompagnon } from './useCompagnon';
import styles from './monCompagnon.module.css';

export const CHOISIR_MON_COMPAGNON = 'Choisir mon compagnon';
export const CHANGER_DE_COMPAGNON = 'Changer de compagnon';
/**
 * Sans chiffre, pour rester vraie points masqués. La maquette disait « au niveau 3, comme
 * celui-ci » ; le chiffre est retiré. // à revalider (Thibault)
 */
export const PHRASE_CHANGER =
  'Celui que vous choisissez arrive au même stade que celui-ci. Rien ne se perd : si vous revenez à celui-ci, il revient tel quel, avec ses détails.';

interface EcranCompagnonProps {
  /** Retour à Mon parcours (aussi après « Choisir »). */
  onBack: () => void;
}

/**
 * L'écran « Choisir mon compagnon » / « Changer de compagnon », sous-écran de Mon parcours
 * (planche 8) : les vingt-quatre compagnons (quatre familles de six) au stade atteint, chacun avec ses propres détails, le compagnon
 * actuel marqué « le vôtre ». « Choisir » écrit le choix (`choisirCompagnon`, qui efface aussi
 * « Plus tard ») et ramène à Mon parcours. Aucun chiffre de niveau.
 */
export default function EcranCompagnon({ onBack }: EcranCompagnonProps) {
  const { etat, vue, modifier } = useVueCompagnon();
  const [selection, setSelection] = useState<IdCompagnon | null>(null);
  const aUnCompagnon = etat.choisi !== null;

  return (
    <div className={styles.ecran}>
      <button type="button" className={`btn btn--ghost ${styles.retour}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titreEcran}>{aUnCompagnon ? CHANGER_DE_COMPAGNON : CHOISIR_MON_COMPAGNON}</h1>
      <p className={styles.phrase}>{aUnCompagnon ? PHRASE_CHANGER : PHRASE_CARTE_COMPAGNON}</p>
      <ChoixCompagnon etat={etat} stade={vue.stade} selection={selection} onSelection={setSelection} />
      <div className={styles.actions}>
        <button
          type="button"
          className="btn btn--primary"
          disabled={selection === null}
          onClick={() => {
            if (selection === null) return;
            modifier((e) => choisirCompagnon(e, selection));
            onBack();
          }}
        >
          {CHOISIR}
        </button>
      </div>
    </div>
  );
}
