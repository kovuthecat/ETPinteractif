/**
 * Adresse et taille des illustrations de l'app patient (plan P20, décision
 * docs/decisions/2026-12-19-app-patient-integration-illustrations.md). Une seule source : les écrans
 * ne composent jamais l'adresse à la main. Les fichiers vivent dans `public/patient/illustrations/<famille>/`
 * et sont précachés hors ligne (`vite/pwaPatient.ts`).
 */
export type FamilleImage = 'outils' | 'produits' | 'substituts' | 'scenes' | 'ouverture' | 'dossiers'

export function adresseImage(famille: FamilleImage, nom: string): string {
  return `${import.meta.env.BASE_URL}patient/illustrations/${famille}/${nom}.webp`
}

export interface TailleImage {
  largeur: number
  hauteur: number
}

/**
 * Taille intrinsèque de chaque famille, lue sur les fichiers copiés. Les attributs `width` / `height`
 * donnent au navigateur le rapport de l'image avant son chargement : la page ne saute pas.
 * `ouverture` varie d'un fichier à l'autre : la valeur ici est un repli, `TAILLES_OUVERTURE` fait foi.
 */
export const TAILLES: Record<FamilleImage, TailleImage> = {
  outils: { largeur: 256, hauteur: 256 },
  produits: { largeur: 256, hauteur: 256 },
  substituts: { largeur: 640, hauteur: 640 },
  scenes: { largeur: 768, hauteur: 512 },
  ouverture: { largeur: 960, hauteur: 322 },
  dossiers: { largeur: 768, hauteur: 512 },
}

/** Taille de chaque bandeau de présentation (famille `ouverture`). */
export const TAILLES_OUVERTURE: Record<string, TailleImage> = {
  'p-espaces': { largeur: 960, hauteur: 322 },
  'p-tel': { largeur: 960, hauteur: 308 },
  'p-aide': { largeur: 960, hauteur: 170 },
}

/** Taille d'une vignette de scène (`scenes/<id>-vignette.webp`). */
export const TAILLE_VIGNETTE: TailleImage = { largeur: 256, hauteur: 256 }

/** Taille intrinsèque d'une image : celle de sa famille, ajustée pour une vignette ou un bandeau de présentation. */
export function tailleImage(famille: FamilleImage, nom: string): TailleImage {
  if (famille === 'scenes' && nom.endsWith('-vignette')) return TAILLE_VIGNETTE
  if (famille === 'ouverture') return TAILLES_OUVERTURE[nom] ?? TAILLES.ouverture
  return TAILLES[famille]
}
