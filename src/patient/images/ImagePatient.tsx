import { useEffect, useRef, useState } from 'react'
import { adresseImage, tailleImage, type FamilleImage } from './adresse'
import styles from './images.module.css'

interface ImagePatientProps {
  famille: FamilleImage
  /** Nom du fichier, sans dossier ni extension. */
  nom: string
  /** Texte de remplacement ; `""` pour une image décorative. */
  alt: string
  /** Remplace la taille intrinsèque de la famille (vignette, bandeau). */
  largeur?: number
  hauteur?: number
  className?: string
  /** Appelé quand l'image est absente ou illisible, pour que l'appelant garde son repli (ex. le texte d'un outil). */
  onAbsente?: () => void
}

/**
 * Image de l'app patient : adresse unique, fondu à l'apparition (supprimé sous « réduire les
 * animations », `images.module.css`), et rien du tout si le fichier manque, sans erreur.
 */
export default function ImagePatient({
  famille,
  nom,
  alt,
  largeur,
  hauteur,
  className,
  onAbsente,
}: ImagePatientProps) {
  const ref = useRef<HTMLImageElement>(null)
  const [chargee, setChargee] = useState(false)
  const [absente, setAbsente] = useState(false)

  // Image déjà en cache : `onLoad` peut être parti avant l'hydratation, on la rend visible d'emblée.
  useEffect(() => {
    const img = ref.current
    if (img && img.complete && img.naturalWidth > 0) setChargee(true)
  }, [])

  if (absente) return null

  const taille = tailleImage(famille, nom)
  const classes = [styles.image, chargee ? styles.visible : '', className ?? ''].filter(Boolean).join(' ')

  return (
    <img
      ref={ref}
      src={adresseImage(famille, nom)}
      alt={alt}
      width={largeur ?? taille.largeur}
      height={hauteur ?? taille.hauteur}
      loading="lazy"
      decoding="async"
      className={classes}
      onLoad={() => setChargee(true)}
      onError={() => {
        setAbsente(true)
        onAbsente?.()
      }}
    />
  )
}
