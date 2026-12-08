// Datos de SEO compartidos (URL canónica, negocio, preguntas frecuentes).
// Las preguntas frecuentes se usan a la vez en el texto visible y en el JSON-LD
// FAQPage, para que ambos sean idénticos.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sanroqueros.com").replace(/\/$/, "")

export const BUSINESS = {
  name: "SANROQUE",
  description:
    "Spa y peluquería boutique para perros y gatos en Bogotá: baño, grooming, peluquería y experiencias de spa como OzoneGlow, en una sede libre de jaulas.",
  telephone: "+57 312 311 4435",
  streetAddress: "Calle 118 #15-45",
  locality: "Bogotá",
  region: "Bogotá D.C.",
  country: "CO",
  whatsapp: "https://wa.me/573123114435",
}

export type Faq = { question: string; answer: string }

export const HOME_FAQS: Faq[] = [
  {
    question: "¿Dónde queda SanRoque y cuál es su horario?",
    answer:
      "SanRoque queda en la Calle 118 #15-45, en Bogotá, y atiende de lunes a sábado de 8:00 a. m. a 6:00 p. m. La sede tiene parqueadero, es de fácil acceso y trabaja sin jaulas. Puedes agendar o resolver dudas por WhatsApp al +57 312 311 4435.",
  },
  {
    question: "¿SanRoque atiende gatos además de perros?",
    answer:
      "Sí. En SanRoque atendemos perros y gatos en Bogotá, con servicios de baño, grooming y spa adaptados a cada especie. A los michis los manejamos con calma y respeto, en un ambiente libre de jaulas. En la página de gatos encuentras los servicios felinos y puedes elegir el ideal para tu gato.",
  },
  {
    question: "¿Qué diferencia hay entre el servicio SanRoquero y el Rockstar?",
    answer:
      "El SanRoquero es el cuidado esencial: doble baño con cosmética Velox, secado, cepillado, corte de uñas, limpieza de oídos, limpieza dental y limpieza facial, sin corte de peluquería. El Rockstar incluye todo eso y suma el corte de peluquería profesional según la raza o el estilo, con cosmética Velox y Pelunos.",
  },
  {
    question: "¿Qué es OzoneGlow y con qué servicio se combina?",
    answer:
      "OzoneGlow es una experiencia adicional de spa de SanRoque que combina vapor térmico, ozono y cromoterapia. El vapor aporta humedad al manto, el ozono hace parte de un protocolo de higiene y cuidado de piel y pelaje, y la cromoterapia busca relajación. Se agrega como complemento del servicio de grooming.",
  },
  {
    question: "¿Necesito agendar cita para llevar a mi mascota?",
    answer:
      "Te recomendamos agendar con anticipación por WhatsApp al +57 312 311 4435 para asegurar el horario que prefieras, sobre todo en temporadas de alta demanda como diciembre. Al escribir, cuéntanos la raza, el tamaño y el tipo de pelo de tu mascota para recomendarte el servicio adecuado.",
  },
]

export function faqPageJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#negocio`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: SITE_URL,
    telephone: BUSINESS.telephone,
    image: `${SITE_URL}/images/sanroque-logo-black.webp`,
    logo: `${SITE_URL}/images/sanroque-logo-black.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    areaServed: { "@type": "City", name: "Bogotá" },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    knowsAbout: ["Grooming para perros", "Grooming para gatos", "Peluquería canina", "Spa para mascotas"],
  }
}

/** Serializa JSON-LD de forma segura para incrustarlo en <script>. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
