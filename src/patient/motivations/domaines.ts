/**
 * Domaines du premier temps de « Mes motivations » (« Ce qui compte pour vous ») et leurs
 * suggestions — recopiés mot pour mot de `docs/patient/motivations-guidees.md` §A2, validé en G1
 * le 2026-12-15 (domaine « L'écologie » ajouté par Thibault à cette relecture).
 *
 * Les `graines` sont les raisons déjà dans la liste partagée avec la consultation
 * (`MOTIVATION_SEED`, lue, jamais modifiée) : chacune est rangée sous un domaine. Les
 * `suggestions` s'y ajoutent côté app seulement : des exemples de raisons, à la première personne,
 * que la personne retouche avant de les garder. Aucune n'est un fait de santé.
 */

export interface DomaineMotivation {
  id: string;
  /** Nom du domaine, affiché sur sa pastille. */
  nom: string;
  /** Raisons de `MOTIVATION_SEED` rangées sous ce domaine, mot pour mot. */
  graines: readonly string[];
  /** Suggestions ajoutées côté app (deux ou trois), modifiables avant d'être gardées. */
  suggestions: readonly string[];
}

export const DOMAINES: readonly DomaineMotivation[] = [
  {
    id: 'sante',
    nom: 'Ma santé, ma forme',
    graines: ['Ma santé', 'Mon souffle / ma forme'],
    suggestions: [
      "Monter les escaliers sans m'arrêter",
      'Marcher ou faire du sport plus longtemps',
      'Prendre soin de moi',
    ],
  },
  {
    id: 'proches',
    nom: 'Mes proches',
    graines: ['Mes proches'],
    suggestions: [
      'Que mes proches ne respirent plus ma fumée',
      'Donner un autre exemple à mes enfants',
      'Rester avec les autres au lieu de sortir fumer',
    ],
  },
  {
    id: 'budget',
    nom: 'Mon budget',
    graines: ['Le budget'],
    suggestions: ["Avoir plus d'argent à la fin du mois", 'Mettre de côté pour un projet'],
  },
  {
    id: 'liberte',
    nom: 'Ma liberté',
    graines: ['Ma liberté'],
    suggestions: ['Ne plus organiser mes journées autour de la cigarette', 'Ne plus dépendre de la cigarette'],
  },
  {
    id: 'quotidien',
    nom: "Mon quotidien, l'image de moi",
    graines: ["Le goût / l'odorat"],
    suggestions: ['Ne plus sentir le tabac, sur moi ou chez moi', 'Être fier(e) de moi'],
  },
  {
    id: 'ecologie',
    nom: "L'écologie",
    graines: [],
    suggestions: ['Ne plus jeter mes mégots dans la nature', "Ne plus polluer l'air de mon logement"],
  },
];

/** Dernière pastille : pas de suggestion, elle renvoie au champ libre (§A2, M6). */
export const DOMAINE_AUTRE_CHOSE = 'Autre chose';
