import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/global.css'
// Après global.css : en sombre, redéfinit les jetons de couleur (bundle patient seul).
import './sombre.css'
import PatientApp from './PatientApp.tsx'
import { enregistrerSW } from './pwa/enregistrerSW.ts'

// Mode hors-ligne : uniquement dans le build de production (en dev, un SW gênerait le rechargement à chaud).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  enregistrerSW()
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PatientApp />
  </StrictMode>,
)
