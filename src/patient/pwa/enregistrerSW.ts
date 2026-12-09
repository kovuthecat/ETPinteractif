import { CHEMIN_APP } from '../identite.ts'

/**
 * Enregistre le service worker de l'app patient (mode hors-ligne). Il ne contrôle que
 * `/patient/` : la consultation n'est jamais concernée. Un échec n'est jamais bloquant.
 * Le Cache Storage ne reçoit que des fichiers statiques de l'app, jamais une donnée patient.
 */
export function enregistrerSW(): void {
  navigator.serviceWorker
    .register(`${CHEMIN_APP}sw.js`, { scope: CHEMIN_APP })
    .catch(() => {
      // l'app fonctionne sans mode hors-ligne
    })
}
