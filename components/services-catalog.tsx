import Link from "next/link"
import { MessageCircle, Check, MapPin } from "lucide-react"
import {
  ADD_ONS, CAT_PRICES, CATVERSE, DOG_PRICES, PRICES_VALID_UNTIL, PROGRAMS, PROGRAM_CONDITIONS,
  SEDES, SERVICES, THREE_BATHS, formatK, waLink, type SedeId, type ServiceId,
} from "@/lib/services-catalog"

type Species = "perro" | "gato"

const pet = (s: Species) => (s === "perro" ? "perro" : "gato")

function SedeButtons({ service, species }: { service: { id: ServiceId; name: string; sedes: SedeId[] }; species: Species }) {
  return (
    <div className="flex flex-col gap-2">
      {service.sedes.map((sede) => (
        <a
          key={sede}
          href={waLink(sede, `Hola SANROQUE, quiero agendar ${service.name} para mi ${pet(species)} en la sede ${SEDES[sede].name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFE550] to-[#FFB1BE] text-black font-bold py-3 px-4 text-sm hover:opacity-90 transition-opacity"
        >
          <MessageCircle className="w-4 h-4" /> Agendar en {SEDES[sede].name}
        </a>
      ))}
    </div>
  )
}

function PriceTable({ species }: { species: Species }) {
  const rows = species === "perro" ? DOG_PRICES : CAT_PRICES
  const cols: { id: ServiceId; label: string }[] = [
    { id: "sanroquero", label: "Sanroquero" },
    { id: "rockstar", label: "Rockstar" },
    { id: "superstar", label: "Superstar" },
    { id: "shanti", label: "Shanti Pet Spa" },
  ]
  return (
    <div id="precios" className="scroll-mt-28 space-y-4">
      <h3 className="font-heading text-2xl md:text-3xl font-bold text-white text-center">Lista de precios</h3>
      <p className="text-center text-gray-400 text-sm max-w-2xl mx-auto">
        Precios en pesos colombianos, con los impuestos aplicables incluidos. Vigentes hasta el {PRICES_VALID_UNTIL}. Rockstar, Superstar y Shanti Pet Spa cuestan lo mismo en las dos sedes.
      </p>
      <div className="overflow-x-auto rounded-2xl border border-gray-800">
        <table className="w-full text-sm md:text-base">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="text-left font-semibold px-4 py-3">{species === "perro" ? "Manto y talla" : "Manto"}</th>
              {cols.map((c) => (
                <th key={c.id} className="text-right font-semibold px-4 py-3 whitespace-nowrap">
                  {c.label}
                  {c.id === "sanroquero" ? <span className="block text-xs font-normal text-gray-400">solo Cedritos</span> : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-gray-800">
                <td className="px-4 py-3 text-gray-200 whitespace-nowrap">{r.label}</td>
                {cols.map((c) => (
                  <td key={c.id} className="px-4 py-3 text-right text-white font-semibold whitespace-nowrap">{formatK(r.prices[c.id])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-500 max-w-3xl mx-auto text-center">
        Si la raza, la talla, el peso o el estado del manto no corresponden a lo informado, te diremos el valor correcto antes de empezar y podrás aceptarlo o desistir. Los adicionales solo se cobran si los aceptas antes. Ver{" "}
        <Link href="/terminos#precios-y-pagos" className="underline hover:text-brand-yellow">Términos y condiciones</Link>.
      </p>
    </div>
  )
}

export function ServicesCatalog({ species }: { species: Species }) {
  const addOns = ADD_ONS.filter((a) => a.species.includes(species))
  return (
    <section id="servicios" className="py-12 md:py-16 bg-black scroll-mt-20">
      <div className="container mx-auto px-4 space-y-14">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            {species === "perro" ? "Servicios para woofies" : "Servicios para michis"}
          </h2>
          <p className="text-gray-300 leading-relaxed">{THREE_BATHS.philosophy}</p>
        </div>

        {/* Tres baños reales */}
        <div className="max-w-5xl mx-auto rounded-3xl border border-brand-yellow/30 bg-gradient-to-br from-gray-900 to-black p-6 md:p-8 space-y-5">
          <div className="space-y-2 text-center">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-brand-yellow">{THREE_BATHS.title}</h3>
            <p className="text-gray-300 max-w-3xl mx-auto">{THREE_BATHS.text}</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {THREE_BATHS.steps.map((s) => (
              <div key={s.step} className="rounded-2xl bg-black/60 border border-gray-800 p-4 text-center space-y-1">
                <p className="text-white font-bold">{s.step}</p>
                <p className="text-gray-300 text-sm">{s.application}</p>
                <p className="text-gray-400 text-sm">{s.rinse}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-white font-semibold">{THREE_BATHS.summary}</p>
          <p className="text-center text-gray-400 text-sm max-w-3xl mx-auto">{THREE_BATHS.closing}</p>
        </div>

        {/* Servicios principales */}
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {SERVICES.map((s) => (
            <article key={s.id} id={`servicio-${s.id}`} className="scroll-mt-28 rounded-3xl border border-gray-800 bg-gradient-to-b from-[#141414] to-[#0a0a0a] p-6 md:p-8 flex flex-col gap-4">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: s.accent }}>{s.tagline}</p>
                <h3 className="text-2xl md:text-3xl font-bold text-white">{s.name}</h3>
                <p className="flex flex-wrap items-center gap-2 text-xs text-gray-300">
                  <MapPin className="w-3.5 h-3.5" />
                  {s.sedes.length === 2 ? "Cedritos y Santa Bárbara" : `Solo en ${SEDES[s.sedes[0]].name}`}
                </p>
              </div>
              <p className="text-gray-300 leading-relaxed">{s.description}</p>
              <div>
                <p className="text-sm font-semibold text-white mb-2">Incluye</p>
                <ul className="space-y-1.5">
                  {s.includes.map((i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-300"><Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: s.accent }} />{i}</li>
                  ))}
                </ul>
              </div>
              {s.extra?.length ? (
                <details className="rounded-xl bg-black/50 border border-gray-800 p-4 text-sm text-gray-300">
                  <summary className="cursor-pointer text-white font-semibold">Detalles del protocolo</summary>
                  <div className="mt-3 space-y-3">
                    {s.extra.map((e) => (
                      <p key={e.title}><strong className="text-white">{e.title}.</strong> {e.text}</p>
                    ))}
                  </div>
                </details>
              ) : null}
              {s.notes?.map((n) => <p key={n} className="text-xs text-gray-400">{n}</p>)}
              <div className="mt-auto pt-2 space-y-2">
                <SedeButtons service={s} species={species} />
                <a href="#precios" className="block text-center text-xs text-gray-400 underline hover:text-brand-yellow">Ver precios según {species === "perro" ? "talla y manto" : "manto"}</a>
              </div>
            </article>
          ))}
        </div>

        {/* Programas */}
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="text-center space-y-2">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-white">Programas de cuidado recurrente</h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm">Dos experiencias pensadas para mantener una rutina de cuidado. No sustituyen ni reducen el contenido de los servicios principales.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {PROGRAMS.map((p) => (
              <div key={p.id} id={`programa-${p.id}`} className="scroll-mt-28 rounded-3xl border border-[#FFB1BE]/30 bg-gray-950 p-6 space-y-3">
                <h4 className="text-xl font-bold text-white">{p.name}</h4>
                <p className="text-brand-yellow font-semibold">{p.offer}</p>
                <p className="text-gray-300 text-sm leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400">
            {PROGRAM_CONDITIONS} Condiciones completas en los{" "}
            <Link href="/terminos#superstar-y-medio-y-evolucion" className="underline hover:text-brand-yellow">Términos y condiciones</Link>.
          </p>
        </div>

        {/* Adicionales */}
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="text-center space-y-2">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-white">Servicios adicionales</h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm">Permiten personalizar el servicio principal. Se ofrecen según las características del manto, el estado del sanroquero y la valoración del equipo.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addOns.map((a) => (
              <div key={a.id} className="rounded-2xl border border-gray-800 bg-gray-950 p-5 space-y-2">
                <h4 className="text-lg font-bold text-white">{a.name}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{a.text}</p>
                <p className="text-brand-yellow text-sm font-semibold tabular-nums">{a.price}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <PriceTable species={species} />
        </div>
      </div>
    </section>
  )
}

export function CatverseSection() {
  return (
    <section id="the-catverse" className="py-12 md:py-16 bg-gradient-to-b from-[#120c1a] to-black scroll-mt-20">
      <div className="container mx-auto px-4 max-w-5xl space-y-6">
        <div className="text-center space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FFB1BE]">Un ecosistema exclusivo para michis</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">{CATVERSE.title}</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">{CATVERSE.intro}</p>
        </div>
        <p className="text-gray-300 leading-relaxed text-center max-w-3xl mx-auto">{CATVERSE.space}</p>
        <div className="rounded-3xl border border-[#FFB1BE]/30 bg-black/50 p-6 md:p-8 space-y-4">
          <h3 className="text-xl md:text-2xl font-bold text-white">{CATVERSE.rhythmTitle}</h3>
          <p className="text-gray-300 leading-relaxed">{CATVERSE.rhythm}</p>
          <ul className="space-y-2">
            {CATVERSE.steps.map((s) => (
              <li key={s} className="flex gap-2 text-gray-300 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-[#FFB1BE]" />{s}</li>
            ))}
          </ul>
        </div>
        <p className="text-center text-white font-semibold max-w-3xl mx-auto">{CATVERSE.differential}</p>
      </div>
    </section>
  )
}

// Tarjeta de precios del identificador de manto
export function BreedPriceCard({ breed, prices, species }: { breed: string; prices?: Record<ServiceId, number>; species: Species }) {
  if (!prices) {
    return (
      <div className="min-w-0 bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-6 shadow-2xl border border-[#88D3EE]/30 flex flex-col justify-center gap-3">
        <h4 className="font-bold text-lg md:text-xl text-white break-words">💬 ¿Qué servicio necesita {breed}?</h4>
        <p className="text-gray-300 text-base">Escríbenos por WhatsApp y te confirmamos el precio según su talla y manto.</p>
        <a href="#precios" className="text-brand-yellow underline text-sm">Ver la lista de precios</a>
      </div>
    )
  }
  const items: { id: ServiceId; label: string }[] = [
    { id: "sanroquero", label: "Sanroquero (solo Cedritos)" },
    { id: "rockstar", label: "Rockstar" },
    { id: "superstar", label: "Superstar" },
    { id: "shanti", label: "Shanti Pet Spa" },
  ]
  return (
    <div className="min-w-0 bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-6 shadow-2xl border border-[#88D3EE]/30">
      <h4 className="font-bold text-lg md:text-xl text-white mb-3 md:mb-4 break-words">💰 Precios para {breed}:</h4>
      <div className="grid grid-cols-1 gap-3">
        {items.map((it) => (
          <div key={it.id} className="flex justify-between items-center gap-3 bg-black rounded-lg p-3 border border-[#88D3EE]/20">
            <span className="text-[#88D3EE] font-semibold text-sm">{it.label}</span>
            <span className="font-bold text-white text-base tabular-nums">{formatK(prices[it.id])}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-3">Vigentes hasta el {PRICES_VALID_UNTIL}. Confirmamos el valor final al valorar a tu {pet(species)}.</p>
    </div>
  )
}
