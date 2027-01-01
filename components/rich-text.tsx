import type { ReactNode } from "react"
import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Lightbulb,
  ListChecks,
  MessageCircle,
  Sparkles,
} from "lucide-react"

/**
 * Render de contenido Lexical (Payload) para el blog.
 *
 * Además de pintar los nodos, reconoce la estructura con la que se escriben los posts
 * y la convierte en bloques visuales, así cada post nuevo queda maquetado sin trabajo extra:
 * - Párrafo que empieza con "Respuesta corta:" → tarjeta destacada.
 * - Cada h2 → sección numerada con su propia tarjeta; los h2 forman el índice.
 * - Listas con ítems "Etiqueta: texto" → cuadrícula de tarjetas.
 * - Otras listas con viñetas → checklist; listas numeradas → pasos.
 * - Sección "Preguntas frecuentes" (h3 + respuesta) → acordeón + datos estructurados FAQPage.
 * - Párrafo final con "Agenda" / WhatsApp → tarjeta de llamada a la acción.
 */

type LexNode = any

const YELLOW = "#ffe550"

// ---------- Texto ----------

function plainText(n: LexNode): string {
  if (!n) return ""
  if (n.type === "text") return String(n.text || "")
  if (n.type === "linebreak" || n.type === "lineBreak") return "\n"
  return (n.children || []).map(plainText).join("")
}

function isBold(n: LexNode) {
  return !!n?.bold || (typeof n?.format === "number" && (n.format & 1) === 1)
}

function renderText(n: LexNode, key: number): ReactNode {
  const f = typeof n.format === "number" ? n.format : 0
  let el: ReactNode = n.text || ""
  if (n.code || f & 16) el = <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em]">{el}</code>
  if (n.strikethrough || f & 4) el = <s>{el}</s>
  if (n.underline || f & 8) el = <u>{el}</u>
  if (n.italic || f & 2) el = <em>{el}</em>
  if (isBold(n)) el = <strong className="font-semibold text-white">{el}</strong>
  return <span key={key}>{el}</span>
}

function safeUrl(url: string): string | undefined {
  const u = String(url || "").trim()
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(u)) return u
  return undefined
}

function renderInline(nodes: LexNode[] = []): ReactNode[] {
  return nodes.map((n, i) => {
    if (n.type === "text") return renderText(n, i)
    if (n.type === "linebreak" || n.type === "lineBreak") return <br key={i} />
    if (n.type === "link" || n.type === "autolink") {
      const href = safeUrl(n.fields?.url || n.url)
      const newTab = !!(n.fields?.newTab || n.newTab)
      if (!href) return <span key={i}>{renderInline(n.children)}</span>
      return (
        <a
          key={i}
          href={href}
          target={newTab ? "_blank" : undefined}
          rel={newTab ? "noopener noreferrer" : undefined}
          className="font-medium text-[#ffe550] underline decoration-[#ffe550]/40 underline-offset-4 hover:decoration-[#ffe550]"
        >
          {renderInline(n.children)}
        </a>
      )
    }
    if (n.children) return <span key={i}>{renderInline(n.children)}</span>
    return null
  })
}

/** Separa "Etiqueta: resto" cuando el ítem empieza con texto en negrita que termina en ":". */
function splitLabel(item: LexNode): { label: string; rest: LexNode[] } | null {
  const kids: LexNode[] = item?.children || []
  const first = kids[0]
  if (!first || first.type !== "text" || !isBold(first)) return null
  const raw = String(first.text || "")
  const m = raw.match(/^(.*?):\s*$/) || raw.match(/^(.*?):\s+(.*)$/)
  if (!m) {
    // "Pelo corto" en negrita seguido de " (bulldog, pug): ..." en texto normal
    const second = kids[1]
    if (second?.type === "text" && /^[^:]{0,80}:/.test(String(second.text || ""))) {
      const idx = String(second.text).indexOf(":")
      const detail = String(second.text).slice(0, idx).trim()
      const tail = String(second.text).slice(idx + 1).replace(/^\s+/, "")
      return {
        label: `${raw.trim()}${detail ? ` ${detail}` : ""}`,
        rest: [{ ...second, text: tail }, ...kids.slice(2)],
      }
    }
    return null
  }
  const label = m[1].trim()
  const tail = m[2] ? [{ ...first, text: m[2], format: 0, bold: false }] : []
  return label ? { label, rest: [...tail, ...kids.slice(1)] } : null
}

/** Pone en mayúscula la primera letra del primer texto (las descripciones suelen venir tras ":"). */
function capitalizeFirst(nodes: LexNode[]): LexNode[] {
  const i = nodes.findIndex((n) => n?.type === "text" && String(n.text || "").trim())
  if (i < 0) return nodes
  const t = String(nodes[i].text).replace(/^\s+/, "")
  const out = [...nodes]
  out[i] = { ...nodes[i], text: t.charAt(0).toUpperCase() + t.slice(1) }
  return out
}

// ---------- Bloques ----------

function Paragraph({ node }: { node: LexNode }) {
  if (!plainText(node).trim()) return null
  return <p className="text-[1.05rem] leading-relaxed text-gray-300">{renderInline(node.children)}</p>
}

function ShortAnswer({ node }: { node: LexNode }) {
  const kids: LexNode[] = [...(node.children || [])]
  // Quita la etiqueta "Respuesta corta:" (ya la muestra el encabezado de la tarjeta)
  if (kids[0]?.type === "text" && /^respuesta corta:?\s*$/i.test(String(kids[0].text).trim())) kids.shift()
  if (kids[0]?.type === "text") {
    const t = String(kids[0].text).replace(/^\s+/, "")
    kids[0] = { ...kids[0], text: t.charAt(0).toUpperCase() + t.slice(1) }
  }
  return (
    <aside className="relative overflow-hidden rounded-2xl border border-[#ffe550]/40 bg-gradient-to-br from-[#ffe550]/15 via-[#ffe550]/5 to-transparent p-6 sm:p-8">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ffe550] text-black">
          <Lightbulb className="h-5 w-5" />
        </span>
        <p className="text-sm font-bold uppercase tracking-widest text-[#ffe550]">Respuesta corta</p>
      </div>
      <p className="text-lg leading-relaxed text-white sm:text-xl">{renderInline(kids)}</p>
    </aside>
  )
}

function FeatureGrid({ items }: { items: { label: string; rest: LexNode[] }[] }) {
  const cols = items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
  return (
    <ul className={`grid grid-cols-1 gap-4 ${cols}`}>
      {items.map((it, i) => (
        <li
          key={i}
          className="group rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#ffe550]/40"
        >
          <div className="mb-2 flex items-start gap-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ffe550]/15 text-sm font-bold text-[#ffe550]">
              {i + 1}
            </span>
            <p className="text-base font-semibold leading-snug text-white">{it.label}</p>
          </div>
          <p className="pl-10 text-[0.95rem] leading-relaxed text-gray-400">{renderInline(capitalizeFirst(it.rest))}</p>
        </li>
      ))}
    </ul>
  )
}

function Checklist({ node }: { node: LexNode }) {
  return (
    <ul className="space-y-3">
      {(node.children || []).map((li: LexNode, i: number) => (
        <li key={i} className="flex items-start gap-3 rounded-xl bg-white/[0.03] px-4 py-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ffe550]" />
          <span className="leading-relaxed text-gray-300">{renderInline(li.children)}</span>
        </li>
      ))}
    </ul>
  )
}

function Steps({ node }: { node: LexNode }) {
  const items: LexNode[] = node.children || []
  return (
    <ol className="relative space-y-5">
      {items.map((li, i) => (
        <li key={i} className="relative flex gap-4">
          {i < items.length - 1 && (
            <span aria-hidden className="absolute left-[1.15rem] top-10 h-[calc(100%-1rem)] w-px bg-[#ffe550]/25" />
          )}
          <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ffe550] font-bold text-black">
            {i + 1}
          </span>
          <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 leading-relaxed text-gray-300">
            {renderInline(li.children)}
          </div>
        </li>
      ))}
    </ol>
  )
}

function List({ node }: { node: LexNode }) {
  const ordered = node.listType === "number" || node.tag === "ol"
  if (ordered) return <Steps node={node} />
  const items: LexNode[] = node.children || []
  const labeled = items.map(splitLabel)
  if (items.length >= 2 && labeled.every(Boolean)) {
    return <FeatureGrid items={labeled as { label: string; rest: LexNode[] }[]} />
  }
  return <Checklist node={node} />
}

function Media({ node }: { node: LexNode }) {
  const v = node.value || {}
  const src = safeUrl(v.url || node.src || node.fields?.src)
  if (!src) return null
  const alt = v.alt || node.altText || node.fields?.alt || ""
  const widthPercent = Number(node.fields?.widthPercent || node.widthPercent || 100)
  const heightPx = Number(node.fields?.heightPx || node.heightPx) || undefined
  const align = node.fields?.align || node.align || "center"
  const margin = align === "left" ? "0 auto 0 0" : align === "right" ? "0 0 0 auto" : "0 auto"
  return (
    <figure style={{ maxWidth: `${widthPercent}%`, margin }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} style={heightPx ? { height: heightPx, objectFit: "cover" } : undefined} className="w-full rounded-xl" />
      {v.caption && <figcaption className="mt-2 text-center text-sm text-gray-400">{v.caption}</figcaption>}
    </figure>
  )
}

function Block({ node }: { node: LexNode }) {
  switch (node.type) {
    case "paragraph":
      return <Paragraph node={node} />
    case "list":
      return <List node={node} />
    case "heading": {
      const Tag = (["h3", "h4", "h5", "h6"].includes(node.tag) ? node.tag : "h3") as "h3"
      return <Tag className="text-xl font-semibold text-white">{renderInline(node.children)}</Tag>
    }
    case "quote":
      return (
        <blockquote className="border-l-4 border-[#ffe550] pl-5 text-lg italic text-gray-200">
          {renderInline(node.children)}
        </blockquote>
      )
    case "upload":
    case "image":
      return <Media node={node} />
    case "horizontalrule":
    case "hr":
      return <hr className="border-white/10" />
    default:
      return node.children ? <p className="leading-relaxed text-gray-300">{renderInline(node.children)}</p> : null
  }
}

// ---------- Secciones ----------

type Section = { title?: LexNode; id?: string; blocks: LexNode[] }

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60)
}

function isFaqTitle(title?: LexNode) {
  return !!title && /preguntas frecuentes|faq/i.test(plainText(title))
}

function isCta(node: LexNode) {
  if (node?.type !== "paragraph") return false
  const t = plainText(node)
  return /agenda|whatsapp|reserva/i.test(t) && t.length < 400
}

function extractFaqs(blocks: LexNode[]) {
  const faqs: { q: LexNode; a: LexNode[] }[] = []
  const rest: LexNode[] = []
  for (const b of blocks) {
    if (b.type === "heading") faqs.push({ q: b, a: [] })
    else if (faqs.length) faqs[faqs.length - 1].a.push(b)
    else rest.push(b)
  }
  return { faqs, rest }
}

function FaqSection({ section }: { section: Section }) {
  const { faqs, rest } = extractFaqs(section.blocks)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: plainText(f.q).trim(),
      acceptedAnswer: { "@type": "Answer", text: f.a.map(plainText).join(" ").trim() },
    })),
  }
  return (
    <section id={section.id} className="scroll-mt-28 space-y-5">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ffe550] text-black">
          <HelpCircle className="h-6 w-6" />
        </span>
        <h2 className="text-2xl font-bold leading-tight text-white sm:text-[1.7rem]">{renderInline(section.title?.children)}</h2>
      </div>
      {rest.map((b, i) => (
        <Block key={i} node={b} />
      ))}
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details
            key={i}
            className="group rounded-xl border border-white/10 bg-white/[0.03] open:border-[#ffe550]/40"
            open={i === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-white [&::-webkit-details-marker]:hidden">
              <span>{renderInline(f.q.children)}</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-[#ffe550] transition-transform group-open:rotate-180" />
            </summary>
            <div className="space-y-3 px-5 pb-5">
              {f.a.map((b, j) => (
                <Block key={j} node={b} />
              ))}
            </div>
          </details>
        ))}
      </div>
      {faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      )}
    </section>
  )
}

function ContentSection({ section, index }: { section: Section; index: number }) {
  return (
    <section id={section.id} className="scroll-mt-28 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="mb-5 flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ffe550] text-lg font-extrabold text-black">
          {String(index).padStart(2, "0")}
        </span>
        <h2 className="pt-1 text-2xl font-bold leading-tight text-white sm:text-[1.7rem]">
          {renderInline(section.title?.children)}
        </h2>
      </div>
      <div className="space-y-5">
        {section.blocks.map((b, i) => (
          <Block key={i} node={b} />
        ))}
      </div>
    </section>
  )
}

function Cta({ node, whatsappUrl }: { node: LexNode; whatsappUrl?: string }) {
  return (
    <aside className="overflow-hidden rounded-2xl bg-[#ffe550] p-6 text-black sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black text-[#ffe550]">
            <CalendarHeart className="h-6 w-6" />
          </span>
          <p className="text-lg font-medium leading-relaxed [&_a]:font-bold [&_a]:text-black [&_strong]:text-black">
            {renderInline(node.children)}
          </p>
        </div>
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-black px-6 py-3 font-semibold text-white transition-transform hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" />
            Agendar por WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </aside>
  )
}

function TableOfContents({ sections }: { sections: Section[] }) {
  const items = sections.filter((s) => s.title)
  if (items.length < 3) return null
  return (
    <nav aria-label="En este artículo" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#ffe550]">
        <ListChecks className="h-4 w-4" />
        En este artículo
      </p>
      <ol className="grid gap-2 sm:grid-cols-2">
        {items.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="flex items-start gap-3 rounded-lg px-3 py-2 text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              <span className="mt-0.5 text-sm font-bold text-[#ffe550]">
                {isFaqTitle(s.title) ? <Sparkles className="h-4 w-4" /> : String(i + 1).padStart(2, "0")}
              </span>
              <span className="leading-snug">{plainText(s.title)}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function RichText({ value, whatsappUrl }: { value: any; whatsappUrl?: string }) {
  const nodes: LexNode[] = [...(value?.root?.children || [])]
  if (!nodes.length) return null

  // Bloques especiales al inicio y al final
  let shortAnswer: LexNode | undefined
  if (nodes[0]?.type === "paragraph" && /^\s*respuesta corta/i.test(plainText(nodes[0]))) shortAnswer = nodes.shift()
  let cta: LexNode | undefined
  // Un párrafo justo después de un h3 es la respuesta de una pregunta, no el cierre:
  // en ese caso se usa el párrafo que empieza con "Agenda", si lo hay.
  const last = nodes.length - 1
  const isAnswer = nodes[last - 1]?.type === "heading" && nodes[last - 1]?.tag === "h3"
  const ctaIndex = isCta(nodes[last]) && !isAnswer
    ? last
    : nodes.findLastIndex((x, i) => isCta(x) && /^\s*agenda\b/i.test(plainText(x)) && nodes[i - 1]?.tag !== "h3")
  if (ctaIndex >= 0) cta = nodes.splice(ctaIndex, 1)[0]

  // Agrupar por h2
  const sections: Section[] = [{ blocks: [] }]
  const usedIds = new Set<string>()
  for (const n of nodes) {
    if (n.type === "heading" && (n.tag === "h2" || n.tag === "h1")) {
      let id = slugify(plainText(n)) || `seccion-${sections.length}`
      while (usedIds.has(id)) id = `${id}-${sections.length}`
      usedIds.add(id)
      sections.push({ title: n, id, blocks: [] })
    } else {
      sections[sections.length - 1].blocks.push(n)
    }
  }
  const intro = sections.shift()!
  let n = 0

  return (
    <div className="space-y-8">
      {shortAnswer && <ShortAnswer node={shortAnswer} />}
      {intro.blocks.length > 0 && (
        <div className="space-y-5">
          {intro.blocks.map((b, i) => (
            <Block key={i} node={b} />
          ))}
        </div>
      )}
      <TableOfContents sections={sections} />
      {sections.map((s) =>
        isFaqTitle(s.title) ? <FaqSection key={s.id} section={s} /> : <ContentSection key={s.id} section={s} index={++n} />
      )}
      {cta && <Cta node={cta} whatsappUrl={whatsappUrl} />}
    </div>
  )
}
