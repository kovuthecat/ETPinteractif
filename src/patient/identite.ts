/**
 * Identité de l'app patient — seul endroit où le nom s'écrit côté build : le plugin
 * `vite/pwaPatient.ts` en tire le <title> de la page et le manifest d'installation.
 */

// Nom retenu par Thibault le 2026-12-14 (docs/decisions/2026-12-14-app-patient-regarder-logo-nom.md).
// « Cailloux » en réserve ; INPI à vérifier avant la diffusion. Seul endroit où le nom s'écrit :
// le changer ici suffit (manifest, <title>, en-tête de la présentation, titres de page).
export const NOM_APP = 'En chemin'
export const NOM_COURT = 'En chemin'

/** Dossier où l'app est servie : c'est aussi le périmètre (scope) du mode hors-ligne. */
export const CHEMIN_APP = '/patient/'

/** Couleur de fond de l'app (`--color-bg` de src/styles/tokens.css, oklch(97% 0.015 75) en hexadécimal). */
export const COULEUR_THEME = '#fbf4ea'
