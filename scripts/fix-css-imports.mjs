/**
 * Post-build script: replaces static CSS imports in dist JS files with
 * conditional dynamic imports. This allows the library to be imported in
 * Node.js test environments (no CSS loader) while still loading CSS in browsers.
 *
 * Run after `vite build`.
 */
import { readFileSync, writeFileSync, readdirSync } from 'fs'
import { join, extname } from 'path'
import { fileURLToPath } from 'url'

const distDir = fileURLToPath(new URL('../dist', import.meta.url))

function walkDir(dir) {
  const entries = readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      walkDir(full)
    } else if (entry.isFile() && (extname(entry.name) === '.js' || entry.name.endsWith('.mjs'))) {
      transformFile(full)
    }
  }
}

function transformFile(filePath) {
  let code = readFileSync(filePath, 'utf8')
  const cssImportRE = /import\s+('[^']+\.css')/g
  if (!cssImportRE.test(code)) return
  cssImportRE.lastIndex = 0
  code = code.replace(cssImportRE, (_, spec) => {
    return `if (typeof window !== 'undefined') { import(${spec}).then(()=>{}).catch(()=>{}); }`
  })
  writeFileSync(filePath, code)
  console.log(`[fix-css-imports] patched: ${filePath}`)
}

// Transform package.json to remove CSS from sideEffects
const pkgPath = join(distDir, 'package.json')
try {
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
  if (pkg.sideEffects) {
    pkg.sideEffects = pkg.sideEffects.filter(
      s => !s.includes('.css') && !s.includes('**')
    )
    writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n')
    console.log('[fix-css-imports] patched package.json sideEffects')
  }
} catch {}

walkDir(distDir)
console.log('[fix-css-imports] done')
