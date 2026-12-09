/**
 * Adresse de TEST de l'app patient, encodée dans le QR statique posé sur les
 * fiches et le livret. Elle permet à des collègues d'essayer l'app depuis un
 * document remis en consultation.
 *
 * L'adresse à remettre aux patients se décidera à la diffusion (amendement du
 * 2026-12-09). À chaque changement : relancer `npm run qr:patient` (le script
 * lit cette constante, seule source) et commiter public/qr/patient.png.
 */
export const PATIENT_APP_URL = 'https://etp-interactif.vercel.app/patient/';
