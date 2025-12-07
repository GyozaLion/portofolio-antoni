import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/portofolio-antoni/", // <--- PASTIKAN INI SAMA PERSIS (huruf kecil/besar berpengaruh)
})
