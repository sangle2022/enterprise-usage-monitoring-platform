import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const projectDir = fileURLToPath(new URL('.', import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const geminiKey = env.VITE_GEMINI_API_KEY ?? ''
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(projectDir, './src'),
      },
    },
    server: {
      proxy: {
        '/gemini-proxy': {
          target: 'https://generativelanguage.googleapis.com',
          changeOrigin: true,
          rewrite: (requestPath) => requestPath.replace(/^\/gemini-proxy/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (geminiKey.length > 0) {
                const url = new URL(proxyReq.path ?? '', 'http://localhost')
                url.searchParams.set('key', geminiKey)
                proxyReq.path = `${url.pathname}${url.search}`
              }
            })
          },
        },
      },
    },
  }
})
