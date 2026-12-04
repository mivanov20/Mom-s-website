import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'

const root = import.meta.dirname
const skip = new Set(['node_modules', 'dist', '.git', '_inspect'])

function collectHtml(dir, prefix = '') {
  const input = {}
  for (const entry of readdirSync(dir)) {
    if (skip.has(entry)) continue
    const full = join(dir, entry)
    const rel = prefix ? `${prefix}/${entry}` : entry
    if (statSync(full).isDirectory()) {
      Object.assign(input, collectHtml(full, rel))
    } else if (entry.endsWith('.html')) {
      input[rel.replace(/\.html$/, '')] = full
    }
  }
  return input
}

// Publish every HTML page, including the pages under site/.
export default defineConfig({
  build: {
    rollupOptions: {
      input: collectHtml(root),
    },
  },
})
