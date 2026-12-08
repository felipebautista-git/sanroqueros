import { getPayload } from "payload"
import config from "@/payload.config"
import { SITE_URL } from "@/lib/seo"

export const dynamic = "force-dynamic"

type Entry = { loc: string; lastmod: string; changefreq: string; priority: string }

async function getPublishedPosts(): Promise<{ slug: string; updatedAt?: string; date?: string }[]> {
  try {
    const payload = await getPayload({ config })
    const res: any = await Promise.race([
      (payload as any).find({ collection: "posts", where: { published: { equals: true } }, limit: 500, depth: 0, sort: "-date" }),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 3000)),
    ])
    return res?.docs ?? []
  } catch {
    // Si la BD no responde, el sitemap sale igual con las páginas fijas
    return []
  }
}

export async function GET() {
  const now = new Date().toISOString()
  const pages: Entry[] = [
    { loc: SITE_URL, lastmod: now, changefreq: "weekly", priority: "1.0" },
    { loc: `${SITE_URL}/perros`, lastmod: now, changefreq: "weekly", priority: "0.8" },
    { loc: `${SITE_URL}/gatos`, lastmod: now, changefreq: "weekly", priority: "0.8" },
    { loc: `${SITE_URL}/blog`, lastmod: now, changefreq: "daily", priority: "0.7" },
  ]

  const posts = await getPublishedPosts()
  for (const p of posts) {
    if (!p?.slug) continue
    const raw = p.updatedAt || p.date
    const lastmod = raw && !Number.isNaN(Date.parse(raw)) ? new Date(raw).toISOString() : now
    pages.push({ loc: `${SITE_URL}/blog/${encodeURIComponent(p.slug)}`, lastmod, changefreq: "monthly", priority: "0.6" })
  }

  const urls = pages
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
    )
    .join("\n")

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  })
}
