import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'

const config = mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      name: 'node',
      environment: 'happy-dom',
      include: ['**/*.test.ts'],
    },
  }),
)

export default config
