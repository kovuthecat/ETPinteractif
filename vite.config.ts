import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { pwaPatient } from './vite/pwaPatient.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pwaPatient()],
  // Port propre au projet (voir Outils/dev-launcher) : strictPort évite le basculement silencieux sur un autre port.
  server: { port: 5184, strictPort: true },
  build: {
    rollupOptions: {
      input: {
        consultation: 'consultation.html',
        patient: 'patient/index.html',
      },
    },
  },
  test: {
    include: ['src/**/*.test.{ts,tsx}', 'vite/**/*.test.ts'],
  },
})
