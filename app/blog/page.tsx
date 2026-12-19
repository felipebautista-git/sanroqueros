import { BlogPageClient } from "@/components/blog-page-client"
import { getPublishedPosts } from "@/lib/published-posts"
import { blogItemListJsonLd, breadcrumbJsonLd, jsonLdString } from "@/lib/seo"

export const dynamic = "force-dynamic"

// Página del blog: los posts se cargan en el servidor (HTML indexable y JSON-LD ItemList)
// y el listado interactivo los refresca en el cliente.
export default async function BlogPage() {
  // Misma consulta que /api/blog (depth 1 para la imagen principal); se serializa para pasarla al cliente
  const posts = JSON.parse(JSON.stringify(await getPublishedPosts(50, 1)))
  return (
    <>
      {posts.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(blogItemListJsonLd(posts)) }} />
      ) : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([["Inicio", "/"], ["Blog", "/blog"]])) }} />
      <BlogPageClient initialPosts={posts} />
    </>
  )
}
