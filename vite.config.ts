import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import { libInjectCss } from 'vite-plugin-lib-inject-css'
import { extname, relative, resolve } from 'path'
import { fileURLToPath } from 'node:url'
import { glob } from 'glob'

export default defineConfig({
    plugins: [
      react(),
      libInjectCss(),
      dts({ include: ['lib'] })
    ],
    build: {
      manifest: true,
      minify: true,
      reportCompressedSize: true,
      copyPublicDir: false,
      lib: {
        entry: resolve(__dirname, 'lib/main.ts'),
        formats: ['es']
      },
      rollupOptions: {
        external: ['react', 'react/jsx-runtime', 'react-dom'],
        input: Object.fromEntries(
          glob.sync('lib/**/*.{ts,tsx}').map(file => [
            relative('lib', file.slice(0, file.length - extname(file).length)),
            fileURLToPath(new URL(file, import.meta.url))
          ])
        ),
        output: {
          assetFileNames: 'assets/[name][extname]',
          entryFileNames: '[name].js',
        }
      }
    }
  })