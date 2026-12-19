// Lista los posts del blog (publicados y borradores), del más reciente al más antiguo. Solo lee.
// Uso:  NODE_ENV=production npx tsx scripts/list-posts.ts   (necesita TURSO_DATABASE_URL, TURSO_AUTH_TOKEN y PAYLOAD_SECRET)
import 'dotenv/config'
import path from 'path'
import { getPayload } from 'payload'
async function run() {
  const { default: config } = await import(path.resolve(process.cwd(), 'payload.config.ts'))
  const payload: any = await getPayload({ config })
  const res = await payload.find({ collection: 'posts', limit: 200, depth: 0, sort: '-date', overrideAccess: true })
  for (const p of res.docs) console.log(`${p.published ? 'PUB ' : 'DRAFT'} | ${String(p.date).slice(0,10)} | ${p.slug} | ${p.title}`)
  process.exit(0)
}
run().catch((e) => { console.error(e); process.exit(1) })
