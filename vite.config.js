import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // react-icons ships ES modules that Node cannot import during prerendering
  ssr: { noExternal: ['react-icons'] },
  server: {
    port: 3000,
    open: true,
    strictPort: true,
  },
})
