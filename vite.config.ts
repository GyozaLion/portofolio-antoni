import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GANTI 'nama-repo-anda' dengan nama repository github yang Anda buat
// Jika nama repo adalah 'portfolio-antoni', maka base: "/portfolio-antoni/"
export default defineConfig({
  plugins: [react()],
  base: "/portfolio-antoni/", 
})