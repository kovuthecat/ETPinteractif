// Régénère src/patient/monCompagnon/dessins/generes/ depuis la source de la maquette
// (design/maquettes/compagnon-v2-dessins.cjs) : un fichier TSX par compagnon, un par famille pour les
// décors, un index. Outil hors runtime : `npm run build` ne le lance pas, il compile les fichiers
// commités. Le test generes.test.tsx échoue si ces fichiers ne sont plus à jour.
// Usage : npm run generer:compagnons
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { clesDeCouleur, fichiersGeneres } from './compagnons/convertir.mjs'

const require = createRequire(import.meta.url)
const source = fileURLToPath(new URL('../design/maquettes/compagnon-v2-dessins.cjs', import.meta.url))
const dossier = fileURLToPath(new URL('../src/patient/monCompagnon/dessins/generes/', import.meta.url))

const DESSINS = require(source)

for (const [id, tables] of Object.entries(DESSINS.COULEURS)) {
  if (!clesDeCouleur(tables).egales) {
    console.warn(`${id} : les deux tables de couleurs n'ont pas les mêmes clés — union des clés, teinte d'origine où une table ne change rien.`)
  }
}

const fichiers = fichiersGeneres(DESSINS)
mkdirSync(dossier, { recursive: true })

let retires = 0
for (const nom of readdirSync(dossier)) {
  if (!(nom in fichiers)) {
    unlinkSync(dossier + nom)
    retires += 1
  }
}

let ecrits = 0
for (const [nom, contenu] of Object.entries(fichiers)) {
  let actuel = null
  try {
    actuel = readFileSync(dossier + nom, 'utf8')
  } catch {
    // fichier absent : il sera créé
  }
  if (actuel !== contenu) {
    writeFileSync(dossier + nom, contenu)
    ecrits += 1
  }
}

console.log(`${Object.keys(fichiers).length} fichiers générés dans ${dossier} (${ecrits} réécrits, ${retires} retirés).`)
