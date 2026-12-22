import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { BUSINESS, breadcrumbJsonLd, jsonLdString } from "@/lib/seo"

// Términos y condiciones del sitio y de los servicios de SANROQUE.
// Redactados conforme a la Ley 1480 de 2011 (Estatuto del Consumidor) y la Ley 1581 de 2012
// (protección de datos personales). Ninguna cláusula limita los derechos del consumidor:
// las que lo hicieran serían ineficaces (arts. 42 y 43 de la Ley 1480).
// Si cambian precios, servicios o canales de atención, actualiza también la fecha de abajo.
const LAST_UPDATED = "22 de diciembre de 2026"

export const metadata: Metadata = {
  title: "Términos y condiciones | SANROQUE Spa & Bienestar para Mascotas",
  description:
    "Términos y condiciones del sitio web y de los servicios de spa y peluquería para perros y gatos de SANROQUE en Bogotá: precios, agendamiento, garantía, reclamos y datos personales.",
  alternates: { canonical: "/terminos" },
  openGraph: { title: "Términos y condiciones | SANROQUE", url: "/terminos" },
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="space-y-3 scroll-mt-28">
      <h2 className="font-heading text-xl md:text-2xl font-bold text-brand-yellow">{title}</h2>
      <div className="space-y-3 text-gray-300 leading-relaxed">{children}</div>
    </section>
  )
}

export default function TerminosPage() {
  const sedes = BUSINESS.sedes
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([["Inicio", "/"], ["Términos y condiciones", "/terminos"]])) }}
      />
      <Header />
      <main className="bg-black min-h-screen pt-28 pb-16">
        <article className="container mx-auto px-4 max-w-3xl space-y-10">
          <header className="space-y-3">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-white">Términos y condiciones</h1>
            <p className="text-sm text-gray-400">Última actualización: {LAST_UPDATED}</p>
            <p className="text-gray-300 leading-relaxed">
              Estos términos explican cómo funcionan el sitio web www.sanroqueros.com y los servicios de baño, grooming,
              peluquería y spa para perros y gatos que presta SANROQUE en Bogotá. Al usar el sitio o agendar un servicio
              aceptas estos términos. Nada de lo que aquí se dice limita los derechos que te da la ley colombiana como
              consumidor.
            </p>
          </header>

          <Section id="quienes-somos" title="Quiénes somos">
            <p>SANROQUE es un spa y peluquería para perros y gatos con estas sedes en Bogotá:</p>
            <ul className="list-disc pl-6 space-y-1">
              {sedes.map((s) => (
                <li key={s.id}>
                  {s.name}: {s.streetAddress} ({s.neighborhood}), teléfono y WhatsApp {s.telephone}.
                </li>
              ))}
            </ul>
          </Section>

          <Section id="informacion" title="Información del sitio">
            <p>
              Procuramos que la información del sitio (servicios, lo que incluye cada uno, productos usados, precios y
              sedes) sea veraz, clara y esté actualizada. Cuando un servicio deja de ofrecerse o cambia, lo retiramos o
              lo corregimos en el sitio.
            </p>
            <p>
              Antes de iniciar cualquier servicio te confirmamos por WhatsApp o en la sede qué servicio se va a prestar,
              qué incluye y su precio total. Si encuentras información que no coincide con lo que te ofrecimos,
              escríbenos por los canales de «Peticiones, quejas y reclamos» para revisarlo.
            </p>
            <p>
              Los artículos del blog y las preguntas frecuentes son de carácter informativo y general. No reemplazan la
              valoración de un médico veterinario.
            </p>
          </Section>

          <Section id="precios" title="Precios">
            <p>
              Los precios están en pesos colombianos e incluyen los impuestos que apliquen. El precio de cada servicio
              depende del tamaño de la mascota y de su tipo de manto, según la lista de precios publicada.
            </p>
            <p>
              Solo cobramos servicios adicionales (por ejemplo, desenredo, deslanado o un corte distinto) si los
              aceptas antes de que se presten. Si el precio que te informamos es distinto del publicado para el mismo
              servicio, pagas el menor.
            </p>
          </Section>

          <Section id="agendamiento" title="Agendamiento de citas">
            <p>
              Las citas se agendan por WhatsApp con la sede que elijas. Si no puedes asistir o vas a llegar tarde, avísanos
              lo antes posible por el mismo medio para reprogramar y poder atender a otras mascotas.
            </p>
          </Section>

          <Section id="mascota" title="Salud y bienestar de tu mascota">
            <p>
              Al agendar y al llegar a la sede, cuéntanos cualquier condición de salud, alergia, tratamiento,
              cirugía reciente, embarazo, edad avanzada, miedo o comportamiento agresivo de tu mascota. Esta
              información nos permite elegir el servicio y el manejo adecuados. Recomendamos que tu mascota tenga
              su vacunación y desparasitación al día.
            </p>
            <p>
              El bienestar de la mascota está primero. Si durante la valoración o el servicio vemos que continuar
              podría lastimarla o causarle un estrés excesivo, podemos no iniciar o detener el servicio. En ese caso
              te avisamos de inmediato, te explicamos el motivo y acordamos contigo cómo seguir. No cobramos lo que no
              se haya prestado.
            </p>
            <p>
              Cuando el manto tiene nudos severos, a veces la opción más sana es rapar o deslanar en vez de desenredar.
              Siempre te consultamos antes y no lo hacemos sin tu autorización.
            </p>
          </Section>

          <Section id="garantia" title="Calidad y garantía de los servicios">
            <p>
              Nuestros servicios tienen la garantía legal de calidad e idoneidad que establece la Ley 1480 de 2011.
              Si no quedas conforme con un servicio, escríbenos por los canales de «Peticiones, quejas y reclamos», idealmente dentro de
              los días siguientes, con una descripción y fotos si las tienes. Revisaremos tu caso y, según corresponda,
              repetiremos o corregiremos el servicio o devolveremos lo pagado. Respondemos dentro de los plazos que
              fija la ley.
            </p>
          </Section>

          <Section id="responsabilidad" title="Responsabilidad">
            <p>
              Respondemos por los daños que se causen a tu mascota por culpa nuestra durante el servicio, conforme a
              la ley. No somos responsables de condiciones de salud previas al servicio ni de las que no tengan
              relación con él. Si notas algo fuera de lo normal después de un servicio, avísanos cuanto antes.
            </p>
          </Section>

          <Section id="fotos" title="Fotos y videos">
            <p>
              Solo publicamos en el sitio o en nuestras redes sociales fotos o videos de tu mascota si nos das tu
              autorización. Puedes retirarla cuando quieras y retiraremos ese contenido de nuestros canales.
            </p>
          </Section>

          <Section id="datos" title="Datos personales">
            <p>
              Tratamos los datos que nos compartes (nombre, teléfono, datos de tu mascota y respuestas de encuestas)
              conforme a la Ley 1581 de 2012, solo para agendar y prestar los servicios, comunicarnos contigo y mejorar
              la atención. No vendemos tus datos. Puedes conocer, actualizar, corregir o pedir que eliminemos tus
              datos, y revocar tu autorización, escribiéndonos por los canales de «Peticiones, quejas y reclamos».
            </p>
          </Section>

          <Section id="pqr" title="Peticiones, quejas y reclamos">
            <p>Puedes escribirnos o llamarnos a cualquiera de nuestras sedes:</p>
            <ul className="list-disc pl-6 space-y-1">
              {sedes.map((s) => (
                <li key={s.id}>
                  {s.name}:{" "}
                  <a href={s.whatsapp} target="_blank" rel="noopener noreferrer" className="text-brand-yellow underline">
                    WhatsApp {s.telephone}
                  </a>
                </li>
              ))}
            </ul>
            <p>
              Atendemos peticiones, quejas y reclamos dentro de los plazos legales. Si no estás conforme con nuestra
              respuesta, puedes acudir a la Superintendencia de Industria y Comercio (www.sic.gov.co).
            </p>
          </Section>

          <Section id="propiedad" title="Propiedad intelectual">
            <p>
              Los textos, fotos, videos, logos y diseños del sitio pertenecen a SANROQUE o a sus titulares y se usan con
              autorización. No pueden copiarse ni usarse con fines comerciales sin permiso previo. Las marcas de
              cosmética mencionadas pertenecen a sus respectivos dueños.
            </p>
          </Section>

          <Section id="cambios" title="Cambios a estos términos y ley aplicable">
            <p>
              Podemos actualizar estos términos; la versión vigente es la publicada en esta página con su fecha de
              actualización. Los cambios no afectan los servicios que ya hayas agendado o pagado. Estos términos se
              rigen por las leyes de la República de Colombia.
            </p>
          </Section>

          <p className="text-sm text-gray-500">
            <Link href="/" className="underline hover:text-brand-yellow">Volver al inicio</Link>
          </p>
        </article>
      </main>
    </>
  )
}
