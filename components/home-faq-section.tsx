import { HOME_FAQS, faqPageJsonLd, jsonLdString } from "@/lib/seo"

// Preguntas frecuentes de la home: texto visible (H2 + H3) y JSON-LD FAQPage idéntico.
export function HomeFaqSection() {
  return (
    <section id="preguntas-frecuentes" className="py-20 bg-black" aria-labelledby="faq-home-titulo">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqPageJsonLd(HOME_FAQS)) }} />
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 id="faq-home-titulo" className="font-heading text-4xl lg:text-5xl font-bold text-white mb-10 text-center">
            Preguntas <span className="text-brand-yellow">frecuentes</span>
          </h2>
          <div className="space-y-6">
            {HOME_FAQS.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-gray-800 bg-gray-950 p-6">
                <h3 className="text-xl font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
