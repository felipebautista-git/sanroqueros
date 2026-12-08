import type { Metadata } from "next"
import type React from "react"

const title = "Grooming y spa para gatos en Bogotá | SANROQUE"
const description = "Baño, grooming y spa para gatos en Bogotá con manejo tranquilo y sin jaulas. Conoce los servicios felinos de SanRoque en la Calle 118 #15-45 y agenda por WhatsApp."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gatos" },
  openGraph: { title, description, url: "/gatos", type: "website", locale: "es_CO", siteName: "SANROQUE" },
  twitter: { card: "summary_large_image", title, description },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
