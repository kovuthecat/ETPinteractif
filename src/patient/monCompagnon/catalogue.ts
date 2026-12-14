/**
 * Catalogue du compagnon : les vingt-quatre compagnons (six par famille, quatre familles) et les
 * huit détails de chacun. Données seulement, aucun dessin (les dessins vivent dans `dessins/`) et
 * aucune règle (`regles.ts`).
 *
 * Décisions : `docs/decisions/2026-12-12-app-patient-compagnon-qui-evolue.md` et
 * `2026-12-13-app-patient-compagnons-redessines.md` ; la source des listes est
 * `design/maquettes/compagnon-v2-dessins.cjs` (`FAMILLES`, `SERIES`, `DECORS`). Les noms et
 * descriptions ci-dessous servent UNIQUEMENT au texte lu par un lecteur d'écran : l'écran ne montre
 * aucun nom de compagnon, de stade ni de détail, et aucun ne nomme l'arrêt, la santé ou un statut.
 *
 * Les six compagnons d'avant le 2026-12-13 gardent leur id (`abstrait-1`, les « pétales », est
 * devenu la rosace) : un état enregistré se relit sans migration.
 */

export type Famille = 'vivant' | 'plante' | 'abstrait' | 'lieu';

/** Rang d'un compagnon dans sa famille, dans l'ordre de la maquette. */
export type Variante = 1 | 2 | 3 | 4 | 5 | 6;

export type IdCompagnon = `${Famille}-${Variante}`;

/** Les trois sortes de détail ; une sorte n'a pas de nom propre (« la sorte suffit »). */
export type SorteDetail = 'couleur' | 'accessoire' | 'decor';

export interface Compagnon {
  id: IdCompagnon;
  famille: Famille;
  variante: Variante;
  /** Nom accessible (lecteur d'écran), jamais affiché. */
  nom: string;
}

export const FAMILLES: readonly Famille[] = ['vivant', 'plante', 'abstrait', 'lieu'];

/** Ordre de présentation : par famille, puis par rang dans la famille (celui de la maquette). */
export const COMPAGNONS: readonly Compagnon[] = [
  { id: 'vivant-1', famille: 'vivant', variante: 1, nom: 'un petit être' },
  { id: 'vivant-2', famille: 'vivant', variante: 2, nom: 'un oiseau' },
  { id: 'vivant-3', famille: 'vivant', variante: 3, nom: 'un renard' },
  { id: 'vivant-4', famille: 'vivant', variante: 4, nom: 'un papillon' },
  { id: 'vivant-5', famille: 'vivant', variante: 5, nom: 'une grenouille' },
  { id: 'vivant-6', famille: 'vivant', variante: 6, nom: 'un hérisson' },
  { id: 'plante-1', famille: 'plante', variante: 1, nom: 'une pousse fleurie' },
  { id: 'plante-2', famille: 'plante', variante: 2, nom: 'un arbre' },
  { id: 'plante-3', famille: 'plante', variante: 3, nom: 'un cactus' },
  { id: 'plante-4', famille: 'plante', variante: 4, nom: 'un lotus' },
  { id: 'plante-5', famille: 'plante', variante: 5, nom: 'un bambou' },
  { id: 'plante-6', famille: 'plante', variante: 6, nom: 'une fougère' },
  { id: 'abstrait-1', famille: 'abstrait', variante: 1, nom: 'une rosace' },
  { id: 'abstrait-2', famille: 'abstrait', variante: 2, nom: 'une constellation' },
  { id: 'abstrait-3', famille: 'abstrait', variante: 3, nom: 'un cristal' },
  { id: 'abstrait-4', famille: 'abstrait', variante: 4, nom: 'un cairn' },
  { id: 'abstrait-5', famille: 'abstrait', variante: 5, nom: 'un arc-en-ciel' },
  { id: 'abstrait-6', famille: 'abstrait', variante: 6, nom: 'une mosaïque' },
  { id: 'lieu-1', famille: 'lieu', variante: 1, nom: 'un phare' },
  { id: 'lieu-2', famille: 'lieu', variante: 2, nom: 'un moulin' },
  { id: 'lieu-3', famille: 'lieu', variante: 3, nom: 'un pont' },
  { id: 'lieu-4', famille: 'lieu', variante: 4, nom: 'une île' },
  { id: 'lieu-5', famille: 'lieu', variante: 5, nom: 'une montagne' },
  { id: 'lieu-6', famille: 'lieu', variante: 6, nom: 'un voilier' },
];

export const IDS_COMPAGNONS: readonly IdCompagnon[] = COMPAGNONS.map((c) => c.id);

export function estIdCompagnon(x: unknown): x is IdCompagnon {
  return typeof x === 'string' && (IDS_COMPAGNONS as readonly string[]).includes(x);
}

export function compagnonPour(id: IdCompagnon): Compagnon {
  return COMPAGNONS.find((c) => c.id === id)!;
}

/** Nombre de détails par compagnon ; un compagnon n'en a jamais plus (numéros 1 à 8). */
export const NOMBRE_DETAILS = 8;

/** Ordre dans lequel les sortes sont proposées. */
export const SORTES: readonly SorteDetail[] = ['couleur', 'accessoire', 'decor'];

/**
 * Sorte de chaque détail, par numéro (indice `numéro − 1`) : couleur 1 et 5 ; accessoire 2, 3 et
 * 6 ; décor 4, 7 et 8. Même découpage pour les vingt-quatre compagnons.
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

/**
 * Rang d'un détail parmi ceux de sa sorte, de 0 à 2, dans l'ordre des numéros : couleur 1 → 0,
 * 5 → 1 ; accessoires 2, 3, 6 → 0, 1, 2 ; décors 4, 7, 8 → 0, 1, 2. C'est l'indice du dessin dans
 * les listes de la maquette (`COULEURS[id]`, `SERIES[id]`, `DECORS[famille]`). `null` hors 1-8.
 */
export function rangDansSorte(numero: number): number | null {
  const sorte = sorteDuDetail(numero);
  if (sorte === null) return null;
  return SORTE_DETAIL.slice(0, numero - 1).filter((s) => s === sorte).length;
}

/** Descriptions des deux couleurs (numéros 1 et 5) : la maquette ne les nomme pas. */
const DESCRIPTIONS_COULEURS = ['une autre couleur', 'une seconde couleur'] as const;

type Trois = readonly [string, string, string];

/** Les trois accessoires de chaque compagnon (numéros 2, 3, 6), dans l'ordre de `SERIES[id]`. */
const DESCRIPTIONS_ACCESSOIRES: Record<IdCompagnon, Trois> = {
  'vivant-1': ['avec une écharpe rayée', 'avec une sacoche', 'avec des lunettes rondes'],
  'vivant-2': ['avec un nœud papillon', 'avec un brin fleuri au bec', 'avec des lunettes d’aviateur'],
  'vivant-3': ['avec un bandana', 'avec un béret', 'un panier de pommes'],
  'vivant-4': ['avec un haut-de-forme', 'avec un nœud papillon', 'une traînée de paillettes'],
  'vivant-5': ['avec une couronne', 'avec une feuille-parapluie', 'avec un collier de fleurs'],
  'vivant-6': ['avec un bonnet à pompon', 'avec un champignon sur le dos', 'avec un petit sac à dos'],
  'plante-1': ['un ruban noué', 'une abeille', 'un tuteur'],
  'plante-2': ['une balançoire', 'un nichoir', 'des lampions'],
  'plante-3': ['avec un chapeau de paille', 'avec des lunettes de soleil', 'un nœud sur le pot'],
  'plante-4': ['une libellule', 'des gouttes de rosée', 'un poisson rouge'],
  'plante-5': ['un carillon', 'une lanterne en papier', 'des vœux suspendus'],
  'plante-6': ['une coccinelle', 'une étiquette de jardin', 'un pot à pois'],
  'abstrait-1': ['un anneau', 'des perles', 'des rayons'],
  'abstrait-2': ['une planète à anneau', 'une étoile filante', 'une orbite'],
  'abstrait-3': ['des reflets de prisme', 'une gemme rose', 'un halo'],
  'abstrait-4': ['une plume', 'un ruban noué', 'un papillon posé'],
  'abstrait-5': ['un cerf-volant', 'deux oiseaux', 'des étoiles sur les nuages'],
  'abstrait-6': ['un cadre doré', 'une tuile étoilée', 'des éclats'],
  'lieu-1': ['des fanions', 'une bouée', 'un oiseau posé'],
  'lieu-2': ['une girouette', 'une jardinière', 'des sacs de grains'],
  'lieu-3': ['des fanions', 'des jardinières', 'un canard'],
  'lieu-4': ['un hamac', 'un coffre', 'un parasol'],
  'lieu-5': ['des drapeaux de prière', 'une tente', 'un aigle'],
  'lieu-6': ['des pavillons', 'une ancre', 'une bouée'],
};

/** Les trois décors de chaque famille (numéros 4, 7, 8), dans l'ordre de `DECORS[famille]`. */
const DESCRIPTIONS_DECORS: Record<Famille, Trois> = {
  vivant: ['herbes et fleurs au sol', 'des étoiles autour', 'des feuilles au vent'],
  plante: ['des cailloux', 'un soleil', 'une petite barrière'],
  abstrait: ['des collines', 'un cadre rond', 'des vagues'],
  lieu: ['des nuages', 'une nuit étoilée', 'un vol d’oiseaux'],
};

/** Description accessible du détail `numero` de ce compagnon ; `null` pour un numéro inconnu. */
export function descriptionDetail(id: IdCompagnon, numero: number): string | null {
  const sorte = sorteDuDetail(numero);
  const rang = rangDansSorte(numero);
  if (sorte === null || rang === null) return null;
  if (sorte === 'couleur') return DESCRIPTIONS_COULEURS[rang];
  if (sorte === 'accessoire') return DESCRIPTIONS_ACCESSOIRES[id][rang];
  return DESCRIPTIONS_DECORS[compagnonPour(id).famille][rang];
}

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
  const descriptions = details.flatMap((numero) => descriptionDetail(id, numero) ?? []);
  return [compagnonPour(id).nom, ...descriptions].join(', ');
}
