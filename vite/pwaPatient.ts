import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import type { Plugin } from 'vite'
import {
  CHEMIN_APP,
  COULEUR_THEME,
  NOM_APP,
  NOM_COURT,
} from '../src/patient/identite.ts'

/**
 * Icônes d'installation : PNG tirés des sources SVG commitées à côté (public/patient/icons/),
 * générés une fois et commités. Commandes, à la racine du dépôt (les tailles se placent avant -i :
 * c'est le décodeur qui dessine à la bonne taille, pas un agrandissement) :
 *   ffmpeg -width 192 -height 192 -i public/patient/icons/icone.svg -frames:v 1 public/patient/icons/icone-192.png
 *   ffmpeg -width 512 -height 512 -i public/patient/icons/icone.svg -frames:v 1 public/patient/icons/icone-512.png
 *   ffmpeg -width 512 -height 512 -i public/patient/icons/icone-masquable.svg -frames:v 1 public/patient/icons/icone-maskable-512.png
 *   ffmpeg -width 180 -height 180 -i public/patient/icons/icone.svg -frames:v 1 public/patient/icons/apple-touch-icon.png
 * (P15/S7 : ffmpeg de la machine sans librsvg, rendu par Edge sans interface à la taille exacte,
 * dessin vectoriel jamais agrandi ; mêmes sources, mêmes tailles.)
 */
export const ICONES = [
  { src: `${CHEMIN_APP}icons/icone-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
  { src: `${CHEMIN_APP}icons/icone-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
  { src: `${CHEMIN_APP}icons/icone-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
] as const

export const URL_APPLE_TOUCH_ICON = `${CHEMIN_APP}icons/apple-touch-icon.png`
/** Icône d'onglet propre à l'app patient (la consultation garde /favicon.svg, partagé à la racine). */
export const URL_FAVICON = `${CHEMIN_APP}icons/favicon.svg`
export const URL_MANIFEST =`${CHEMIN_APP}manifest.webmanifest`
export const URL_ENTREE_HTML = `${CHEMIN_APP}index.html`
export const URL_SW = `${CHEMIN_APP}sw.js`

/**
 * Dossiers de public/ copiés tels quels dans le précache (ni cardio ni diabète : hors app patient).
 * `illustrations/tabac` : les PNG de la consultation, que l'app patient affiche encore par endroits.
 * `patient/sons` : les cinq boucles de « Regarder » (P15/S8), jouées hors ligne ; leur poids est gardé
 * par `poidsSons.test.ts`.
 * `patient/illustrations` : les 106 images WebP de l'app patient (P20/S1), affichées sans réseau ; leur
 * poids est gardé par `poidsIllustrations.test.ts`.
 */
export const DOSSIERS_PUBLICS_PRECACHE = [
  'fonts',
  'illustrations/tabac',
  'patient/sons',
  'patient/illustrations',
] as const

/** Nom de l'entrée Rollup de l'app patient (clé de `build.rollupOptions.input`). */
export const ENTREE_PATIENT = 'patient'

const MARQUEUR_LISTE = '__PRECACHE_LISTE__'
const MARQUEUR_VERSION = '__PRECACHE_VERSION__'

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

/** Forme minimale d'un bundle Rollup : seul ce que lit `listePrecache`. */
export type PieceBundle =
  | { type: 'asset'; fileName: string }
  | {
      type: 'chunk'
      fileName: string
      name: string
      isEntry: boolean
      imports: string[]
      dynamicImports: string[]
      viteMetadata?: { importedCss?: Set<string>; importedAssets?: Set<string> }
    }

/**
 * Liste des URL précachées : le chunk d'entrée patient, tous ses imports (récursivement,
 * dynamiques compris) avec leurs CSS et assets, plus les fichiers fixes de l'app
 * (`publics` : contenu de public/ à précacher). Jamais l'entrée consultation.
 */
export function listePrecache(
  bundle: Record<string, PieceBundle>,
  publics: readonly string[],
): string[] {
  const fichiers = new Set<string>()
  const aVisiter: string[] = Object.values(bundle)
    .filter((piece) => piece.type === 'chunk' && piece.isEntry && piece.name === ENTREE_PATIENT)
    .map((piece) => piece.fileName)

  while (aVisiter.length > 0) {
    const nom = aVisiter.pop()!
    if (fichiers.has(nom)) continue
    const piece = bundle[nom]
    if (!piece) continue
    fichiers.add(nom)
    if (piece.type !== 'chunk') continue
    aVisiter.push(...piece.imports, ...piece.dynamicImports)
    for (const css of piece.viteMetadata?.importedCss ?? []) fichiers.add(css)
    for (const actif of piece.viteMetadata?.importedAssets ?? []) fichiers.add(actif)
  }

  const urls = [
    ...[...fichiers].map((nom) => `/${nom}`),
    URL_ENTREE_HTML,
    URL_MANIFEST,
    ...ICONES.map((icone) => icone.src),
    URL_APPLE_TOUCH_ICON,
    URL_FAVICON,
    ...publics,
  ]
  return [...new Set(urls)].sort()
}

/** Version du précache : change dès que la liste ou le gabarit du service worker change. */
export function versionPrecache(liste: readonly string[], gabarit: string): string {
  return createHash('sha256')
    .update(JSON.stringify(liste))
    .update('\0')
    .update(gabarit)
    .digest('hex')
    .slice(0, 12)
}

/** Source du service worker : le gabarit dont les deux marqueurs sont remplacés. */
export function genererSW(gabarit: string, liste: readonly string[]): string {
  for (const marqueur of [MARQUEUR_LISTE, MARQUEUR_VERSION]) {
    if (gabarit.split(marqueur).length !== 2) {
      throw new Error(`pwa-patient : le gabarit du service worker doit contenir ${marqueur} exactement une fois`)
    }
  }
  return gabarit
    .split(MARQUEUR_LISTE)
    .join(JSON.stringify(liste, null, 2))
    .split(MARQUEUR_VERSION)
    .join(versionPrecache(liste, gabarit))
}

/**
 * Contrôle de cohérence du précache : renvoie les écarts (vide = cohérent).
 * - chaque URL de la liste existe dans dist ;
 * - chaque script / lien de même origine de la page d'entrée est dans la liste.
 */
export function controlerPrecache(
  liste: readonly string[],
  html: string,
  existe: (url: string) => boolean,
): string[] {
  const ecarts: string[] = []
  for (const url of liste) {
    if (!existe(url)) ecarts.push(`absent de dist : ${url}`)
  }
  const references = [
    ...[...html.matchAll(/<script\b[^>]*?\bsrc="([^"]*)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/<link\b[^>]*?\bhref="([^"]*)"/g)].map((m) => m[1]),
  ]
  const dansLaListe = new Set(liste)
  for (const reference of references) {
    // même origine : chemin absolu (pas d'URL avec schéma, pas de //hôte)
    if (!reference.startsWith('/') || reference.startsWith('//')) continue
    const url = reference.split(/[?#]/)[0]
    if (!dansLaListe.has(url)) ecarts.push(`référencé par ${URL_ENTREE_HTML} mais absent de la liste : ${url}`)
  }
  return ecarts
}

/** Les fichiers d'un sous-dossier de public/, en adresses du site (`/<sousDossier>/<fichier>`). */
export function listerFichiers(dossierPublic: string, sousDossier: string): string[] {
  const dossier = join(dossierPublic, sousDossier)
  if (!existsSync(dossier)) return []
  return readdirSync(dossier, { recursive: true, withFileTypes: true })
    .filter((entree) => entree.isFile())
    .map((entree) => `/${sousDossier}/${relative(dossier, join(entree.parentPath, entree.name))}`.replace(/\\/g, '/'))
}

export function pwaPatient(): Plugin {
  let racine = process.cwd()
  let dossierPublic = join(racine, 'public')
  let dossierDist = join(racine, 'dist')
  let ecrireDist = true
  let listeCalculee: string[] | null = null

  return {
    name: 'pwa-patient',
    configResolved(config) {
      racine = config.root
      dossierPublic = config.publicDir || join(racine, 'public')
      dossierDist = join(racine, config.build.outDir)
      ecrireDist = config.build.write !== false
    },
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
    generateBundle(_options, bundle) {
      const publics = DOSSIERS_PUBLICS_PRECACHE.flatMap((dossier) => listerFichiers(dossierPublic, dossier))
      const liste = listePrecache(bundle as Record<string, PieceBundle>, publics)
      const gabarit = readFileSync(join(racine, 'vite', 'sw-patient.js'), 'utf8')
      listeCalculee = liste

      this.emitFile({
        type: 'asset',
        fileName: URL_MANIFEST.slice(1),
        source: JSON.stringify(genererManifest(), null, 2),
      })
      this.emitFile({ type: 'asset', fileName: URL_SW.slice(1), source: genererSW(gabarit, liste) })
    },
    closeBundle() {
      // listeCalculee est vide hors build (dev) ou si le build a échoué avant generateBundle.
      if (!listeCalculee || !ecrireDist) return
      const liste = listeCalculee
      const pageEntree = join(dossierDist, URL_ENTREE_HTML)
      if (!existsSync(pageEntree)) {
        throw new Error(`pwa-patient : ${pageEntree} introuvable, précache non vérifiable`)
      }
      const ecarts = controlerPrecache(
        liste,
        readFileSync(pageEntree, 'utf8'),
        (url) => existsSync(join(dossierDist, url)),
      )
      if (ecarts.length > 0) {
        throw new Error(`pwa-patient : précache incohérent\n- ${ecarts.join('\n- ')}`)
      }
    },
  }
}
