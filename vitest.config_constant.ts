import { mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'

const test = {
  name: 'node',
  environment: 'happy-dom',
  include: ['**/*.test.ts'],
}

export default mergeConfig(viteConfig, {
  test,
})
