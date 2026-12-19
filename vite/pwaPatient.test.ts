import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { CHEMIN_APP, NOM_APP } from '../src/patient/identite.ts'
import {
  DOSSIERS_PUBLICS_PRECACHE,
  ICONES,
  URL_APPLE_TOUCH_ICON,
  URL_FAVICON,
  controlerPrecache,
  genererManifest,
  genererSW,
  injecterTitre,
  listePrecache,
  listerFichiers,
  versionPrecache,
  type PieceBundle,
} from './pwaPatient.ts'

/** Bundle factice imitant la forme d'une sortie Rollup/Vite : deux entrées, un chunk partagé. */
function bundleFactice(): Record<string, PieceBundle> {
  return {
    'assets/patient-AAA.js': {
      type: 'chunk',
      fileName: 'assets/patient-AAA.js',
      name: 'patient',
      isEntry: true,
      imports: ['assets/ModuleCard-BBB.js'],
      dynamicImports: ['assets/paresseux-DDD.js'],
      viteMetadata: { importedCss: new Set(['assets/patient-AAA.css']), importedAssets: new Set() },
    },
    'assets/ModuleCard-BBB.js': {
      type: 'chunk',
      fileName: 'assets/ModuleCard-BBB.js',
      name: 'ModuleCard',
      isEntry: false,
      imports: ['assets/profond-CCC.js'],
      dynamicImports: [],
      viteMetadata: { importedCss: new Set(['assets/ModuleCard-BBB.css']), importedAssets: new Set() },
    },
    'assets/profond-CCC.js': {
      type: 'chunk',
      fileName: 'assets/profond-CCC.js',
      name: 'profond',
      isEntry: false,
      imports: [],
      dynamicImports: [],
    },
    'assets/paresseux-DDD.js': {
      type: 'chunk',
      fileName: 'assets/paresseux-DDD.js',
      name: 'paresseux',
      isEntry: false,
      imports: [],
      dynamicImports: [],
    },
    'assets/consultation-EEE.js': {
      type: 'chunk',
      fileName: 'assets/consultation-EEE.js',
      name: 'consultation',
      isEntry: true,
      imports: ['assets/ModuleCard-BBB.js'],
      dynamicImports: [],
      viteMetadata: { importedCss: new Set(['assets/consultation-EEE.css']), importedAssets: new Set() },
    },
    'assets/patient-AAA.css': { type: 'asset', fileName: 'assets/patient-AAA.css' },
    'consultation.html': { type: 'asset', fileName: 'consultation.html' },
  }
}

const PUBLICS = [
  '/fonts/WorkSans-latin.woff2',
  '/illustrations/tabac/outil-bouger.png',
]

describe('listePrecache', () => {
  const liste = listePrecache(bundleFactice(), PUBLICS)

  it("contient l'entrée patient, ses imports directs, indirects et dynamiques", () => {
    expect(liste).toContain('/assets/patient-AAA.js')
    expect(liste).toContain('/assets/ModuleCard-BBB.js')
    expect(liste).toContain('/assets/profond-CCC.js')
    expect(liste).toContain('/assets/paresseux-DDD.js')
  })

  it('contient les CSS importées', () => {
    expect(liste).toContain('/assets/patient-AAA.css')
    expect(liste).toContain('/assets/ModuleCard-BBB.css')
  })

  it("contient la page d'entrée, le manifest, les quatre icônes et le favicon", () => {
    expect(liste).toContain('/patient/index.html')
    expect(liste).toContain('/patient/manifest.webmanifest')
    expect(liste).toContain('/patient/icons/icone-192.png')
    expect(liste).toContain('/patient/icons/icone-512.png')
    expect(liste).toContain('/patient/icons/icone-maskable-512.png')
    expect(liste).toContain('/patient/icons/apple-touch-icon.png')
    expect(liste).toContain('/patient/icons/favicon.svg')
  })

  it("précache le favicon de l'app patient, pas celui de la racine (partagé avec la consultation)", () => {
    expect(URL_FAVICON).toBe('/patient/icons/favicon.svg')
    expect(liste).toContain(URL_FAVICON)
    expect(liste).not.toContain('/favicon.svg')
  })

  it('contient une police et une illustration tabac', () => {
    expect(liste).toContain('/fonts/WorkSans-latin.woff2')
    expect(liste).toContain('/illustrations/tabac/outil-bouger.png')
  })

  it("ne contient ni l'entrée consultation, ni ses CSS, ni une illustration cardio ou diabète", () => {
    expect(liste).not.toContain('/assets/consultation-EEE.js')
    expect(liste).not.toContain('/assets/consultation-EEE.css')
    expect(liste).not.toContain('/consultation.html')
    expect(liste.some((url) => url.includes('/illustrations/cardio') || url.includes('/illustrations/diabete'))).toBe(false)
  })

  it('ne contient aucun doublon', () => {
    expect(new Set(liste).size).toBe(liste.length)
    // même avec un public qui répète un fichier déjà listé
    const avecDoublon = listePrecache(bundleFactice(), [...PUBLICS, URL_FAVICON])
    expect(new Set(avecDoublon).size).toBe(avecDoublon.length)
  })
})

/** Largeur et hauteur lues dans l'en-tête d'un PNG (signature de 8 octets, puis IHDR : largeur, hauteur). */
function tailleDuPng(url: string): { largeur: number; hauteur: number } {
  const octets = readFileSync(fileURLToPath(new URL(`../public${url}`, import.meta.url)))
  expect(octets.subarray(1, 4).toString('latin1')).toBe('PNG')
  expect(octets.subarray(12, 16).toString('latin1')).toBe('IHDR')
  return { largeur: octets.readUInt32BE(16), hauteur: octets.readUInt32BE(20) }
}

describe('icônes PNG', () => {
  it('chaque icône du manifest a, dans son en-tête, la taille annoncée', () => {
    for (const icone of ICONES) {
      const [largeur, hauteur] = icone.sizes.split('x').map(Number)
      expect(tailleDuPng(icone.src), icone.src).toEqual({ largeur, hauteur })
    }
  })

  it("l'icône d'écran d'accueil iOS fait 180 x 180", () => {
    expect(tailleDuPng(URL_APPLE_TOUCH_ICON)).toEqual({ largeur: 180, hauteur: 180 })
  })
})

describe('versionPrecache et genererSW', () => {
  const gabarit = "const VERSION = '__PRECACHE_VERSION__'\nconst LISTE = __PRECACHE_LISTE__\n"

  it('change quand la liste change', () => {
    const a = versionPrecache(['/a.js'], gabarit)
    const b = versionPrecache(['/a.js', '/b.js'], gabarit)
    expect(a).not.toBe(b)
  })

  it('change quand le gabarit change, et reste stable à entrées égales', () => {
    expect(versionPrecache(['/a.js'], gabarit)).toBe(versionPrecache(['/a.js'], gabarit))
    expect(versionPrecache(['/a.js'], gabarit)).not.toBe(versionPrecache(['/a.js'], gabarit + '//'))
  })

  it('remplace les deux marqueurs par la liste et la version', () => {
    const liste = ['/a.js', '/b.css']
    const source = genererSW(gabarit, liste)
    expect(source).not.toContain('__PRECACHE_')
    expect(source).toContain(`'${versionPrecache(liste, gabarit)}'`)
    expect(source).toContain('"/a.js"')
    expect(source).toContain('"/b.css"')
  })

  it('refuse un gabarit auquel il manque un marqueur', () => {
    expect(() => genererSW("const VERSION = '__PRECACHE_VERSION__'", [])).toThrow(/__PRECACHE_LISTE__/)
  })
})

describe('genererManifest', () => {
  const manifest = genererManifest()

  it('porte start_url et scope égaux à /patient/', () => {
    expect(CHEMIN_APP).toBe('/patient/')
    expect(manifest.start_url).toBe('/patient/')
    expect(manifest.scope).toBe('/patient/')
  })

  it("porte le nom de identite.ts et s'affiche comme une app", () => {
    expect(manifest.name).toBe(NOM_APP)
    expect(manifest.display).toBe('standalone')
    expect(manifest.lang).toBe('fr')
  })

  it('déclare une icône maskable et une icône 192 et 512 en usage normal', () => {
    expect(manifest.icons.some((i) => i.purpose === 'maskable')).toBe(true)
    expect(manifest.icons.some((i) => i.sizes === '192x192' && i.purpose === 'any')).toBe(true)
    expect(manifest.icons.some((i) => i.sizes === '512x512' && i.purpose === 'any')).toBe(true)
  })
})

describe('injecterTitre', () => {
  it("met le nom de l'app dans le <title>", () => {
    expect(injecterTitre('<head><title>autre</title></head>')).toBe(`<head><title>${NOM_APP}</title></head>`)
  })
})

describe('controlerPrecache', () => {
  const html = `<head>
    <link rel="icon" href="/patient/icons/favicon.svg" />
    <script type="module" crossorigin src="/assets/patient-AAA.js"></script>
    <link rel="modulepreload" crossorigin href="/assets/ModuleCard-BBB.js">
    <link rel="stylesheet" crossorigin href="/assets/patient-AAA.css">
    <link rel="preconnect" href="https://exemple.org/x.js">
  </head>`
  const liste = [
    '/patient/icons/favicon.svg',
    '/assets/patient-AAA.js',
    '/assets/ModuleCard-BBB.js',
    '/assets/patient-AAA.css',
  ]

  it('ne signale rien quand tout est cohérent (les liens externes sont ignorés)', () => {
    expect(controlerPrecache(liste, html, () => true)).toEqual([])
  })

  it('signale une URL de la liste absente de dist', () => {
    const ecarts = controlerPrecache(liste, html, (url) => url !== '/assets/ModuleCard-BBB.js')
    expect(ecarts).toHaveLength(1)
    expect(ecarts[0]).toContain('/assets/ModuleCard-BBB.js')
  })

  it("signale un fichier référencé par la page d'entrée mais absent de la liste", () => {
    const ecarts = controlerPrecache(liste.filter((u) => u !== '/assets/patient-AAA.css'), html, () => true)
    expect(ecarts).toHaveLength(1)
    expect(ecarts[0]).toContain('/assets/patient-AAA.css')
  })
})

describe('les sons de « Regarder » sont gardés hors ligne (P15/S8)', () => {
  const SONS = ['vagues', 'pluie', 'vent', 'ruisseau', 'oiseaux'].map((nom) => `/patient/sons/${nom}.mp3`)
  const dossierPublic = fileURLToPath(new URL('../public', import.meta.url))

  it('le dossier des sons est précaché', () => {
    expect(DOSSIERS_PUBLICS_PRECACHE).toContain('patient/sons')
  })

  it('les cinq boucles sont listées depuis public/, et entrent dans la liste du service worker', () => {
    const publics = DOSSIERS_PUBLICS_PRECACHE.flatMap((dossier) => listerFichiers(dossierPublic, dossier))
    for (const son of SONS) expect(publics, son).toContain(son)
    const liste = listePrecache(bundleFactice(), publics)
    for (const son of SONS) expect(liste, son).toContain(son)
  })
})

describe('les illustrations de l\'app patient sont gardées hors ligne (P20/S1)', () => {
  const dossierPublic = fileURLToPath(new URL('../public', import.meta.url))

  it('le dossier des illustrations est précaché', () => {
    expect(DOSSIERS_PUBLICS_PRECACHE).toContain('patient/illustrations')
  })

  it('une image de dossier est listée depuis public/, et entre dans la liste du service worker', () => {
    const image = '/patient/illustrations/dossiers/psd-a1.webp'
    const publics = DOSSIERS_PUBLICS_PRECACHE.flatMap((dossier) => listerFichiers(dossierPublic, dossier))
    expect(publics).toContain(image)
    expect(listePrecache(bundleFactice(), publics)).toContain(image)
  })
})
