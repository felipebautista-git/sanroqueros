import { getPublishedPosts } from "@/lib/published-posts"
import { OG_IMAGES, SITE_URL } from "@/lib/seo"

export const dynamic = "force-dynamic"

type Entry = { loc: string; lastmod: string; changefreq: string; priority: string; image?: string }

const xml = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

// URL absoluta de la imagen principal del post (URL externa, archivo subido o ruta local)
function imageUrl(p: any): string | undefined {
  const src = p?.mainImage?.imageUrl || (typeof p?.mainImage?.file === "object" ? p.mainImage.file?.url : undefined)
  if (!src) return undefined
  try {
    return new URL(src, SITE_URL).toString()
  } catch {
    return undefined
  }
}

export async function GET() {
  const now = new Date().toISOString()
  const pages: Entry[] = [
    { loc: SITE_URL, lastmod: now, changefreq: "weekly", priority: "1.0", image: `${SITE_URL}${OG_IMAGES.home}` },
    { loc: `${SITE_URL}/perros`, lastmod: now, changefreq: "weekly", priority: "0.8", image: `${SITE_URL}${OG_IMAGES.perros}` },
    { loc: `${SITE_URL}/gatos`, lastmod: now, changefreq: "weekly", priority: "0.8", image: `${SITE_URL}${OG_IMAGES.gatos}` },
    { loc: `${SITE_URL}/blog`, lastmod: now, changefreq: "daily", priority: "0.7" },
    { loc: `${SITE_URL}/links`, lastmod: now, changefreq: "monthly", priority: "0.5" },
    { loc: `${SITE_URL}/terminos`, lastmod: now, changefreq: "yearly", priority: "0.3" },
    { loc: `${SITE_URL}/privacidad`, lastmod: now, changefreq: "yearly", priority: "0.3" },
  ]

  const posts = await getPublishedPosts()
  for (const p of posts) {
    if (!p?.slug) continue
    const raw = p.updatedAt || p.date
    const lastmod = raw && !Number.isNaN(Date.parse(raw)) ? new Date(raw).toISOString() : now
    pages.push({ loc: `${SITE_URL}/blog/${encodeURIComponent(p.slug)}`, lastmod, changefreq: "monthly", priority: "0.6", image: imageUrl(p) })
  }

  const urls = pages
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>${e.image ? `
    <image:image>
      <image:loc>${xml(e.image)}</image:loc>
    </image:image>` : ""}
  </url>`,
    )
    .join("\n")

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  })
}
