/**
 * Les trois bulles d'explication (P22/S10 ; décision du 2026-12-22, « Écrans » point 4) : une par
 * espace, à la première arrivée, jamais revue une fois fermée par « Compris ». Logique pure : ce qui
 * est gardé sur l'appareil est lu et écrit par `etat.ts` (`CLE_BULLES`).
 */

export const ESPACES_BULLES = ['aujourdhui', 'comprendre', 'parcours'] as const;
export type EspaceBulle = (typeof ESPACES_BULLES)[number];

/** Phrases tirées de celles des écrans retirés de la présentation (P22/S1). */
export const TEXTES_BULLES: Readonly<Record<EspaceBulle, string>> = {
  // à revalider (Thibault)
  aujourdhui: 'Au centre de la barre, « Envie » lance tout de suite un exercice.',
  // à revalider (Thibault)
  comprendre: 'Les substituts, des situations courantes et de courts dossiers pour comprendre ce qui se passe.',
  // à revalider (Thibault)
  parcours: 'Votre objectif, votre carnet, et le chemin déjà fait. Pour tout effacer : la roue, puis « Mes données ».',
};

export const COMPRIS = 'Compris';

/** La valeur gardée, lue avec tolérance : les espaces connus, sans doublon ; pas une liste → `null`. */
export function bullesVuesDe(valeur: unknown): EspaceBulle[] | null {
  if (!Array.isArray(valeur)) return null;
  return ESPACES_BULLES.filter((espace) => valeur.includes(espace));
}

/** La phrase à montrer dans cet espace ; `null` : déjà vue, ou autre chose occupe l'écran. */
export function bulleAMontrer(espace: EspaceBulle, vues: readonly EspaceBulle[], occupe = false): string | null {
  return occupe || vues.includes(espace) ? null : TEXTES_BULLES[espace];
}

/** « Compris » : cet espace est vu, les autres ne bougent pas. */
export function marquerVue(vues: readonly EspaceBulle[], espace: EspaceBulle): EspaceBulle[] {
  return ESPACES_BULLES.filter((e) => e === espace || vues.includes(e));
}
