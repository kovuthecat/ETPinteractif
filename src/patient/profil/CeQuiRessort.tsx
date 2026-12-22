import { EN_MOTS_CDS, EN_MOTS_HORN, dominantesHorn, dominantsCds, scoreCds } from '../tests/moteur';
import type { Passation } from '../tests/reponses';
import styles from './profil.module.css';

/** Questionnaires dont le résultat se dit en mots (le Q-MAT rend ses réponses une à une). */
export type TestEnMots = 'cds' | 'horn';

// à revalider (Thibault) : les deux titres (décision du 2026-12-22, point 17) et la phrase neutre
export const TITRE_CE_QUI_RESSORT: Record<TestEnMots, string> = {
  cds: 'Ce qui pèse le plus pour vous',
  horn: 'Ce que la cigarette vous apporte surtout',
};
const RIEN_NE_RESSORT = 'Dans vos réponses, rien ne ressort plus que le reste.';

/**
 * Formulations de ce qui ressort d'une passation stockée ; `[]` si rien ne se détache, `null` si le
 * questionnaire ne donne pas de résultat (CDS hors de ses conditions de validité).
 */
export function ceQuiRessort(test: TestEnMots, passation: Passation): string[] | null {
  if (test === 'horn') return dominantesHorn(passation.valeurs)?.map((d) => EN_MOTS_HORN[d]) ?? null;
  // Mêmes conditions que le score : sans score calculable, pas de résultat.
  if (scoreCds(passation.valeurs, passation.conditions) === null) return null;
  return dominantsCds(passation.valeurs)?.map((id) => EN_MOTS_CDS[id]) ?? null;
}

/** La liste en mots, ou la phrase neutre. Partagée par l'écran de résultat et « Mon profil ». */
export default function CeQuiRessort({ formulations }: { formulations: readonly string[] }) {
  if (formulations.length === 0) return <p className={styles.texte}>{RIEN_NE_RESSORT}</p>;
  return (
    <ul className={styles.ressort}>
      {formulations.map((f) => (
        <li key={f}>{f}</li>
      ))}
    </ul>
  );
}
