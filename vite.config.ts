import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' keeps asset URLs relative so the static build works on GitHub
// Pages whether served from a user/org site or a project subpath (/repo/).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
