import { BUSINESS, CATS_FAQS, DOGS_FAQS, HOME_FAQS, SITE_URL, type Faq } from "@/lib/seo"
import { getPublishedPosts } from "@/lib/published-posts"
import { SHOW_SERVICES } from "@/lib/site-flags"

export const dynamic = "force-dynamic"

const faqText = (faqs: Faq[]) => faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")

// Resumen en texto plano para asistentes de IA (formato llms.txt).
export async function GET() {
  const posts = await getPublishedPosts(50)
  const guides = posts.length
    ? posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug})${p.excerpt ? `: ${p.excerpt}` : ""}`).join("\n")
    : `- [Blog](${SITE_URL}/blog)`

  const body = `# SANROQUE

> ${BUSINESS.description}

## Sedes en Bogotá

- Cedritos: Calle 140 #17A-13. WhatsApp +57 315 443 3109 (https://wa.me/573154433109).
- Santa Bárbara (sede más nueva): Calle 118 #15-45. Lunes a sábado, 8:00 a. m. a 6:00 p. m.; con parqueadero. WhatsApp +57 312 311 4435 (https://wa.me/573123114435).

${SHOW_SERVICES ? `## Servicios

- [Perros](${SITE_URL}/perros): SanRoquero (doble baño con cosmética Velox, secado, cepillado, uñas, oídos, limpieza dental y facial; sin corte) y Rockstar (lo mismo más corte de peluquería según raza o estilo, con Velox y Pelunos). También Superstar (hidratación con Hydra Groomers) y Shanti Pet Spa (cosmecéutica Iv San Bernard, enfoque Fear Free).
- [Gatos](${SITE_URL}/gatos): baño, grooming y spa felino con técnicas Fear Free y sin jaulas; incluye OzoneGlow para michis.
- OzoneGlow: experiencia adicional de spa con vapor térmico, ozono y cromoterapia, como complemento del grooming.
` : `## Perros y gatos

- [Perros](${SITE_URL}/perros): baño, grooming y peluquería canina según la raza y el tipo de manto, con certificación Fear Free y sin jaulas.
- [Gatos](${SITE_URL}/gatos): grooming felino con técnicas Fear Free y sin jaulas.
- Para recibir orientación sobre el cuidado de tu mascota, escribe al WhatsApp de la sede.
`}

## Preguntas frecuentes generales (${SITE_URL}/#preguntas-frecuentes)

${faqText(HOME_FAQS)}

## Preguntas frecuentes sobre perros (${SITE_URL}/perros#preguntas-frecuentes)

${faqText(DOGS_FAQS)}

## Preguntas frecuentes sobre gatos (${SITE_URL}/gatos#preguntas-frecuentes)

${faqText(CATS_FAQS)}

## Guías del blog

${guides}
`
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
