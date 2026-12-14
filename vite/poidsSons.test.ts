import { existsSync, readdirSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/**
 * Plafond du poids cumulé des boucles sonores de l'outil « Regarder » (2026-12-14).
 * Chaque téléphone qui installe l'app patient télécharge ces fichiers : 1,5 Mo (1,5 × 1024 × 1024
 * octets). Décision : docs/decisions/2026-12-14-app-patient-regarder-logo-nom.md (OPEN n° 6).
 * Ne pas relever pour faire passer le test : raccourcir une boucle ou baisser son débit
 * (docs/patient/sons-regarder.md).
 */
const PLAFOND_OCTETS = 1_572_864

const DOSSIER_SONS = fileURLToPath(new URL('../public/patient/sons/', import.meta.url))

function fichiers(): string[] {
  return existsSync(DOSSIER_SONS) ? readdirSync(DOSSIER_SONS) : []
}

describe('poids des sons de l\'outil Regarder', () => {
  it('le dossier existe et contient au moins un son (sinon le test ne mesurerait rien)', () => {
    expect(existsSync(DOSSIER_SONS)).toBe(true)
    expect(fichiers().length).toBeGreaterThan(0)
  })

  it('ne contient que des fichiers .mp3', () => {
    const intrus = fichiers().filter((nom) => extname(nom).toLowerCase() !== '.mp3')
    expect(intrus).toEqual([])
  })

  it(`pèse au plus ${PLAFOND_OCTETS} octets au total`, () => {
    const total = fichiers().reduce((somme, nom) => somme + statSync(join(DOSSIER_SONS, nom)).size, 0)
    expect(total).toBeGreaterThan(0)
    expect(total).toBeLessThanOrEqual(PLAFOND_OCTETS)
  })
})
