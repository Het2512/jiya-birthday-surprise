import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For a GitHub repository named "jiya-birthday-surprise", use this base.
// If you deploy to a custom domain or username.github.io root repo, change it to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/jiya-birthday-surprise/',
})
