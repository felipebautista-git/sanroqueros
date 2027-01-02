import type { Metadata } from "next"
import type React from "react"
import { FaqSection } from "@/components/faq-section"
import { RelatedGuides } from "@/components/related-guides"
import { breadcrumbJsonLd, DOGS_FAQS, OG_IMAGES, SITE_URL, jsonLdString, ogImage, servicesJsonLd } from "@/lib/seo"
import { SHOW_SERVICES } from "@/lib/site-flags"

const title = "Grooming canino en Bogotá: baño y corte | SANROQUE"
const description = "Tres baños reales, corte y spa para perros, sin jaulas. Elige según su manto y agenda por WhatsApp en Cedritos o Santa Bárbara."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/perros" },
  openGraph: { title, description, url: "/perros", type: "website", locale: "es_CO", siteName: "SANROQUE", images: ogImage(OG_IMAGES.perros, "Perros en la sede de SanRoque en Bogotá") },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGES.perros] },
}

const services = servicesJsonLd({
  name: "Servicios de spa y peluquería para perros",
  url: `${SITE_URL}/perros`,
  animal: "perros",
  services: ["Sanroquero", "Rockstar", "Superstar", "Shanti Pet Spa", "Ozone Glow", "Hand Stripping"],
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(services) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([["Inicio", "/"], ["Perros", "/perros"]])) }} />
      {children}
      <RelatedGuides title="Guías para el cuidado de tu perro" slugs={["cada-cuanto-banar-a-tu-perro", "calor-bogota-perros-gatos-golpe-de-calor-como-protegerlos", "rutina-cuidado-perros-gatos-calendario-ano", "pulgas-garrapatas-perros-gatos-como-detectarlas-que-hacer", "cuidados-despues-del-grooming-perro-gato", "ozoneglow-spa-vapor-ozono-cromoterapia-mascotas", "polvora-mascotas-diciembre-bogota", "perro-gato-perdido-bogota-que-hacer-donde-reportar", "perro-bota-mucho-pelo-muda-cepillado", "nudos-pelo-perro-prevenir-cuando-ir-peluqueria", "peluqueria-golden-retriever-bano-cepillado-corte", "peluqueria-shih-tzu-yorkshire-cepillado-bano-corte", "peluqueria-schnauzer-corte-barba-bano", "peluqueria-poodle-french-poodle-corte-bano-cepillado", "hand-stripping-perros-pelo-duro-que-es-razas"].filter((s) => SHOW_SERVICES || !s.includes("ozoneglow"))} />
      <FaqSection faqs={DOGS_FAQS} />
    </>
  )
}
