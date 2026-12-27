import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { NewHeadquartersSection } from "@/components/new-headquarters-section"
import { WhatIsSpaSection } from "@/components/what-is-spa-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ProductsCollaborationsSection } from "@/components/products-collaborations-section"
import { SpaExperienceSection } from "@/components/spa-experience-section"
import { OzoneGlowSection } from "@/components/ozone-glow-section"
import { MichiFriendlySection } from "@/components/michi-friendly-section"
import { GallerySection } from "@/components/gallery-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ClientsSection } from "@/components/clients-section"
import { StoreLocationSection } from "@/components/store-location-section"
import { BlogTeaserSection } from "@/components/blog-teaser-section"
import { ContactSection } from "@/components/contact-section"
import { HomeFaqSection } from "@/components/home-faq-section"
import type { Metadata } from "next"
import { jsonLdString, localBusinessJsonLd, websiteJsonLd } from "@/lib/seo"
import { getPublishedPosts } from "@/lib/published-posts"
import { SHOW_SERVICES } from "@/lib/site-flags"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default async function HomePage() {
  // Solo los campos que usa la tarjeta (sin el contenido completo del artículo)
  const posts = (await getPublishedPosts(9, 1)).map(({ slug, title, excerpt, category, date, mainImage }) => ({
    slug,
    title,
    excerpt,
    category,
    date,
    mainImage: { file: mainImage?.file?.url ? { url: mainImage.file.url } : undefined, imageUrl: mainImage?.imageUrl, alt: mainImage?.alt },
  }))
  return (
  <main className="min-h-screen overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(localBusinessJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(websiteJsonLd()) }} />
      <Header />
      {/* Hero Section - Black background */}
      <HeroSection />

      {/* Nueva Sede - Gran Apertura */}
      <NewHeadquartersSection />

      <WhatIsSpaSection />

      <CertificationsSection />

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <div className="bg-white">
        <ProductsCollaborationsSection />
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <div className="bg-white">
        <SpaExperienceSection />
      </div>

      {/* Nuevo Servicio: OzoneGlow */}
      <div className="h-px bg-gradient-to-r from-transparent via-brand-yellow/40 to-transparent"></div>
      {SHOW_SERVICES ? <OzoneGlowSection /> : null}

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <div className="bg-gray-100">
        <MichiFriendlySection />
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <div className="bg-brand-black">
        <GallerySection />
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <div className="bg-black">
        <TestimonialsSection />
      </div>


      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <div className="bg-brand-yellow">
        <StoreLocationSection />
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <div className="bg-brand-black">
        <BlogTeaserSection initialPosts={posts} />
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <HomeFaqSection />

      <div className="bg-brand-pink">
        <ContactSection />
      </div>

    </main>
  )
}
