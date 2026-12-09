/**
 * Identité de l'app patient — seul endroit où le nom s'écrit côté build : le plugin
 * `vite/pwaPatient.ts` en tire le <title> de la page et le manifest d'installation.
 */

// à revalider (Thibault) : nom provisoire
export const NOM_APP = "Mon aide à l'arrêt"
export const NOM_COURT = 'Mon arrêt'

/** Dossier où l'app est servie : c'est aussi le périmètre (scope) du mode hors-ligne. */
export const CHEMIN_APP = '/patient/'

/** Couleur de fond de l'app (`--color-bg` de src/styles/tokens.css, oklch(97% 0.015 75) en hexadécimal). */
export const COULEUR_THEME = '#fbf4ea'
