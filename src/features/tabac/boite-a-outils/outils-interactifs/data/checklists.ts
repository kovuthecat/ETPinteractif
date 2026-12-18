/**
 * Données des 4 checklists servies par `OutilChecklist.tsx` (OI7,
 * plans/outils-interactifs-2026-07/S4.md). Fichier volontairement séparé de
 * `src/content/tabac/outils.ts` (zone disjointe des autres sessions Vague 2).
 *
 * Contenu transcrit verbatim depuis `proposition`/`consigneFiche` des outils correspondants
 * dans `outils.ts` (place-nette l.129-141, mains-bouche l.156-168, anti-ennui l.211-223,
 * routine l.142-155) — NE PAS reformuler le sens. Listes figées G4 (2026-07-21) : items
 * pré-remplis + ajout libre pour les 4 outils.
 */

export interface ChecklistGroupe {
  label: string;
  items: string[];
}

export interface ChecklistPaire {
  rituel: string;
  /** substitution suggérée, éditable par le patient dans `OutilChecklist`. */
  suggestion: string;
}

export interface ChecklistData {
  /** checklist groupée (place-nette : Maison / Voiture). */
  groupes?: ChecklistGroupe[];
  /** checklist plate à cocher (mains-bouche, anti-ennui). */
  items?: string[];
  /** paires rituel → substitution éditable (routine). */
  paires?: ChecklistPaire[];
  /** l'outil autorise l'ajout de lignes libres, en plus des suggestions. */
  ajoutLibre: boolean;
  /** objectif indicatif de nombre d'items choisis (anti-ennui : ~10) — jamais bloquant. */
  cible?: number;
  /**
   * Variantes de la forme de l'app (P18/S6, planche 9) : la consultation garde `items` et `paires`,
   * inchangés. Dans l'app, `itemsApp` remplace `items` et `pairesApp` remplace `paires`.
   */
  itemsApp?: string[];
  pairesApp?: ChecklistPaire[];
  /** Forme de l'app : le bouton « Piocher une idée » (tire une idée au lieu de relire la liste). */
  piocher?: boolean;
}

/**
 * Textes renommés dans l'app (P18/S6) : ce que l'app avait enregistré sous l'ancien texte se relit sous
 * le nouveau — sinon la coche se perdrait et l'ancien texte reviendrait comme une ligne libre en double.
 * Vaut pour une ligne entière (une idée cochée) comme pour le rituel qui ouvre une ligne « rituel → … ».
 */
export const TEXTES_RENOMMES: Record<string, string> = {
  "Sortir prendre l'air 5 minutes": 'Faire quelques pas là où je ne fumais pas',
};

/** Le bouton de la liste anti-ennui, dans l'app (à revalider (Thibault) : texte de la planche 9). */
export const PIOCHER_UNE_IDEE = 'Piocher une idée';

/** Relit une ligne enregistrée avec les textes d'aujourd'hui (`TEXTES_RENOMMES`). Pure. */
export function relireLigne(ligne: string): string {
  const renomme = TEXTES_RENOMMES[ligne];
  if (renomme !== undefined) return renomme;
  const fleche = ligne.indexOf(' → ');
  if (fleche > 0) {
    const rituel = TEXTES_RENOMMES[ligne.slice(0, fleche)];
    if (rituel !== undefined) return `${rituel}${ligne.slice(fleche)}`;
  }
  return ligne;
}

/**
 * Les idées entre lesquelles « Piocher une idée » tire : celles de la liste qui sont cochées (ajouts
 * personnels compris, toujours cochés) ; si rien n'est coché, toutes les idées suggérées. Pure.
 */
export function candidatsPioche(suggerees: string[], cochees: ReadonlySet<string>, perso: string[]): string[] {
  const choisies = [...suggerees.filter((idee) => cochees.has(idee)), ...perso];
  return choisies.length > 0 ? choisies : [...suggerees];
}

/**
 * Tire une idée parmi `candidats`, jamais deux fois de suite la même quand il y a le choix. `alea`
 * est injecté (un nombre dans [0, 1[) : le tirage se teste sans hasard. Pure. `null` si rien à tirer.
 */
export function piocherIdee(
  candidats: string[],
  precedente: string | null,
  alea: () => number = Math.random,
): string | null {
  if (candidats.length === 0) return null;
  const autres = candidats.length > 1 ? candidats.filter((idee) => idee !== precedente) : candidats;
  return autres[Math.min(autres.length - 1, Math.floor(alea() * autres.length))];
}

/** Sous-ensemble de `Outil['interactif']` servi par ce composant générique (S4, OI7). */
export type ChecklistInteractifId = 'place-nette' | 'mains-bouche' | 'anti-ennui' | 'routine';

export const CHECKLISTS: Record<ChecklistInteractifId, ChecklistData> = {
  'place-nette': {
    groupes: [
      {
        label: 'Maison',
        items: ['Ranger cendriers et briquets hors de vue', 'Ne plus garder de cigarettes à la maison'],
      },
      {
        label: 'Voiture',
        items: [
          'Vider le cendrier',
          'Vider la boîte à gants',
          'Mettre des pastilles à la menthe à la place',
        ],
      },
    ],
    ajoutLibre: true,
  },
  'mains-bouche': {
    items: ['Chewing-gum sans sucre', 'Balle anti-stress', "Grand verre d'eau", 'Stylo à manipuler'],
    ajoutLibre: true,
  },
  'anti-ennui': {
    // Liste portée à 10 suggestions le 2026-08-06 (plans/recette-outils-2026-08/S1.md) : la
    // cible affichait « 6 / 10 choisis » même en cochant toutes les suggestions d'origine — un
    // déficit permanent. 4 items ajoutés, validés par Thibault, mêmes critères que les 6
    // premiers : gratuit, sans matériel, court, incompatible physiquement avec la cigarette.
    items: [
      "Appeler quelqu'un",
      'Ranger un tiroir',
      'Arroser les plantes',
      "S'étirer",
      'Écouter un podcast',
      'Marcher en mâchant un chewing-gum',
      "Sortir prendre l'air 5 minutes",
      'Écouter de la musique',
      'Faire la vaisselle',
      'Prendre une douche',
    ],
    // Forme de l'app (P18/S6, planche 9) : « Sortir prendre l'air 5 minutes » mène souvent au lieu de la
    // cigarette ; la liste de l'app dit « Faire quelques pas là où je ne fumais pas », et se pioche.
    itemsApp: [
      "Appeler quelqu'un",
      'Ranger un tiroir',
      'Arroser les plantes',
      "S'étirer",
      'Écouter un podcast',
      'Marcher en mâchant un chewing-gum',
      'Faire quelques pas là où je ne fumais pas',
      'Écouter de la musique',
      'Faire la vaisselle',
      'Prendre une douche',
    ],
    piocher: true,
    ajoutLibre: true,
    cible: 10,
  },
  routine: {
    paires: [
      {
        rituel: 'Café',
        suggestion: 'Une autre pièce / debout, ou un thé les 2-3 premières semaines',
      },
      {
        rituel: 'Fin de repas',
        suggestion: 'Se lever de table aussitôt (dents, vaisselle, 5 min dehors)',
      },
      { rituel: 'Pause', suggestion: 'Dans un lieu où on ne peut pas fumer' },
    ],
    // Forme de l'app (P18/S6, planche 9) : deux rituels de plus, la voiture et le téléphone.
    pairesApp: [
      {
        rituel: 'Café',
        suggestion: 'Une autre pièce / debout, ou un thé les 2-3 premières semaines',
      },
      {
        rituel: 'Fin de repas',
        suggestion: 'Se lever de table aussitôt (dents, vaisselle, 5 min dehors)',
      },
      { rituel: 'Pause', suggestion: 'Dans un lieu où on ne peut pas fumer' },
      { rituel: 'En voiture', suggestion: 'Une musique ou un podcast dès que je démarre' },
      { rituel: 'Sur mon téléphone', suggestion: 'Poser le téléphone dans une autre pièce quelques minutes' },
    ],
    ajoutLibre: true,
  },
};

export function isChecklistInteractifId(id: string | undefined): id is ChecklistInteractifId {
  return id !== undefined && Object.prototype.hasOwnProperty.call(CHECKLISTS, id);
}
