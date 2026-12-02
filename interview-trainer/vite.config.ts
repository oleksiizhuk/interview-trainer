import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // ANTHROPIC_API_KEY из .env читает только Node-процесс dev-сервера (без
  // префикса VITE_ он не попадает в import.meta.env и в бандл). Браузер ходит
  // на /api/anthropic, а ключ подставляет прокси ниже.
  const { ANTHROPIC_API_KEY: aiKey = '' } = loadEnv(mode, '.', '')
  const aiProxy = command === 'serve' && aiKey.length > 0

  return {
    // GitHub Pages отдаёт сайт с /interview-trainer/ (имя репозитория); dev остаётся на корне
    base: command === 'build' ? '/interview-trainer/' : '/',
    // В бандл уходит только флаг «прокси есть», не ключ
    define: { __AI_PROXY__: JSON.stringify(aiProxy) },
    server: aiProxy
      ? {
          proxy: {
            '/api/anthropic': {
              target: 'https://api.anthropic.com',
              changeOrigin: true,
              rewrite: (path) => path.replace(/^\/api\/anthropic/, ''),
              // заменяет заглушку x-api-key от браузера настоящим ключом
              headers: { 'x-api-key': aiKey },
            },
          },
        }
      : undefined,
    plugins: [
      react(
        // В dev рендерим JSX через why-did-you-render, чтобы он видел все компоненты.
        // В prod-сборке — обычный React (WDYR туда не попадает).
        command === 'serve'
          ? { jsxImportSource: '@welldone-software/why-did-you-render' }
          : {}
      ),
    ],
    test: {
      environment: 'jsdom',
      globals: true,
    },
  }
})
