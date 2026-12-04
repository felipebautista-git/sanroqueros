// Reemplaza TODOS los posts del blog por los de scripts/blog-posts-data.ts.
// Guarda un respaldo JSON en docs/blog-backup/, crea los nuevos y solo al final
// borra los antiguos (si algo falla, el blog anterior sigue publicado).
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

  // 1) Leer TODOS los posts actuales (paginando)
  const existing: any[] = []
  for (let page = 1; ; page++) {
    const res: any = await payload.find({ collection: 'posts', limit: 100, page, depth: 0, overrideAccess: true })
    existing.push(...res.docs)
    if (!res.hasNextPage) break
  }

  // 2) Respaldo con nombre único; nunca sobrescribe uno anterior
  const backupDir = path.resolve(process.cwd(), 'docs/blog-backup')
  fs.mkdirSync(backupDir, { recursive: true })
  const stamp = new Date().toISOString().replace(/[:.]/g, '-')
  const backupFile = path.join(backupDir, `posts-before-replace-${stamp}${dry ? '-dry' : ''}.json`)
  fs.writeFileSync(backupFile, JSON.stringify(existing, null, 2), { flag: 'wx' })
  console.log(`Respaldo de ${existing.length} posts en ${backupFile}`)

  const newSlugs = new Set(posts.map((p: any) => p.slug))
  const toDelete = existing.filter((p) => !newSlugs.has(p.slug))
  if (dry) {
    console.log('Se crearían o actualizarían:', [...newSlugs])
    console.log('Se borrarían después:', toDelete.map((p) => p.slug))
    process.exit(0)
  }

  // 3) Crear (o actualizar si el slug ya existe) ANTES de borrar nada.
  //    Si algo falla aquí, los posts antiguos siguen publicados.
  for (const p of posts) {
    const { blocks, imageUrl, imageAlt, ...rest } = p
    const data = {
      ...(rest as any),
      content: toLexical(blocks),
      mainImage: { imageUrl, alt: imageAlt },
      published: true,
    }
    const same = existing.find((e) => e.slug === p.slug)
    if (same) {
      await payload.update({ collection: 'posts', id: same.id, data, overrideAccess: true })
      console.log('Actualizado:', p.slug)
    } else {
      await payload.create({ collection: 'posts', data: { ...data, views: 0 }, overrideAccess: true })
      console.log('Creado:', p.slug)
    }
  }

  // 4) Solo cuando todos los nuevos quedaron bien, borrar los antiguos
  for (const p of toDelete) {
    await payload.delete({ collection: 'posts', id: p.id, overrideAccess: true })
    console.log('Borrado:', p.slug)
  }
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
