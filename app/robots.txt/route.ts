import { SITE_URL } from "@/lib/seo"

// Rastreadores de buscadores y de IA (respuestas y citas) permitidos de forma explícita.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Google-Extended", "ClaudeBot", "Claude-SearchBot"]

export function GET() {
  const aiRules = AI_BOTS.map((bot) => `User-agent: ${bot}\nAllow: /\nDisallow: /admin`).join("\n\n")
  const body = `User-agent: *
Allow: /
Disallow: /admin

${aiRules}

Sitemap: ${SITE_URL}/sitemap.xml
`
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  })
}
