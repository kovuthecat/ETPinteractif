/**
 * Catalogue du compagnon : les six compagnons (deux par famille) et les huit détails de chaque
 * famille. Données seulement, aucun dessin (les dessins vivent dans `dessins/`) et aucune règle
 * (`regles.ts`).
 *
 * Décisions : `docs/decisions/2026-12-12-app-patient-compagnon-qui-evolue.md` et
 * `…-choix-de-la-maquette.md`. Les noms et descriptions ci-dessous servent UNIQUEMENT au texte lu
 * par un lecteur d'écran (ils reprennent les `aria-label` de `design/maquettes/compagnon.html`) :
 * l'écran ne montre aucun nom de compagnon, de stade ni de détail, et aucun ne nomme l'arrêt, la
 * santé ou un statut.
 */

export type Famille = 'vivant' | 'plante' | 'abstrait';

export type IdCompagnon = 'vivant-1' | 'vivant-2' | 'plante-1' | 'plante-2' | 'abstrait-1' | 'abstrait-2';

/** Les trois sortes de détail ; une sorte n'a pas de nom propre (« la sorte suffit »). */
export type SorteDetail = 'couleur' | 'accessoire' | 'decor';

export interface Compagnon {
  id: IdCompagnon;
  famille: Famille;
  /** Premier ou second compagnon de sa famille. */
  variante: 1 | 2;
  /** Nom accessible (lecteur d'écran), jamais affiché. */
  nom: string;
}

export const FAMILLES: readonly Famille[] = ['vivant', 'plante', 'abstrait'];

/** Ordre de présentation : un compagnon par famille, puis le second de chaque famille (planche 5). */
export const COMPAGNONS: readonly Compagnon[] = [
  { id: 'vivant-1', famille: 'vivant', variante: 1, nom: 'un petit être' },
  { id: 'plante-1', famille: 'plante', variante: 1, nom: 'une pousse' },
  { id: 'abstrait-1', famille: 'abstrait', variante: 1, nom: 'des pétales' },
  { id: 'vivant-2', famille: 'vivant', variante: 2, nom: 'un oiseau' },
  { id: 'plante-2', famille: 'plante', variante: 2, nom: 'un jeune arbre' },
  { id: 'abstrait-2', famille: 'abstrait', variante: 2, nom: 'une constellation' },
];

export const IDS_COMPAGNONS: readonly IdCompagnon[] = COMPAGNONS.map((c) => c.id);

export function estIdCompagnon(x: unknown): x is IdCompagnon {
  return typeof x === 'string' && (IDS_COMPAGNONS as readonly string[]).includes(x);
}

export function compagnonPour(id: IdCompagnon): Compagnon {
  return COMPAGNONS.find((c) => c.id === id)!;
}

/** Nombre de détails par famille ; un compagnon n'en a jamais plus (numéros 1 à 8). */
export const NOMBRE_DETAILS = 8;

/** Ordre dans lequel les sortes sont proposées. */
export const SORTES: readonly SorteDetail[] = ['couleur', 'accessoire', 'decor'];

/**
 * Sorte de chaque détail, par numéro (indice `numéro − 1`) : couleur 1 et 5 ; accessoire 2, 3 et
 * 6 ; décor 4, 7 et 8. Même découpage pour les trois familles.
 */
export const SORTE_DETAIL: readonly SorteDetail[] = [
  'couleur',
  'accessoire',
  'accessoire',
  'decor',
  'couleur',
  'accessoire',
  'decor',
  'decor',
];

export function sorteDuDetail(numero: number): SorteDetail | null {
  return estNumeroDetail(numero) ? SORTE_DETAIL[numero - 1] : null;
}

export function estNumeroDetail(x: unknown): x is number {
  return typeof x === 'number' && Number.isInteger(x) && x >= 1 && x <= NOMBRE_DETAILS;
}

/** Descriptions accessibles des huit détails de chaque famille (indice `numéro − 1`). */
export const DESCRIPTIONS_DETAILS: Record<Famille, readonly string[]> = {
  vivant: [
    'une autre couleur',
    'avec une écharpe',
    'avec une sacoche en bandoulière',
    'herbes et fleurs au sol',
    'une seconde couleur',
    'avec des lunettes rondes',
    'des étoiles autour',
    'des feuilles portées par le vent',
  ],
  plante: [
    'une autre couleur',
    'un ruban noué',
    'un papillon',
    'cailloux et herbe',
    'une seconde couleur',
    'une coccinelle',
    'un soleil',
    'une petite barrière de chaque côté',
  ],
  abstrait: [
    'une autre couleur',
    'une petite lune',
    'un anneau autour',
    'une ligne de collines',
    'une seconde couleur',
    'des éclats autour',
    'un cadre rond',
    'des vagues',
  ],
};

/**
 * Texte lu pour l'image du compagnon : « Votre compagnon, <nom>, <détails…> ». Aucun chiffre de
 * niveau : l'image se montre aussi quand points et niveaux sont masqués. Un numéro inconnu est
 * ignoré.
 */
export function descriptionImage(id: IdCompagnon, details: readonly number[]): string {
  return `Votre compagnon, ${descriptionCompagnon(id, details)}`;
}

/**
 * Le même texte sans « Votre compagnon » : « <nom>, <détails…> ». Pour les options d'une grille de
 * choix, où le compagnon n'est pas (encore) celui de la personne (P10/S3). Aucun chiffre de niveau.
 */
export function descriptionCompagnon(id: IdCompagnon, details: readonly number[]): string {
  const compagnon = compagnonPour(id);
  const descriptions = details
    .filter(estNumeroDetail)
    .map((numero) => DESCRIPTIONS_DETAILS[compagnon.famille][numero - 1]);
  return [compagnon.nom, ...descriptions].join(', ');
}
