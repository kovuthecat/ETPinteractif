/**
 * Rendu statique de ImagePatient (plan P20, S1/T2) : adresse exacte, alt, taille, chargement différé,
 * état de départ sans `visible`, règle « réduire les animations ». Le dépôt n'a ni jsdom ni
 * testing-library : le fondu et l'absence d'un fichier se jouent au navigateur (S6).
 */
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { adresseImage, tailleImage, TAILLES } from './adresse'
import ImagePatient from './ImagePatient'

/** Lecture d'un fichier voisin (le CSS) : `?raw` ne s'applique pas aux CSS sous Vitest. */
function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string }
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
}

function rendre(props: Parameters<typeof ImagePatient>[0]): string {
  return renderToStaticMarkup(createElement(ImagePatient, props))
}

describe('adresseImage', () => {
  it('compose l\'adresse sous BASE_URL, dans le dossier de la famille, en .webp', () => {
    expect(adresseImage('dossiers', 'psd-a1')).toBe(`${import.meta.env.BASE_URL}patient/illustrations/dossiers/psd-a1.webp`)
    expect(adresseImage('scenes', 'sommeil-vignette')).toBe(
      `${import.meta.env.BASE_URL}patient/illustrations/scenes/sommeil-vignette.webp`,
    )
  })
})

describe('tailleImage', () => {
  it('rend la taille de la famille, 256 pour une vignette de scène, la taille propre à chaque bandeau', () => {
    expect(tailleImage('outils', 'outil-bouger')).toEqual({ largeur: 256, hauteur: 256 })
    expect(tailleImage('substituts', 'substitut-patch-1')).toEqual({ largeur: 640, hauteur: 640 })
    expect(tailleImage('scenes', 'sommeil')).toEqual({ largeur: 768, hauteur: 512 })
    expect(tailleImage('scenes', 'sommeil-vignette')).toEqual({ largeur: 256, hauteur: 256 })
    expect(tailleImage('ouverture', 'p-aide')).toEqual({ largeur: 960, hauteur: 170 })
    expect(tailleImage('ouverture', 'p-tel')).toEqual({ largeur: 960, hauteur: 308 })
  })
})

describe('ImagePatient', () => {
  it('pose le src exact, sous BASE_URL', () => {
    const html = rendre({ famille: 'dossiers', nom: 'psd-a1', alt: 'Un dessin' })
    expect(html).toContain(`src="${import.meta.env.BASE_URL}patient/illustrations/dossiers/psd-a1.webp"`)
  })

  it('reprend alt, et le garde vide pour une image décorative', () => {
    expect(rendre({ famille: 'outils', nom: 'outil-bouger', alt: 'Bouger' })).toContain('alt="Bouger"')
    expect(rendre({ famille: 'outils', nom: 'outil-bouger', alt: '' })).toContain('alt=""')
  })

  it('porte width et height de la famille, ou ceux fournis', () => {
    const defaut = rendre({ famille: 'scenes', nom: 'sommeil', alt: '' })
    expect(defaut).toContain(`width="${TAILLES.scenes.largeur}"`)
    expect(defaut).toContain(`height="${TAILLES.scenes.hauteur}"`)
    const vignette = rendre({ famille: 'scenes', nom: 'sommeil-vignette', alt: '' })
    expect(vignette).toContain('width="256"')
    expect(vignette).toContain('height="256"')
    const force = rendre({ famille: 'scenes', nom: 'sommeil', alt: '', largeur: 100, hauteur: 50 })
    expect(force).toContain('width="100"')
    expect(force).toContain('height="50"')
  })

  it('charge à la demande et décode hors du fil principal', () => {
    const html = rendre({ famille: 'outils', nom: 'outil-bouger', alt: '' })
    expect(html).toContain('loading="lazy"')
    expect(html).toContain('decoding="async"')
  })

  it('part de la classe image, sans visible, et ajoute la classe de l\'appelant', () => {
    const html = rendre({ famille: 'outils', nom: 'outil-bouger', alt: '', className: 'mienne' })
    const classe = /class="([^"]*)"/.exec(html)?.[1] ?? ''
    const classes = classe.split(' ')
    expect(classes.some((c) => /image/.test(c))).toBe(true)
    expect(classes.some((c) => /visible/.test(c))).toBe(false)
    expect(classes).toContain('mienne')
  })
})

describe('images.module.css', () => {
  const css = lireFichier('./images.module.css')

  it('part invisible et apparaît en fondu', () => {
    expect(css).toMatch(/\.image\s*\{[^}]*opacity:\s*0[^}]*transition:\s*opacity 240ms/s)
    expect(css).toMatch(/\.visible\s*\{[^}]*opacity:\s*1/s)
  })

  it('supprime la transition sous « réduire les animations »', () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\.image\s*\{[^}]*transition:\s*none/s)
  })
})
