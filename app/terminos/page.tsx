import type { Metadata } from "next"
import { LegalDocument } from "@/components/legal-document"
import { TERMINOS } from "@/lib/legal/terminos"
import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo"

// Términos y condiciones, versión 2. El texto vive en lib/legal/terminos.ts, copiado literal del PDF de SanRoque.
export const metadata: Metadata = {
  title: "Términos y condiciones | SANROQUE Spa & Bienestar para Mascotas",
  description:
    "Términos y condiciones de SanRoque Spa and Wellness for Pets S.A.S.: uso del sitio, servicios, precios, programas, citas, garantía, retracto y peticiones, quejas y reclamos.",
  alternates: { canonical: "/terminos" },
  openGraph: { title: "Términos y condiciones | SANROQUE", url: "/terminos" },
}

export default function TerminosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([["Inicio", "/"], ["Términos y condiciones", "/terminos"]])) }}
      />
      <LegalDocument doc={TERMINOS} />
    </>
  )
}
