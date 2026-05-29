import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const basePath = 'page'
const scriptDir = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(scriptDir, '..')
const outDir = join(repoRoot, 'out')
const basePathDir = join(outDir, basePath)

if (!existsSync(outDir)) {
  throw new Error('Expected Next.js export output directory "out" to exist.')
}

rmSync(basePathDir, { recursive: true, force: true })
mkdirSync(basePathDir, { recursive: true })

for (const entry of readdirSync(outDir)) {
  if (entry === basePath) {
    continue
  }

  cpSync(join(outDir, entry), join(basePathDir, entry), { recursive: true })
}
