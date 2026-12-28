// Catálogo de servicios vigente de SanRoque.
// Fuentes: "Catálogo Maestro de Servicios" (diciembre de 2026) y la lista de precios
// confirmada por SanRoque el 28 de diciembre de 2026 (plan de posicionamiento).
// Las condiciones de los programas siguen los Términos y condiciones (versión 2).
// No agregues servicios, inclusiones ni precios que no estén en esos documentos.

export type SedeId = "cedritos" | "santa-barbara"

export const SEDES: Record<SedeId, { name: string; address: string; phone: string; wa: string }> = {
  cedritos: { name: "Cedritos", address: "Calle 140 #17A-13", phone: "+57 315 443 3109", wa: "573154433109" },
  "santa-barbara": { name: "Santa Bárbara", address: "Calle 118 #15-45", phone: "+57 312 311 4435", wa: "573123114435" },
}

export type ServiceId = "sanroquero" | "rockstar" | "superstar" | "shanti"

export type Service = {
  id: ServiceId
  name: string
  tagline: string
  description: string
  includes: string[]
  notes?: string[]
  extra?: { title: string; text: string }[]
  sedes: SedeId[]
  accent: string
}

export const THREE_BATHS = {
  title: "Nuestra promesa: tres baños reales",
  text: "Todos los servicios principales de baño incluyen tres procesos completos e independientes. No son tres productos aplicados dentro de un único lavado.",
  steps: [
    { step: "Baño 1", application: "Primera aplicación de producto", rinse: "Enjuague completo" },
    { step: "Baño 2", application: "Nueva aplicación de producto", rinse: "Enjuague completo" },
    { step: "Baño 3", application: "Tercera aplicación de producto", rinse: "Enjuague completo" },
  ],
  summary: "Tres aplicaciones + tres enjuagues = tres baños reales.",
  closing:
    "Este protocolo permite trabajar progresivamente sobre la limpieza de la piel y el manto. La diferencia entre nuestros servicios no es el compromiso con la higiene, sino la especialización cosmética, el estilismo y las experiencias complementarias.",
  philosophy:
    "La atención se desarrolla bajo nuestra filosofía libre de jaulas y los protocolos de manejo respetuoso Fear Free, adaptando el servicio al tipo de manto, tamaño, etapa de vida y comportamiento de cada sanroquero.",
}

export const SERVICES: Service[] = [
  {
    id: "sanroquero",
    name: "Sanroquero",
    tagline: "Baño de mantenimiento",
    description:
      "Baño de mantenimiento con cosmética nacional de alta calidad, pensado para conservar la limpieza, frescura y buena presentación del woofie o michi entre sesiones de grooming.",
    includes: [
      "Tres baños reales",
      "Cosmética nacional de alta calidad",
      "Secado y cepillado profesional",
      "Corte higiénico",
      "Redondeado de patitas",
      "Corte de uñas",
      "Limpieza de oídos",
      "Higiene dental mediante cepillado",
    ],
    notes: ["No incluye corte general del pelaje. Para mantos de pelo corto no incluye sesión de desenredado."],
    sedes: ["cedritos"],
    accent: "#88D3EE",
  },
  {
    id: "rockstar",
    name: "Rockstar",
    tagline: "Baño, peluquería y estilismo",
    description:
      "Servicio integral de baño, peluquería y estilismo profesional. Su enfoque es resaltar la apariencia individual del woofie o michi, respetando su tipo de manto, sus características y las preferencias de su familia.",
    includes: [
      "Tres procesos completos e independientes de baño",
      "Cosmética nacional de alta calidad y acondicionador profesional Hydra",
      "Secado y cepillado profesional",
      "Corte general del pelaje, estilismo personalizado, corte higiénico y arreglo de patitas",
      "Corte de uñas, limpieza de oídos y cepillado dental",
      "Obsequio SanRoque a elegir entre pañoleta, paleta de proteína o rollo de bolsas",
    ],
    sedes: ["cedritos", "santa-barbara"],
    accent: "#FFB1BE",
  },
  {
    id: "superstar",
    name: "Superstar",
    tagline: "Grooming premium con protocolo Hydra",
    description:
      "Experiencia premium de grooming con un protocolo de cosmética profesional Hydra, seleccionado en función de las características y necesidades del manto.",
    extra: [
      { title: "Hydra Odor", text: "Neutralización de olores del pelaje." },
      { title: "Hydra Whitening", text: "Tonalización y realce de los colores naturales del manto." },
      { title: "Mascarilla funcional", text: "Se selecciona según las necesidades individuales, como hidratación, nutrición, fortalecimiento o acondicionamiento." },
      { title: "Acondicionador Hydra", text: "Contribuye al sellado de la cutícula capilar y facilita el manejo y cepillado del manto." },
    ],
    includes: [
      "Tres baños reales",
      "Protocolo cosmético Hydra",
      "Mascarilla funcional y acondicionamiento",
      "Secado y cepillado",
      "Corte general, estilismo, corte higiénico y arreglo de patitas",
      "Corte de uñas, limpieza de oídos y cepillado dental",
      "Perfume y obsequio SanRoque",
    ],
    notes: [
      "Desenredado: incluye una sesión cuando el tipo y la condición del manto lo permiten. En mantos de pelo corto no se incluye sesión de desenredado; los nudos severos requieren valoración.",
    ],
    sedes: ["cedritos", "santa-barbara"],
    accent: "#FFE550",
  },
  {
    id: "shanti",
    name: "Shanti Pet Spa",
    tagline: "Spa premium con ozonoterapia y cromoterapia",
    description:
      "Nuestra experiencia de mayor especialización y bienestar combina tres baños reales, grooming integral, cosmética premium y un protocolo de spa. La ozonoterapia por inmersión y la cromoterapia están incluidas en esta experiencia.",
    extra: [
      {
        title: "Hydra Pet Spa Senses: exclusividad en Colombia",
        text: "SanRoque es el único comprador en Colombia de la línea Hydra Pet Spa Senses. Seleccionamos la línea funcional según las necesidades del manto: Bliss (frescura y revitalización, con agua de coco y un complejo de lipoproteínas), Serenity (suavidad y acondicionamiento, con albaricoque, lipoproteínas, aceite de almendras dulces y Omega 9) y Care (hidratación y mantenimiento: champú, acondicionador, booster, sérum y colonia).",
      },
      {
        title: "Ozonoterapia por inmersión",
        text: "Durante aproximadamente 20 minutos, el woofie o michi recibe una experiencia controlada de inmersión parcial en agua ozonizada, siempre que sea apropiada para su condición y tolerancia. Busca complementar la limpieza superficial, el cuidado cosmético de la piel y del manto, el acondicionamiento y la relajación. Es una experiencia de bienestar; no es un tratamiento médico.",
      },
      {
        title: "Cromoterapia y experiencia sensorial",
        text: "La iluminación de colores acompaña la experiencia de spa y favorece un ambiente de relajación. El vapor complementa la experiencia de bienestar.",
      },
    ],
    includes: [
      "Tres baños reales",
      "Cosmética Hydra Pet Spa Senses",
      "Mascarilla funcional de hidratación y acondicionamiento",
      "Ozonoterapia por inmersión y cromoterapia",
      "Secado y cepillado",
      "Corte general, estilismo personalizado, corte higiénico y arreglo de patitas",
      "Corte de uñas, limpieza de oídos e higiene dental",
    ],
    sedes: ["cedritos", "santa-barbara"],
    accent: "#88D3EE",
  },
]

export const PROGRAMS = [
  {
    id: "superstar-y-medio",
    name: "Superstar y Medio",
    offer: "Contrata 1,5 Superstar y recibe 2 experiencias Superstar completas, para el mismo sanroquero.",
    text: "La primera visita entrega un Superstar completo; la segunda conserva el mismo protocolo e inclusiones. No es un baño reducido ni un lavado parcial: cada experiencia incorpora tres baños reales.",
  },
  {
    id: "evolucion",
    name: "Evolución",
    offer: "Contrata 1 Shanti Pet Spa + 1 Superstar y recibe 2 experiencias Shanti Pet Spa completas.",
    text: "Ambas visitas incluyen tres baños reales, cosmética premium Hydra Pet Spa Senses según la necesidad del manto, grooming, ozonoterapia por inmersión y cromoterapia. La segunda experiencia es Shanti, no Superstar.",
  },
]

// Condiciones de los programas: resumen literal del punto 7 de los Términos y condiciones.
export const PROGRAM_CONDITIONS =
  "Son para un mismo sanroquero y no se transfieren. La segunda visita debe realizarse máximo 15 días después de la primera. Los adicionales se pagan por separado."

export type AddOn = { id: string; name: string; text: string; price: string; species: ("perro" | "gato")[] }

// Solo adicionales con tarifa confirmada. Patichure queda fuera hasta confirmar ficha y tarifa.
export const ADD_ONS: AddOn[] = [
  {
    id: "ozone-glow",
    name: "Ozone Glow",
    text: "Experiencia complementaria de bienestar con ozono, vapor y cromoterapia, que añade cuidado cosmético y relajación al servicio contratado. Shanti Pet Spa ya incluye ozonoterapia y cromoterapia; estos componentes no se cobran nuevamente.",
    price: "$30.000 adicionales a cualquier servicio, cuando corresponda",
    species: ["perro", "gato"],
  },
  {
    id: "hand-stripping",
    name: "Hand Stripping",
    text: "Técnica de grooming especializada para woofies con mantos duros. Consiste en retirar manualmente el pelo maduro del manto, respetando su estructura y textura natural. No equivale a rasurar ni a realizar un corte general. Requiere valorar la raza, tipo de pelo, condición del manto y tolerancia al procedimiento.",
    price: "$40.000 adicionales a cualquier servicio principal, cuando la técnica sea apropiada",
    species: ["perro"],
  },
  {
    id: "corte-de-unas",
    name: "Corte de uñas individual",
    text: "Servicio independiente de higiene y arreglo de uñas. Puede solicitarse sin contratar un baño completo; este procedimiento ya está incluido en los cuatro servicios principales.",
    price: "$20.000 por el servicio individual",
    species: ["perro", "gato"],
  },
  {
    id: "deslanado",
    name: "Deslanado profundo",
    text: "Procedimiento orientado a retirar pelo muerto y subpelo suelto de mantos que lo requieren, facilitando el mantenimiento y reduciendo la acumulación de pelo. Se selecciona según el tipo y estado del manto.",
    price: "Desde $35.000, según valoración",
    species: ["perro", "gato"],
  },
  {
    id: "peinado",
    name: "Peinado especializado",
    text: "Servicio de cepillado, peinado y manejo de enredos según la condición del manto. La sesión incluida en Superstar no se cobra de nuevo. Los nudos severos requieren evaluación para elegir una alternativa respetuosa.",
    price: "Desde $35.000, según valoración",
    species: ["perro", "gato"],
  },
]

// Precios en miles de pesos colombianos (incluyen impuestos aplicables), confirmados el 28 de diciembre de 2026.
export const PRICES_VALID_UNTIL = "31 de enero de 2027"

export type PriceRow = { label: string; coat: "corto" | "medioLargo" | "gatoCorto" | "gatoLargo"; size?: "mini" | "pequeno" | "mediano" | "grande" | "gigante"; prices: Record<ServiceId, number> }

const row = (label: string, coat: PriceRow["coat"], size: PriceRow["size"], s: number, r: number, su: number, sh: number): PriceRow => ({
  label, coat, size, prices: { sanroquero: s, rockstar: r, superstar: su, shanti: sh },
})

export const DOG_PRICES: PriceRow[] = [
  row("Manto corto · mini", "corto", "mini", 69, 81, 103, 166),
  row("Manto corto · pequeño", "corto", "pequeno", 83, 93, 117, 180),
  row("Manto corto · mediano", "corto", "mediano", 96, 107, 129, 194),
  row("Manto corto · grande", "corto", "grande", 109, 124, 152, 218),
  row("Manto corto · gigante", "corto", "gigante", 123, 138, 164, 243),
  row("Manto medio o largo · mini", "medioLargo", "mini", 89, 100, 123, 186),
  row("Manto medio o largo · pequeño", "medioLargo", "pequeno", 103, 112, 137, 199),
  row("Manto medio o largo · mediano", "medioLargo", "mediano", 117, 133, 154, 213),
  row("Manto medio o largo · grande", "medioLargo", "grande", 137, 166, 187, 246),
  row("Manto medio o largo · gigante", "medioLargo", "gigante", 231, 261, 281, 326),
]

export const CAT_PRICES: PriceRow[] = [
  row("Gato · manto corto", "gatoCorto", undefined, 116, 126, 148, 212),
  row("Gato · manto medio o largo", "gatoLargo", undefined, 136, 156, 176, 239),
]

// Tallas del identificador de manto (CMS de /perros) → filas de la lista de precios
export function dogPriceFor(coat: string, sizeKey: string): PriceRow | undefined {
  const c = coat === "corto" ? "corto" : coat === "medioLargo" ? "medioLargo" : ""
  const k = sizeKey.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
  const size = k.startsWith("mini") ? "mini" : k.startsWith("peque") ? "pequeno" : k.startsWith("median") ? "mediano" : k.startsWith("grande") ? "grande" : k.startsWith("gigante") ? "gigante" : ""
  return DOG_PRICES.find((r) => r.coat === c && r.size === size)
}

export function catPriceFor(coatType: string): PriceRow | undefined {
  if (coatType === "Manto Corto") return CAT_PRICES[0]
  if (coatType === "Manto Medio y Largo") return CAT_PRICES[1]
  return undefined
}

export const formatK = (n: number) => `$${(n * 1000).toLocaleString("es-CO")}`

export const CATVERSE = {
  title: "The Catverse: universo de bienestar felino",
  intro:
    "The Catverse es nuestro espacio especializado y aislado para michis: un universo diseñado exclusivamente para sus necesidades, separado de los woofies y de la dinámica del grooming canino. Su identidad cósmica, con una pared temática felina, refleja una experiencia propia, no una adaptación del servicio canino.",
  space:
    "El ecosistema integra la zona de grooming, tina, equipamiento necesario para el cuidado felino y boutique especializada dentro de un mismo espacio. Esta configuración busca evitar desplazamientos innecesarios, disminuir el contacto con estímulos de otras especies y brindar una experiencia tranquila y personalizada.",
  rhythmTitle: "Grooming siempre a su ritmo",
  rhythm:
    "En The Catverse, el michi marca el ritmo. Cada sesión se adapta a su comportamiento, edad, tipo de manto, sensibilidad y tolerancia. Nuestro propósito es respetar su lenguaje corporal y sus tiempos de adaptación, sin imponerle el ritmo de una operación de grooming canino.",
  steps: [
    "Ingreso y adaptación en un entorno exclusivo, buscando reducir ruidos, interrupciones y contacto con woofies.",
    "Observación individual para reconocer señales de comodidad, inquietud, miedo o sobreestimulación antes de iniciar y durante el grooming.",
    "Manejo respetuoso y cepillado progresivo, con pausas cuando sean necesarias. La sesión se adapta, se interrumpe o se reprograma si el bienestar del michi así lo requiere.",
    "Baño, secado, higiene y mantenimiento del manto según tolerancia y valoración individual. No se fuerza la inmersión, la exposición a estímulos o el cumplimiento de un procedimiento si el michi no lo permite.",
    "Finalización tranquila y comunicación a la familia sobre el estado del manto, las observaciones y recomendaciones de cuidado.",
  ],
  differential:
    "No es solamente una sección de grooming felino: es una experiencia de bienestar físico, emocional y sensorial desarrollada alrededor del michi. Su seguridad, comodidad y tiempo de adaptación tienen prioridad sobre la rapidez del servicio.",
}

export const waLink = (sede: SedeId, text: string) => `https://wa.me/${SEDES[sede].wa}?text=${encodeURIComponent(text)}`
