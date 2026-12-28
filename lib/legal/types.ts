// Estructura de los documentos legales (términos y política de datos).
// El texto se copia literal de los PDF entregados por SanRoque: no se edita aquí.
// **texto** se muestra en negrita.
export type LegalBlock =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { sub: string }
  | { table: { head: [string, ...string[]]; rows: string[][] } }

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] }

export type LegalDoc = {
  title: string
  intro: string[]
  sections: LegalSection[]
}
