/**
 * Les mots des écrans de « Jouer » (P13/S6) : texte validé à la G1 du 2026-12-14, recopié mot pour
 * mot de `docs/patient/L3-jouer.md` (« Les mots des écrans »), une entrée par clé du doc, et
 * **uniquement** les clés retenues. Aucun autre mot ne s'écrit dans un jeu : un composant lit ses
 * mots ici, jamais en dur. Les variantes non retenues à l'arrêt du 2026-12-14 ne se codent pas
 * (doc, « Ce qui ne s'affiche pas »).
 *
 * Contrôle : `textes.test.ts` (interdits de `controleTextes.ts`, durées sans « envie », mots bannis,
 * textes écartés absents du dossier).
 */
export const TEXTES = {
  // Écran de choix (planche 1).
  'choix-titre': 'À quoi voulez-vous jouer ?',
  'choix-duree': 'Comptez environ 3 minutes. Vous pouvez arrêter quand vous voulez.',

  // Le nom de chaque jeu, et la ligne qui dit son geste (liste, planche 1-B).
  'nom-miroir': 'Dessin en miroir',
  'ligne-miroir': 'Tracez : le trait se répète.',
  'nom-relier': "Relier d'un trait",
  'ligne-relier': 'Un seul trait, par toutes les cases.',
  'nom-tuiles': 'Tuiles à pivoter',
  'ligne-tuiles': 'Touchez une tuile pour la tourner.',
  'nom-emboiter': 'Emboîter',
  'ligne-emboiter': "Posez les pièces ; une ligne pleine s'efface.",

  // Dans les jeux (planches 2 à 5) : le seul mot visible d'un jeu est celui d'un bouton.
  effacer: 'Effacer',

  // Noms lus par un lecteur d'écran (invisibles à l'écran) ; l'état passe par `aria-pressed`.
  'nom-surface-miroir': 'Surface de dessin',
  'nom-teinte-bleu': 'Teinte bleue',
  'nom-teinte-vert': 'Teinte verte',
  'nom-teinte-ocre': 'Teinte ocre',
  'nom-surface-relier': "Grille à relier d'un trait",
  'nom-surface-tuiles': 'Grille de tuiles',
  'nom-tuile': 'Tourner la tuile',
  'nom-surface-emboiter': 'Grille où poser les pièces',
  'nom-bac': 'Pièces à poser',

  // La fin d'une partie (planche 6-A) : le bouton sous le motif achevé, aucun autre mot.
  'autre-grille': 'Une autre grille',

  // Le repère des trois minutes (planche 7-B) : une phrase, une fois.
  'trois-minutes': 'Trois minutes. Vous pouvez continuer, ou terminer.',
} as const;

export type CleTexte = keyof typeof TEXTES;
