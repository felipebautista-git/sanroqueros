import type { Metadata } from "next"
import type React from "react"
import { FaqSection } from "@/components/faq-section"
import { RelatedGuides } from "@/components/related-guides"
import { breadcrumbJsonLd, CATS_FAQS, OG_IMAGES, SITE_URL, jsonLdString, ogImage, servicesJsonLd } from "@/lib/seo"
import { SHOW_SERVICES } from "@/lib/site-flags"

const title = "Peluquería para gatos en Bogotá | SANROQUE"
const description = "Baño y grooming para gatos con manejo de bajo estrés en The Catverse, un espacio solo para michis. Consulta servicios y agenda en Cedritos o Santa Bárbara."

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
  services: ["Sanroquero", "Rockstar", "Superstar", "Shanti Pet Spa", "Ozone Glow"],
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(services) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([["Inicio", "/"], ["Gatos", "/gatos"]])) }} />
      {children}
      <RelatedGuides title="Guías para el cuidado de tu gato" slugs={["grooming-para-gatos-que-incluye", "calor-bogota-perros-gatos-golpe-de-calor-como-protegerlos", "rutina-cuidado-perros-gatos-calendario-ano", "pulgas-garrapatas-perros-gatos-como-detectarlas-que-hacer", "gato-pelo-largo-persa-maine-coon-ragdoll-cuidado-pelo", "cuidados-despues-del-grooming-perro-gato", "ozoneglow-spa-vapor-ozono-cromoterapia-mascotas", "gato-nervioso-peluqueria-bano-como-calmarlo", "bolas-de-pelo-gatos-prevenir-cuando-ir-veterinario", "polvora-mascotas-diciembre-bogota", "perro-gato-perdido-bogota-que-hacer-donde-reportar", "navidad-mascotas-comida-adornos-peligrosos"].filter((s) => SHOW_SERVICES || !s.includes("ozoneglow"))} />
      <FaqSection faqs={CATS_FAQS} />
    </>
  )
}
