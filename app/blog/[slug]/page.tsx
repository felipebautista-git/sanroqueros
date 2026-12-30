import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { RichText } from "@/components/rich-text"
import { getPayload } from "payload"
import config from "@/payload.config"
import { ShareButton } from "@/components/share-button"
import { getSiteSettings } from "@/lib/site-settings"
import { SITE_URL, jsonLdString } from "@/lib/seo"
import { getPublishedPosts } from "@/lib/published-posts"

async function getPost(slug: string) {
  try {
    const payload = await getPayload({ config })
    const result = await (payload as any).find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
    return result?.docs?.[0] ?? null
  } catch {
    return null
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  // Los borradores (published: false) no se muestran en el sitio público
  if (!post || post.published === false) notFound()

  // Otros artículos publicados, para enlazado interno: primero los de la misma categoría, luego los más recientes
  const others = (await getPublishedPosts()).filter((p) => p.slug !== slug)
  const related = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 3)

  const postUrl = `${SITE_URL}/blog/${slug}`
  const imageSrc = post.mainImage?.file?.url || post.mainImage?.imageUrl
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updatedAt && post.date && new Date(post.updatedAt) > new Date(post.date) ? post.updatedAt : post.date || post.updatedAt,
    inLanguage: "es-CO",
    ...(post.category ? { articleSection: post.category } : {}),
    mainEntityOfPage: postUrl,
    url: postUrl,
    image: imageSrc ? new URL(imageSrc, SITE_URL).toString() : undefined,
    author: { "@type": "Organization", name: post.author || "Equipo SanRoque" },
    publisher: { "@type": "Organization", name: "SANROQUE", url: SITE_URL },
  }
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
    ],
  }

  let whatsappUrl: string | undefined
  try {
    const settings: any = await getSiteSettings()
    const wa = (settings?.whatsapps || []).find((w: any) => w?.principal) || settings?.whatsapps?.[0]
    const numero = String(wa?.numero || "573123114435").replace(/\D/g, "")
    const texto = encodeURIComponent(`¡Hola SanRoque! Leí el artículo "${post.title}" y quiero agendar una cita para mi mascota.`)
    whatsappUrl = `https://wa.me/${numero}?text=${texto}`
  } catch {
    whatsappUrl = undefined
  }

  return (
    <main className="min-h-screen bg-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(blogPostingJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd) }} />
      <Header />

      <section className="pt-32 pb-8 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Button variant="ghost" asChild className="text-gray-400 hover:text-black bg-transparent hover:bg-white/90 transition-colors mb-6">
              <Link href="/blog">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver al Blog
              </Link>
            </Button>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="bg-brand-yellow/20 text-brand-yellow px-3 py-1 rounded-full font-semibold">
                  {post.category}
                </span>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString("es-ES")}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </div>
              </div>

              <h1 className="font-heading text-4xl lg:text-5xl font-bold text-white leading-tight">{post.title}</h1>

              <p className="text-xl text-gray-300 leading-relaxed">{post.excerpt}</p>

              <div className="flex items-center justify-between py-4 border-t border-b border-gray-800">
                <div className="flex items-center gap-3">
                  {/* Avatar oculto, solo texto del autor */}
                  <div>
                    <p className="text-white font-semibold">{post.author}</p>
                    <p className="text-gray-400 text-sm">Especialista en Cuidado Animal</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <ShareButton title={post.title} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-8 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image src={post.mainImage?.file?.url || post.mainImage?.imageUrl || "/placeholder.svg"} alt={post.mainImage?.alt || post.title} fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {post.content?.root ? <RichText value={post.content} whatsappUrl={whatsappUrl} /> : null}
          </div>
        </div>
      </section>

      {/* Enlaces a las páginas de servicios (enlazado interno desde el blog) */}
      <section className="py-8 bg-black" aria-labelledby="servicios-relacionados-titulo">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 id="servicios-relacionados-titulo" className="font-heading text-3xl font-bold text-white mb-6">
              Servicios de SanRoque
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Link href="/perros" className="block rounded-xl border border-gray-800 bg-gray-950 p-5 transition-colors hover:border-brand-yellow">
                <h3 className="text-base font-semibold text-white">Grooming y spa para perros</h3>
                <p className="mt-1 text-sm text-gray-400">Sanroquero, Rockstar, Superstar y Shanti Pet Spa, con tres baños reales y precios según talla y manto.</p>
              </Link>
              <Link href="/gatos" className="block rounded-xl border border-gray-800 bg-gray-950 p-5 transition-colors hover:border-brand-yellow">
                <h3 className="text-base font-semibold text-white">Peluquería y grooming para gatos</h3>
                <p className="mt-1 text-sm text-gray-400">Grooming felino en The Catverse, un espacio solo para michis, con precios según su manto.</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="py-12 bg-black" aria-labelledby="relacionados-titulo">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 id="relacionados-titulo" className="font-heading text-3xl font-bold text-white mb-6">
                Sigue leyendo
              </h2>
              <div className="grid gap-4 md:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="block rounded-xl border border-gray-800 bg-gray-950 p-5 transition-colors hover:border-brand-yellow"
                  >
                    <h3 className="text-base font-semibold text-white leading-snug">{r.title}</h3>
                    <span className="mt-3 inline-block text-sm font-semibold text-brand-yellow">Leer artículo →</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </main>
  )
}

// Descripción de hasta 160 caracteres: frases completas si alcanzan, si no corta en una palabra
function metaDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max)
  const sentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "))
  if (sentence >= 90) return cut.slice(0, sentence + 1)
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[,;:.]$/, "")}…`
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  const baseUrl = SITE_URL

  const mediaUrl = (src: any): string | undefined => {
    const filename = src?.file?.url || src?.imageUrl || src?.url || src?.filename
    if (!filename) return undefined
    if (String(filename).startsWith('http')) return filename
    return new URL(String(filename).startsWith('/') ? filename : `/media/${filename}`, baseUrl).toString()
  }

  // Post inexistente o borrador: sin canonical y fuera del índice
  if (!post || post.published === false) {
    return { title: 'Artículo no encontrado | SANROQUE', robots: { index: false, follow: true } }
  }
  // Los buscadores cortan títulos y descripciones largos: la marca solo se añade si cabe
  const title = post.title.length <= 50 ? `${post.title} | SANROQUE` : post.title
  const description = metaDescription(post.excerpt || 'Contenido del blog de SANROQUE')
  const og = mediaUrl(post?.mainImage)

  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/blog/${slug}`,
      type: 'article',
      locale: 'es_CO',
      siteName: 'SANROQUE',
      ...(post?.date ? { publishedTime: post.date } : {}),
      ...(post?.updatedAt || post?.date
        ? { modifiedTime: post.updatedAt && post.date && new Date(post.updatedAt) > new Date(post.date) ? post.updatedAt : post.date || post.updatedAt }
        : {}),
      ...(post?.category ? { section: post.category } : {}),
      images: og ? [{ url: og, width: 1200, height: 630, alt: post?.title || 'SANROQUE' }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: og ? [og] : undefined,
    },
  }
}
