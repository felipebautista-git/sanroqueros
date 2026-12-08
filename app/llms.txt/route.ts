import { BUSINESS, SITE_URL } from "@/lib/seo"

// Resumen en texto plano para asistentes de IA (formato llms.txt).
export function GET() {
  const body = `# SANROQUE

> ${BUSINESS.description}

- Sede: ${BUSINESS.streetAddress}, ${BUSINESS.locality}, Colombia (con parqueadero, libre de jaulas).
- Horario: lunes a sábado, 8:00 a. m. a 6:00 p. m.
- Teléfono y WhatsApp: ${BUSINESS.telephone} (${BUSINESS.whatsapp})

## Servicios

- [Perros](${SITE_URL}/perros): SanRoquero (doble baño con cosmética Velox, secado, cepillado, uñas, oídos, limpieza dental y facial; sin corte) y Rockstar (lo mismo más corte de peluquería según raza o estilo, con Velox y Pelunos). También Superstar (hidratación con Hydra Groomers) y Shanti Pet Spa (cosmecéutica Iv San Bernard, enfoque Fear Free).
- [Gatos](${SITE_URL}/gatos): baño, grooming y spa felino con manejo tranquilo.
- OzoneGlow: experiencia adicional de spa con vapor térmico, ozono y cromoterapia, como complemento del grooming.

## Contenido

- [Blog](${SITE_URL}/blog): guías de baño, grooming, bienestar y temporada para perros y gatos en Bogotá.
- [Preguntas frecuentes](${SITE_URL}/#preguntas-frecuentes)
`
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
