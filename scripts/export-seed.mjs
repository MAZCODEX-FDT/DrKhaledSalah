// Writes the site's built-in content (src/content/*, through src/lib/content.ts) to
// backend/database/seeders/data/content.json, which `php artisan db:seed` loads into MySQL.
// Run again after changing the built-in copy:  node scripts/export-seed.mjs
import { createServer } from 'vite'
import { mkdirSync, writeFileSync } from 'node:fs'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const { getContent } = await server.ssrLoadModule('/src/lib/content.ts')
  const doc = getContent()
  mkdirSync('backend/database/seeders/data', { recursive: true })
  writeFileSync('backend/database/seeders/data/content.json', JSON.stringify(doc, null, 1) + '\n')
  const n = k => (Array.isArray(doc[k]) ? doc[k].length : 0)
  console.log(`content.json: ${n('surgeries')} procedures, ${n('faqs')} FAQs, ${n('articles')} articles, ${n('videos')} videos, ${n('media')} images`)
} finally {
  await server.close()
}
