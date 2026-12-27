// Crea o actualiza UN post del blog a partir de un archivo JSON, sin borrar nada.
// Uso:  NODE_ENV=production npx tsx scripts/upsert-post.ts ruta/al/post.json
// El JSON tiene los campos de BlogPost (scripts/blog-posts-data.ts) y, opcional,
// "published" (por defecto false = borrador para revisión del equipo).
// Necesita TURSO_DATABASE_URL, TURSO_AUTH_TOKEN y PAYLOAD_SECRET.
import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'

// Mismo conversor que scripts/replace-blog-posts.ts
type Block = { h2?: string; h3?: string; p?: string; ul?: string[]; ol?: string[] }

// "**negrita** normal" -> nodos de texto Lexical
function textNodes(text: string) {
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

// Además convierte "[texto](/ruta)" o "[texto](https://...)" en enlaces
function inline(text: string): any[] {
  return text
    .split(/(\[[^\]]+\]\((?:\/|https?:\/\/)[^)\s]*\))/g)
    .filter(Boolean)
    .flatMap((part): any[] => {
      const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
      if (!m) return textNodes(part)
      return [{ ...base, version: 3, type: 'link', fields: { linkType: 'custom', url: m[2], newTab: !m[2].startsWith('/') }, children: textNodes(m[1]) }]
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
  const file = process.argv[2]
  if (!file) throw new Error('Falta la ruta del JSON del post')
  const post = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'))
  const { blocks, imageUrl, imageAlt, published = false, ...rest } = post

  const { default: config } = await import(path.resolve(process.cwd(), 'payload.config.ts'))
  const payload: any = await getPayload({ config })

  const data = {
    ...rest,
    content: toLexical(blocks),
    mainImage: { imageUrl, alt: imageAlt },
    published: Boolean(published),
  }

  const found = await payload.find({ collection: 'posts', where: { slug: { equals: post.slug } }, limit: 1, depth: 0, overrideAccess: true })
  const same = found?.docs?.[0]
  if (same) {
    await payload.update({ collection: 'posts', id: same.id, data, overrideAccess: true })
    console.log(`Actualizado: ${post.slug} (published=${data.published})`)
  } else {
    await payload.create({ collection: 'posts', data: { ...data, views: 0 }, overrideAccess: true })
    console.log(`Creado: ${post.slug} (published=${data.published})`)
  }
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
