import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // Nilai VITE_* ditanam saat build. Lebih baik build gagal daripada situs
  // production diam-diam memanggil localhost.
  if (command === 'build' && !loadEnv(mode, import.meta.dirname, 'VITE_').VITE_API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL wajib diisi saat build')
  }

  return { plugins: [react()] }
})
