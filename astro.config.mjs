import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import glsl from 'vite-plugin-glsl'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  base: process.env.SITE_BASE || '/',
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    plugins: [glsl({ include: ['**/*.glsl'] }), tailwind()],
    build: { chunkSizeWarningLimit: 900 },
  },
})
