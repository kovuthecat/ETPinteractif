import { SECTIONS_PROTOCOLE, type SectionId } from '../../content/tabac/modulation';

/**
 * Titre d'écran d'une section du protocole : celui de `modulation.ts`, sauf l'écran « ajuster »,
 * qui porte le patch manipulable et s'appelle « Ajuster mon patch ». Partagé par l'écran
 * (`Protocole.tsx`) et par le titre de page (`navigation.ts`).
 */
// à revalider (Thibault) : titre de l'écran « ajuster »
export const TITRE_ECRAN_AJUSTER = 'Ajuster mon patch';

export function titreEcranSection(id: SectionId): string {
  if (id === 'ajuster') return TITRE_ECRAN_AJUSTER;
  return SECTIONS_PROTOCOLE.find((s) => s.id === id)?.titre ?? id;
}
