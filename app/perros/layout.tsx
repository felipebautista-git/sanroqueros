import type { Metadata } from "next"
import type React from "react"

const title = "Spa y peluquería para perros en Bogotá | SANROQUE"
const description = "Baño, grooming y peluquería para perros en Bogotá según raza y tipo de pelo. Servicios SanRoquero y Rockstar, sede libre de jaulas en la Calle 118 #15-45."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/perros" },
  openGraph: { title, description, url: "/perros", type: "website", locale: "es_CO", siteName: "SANROQUE" },
  twitter: { card: "summary_large_image", title, description },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
