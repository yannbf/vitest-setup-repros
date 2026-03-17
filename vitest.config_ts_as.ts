import { mergeConfig, ViteUserConfig } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(viteConfig, {
  test: {
    name: 'node',
    environment: 'happy-dom',
    include: ['**/*.test.ts'],
  },
}) as ViteUserConfig
