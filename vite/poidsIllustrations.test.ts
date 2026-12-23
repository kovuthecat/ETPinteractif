import { existsSync, readdirSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/**
 * Plafond du poids cumulé des illustrations de l'app patient (2026-12-19).
 * Chaque téléphone qui installe l'app télécharge ces fichiers : 3 Mio (3 × 1024 × 1024 octets) pour
 * 106 images WebP (mesure à la copie : environ 2,8 Mo). Décision :
 * docs/decisions/2026-12-19-app-patient-integration-illustrations.md (point 4).
 * Ne pas relever pour faire passer le test : alléger une image ou en retirer une.
 */
const PLAFOND_OCTETS = 3_145_728

const FAMILLES = ['dossiers', 'outils', 'ouverture', 'produits', 'scenes', 'substituts']
const NOMBRE_DE_FICHIERS = 106

const DOSSIER = fileURLToPath(new URL('../public/patient/illustrations/', import.meta.url))

function fichiers(): string[] {
  if (!existsSync(DOSSIER)) return []
  return readdirSync(DOSSIER, { recursive: true, withFileTypes: true })
    .filter((entree) => entree.isFile())
    .map((entree) => join(entree.parentPath, entree.name))
}

describe("poids des illustrations de l'app patient", () => {
  it('le dossier existe et contient les six familles', () => {
    expect(existsSync(DOSSIER)).toBe(true)
    const sousDossiers = readdirSync(DOSSIER, { withFileTypes: true })
    expect(sousDossiers.every((entree) => entree.isDirectory())).toBe(true)
    expect(sousDossiers.map((entree) => entree.name).sort()).toEqual(FAMILLES)
  })

  it('ne contient que des fichiers .webp', () => {
    const intrus = fichiers().filter((chemin) => extname(chemin).toLowerCase() !== '.webp')
    expect(intrus).toEqual([])
  })

  it(`compte exactement ${NOMBRE_DE_FICHIERS} fichiers (sinon le test ne mesurerait pas le bon dossier)`, () => {
    expect(fichiers()).toHaveLength(NOMBRE_DE_FICHIERS)
  })

  it(`pèse au plus ${PLAFOND_OCTETS} octets au total`, () => {
    const total = fichiers().reduce((somme, chemin) => somme + statSync(chemin).size, 0)
    expect(total).toBeGreaterThan(0)
    expect(total).toBeLessThanOrEqual(PLAFOND_OCTETS)
  })
})
