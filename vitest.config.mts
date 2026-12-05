import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/setup.ts'],
    css: {
      include: /.+/,
      // Keep CSS module class names unhashed so tests can assert on them.
      modules: { classNameStrategy: 'non-scoped' },
    },
    coverage: {
      include: ['lib/**/*.{ts,tsx}'],
    },
  },
})
