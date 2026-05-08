import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Serve the parent directory's "image" folder as a static asset
    fs: {
      allow: [
        // Allow serving files from the parent ideogrpahy directory
        path.resolve(__dirname, '..'),
      ],
    },
  },
})
