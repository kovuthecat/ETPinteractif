import type { Plugin } from 'vite'
import {
  CHEMIN_APP,
  COULEUR_THEME,
  NOM_APP,
  NOM_COURT,
} from '../src/patient/identite.ts'

/** Icônes d'installation (générées une fois depuis public/favicon.svg, commitées dans public/patient/icons/). */
export const ICONES = [
  { src: `${CHEMIN_APP}icons/icone-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
  { src: `${CHEMIN_APP}icons/icone-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
  { src: `${CHEMIN_APP}icons/icone-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
] as const

export const URL_APPLE_TOUCH_ICON = `${CHEMIN_APP}icons/apple-touch-icon.png`
export const URL_MANIFEST = `${CHEMIN_APP}manifest.webmanifest`
/** Contenu du manifest d'installation, tiré de identite.ts. */
export function genererManifest() {
  return {
    name: NOM_APP,
    short_name: NOM_COURT,
    start_url: CHEMIN_APP,
    scope: CHEMIN_APP,
    display: 'standalone',
    lang: 'fr',
    theme_color: COULEUR_THEME,
    background_color: COULEUR_THEME,
    icons: ICONES.map((icone) => ({ ...icone })),
  }
}

function echapperHtml(texte: string): string {
  return texte.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Remplace le contenu du <title> de la page par le nom de l'app. */
export function injecterTitre(html: string): string {
  return html.replace(/<title>[^<]*<\/title>/, `<title>${echapperHtml(NOM_APP)}</title>`)
}

export function pwaPatient(): Plugin {
  return {
    name: 'pwa-patient',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        // Seule la page patient porte le nom de l'app : la consultation garde son titre.
        return ctx.filename.replace(/\\/g, '/').endsWith('/patient/index.html')
          ? injecterTitre(html)
          : html
      },
    },
    configureServer(server) {
      // En dev, le manifest n'existe pas sur disque : on le sert pour éviter un 404.
      server.middlewares.use(URL_MANIFEST, (_req, res) => {
        res.setHeader('Content-Type', 'application/manifest+json')
        res.end(JSON.stringify(genererManifest()))
      })
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: URL_MANIFEST.slice(1),
        source: JSON.stringify(genererManifest(), null, 2),
      })
    },
  }
}
