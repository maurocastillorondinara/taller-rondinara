import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// El build se publica en GitHub Pages bajo /taller-rondinara/.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'production' ? '/taller-rondinara/' : '/',
}))
