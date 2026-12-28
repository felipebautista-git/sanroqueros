import type { Metadata } from "next"
import { LegalDocument } from "@/components/legal-document"
import { PRIVACIDAD } from "@/lib/legal/privacidad"
import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo"

// Política de tratamiento de datos personales y privacidad, versión 1.
// El texto vive en lib/legal/privacidad.ts, copiado literal del PDF de SanRoque.
export const metadata: Metadata = {
  title: "Política de tratamiento de datos | SANROQUE Spa & Bienestar para Mascotas",
  description:
    "Política de tratamiento de datos personales y privacidad de SanRoque Spa and Wellness for Pets S.A.S.: qué datos tratamos, para qué y cómo ejercer tus derechos (Ley 1581 de 2012).",
  alternates: { canonical: "/privacidad" },
  openGraph: { title: "Política de tratamiento de datos | SANROQUE", url: "/privacidad" },
}

export default function PrivacidadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([["Inicio", "/"], ["Política de tratamiento de datos", "/privacidad"]])) }}
      />
      <LegalDocument doc={PRIVACIDAD} />
    </>
  )
}
