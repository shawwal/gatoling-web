// Builds the Pagefind search index after `next build`.
//
// Locally, Next.js writes prerendered pages to .next/server/app.
// On Vercel (Next.js 16.4+), it writes them to
// .next/server/route-cache/APP_PAGE/<hash>/$/ instead,
// so the plain `pagefind --site .next/server/app` command finds 0 pages there.
// This script indexes whichever of those folders exist.

import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import * as pagefind from 'pagefind'

const dirs = []

const appDir = path.join('.next', 'server', 'app')
if (existsSync(appDir)) dirs.push(appDir)

const cacheRoot = path.join('.next', 'server', 'route-cache', 'APP_PAGE')
if (existsSync(cacheRoot)) {
  for (const hash of readdirSync(cacheRoot)) {
    const pagesDir = path.join(cacheRoot, hash, '$')
    if (existsSync(pagesDir)) dirs.push(pagesDir)
  }
}

const { index } = await pagefind.createIndex()

let total = 0
for (const dir of dirs) {
  const { page_count } = await index.addDirectory({ path: dir })
  total += page_count
}

await index.writeFiles({ outputPath: path.join('public', '_pagefind') })
await pagefind.close()

if (total === 0) {
  // Don't fail the whole deployment just because search found nothing
  console.warn('[pagefind] Warning: no pages were indexed, search will be empty.')
} else {
  console.log(`[pagefind] Indexed ${total} pages.`)
}