import Link from "next/link"
import { getPublishedPosts } from "@/lib/published-posts"

// Enlaces internos a guías del blog. Solo muestra los slugs que estén publicados.
export async function RelatedGuides({ title, slugs }: { title: string; slugs: string[] }) {
  const posts = await getPublishedPosts()
  const items = slugs.map((s) => posts.find((p) => p.slug === s)).filter(Boolean) as typeof posts
  if (items.length === 0) return null

  return (
    <section className="py-16 bg-black" aria-labelledby="guias-relacionadas-titulo">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 id="guias-relacionadas-titulo" className="font-heading text-3xl lg:text-4xl font-bold text-white mb-8 text-center">
            {title}
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {items.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="block rounded-xl border border-gray-800 bg-gray-950 p-6 transition-colors hover:border-brand-yellow"
              >
                <h3 className="text-lg font-semibold text-white mb-2">{p.title}</h3>
                {p.excerpt ? <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{p.excerpt}</p> : null}
                <span className="mt-3 inline-block text-sm font-semibold text-brand-yellow">Leer guía →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
