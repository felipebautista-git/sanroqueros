import { BlogPageClient } from "@/components/blog-page-client"
import { getPublishedPosts } from "@/lib/published-posts"
import { blogItemListJsonLd, jsonLdString } from "@/lib/seo"

export const dynamic = "force-dynamic"

// Página del blog: JSON-LD ItemList con los artículos publicados + listado interactivo (cliente).
export default async function BlogPage() {
  const posts = await getPublishedPosts(50)
  return (
    <>
      {posts.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(blogItemListJsonLd(posts)) }} />
      ) : null}
      <BlogPageClient />
    </>
  )
}
