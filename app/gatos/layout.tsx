import type { Metadata } from "next"
import type React from "react"
import { FaqSection } from "@/components/faq-section"
import { RelatedGuides } from "@/components/related-guides"
import { breadcrumbJsonLd, CATS_FAQS, OG_IMAGES, SITE_URL, jsonLdString, ogImage, servicesJsonLd } from "@/lib/seo"
import { SHOW_SERVICES } from "@/lib/site-flags"

const title = "Peluquería y grooming para gatos en Bogotá | SANROQUE"
const description = "Baño, grooming y spa para gatos en Bogotá con manejo tranquilo y sin jaulas. Sedes de SanRoque en Cedritos (Calle 140) y Santa Bárbara (Calle 118)."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gatos" },
  openGraph: { title, description, url: "/gatos", type: "website", locale: "es_CO", siteName: "SANROQUE", images: ogImage(OG_IMAGES.gatos, "Gato ragdoll en la sede de SanRoque en Bogotá") },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGES.gatos] },
}

const services = servicesJsonLd({
  name: "Servicios de spa y grooming para gatos",
  url: `${SITE_URL}/gatos`,
  animal: "gatos",
  services: ["SanRoquero", "Rockstar", "Superstar", "Shanti Pet Spa", "OzoneGlow para michis"],
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {SHOW_SERVICES ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(services) }} /> : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([["Inicio", "/"], ["Gatos", "/gatos"]])) }} />
      {children}
      <RelatedGuides title="Guías para el cuidado de tu gato" slugs={["grooming-para-gatos-que-incluye", "cuidados-despues-del-grooming-perro-gato", "ozoneglow-spa-vapor-ozono-cromoterapia-mascotas", "gato-nervioso-peluqueria-bano-como-calmarlo", "bolas-de-pelo-gatos-prevenir-cuando-ir-veterinario", "polvora-mascotas-diciembre-bogota", "perro-gato-perdido-bogota-que-hacer-donde-reportar", "navidad-mascotas-comida-adornos-peligrosos"].filter((s) => SHOW_SERVICES || !s.includes("ozoneglow"))} />
      <FaqSection faqs={CATS_FAQS} />
    </>
  )
}
