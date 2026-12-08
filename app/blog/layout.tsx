import type { Metadata } from "next"
import type React from "react"

const title = "Blog de cuidado de perros y gatos | SANROQUE Bogotá"
const description = "Guías prácticas de baño, grooming, bienestar y temporada para perros y gatos en Bogotá, escritas por el equipo de SanRoque, spa y peluquería para mascotas."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", type: "website", locale: "es_CO", siteName: "SANROQUE" },
  twitter: { card: "summary_large_image", title, description },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
