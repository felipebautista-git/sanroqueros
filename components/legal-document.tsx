import Link from "next/link"
import { Header } from "@/components/header"
import type { LegalBlock, LegalDoc } from "@/lib/legal/types"

// Convierte **negrita** y [texto](url) en elementos; el resto queda como texto literal.
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link) {
          const [, label, href] = link
          return href.startsWith("/") ? (
            <Link key={i} href={href} className="text-brand-yellow underline hover:opacity-80">{label}</Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-brand-yellow underline hover:opacity-80">{label}</a>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

function Block({ block }: { block: LegalBlock }) {
  if ("p" in block) return <p><Inline text={block.p} /></p>
  if ("sub" in block) return <h3 className="text-white font-semibold text-lg pt-2">{block.sub}</h3>
  if ("ul" in block)
    return (
      <ul className="list-disc pl-6 space-y-2">
        {block.ul.map((item, i) => <li key={i}><Inline text={item} /></li>)}
      </ul>
    )
  if ("ol" in block)
    return (
      <ol className="list-decimal pl-6 space-y-2">
        {block.ol.map((item, i) => <li key={i}><Inline text={item} /></li>)}
      </ol>
    )
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-800">
      <table className="w-full text-sm">
        <thead className="bg-gray-900 text-white">
          <tr>{block.table.head.map((h, i) => <th key={i} className="text-left font-semibold px-4 py-3">{h}</th>)}</tr>
        </thead>
        <tbody>
          {block.table.rows.map((row, r) => (
            <tr key={r} className="border-t border-gray-800 align-top">
              {row.map((cell, c) => <td key={c} className={`px-4 py-3 ${c === 0 ? "text-white" : ""}`}><Inline text={cell} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// El número de cada sección va con la fuente del texto: la fuente de títulos dibuja los dígitos como figuras.
function SectionTitle({ title }: { title: string }) {
  const m = title.match(/^(\d+)\.\s+(.*)$/)
  return (
    <h2 className="font-heading text-xl md:text-2xl font-bold text-brand-yellow">
      {m ? (<><span className="font-sans tabular-nums">{m[1]}.</span> {m[2]}</>) : title}
    </h2>
  )
}

export function LegalDocument({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <Header />
      <main className="bg-black min-h-screen pt-28 pb-16">
        <article className="container mx-auto px-4 max-w-3xl space-y-10">
          <header className="space-y-3">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-white">{doc.title}</h1>
            {doc.intro.map((t, i) => (
              <p key={i} className={i < 2 && /^(Versión|Reemplaza)/.test(t) ? "text-sm text-gray-300 font-semibold" : "text-gray-300 leading-relaxed"}>
                <Inline text={t} />
              </p>
            ))}
          </header>
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} className="space-y-3 scroll-mt-28">
              <SectionTitle title={s.title} />
              <div className="space-y-3 text-gray-300 leading-relaxed">
                {s.blocks.map((b, i) => <Block key={i} block={b} />)}
              </div>
            </section>
          ))}
          <p className="text-sm text-gray-500 pt-4 border-t border-gray-800">
            <Link href="/terminos" className="underline hover:text-brand-yellow">Términos y condiciones</Link>
            {" · "}
            <Link href="/privacidad" className="underline hover:text-brand-yellow">Política de tratamiento de datos</Link>
            {" · "}
            <Link href="/" className="underline hover:text-brand-yellow">Volver al inicio</Link>
          </p>
        </article>
      </main>
    </>
  )
}
