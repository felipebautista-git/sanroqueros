import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { moonglade as moongladeLocal } from "@/app/fonts/moonglade"
import "./globals.css"
import { ConditionalWhatsapp } from "@/components/conditional-whatsapp"
import GlobalFetchLoader from "@/components/global-fetch-loader"
import { Footer } from "@/components/footer"
import { ConditionalFooter } from "@/components/conditional-footer"
import { getSiteSettings } from "@/lib/site-settings"
import { OG_IMAGES, SITE_URL } from "@/lib/seo"
import { Toaster } from "@/components/ui/toaster"
import { SHOW_SERVICES } from "@/lib/site-flags"

// Use local Moonglade font files (Light 300, Regular 400, Bold 700)
const moonglade = moongladeLocal

// Inter auto-alojada (antes next/font/google, que falla en build al descargar de Google Fonts)
const helveticaNeue = localFont({
  src: [
    { path: "./fonts/inter/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-helvetica-neue",
})

export async function generateMetadata(): Promise<Metadata> {
  // Base para URLs absolutas
  const baseUrl = SITE_URL
  // Leemos SiteSettings para favicon
  // Nota: getSiteSettings ya hace getPayload.findGlobal.
  let settings: any = null
  try {
    settings = await getSiteSettings()
  } catch {
    // En caso de fallo de BD, continuamos con defaults
  }

  // Metadatos automáticos por defecto
  const siteName = settings?.nombreComercial || "SANROQUE"
  const title = `Spa y peluquería para perros y gatos en Bogotá | ${siteName}`
  const description = "Grooming, baño y spa para perros y gatos en Bogotá, sin jaulas. Sedes en Cedritos (Calle 140) y Santa Bárbara (Calle 118). " + (SHOW_SERVICES ? "Servicios SanRoquero, Rockstar y OzoneGlow. " : "") + "Agenda por WhatsApp."
  const keywords = [
    "spa para perros",
    "peluquería canina",
    "grooming",
    "mascotas Bogotá",
    "baño perros",
    "estética canina",
  ]

  // Resolver URLs de media de Payload
  const mediaUrl = (m: any): string | undefined => {
    if (!m) return undefined
    // Puede venir poblado (objeto) o solo ID. Si es objeto con filename/url, construimos.
    const filename = m?.url || m?.filename
    if (!filename) return undefined
    if (String(filename).startsWith('http')) return filename
    return new URL(String(filename).startsWith('/') ? filename : `/media/${filename}`, baseUrl).toString()
  }

  const ogImg = new URL(OG_IMAGES.home, baseUrl).toString()
  const favicon = mediaUrl(settings?.favicon)

  const metadata: Metadata = {
    metadataBase: new URL(baseUrl),
    title,
    description,
    keywords,
    authors: [{ name: settings?.nombreComercial || 'SANROQUE' }],
    creator: settings?.nombreComercial || 'SANROQUE',
    publisher: settings?.nombreComercial || 'SANROQUE',
    openGraph: {
      title,
      description,
      url: baseUrl,
      siteName,
      images: ogImg
        ? [
          {
            url: ogImg,
            width: 1200,
            height: 630,
            alt: siteName,
          },
        ]
        : undefined,
      locale: 'es_CO',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImg ? [ogImg] : undefined,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: favicon
      ? {
        icon: [{ url: favicon }],
        shortcut: [{ url: favicon }],
        apple: [{ url: favicon }],
      }
      : undefined,
  }

  return metadata
}

// Fuerza renderizado dinámico para evitar consultas a la BD durante el prerender
export const dynamic = 'force-dynamic'
export const revalidate = 0

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const blobBase = process.env.NEXT_PUBLIC_BLOB_BASE_URL || process.env.BLOB_BASE_URL
  const blobOrigin = blobBase ? (() => {
    try {
      const u = new URL(blobBase)
      return `${u.protocol}//${u.host}`
    } catch {
      return undefined
    }
  })() : undefined
  return (
    <html lang="es-CO" className={`${moonglade.variable} ${helveticaNeue.variable}`}>
      <head>
        {/* Preconnect para acelerar la descarga de imágenes del Blob en LCP */}
        {blobOrigin && <link rel="preconnect" href={blobOrigin} crossOrigin="anonymous" />}
        {/* Microsoft Clarity */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html:
              '(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "tcza7bp1ci");',
          }}
        />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-JQ2NTMBZ6T" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-JQ2NTMBZ6T');
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        <GlobalFetchLoader />
        <Toaster />
        {children}
        <ConditionalWhatsapp />
        {/* Footer global */}
        <ConditionalFooter>
          <Footer />
        </ConditionalFooter>
      </body>
    </html>
  )
}
