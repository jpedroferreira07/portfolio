import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' + HashRouter: o site funciona em qualquer endereço do GitHub Pages
export default defineConfig({
  base: './',
  // sem mapas de código em produção: ninguém lê o código-fonte original pelo navegador
  build: { sourcemap: false },
  plugins: [react()],
})
