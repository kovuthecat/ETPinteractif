/**
 * Les mots des écrans de « Regarder » (P15/S8) : texte validé à la G1 du 2026-12-14, recopié mot
 * pour mot de `docs/patient/L3-regarder.md` (« Les mots des écrans »), une entrée par clé du doc, et
 * **uniquement** les clés retenues (« Ce que le code devra savoir », « Les mots des écrans »). Les
 * phrases des animations sont dans la définition de chacune (`<dossier>/index.ts`), recopiées des
 * tableaux du doc. Aucun composant n'écrit un mot en dur.
 *
 * Absents, voulus : `son-retenu` (en attente, ne s'affiche pas) et les trois clés de fin écartées.
 * Contrôle : `textes.test.ts`.
 */
export const TEXTES = {
  // Écran de choix (planche 1) : le titre, la durée juste dessous (arbitrage n° 3, a).
  'choix-titre': 'Que voulez-vous regarder ?',
  'choix-duree': 'Chaque séquence dure 3 minutes. Vous pouvez arrêter quand vous voulez.',

  // Le nom de chaque animation, et sa ligne (forme « liste », retenue) ; `…-fixe` en mouvement réduit.
  'nom-vague': 'La vague',
  'indice-vague': 'La mer monte, puis redescend.',
  'nom-ciel': 'Le ciel qui se dégage',
  'indice-ciel': "Une averse, puis le ciel s'ouvre.",
  'nom-jour': 'Le lever du jour',
  'indice-jour': 'La nuit, puis la lumière.',
  'nom-ronds': "Les ronds dans l'eau",
  'indice-ronds': "Touchez l'eau, si vous voulez.",
  'indice-ronds-fixe': 'Des ronds sur l\'eau.',
  'nom-pierres': 'Les pierres',
  'indice-pierres': 'Des pierres se posent. Touchez la pile, si vous voulez.',
  'indice-pierres-fixe': 'Des pierres se posent, une à une.',

  // Le bouton du son (planche 2) : l'icône et un mot ; nom accessible constant, état par `aria-pressed`.
  'son-coupe': 'Son coupé',
  'son-allume': 'Son allumé',
  'son-nom': 'Son',

  // La fin de la séquence, hors envie seulement (planche 5) : d'un seul bloc, sur le voile de la phrase.
  'fin-titre': 'La séquence est terminée.',
  'fin-hors-suite': 'Vous pouvez rester encore, ou terminer.',
} as const;

export type CleTexte = keyof typeof TEXTES;

/** Le nom d'une animation à l'écran de choix (`nom-<id>`). */
export function nomAnimation(id: string): string {
  return TEXTES[`nom-${id}` as CleTexte] ?? '';
}

/** La ligne d'une animation (`indice-<id>`) ; en mouvement réduit, sa variante `indice-<id>-fixe` s'il y en a une. */
export function indiceAnimation(id: string, mouvementReduit: boolean): string {
  const fixe = `indice-${id}-fixe`;
  if (mouvementReduit && fixe in TEXTES) return TEXTES[fixe as CleTexte];
  return TEXTES[`indice-${id}` as CleTexte] ?? '';
}
