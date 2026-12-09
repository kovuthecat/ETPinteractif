// Régénère public/qr/patient.png à partir de PATIENT_APP_URL (src/content/patientAppUrl.ts).
// Outil hors runtime : `qrcode` est une devDependency, jamais importée sous src/.
// Usage : npm run qr:patient
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import QRCode from 'qrcode'

const source = fileURLToPath(new URL('../src/content/patientAppUrl.ts', import.meta.url))
const sortie = fileURLToPath(new URL('../public/qr/patient.png', import.meta.url))

const m = readFileSync(source, 'utf8').match(/PATIENT_APP_URL\s*=\s*(['"`])([^'"`]+)\1/)
if (!m) {
  console.error('PATIENT_APP_URL introuvable dans src/content/patientAppUrl.ts')
  process.exit(1)
}
const url = m[2]
if (/A-DEFINIR|example/i.test(url)) {
  console.error(`Adresse encore factice : ${url}. Fixer PATIENT_APP_URL avant de générer le QR.`)
  process.exit(1)
}

await QRCode.toFile(sortie, url, {
  type: 'png',
  width: 600,
  margin: 4,
  errorCorrectionLevel: 'M',
  color: { dark: '#000000', light: '#ffffff' },
})
console.log(`QR écrit : ${sortie}\nAdresse encodée : ${url}`)
