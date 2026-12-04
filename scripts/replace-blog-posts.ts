// Reemplaza TODOS los posts del blog por los de scripts/blog-posts-data.ts.
// Antes de borrar guarda un respaldo JSON en docs/blog-backup/.
// Uso:  npm run blog:replace            (borra y crea)
//       npm run blog:replace -- --dry   (solo muestra lo que haría)
// Necesita TURSO_DATABASE_URL, TURSO_AUTH_TOKEN y PAYLOAD_SECRET (en .env o en el entorno).
import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'

type Block = { h2?: string; h3?: string; p?: string; ul?: string[]; ol?: string[] }

// "**negrita** normal" -> nodos de texto Lexical
function inline(text: string) {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) => {
      const bold = part.startsWith('**') && part.endsWith('**')
      return {
        type: 'text',
        version: 1,
        text: bold ? part.slice(2, -2) : part,
        format: bold ? 1 : 0,
        bold: bold || undefined,
        detail: 0,
        mode: 'normal',
        style: '',
      }
    })
}

const base = { direction: 'ltr', format: '', indent: 0, version: 1 }

function toLexical(blocks: Block[]) {
  const children = blocks.map((b) => {
    if (b.h2 || b.h3) {
      return { ...base, type: 'heading', tag: b.h2 ? 'h2' : 'h3', children: inline((b.h2 || b.h3)!) }
    }
    if (b.ul || b.ol) {
      const items = (b.ul || b.ol)!
      return {
        ...base,
        type: 'list',
        listType: b.ul ? 'bullet' : 'number',
        tag: b.ul ? 'ul' : 'ol',
        start: 1,
        children: items.map((t, i) => ({ ...base, type: 'listitem', value: i + 1, children: inline(t) })),
      }
    }
    return { ...base, type: 'paragraph', textFormat: 0, children: inline(b.p || '') }
  })
  return { root: { ...base, type: 'root', children } }
}

async function run() {
  const dry = process.argv.includes('--dry')
  // Import dinámico: tsx resuelve los .ts en tiempo de ejecución sin tocar tsconfig
  const configPath = path.resolve(process.cwd(), 'payload.config.ts')
  const dataPath = path.resolve(process.cwd(), 'scripts/blog-posts-data.ts')
  const { default: config } = await import(configPath)
  const { posts } = await import(dataPath)
  const payload: any = await getPayload({ config })

  const existing: any = await payload.find({ collection: 'posts', limit: 1000, depth: 0, overrideAccess: true })
  const backupDir = path.resolve(process.cwd(), 'docs/blog-backup')
  fs.mkdirSync(backupDir, { recursive: true })
  const backupFile = path.join(backupDir, `posts-before-replace-${new Date().toISOString().slice(0, 10)}.json`)
  fs.writeFileSync(backupFile, JSON.stringify(existing.docs, null, 2))
  console.log(`Respaldo de ${existing.docs.length} posts en ${backupFile}`)

  if (dry) {
    console.log('Se borrarían:', existing.docs.map((p: any) => p.slug))
    console.log('Se crearían:', posts.map((p: any) => p.slug))
    process.exit(0)
  }

  for (const p of existing.docs) {
    await payload.delete({ collection: 'posts', id: p.id, overrideAccess: true })
    console.log('Borrado:', p.slug)
  }

  for (const p of posts) {
    const { blocks, imageUrl, imageAlt, ...rest } = p
    await payload.create({
      collection: 'posts',
      overrideAccess: true,
      data: {
        ...(rest as any),
        content: toLexical(blocks),
        mainImage: { imageUrl, alt: imageAlt },
        views: 0,
        published: true,
      },
    })
    console.log('Creado:', p.slug)
  }
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
