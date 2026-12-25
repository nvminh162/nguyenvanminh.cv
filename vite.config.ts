import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import serveCv from './api/cv.ts'

function mountCv(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/NguyenVanMinh_FullStack_CV.pdf', serveCv)
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    { name: 'cv', configureServer: mountCv, configurePreviewServer: mountCv },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
