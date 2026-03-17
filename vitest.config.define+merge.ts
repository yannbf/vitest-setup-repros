import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'

export default defineConfig(
  mergeConfig(viteConfig, {
    test: {
      name: 'node',
      environment: 'happy-dom',
      include: ['**/*.test.ts'],
    },
  }),
)
