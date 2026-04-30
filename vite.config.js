import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const defaultRepositoryName = 'Mario-roofing'

export default defineConfig(({ command }) => {
  const repositoryName =
    process.env.GITHUB_REPOSITORY?.split('/')[1] ?? defaultRepositoryName

  return {
    base: command === 'build' ? `/${repositoryName}/` : '/',
    plugins: [react(), tailwindcss()],
    server: {
      host: '0.0.0.0',
      port: 5173,
      strictPort: true,
    },
  }
})
