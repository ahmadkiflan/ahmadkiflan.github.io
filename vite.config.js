import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' membuat situs jalan di alamat mana pun
// (USERNAME.github.io maupun USERNAME.github.io/nama-repo).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // Dua halaman: situs publik dan panel admin.
      input: { main: 'index.html', admin: 'admin.html' },
    },
  },
})
