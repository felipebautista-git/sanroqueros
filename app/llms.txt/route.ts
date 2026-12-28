import { BUSINESS, CATS_FAQS, DOGS_FAQS, HOME_FAQS, SITE_URL, type Faq } from "@/lib/seo"
import { getPublishedPosts } from "@/lib/published-posts"
import { PRICES_VALID_UNTIL } from "@/lib/services-catalog"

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

## Servicios (tres baños reales en cada servicio principal)

- Sanroquero (solo Cedritos): baño de mantenimiento con cosmética nacional, secado y cepillado, corte higiénico, redondeado de patitas, uñas, oídos e higiene dental. Sin corte general del pelaje.
- Rockstar (las dos sedes): baño, peluquería y estilismo, con acondicionador Hydra, corte general y obsequio SanRoque.
- Superstar (las dos sedes): grooming premium con protocolo cosmético Hydra, mascarilla funcional, corte, estilismo y perfume.
- Shanti Pet Spa (las dos sedes): cosmética Hydra Pet Spa Senses, ozonoterapia por inmersión (unos 20 minutos) y cromoterapia, con grooming integral. Es una experiencia de bienestar, no un tratamiento médico.
- Programas: Superstar y Medio (2 Superstar por el valor de 1,5) y Evolución (2 Shanti Pet Spa por el valor de 1 Shanti + 1 Superstar).
- Adicionales: Ozone Glow ($30.000), Hand Stripping ($40.000), corte de uñas individual ($20.000), deslanado profundo y peinado especializado (desde $35.000).
- The Catverse: espacio exclusivo para gatos, separado de los perros, en las dos sedes.
- Precios según talla y manto en [Perros](${SITE_URL}/perros#precios) y [Gatos](${SITE_URL}/gatos#precios), vigentes hasta el ${PRICES_VALID_UNTIL}. Desde $69.000 (Sanroquero, perro mini de manto corto, Cedritos) y $81.000 (Rockstar) en Santa Bárbara.
- Condiciones: [Términos y condiciones](${SITE_URL}/terminos) y [Política de tratamiento de datos](${SITE_URL}/privacidad).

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
