import { getPayload } from "payload"
import config from "@/payload.config"

export type PostSummary = {
  slug: string
  title: string
  excerpt?: string
  category?: string
  updatedAt?: string
  date?: string
  mainImage?: { file?: any; imageUrl?: string; alt?: string }
}

/** Posts publicados (más recientes primero). Si la BD no responde en 3 s, devuelve []. */
export async function getPublishedPosts(limit = 500, depth = 0): Promise<PostSummary[]> {
  try {
    const payload = await getPayload({ config })
    const res: any = await Promise.race([
      (payload as any).find({ collection: "posts", where: { published: { equals: true } }, limit, depth, sort: "-date" }),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 3000)),
    ])
    return (res?.docs ?? []).filter((p: any) => p?.slug && p?.title)
  } catch {
    return []
  }
}
