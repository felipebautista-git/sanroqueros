import { SHOW_SERVICES } from "@/lib/site-flags"

// Datos de SEO compartidos (URL canónica, negocio, preguntas frecuentes).
// Las preguntas frecuentes se usan a la vez en el texto visible y en el JSON-LD
// FAQPage, para que ambos sean idénticos.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sanroqueros.com").replace(/\/$/, "")

export const BUSINESS = {
  name: "SANROQUE",
  description:
    "Spa y peluquería boutique para perros y gatos en Bogotá: baño, grooming, peluquería y experiencias de spa" +
    (SHOW_SERVICES ? " como OzoneGlow" : "") +
    ". Dos sedes: Cedritos (Calle 140) y Santa Bárbara (Calle 118).",
  locality: "Bogotá",
  region: "Bogotá D.C.",
  country: "CO",
  // Sedes (mismos datos que /links y /redes). Horario y parqueadero solo están
  // confirmados en el sitio para la sede de la Calle 118.
  sedes: [
    {
      id: "sede-cedritos",
      name: "SANROQUE Cedritos",
      streetAddress: "Calle 140 #17A-13",
      neighborhood: "Cedritos",
      telephone: "+57 315 443 3109",
      whatsapp: "https://wa.me/573154433109",
    },
    {
      id: "sede-santa-barbara",
      name: "SANROQUE Santa Bárbara",
      streetAddress: "Calle 118 #15-45",
      neighborhood: "Santa Bárbara",
      telephone: "+57 312 311 4435",
      whatsapp: "https://wa.me/573123114435",
      map: "https://www.google.com/maps/search/?api=1&query=SANROQUE+Pet+Spa+Calle+118+Bogota",
      opens: "08:00",
      closes: "18:00",
      parking: true,
    },
  ] as {
    id: string; name: string; streetAddress: string; neighborhood: string; telephone: string; whatsapp: string
    map?: string; opens?: string; closes?: string; parking?: boolean
  }[],
  // Perfiles oficiales enlazados en el footer del sitio
  sameAs: [
    "https://www.instagram.com/sanroquecol/",
    "https://www.facebook.com/SanRoqueCol",
    "https://www.youtube.com/@sanroquepetwellnessgroomin7897",
  ],
}

export type Faq = { question: string; answer: string }

// Preguntas que dependen de la sección de servicios (interruptor SHOW_SERVICES en lib/site-flags.ts).
// soloConServicios: se oculta mientras los servicios estén ocultos.
// sinServicios: versión que se muestra en su lugar mientras estén ocultos.
type FaqEntry = Faq & { soloConServicios?: boolean; sinServicios?: Faq }

function visibleFaqs(entries: FaqEntry[]): Faq[] {
  return entries
    .filter((f) => SHOW_SERVICES || !f.soloConServicios)
    .map((f) => (!SHOW_SERVICES && f.sinServicios ? f.sinServicios : { question: f.question, answer: f.answer }))
}

// Imágenes Open Graph 1200x630 (public/images)
export const OG_IMAGES = {
  home: "/images/og-sanroque.jpg",
  perros: "/images/og-perros.jpg",
  gatos: "/images/og-gatos.jpg",
}

export function ogImage(url: string, alt: string) {
  return [{ url, width: 1200, height: 630, alt }]
}

const HOME_FAQ_ENTRIES: FaqEntry[] = [
  {
    question: "¿Dónde quedan las sedes de SanRoque y cuál es su horario?",
    answer:
      "SanRoque tiene dos sedes en Bogotá: Cedritos, en la Calle 140 #17A-13, y Santa Bárbara, en la Calle 118 #15-45. La sede de la Calle 118 atiende de lunes a sábado de 8:00 a. m. a 6:00 p. m. y tiene parqueadero. Para el horario de Cedritos, escribe al WhatsApp de esa sede.",
  },
  {
    question: "¿Qué servicios hay en cada sede de SanRoque?",
    answer:
      "Rockstar, Superstar y Shanti Pet Spa se ofrecen en las dos sedes de SanRoque en Bogotá, Cedritos (Calle 140 #17A-13) y Santa Bárbara (Calle 118 #15-45), al mismo precio. El Sanroquero, nuestro baño de mantenimiento, se ofrece solo en Cedritos. The Catverse, el espacio exclusivo para gatos, está en las dos sedes.",
  },
  {
    question: "¿Cuál es el WhatsApp de cada sede de SanRoque?",
    answer:
      "Cada sede tiene su propio WhatsApp: Cedritos (Calle 140 #17A-13) responde al +57 315 443 3109 y Santa Bárbara (Calle 118 #15-45) al +57 312 311 4435. Escribe a la sede donde quieres atender a tu mascota para agendar, consultar tarifas según tamaño y manto o resolver dudas sobre los servicios.",
  },
  {
    question: "¿A qué sede de SanRoque me conviene ir?",
    answer:
      "A la que te quede más cerca: Cedritos está en la Calle 140 #17A-13 y Santa Bárbara, la sede más nueva, en la Calle 118 #15-45, ambas en Bogotá. El servicio OzoneGlow se presenta en la sede de la Calle 118; si te interesa en Cedritos, pregunta antes por WhatsApp para confirmar disponibilidad.",
    sinServicios: {
      question: "¿A qué sede de SanRoque me conviene ir?",
      answer:
        "A la que te quede más cerca: Cedritos está en la Calle 140 #17A-13 y Santa Bárbara en la Calle 118 #15-45, ambas en Bogotá. La sede de la Calle 118 atiende de lunes a sábado de 8:00 a. m. a 6:00 p. m. y tiene parqueadero; para el horario de Cedritos, escribe al WhatsApp de esa sede.",
    },
  },
  {
    question: "¿SanRoque atiende gatos además de perros?",
    answer:
      "Sí. En SanRoque atendemos perros y gatos en Bogotá, con servicios de baño, grooming y spa adaptados a cada especie. A los michis los manejamos con calma y respeto, en un ambiente libre de jaulas. En la página de gatos encuentras los servicios felinos y puedes elegir el ideal para tu gato.",
    sinServicios: {
      question: "¿SanRoque atiende gatos además de perros?",
      answer:
        "Sí. En SanRoque atendemos perros y gatos en Bogotá, con baño y grooming adaptados a cada especie. A los michis los manejamos con calma y respeto, en un ambiente libre de jaulas y con técnicas Fear Free. Escríbenos por WhatsApp a tu sede y te orientamos según el pelaje y el carácter de tu gato.",
    },
  },
  {
    soloConServicios: true,
    question: "¿Qué diferencia hay entre el servicio SanRoquero y el Rockstar?",
    answer:
      "El SanRoquero es el cuidado esencial: doble baño con cosmética Velox, secado, cepillado, corte de uñas, limpieza de oídos, limpieza dental y limpieza facial, sin corte de peluquería. El Rockstar incluye todo eso y suma el corte de peluquería profesional según la raza o el estilo, con cosmética Velox y Pelunos.",
  },
  {
    soloConServicios: true,
    question: "¿Qué es OzoneGlow y con qué servicio se combina?",
    answer:
      "OzoneGlow es una experiencia adicional de spa de SanRoque que combina vapor térmico, ozono y cromoterapia. El vapor aporta humedad al manto, el ozono hace parte de un protocolo de higiene y cuidado de piel y pelaje, y la cromoterapia busca relajación. Se agrega como complemento del servicio de grooming.",
  },
  {
    question: "¿Necesito agendar cita para llevar a mi mascota?",
    answer:
      "Sí, te recomendamos agendar con anticipación para asegurar el horario que prefieras. Escribe al WhatsApp de la sede que te quede mejor: Cedritos, +57 315 443 3109, o Santa Bárbara, +57 312 311 4435. Cuéntanos la raza, el tamaño y el tipo de pelo de tu mascota para recomendarte el servicio adecuado.",
  },
  {
    question: "¿Qué significa que SanRoque sea Fear Free?",
    answer:
      "Significa que SanRoque cuenta con la certificación Fear Free en bienestar animal, basada en técnicas especializadas para reducir el miedo, el estrés y la ansiedad de las mascotas durante su atención. Por eso trabajamos en espacios 100% libres de jaulas en Bogotá, con un manejo tranquilo y respetuoso para cada perro y gato.",
  },
  {
    question: "¿SanRoque ha recibido algún reconocimiento?",
    answer:
      "Sí. SanRoque fue reconocido como Mejor Spa y Peluquería en Bogotá en los 6° Premios PetIndustry 2025, un reconocimiento a la excelencia en servicios de grooming y bienestar para mascotas. Además cuenta con la certificación Fear Free en bienestar animal y atiende en Bogotá en sus sedes de Cedritos (Calle 140) y Santa Bárbara (Calle 118).",
  },
]

const DOGS_FAQ_ENTRIES: FaqEntry[] = [
  {
    question: "¿Qué son los tres baños reales de SanRoque?",
    answer:
      "Son tres procesos de baño completos e independientes: tres aplicaciones de producto, cada una con su enjuague completo. No son tres productos aplicados dentro de un único lavado. Están incluidos en Sanroquero, Rockstar, Superstar y Shanti Pet Spa, los cuatro servicios principales de SanRoque en Bogotá.",
  },
  {
    question: "¿Cuánto cuesta el grooming canino en SanRoque?",
    answer:
      "Depende de la talla, el manto y el servicio. Para un perro mini de manto corto va desde $69.000 con el Sanroquero, que solo se ofrece en Cedritos, y desde $81.000 con el Rockstar en las dos sedes. Un mismo servicio cuesta igual en ambas sedes. La lista completa está en esta página y rige hasta el 31 de enero de 2027.",
  },
  {
    question: "¿Qué diferencia hay entre Superstar y Shanti Pet Spa?",
    answer:
      "Ambos incluyen tres baños reales, mascarilla funcional, corte general y estilismo. Superstar usa el protocolo cosmético Hydra e incluye perfume y obsequio SanRoque. Shanti Pet Spa usa la línea Hydra Pet Spa Senses y suma cerca de 20 minutos de ozonoterapia por inmersión con cromoterapia, como experiencia de bienestar y no como tratamiento médico.",
  },
  {
    soloConServicios: true,
    question: "¿Qué incluye el servicio Superstar para perros?",
    answer:
      "El Superstar es el servicio premium de SanRoque, hecho 100% con la línea Hydra Groomers. Incluye un protocolo de 4 baños especializados con mascarilla nutritiva Hydra, tratamiento hidratante de cutícula, secado térmico controlado, limpieza facial, corte de uñas, limpieza de oídos y dental, y aromaterapia canina relajante.",
  },
  {
    soloConServicios: true,
    question: "¿Qué es el Shanti Pet Spa para perros?",
    answer:
      "El Shanti Pet Spa es el servicio terapéutico de SanRoque con cosmecéutica italiana Iv San Bernard, en un entorno libre de jaulas y Fear Free. Incluye 3 baños terapéuticos minerales y ozonizados, masaje relajante muscular y anti-estrés, y limpieza facial dermoprotectora, pensado para el equilibrio físico y mental de tu perro.",
  },
  {
    question: "¿Qué es el Hand Stripping y cuánto cuesta en SanRoque?",
    answer:
      "Es una técnica para perros de manto duro que retira a mano el pelo maduro, sin rasurar ni hacer un corte general. En SanRoque es un adicional de $40.000 a cualquier servicio principal, cuando la técnica es apropiada. Antes valoramos la raza, el tipo de pelo, el estado del manto y la tolerancia de tu perro.",
  },
  {
    question: "¿Puedo pedir solo el corte de uñas para mi perro?",
    answer:
      "Sí. En SanRoque el corte de uñas individual cuesta $20.000 y no necesitas contratar un baño completo. Si tu perro viene por un Sanroquero, Rockstar, Superstar o Shanti Pet Spa, el corte de uñas ya está incluido. Escribe al WhatsApp de tu sede en Bogotá para agendar y cuéntanos si le molesta que le toquen las patas.",
  },
  {
    question: "¿Cómo sé qué tipo de manto tiene mi perro?",
    answer:
      "En esta página está el Identificador de Tipo de Manto: eliges la raza de tu perro y te muestra si su manto es corto o medio-largo, para recomendarte el servicio y la tarifa adecuados. Si tu perro es mestizo o tienes dudas, escribe al WhatsApp de Cedritos (+57 315 443 3109) o de Santa Bárbara (+57 312 311 4435).",
  },
  {
    soloConServicios: true,
    question: "¿Puedo agregar OzoneGlow al baño de mi perro?",
    answer:
      "Sí. En SanRoque, OzoneGlow está disponible como complemento de cualquier baño o grooming para perros, en nuestra sede de la Calle 118 #15-45 en Bogotá. Combina vapor, ozono y cromoterapia para sumar hidratación, cuidado de piel y pelaje y un momento de relajación. Agéndalo por WhatsApp al 312 311 4435.",
  },
  {
    soloConServicios: true,
    question: "¿Qué cosmética usan en SanRoque para bañar a los perros?",
    answer:
      "Depende del servicio. El SanRoquero usa cosmética Velox; el Rockstar combina Velox y Pelunos; el Superstar se hace 100% con la línea Hydra Groomers, y el Shanti Pet Spa con cosmecéutica italiana Iv San Bernard. Todos incluyen la limpieza facial con Hydra Extra Soft Facial Shampoo, salvo el Shanti, que usa limpieza facial dermoprotectora.",
  },
  {
    soloConServicios: true,
    question: "¿Dónde veo las tarifas de los servicios para perros?",
    answer:
      "En esta página, en la sección Lista de Precios, están las tarifas de SanRoquero, Rockstar, Superstar y Shanti Pet Spa según el tamaño y el tipo de manto de tu perro. Si no sabes qué manto tiene, usa el Identificador de Tipo de Manto o escribe al WhatsApp de tu sede de SanRoque para que te orienten.",
  },
  {
    question: "¿A qué edad puede ir un cachorro a la peluquería?",
    answer:
      "Lo recomendable es esperar a que el veterinario confirme que su vacunación inicial está completa, que suele terminar hacia las 16 semanas (unos 4 meses). La primera visita conviene que sea corta y sin corte, para que se acostumbre al baño y al secador. Antes de agendar en SanRoque, cuéntanos su edad y vacunas por WhatsApp.",
  },
  {
    question: "¿SanRoque atiende perros grandes y gigantes?",
    answer:
      "Sí. La lista de precios de SanRoque tiene categorías para perros grandes y gigantes, tanto de manto corto como de manto medio y largo, en los cuatro servicios: SanRoquero, Rockstar, Superstar y Shanti Pet Spa. Si tienes dudas sobre la categoría de tu perro, usa el Identificador de Tipo de Manto o escríbenos por WhatsApp.",
    sinServicios: {
      question: "¿SanRoque atiende perros grandes y gigantes?",
      answer:
        "Sí. En SanRoque atendemos perros grandes y gigantes, tanto de manto corto como de manto medio o largo, en nuestras sedes de Bogotá. Si tienes dudas sobre la categoría de tu perro, usa el Identificador de Tipo de Manto de esta página o escríbenos por WhatsApp a tu sede y te orientamos.",
    },
  },
  {
    question: "¿Qué servicio sirve si mi perro bota mucho pelo?",
    answer:
      "El SanRoquero es el cuidado esencial para la muda: incluye doble baño con cosmética Velox, secado y cepillado, que ayudan a retirar el pelo muerto, además de uñas, oídos, limpieza dental y facial. Si además quieres corte de peluquería, elige el Rockstar. No conviene rapar a un perro de doble manto: es mejor cepillarlo con frecuencia.",
    sinServicios: {
      question: "¿Qué hago si mi perro bota mucho pelo?",
      answer:
        "Cepíllalo con frecuencia según su tipo de manto: el cepillado, un buen baño y un secado completo ayudan a retirar el pelo muerto durante la muda. No conviene rapar a un perro de doble manto. Si la caída es repentina o deja zonas sin pelo, consulta al veterinario. En SanRoque te orientamos por WhatsApp.",
    },
  },
  {
    question: "¿Cada cuánto debo bañar a mi perro?",
    answer:
      "La mayoría de los perros se sienten bien con un baño cada 3 a 6 semanas. Los de pelo largo o rizado suelen necesitarlo cada 3 a 4 semanas, y los de pelo corto pueden esperar entre 6 y 8. Si tu perro tiene un problema de piel, la frecuencia la define su veterinario.",
  },
  {
    question: "¿Qué cuidados necesita mi perro cada semana?",
    answer:
      "Cepillado según su manto, dientes y una revisión rápida de oídos, piel, patas y uñas. Con pelo corto suele bastar un cepillado semanal; con pelo largo o rizado conviene hacerlo a diario. Los dientes se cepillan idealmente cada día, o mínimo tres veces por semana. Si notas mal olor, heridas o enrojecimiento, consulta al veterinario.",
  },
  {
    question: "¿Debo rapar a mi perro cuando hace calor en Bogotá?",
    answer:
      "No es recomendable. Según la ASPCA, las capas del manto protegen al perro del exceso de calor y de las quemaduras de sol; recortar el pelo largo sí es posible. Lo que más ayuda es cepillarlo con frecuencia, pasearlo antes de las 10 de la mañana o al atardecer y darle sombra y agua fresca.",
  },
  {
    question: "¿Qué hago si mi perro tiene pulgas antes de su cita en SanRoque?",
    answer:
      "Escribe al WhatsApp de tu sede antes de venir y cuéntanos qué viste y qué producto le aplicaste, para orientarte sobre la cita. Nuestros servicios de baño y grooming no incluyen tratamiento antiparasitario: ese producto lo indica el veterinario según peso y edad. En casa, trata a todas las mascotas y lava sus camas.",
  },
  {
    question: "¿Cómo preparo a mi perro para su visita a SanRoque?",
    answer:
      "Dale un paseo corto antes de la cita para que haga sus necesidades y llegue más tranquilo, y evita una comida abundante justo antes. Llévalo con collar o arnés y correa. Al agendar por WhatsApp en Cedritos o Santa Bárbara, cuéntanos su edad, raza, tipo de pelo, alergias y qué cosas lo asustan.",
  },
  {
    question: "¿Qué debe llevar la placa de identificación de mi perro?",
    answer:
      "Un teléfono al que siempre contestes y, si cabe, el nombre del perro y un segundo número. Revisa que se lea bien y que el collar quede ajustado, sobre todo antes de las noches de pólvora. El microchip es un buen complemento, pero no reemplaza la placa: necesita un lector y tus datos actualizados.",
  },
]

const CATS_FAQ_ENTRIES: FaqEntry[] = [
  {
    question: "¿Qué es The Catverse de SanRoque?",
    answer:
      "Es el espacio de SanRoque exclusivo para gatos, separado de los perros y de la dinámica del grooming canino. Integra zona de grooming, tina, equipos para el cuidado felino y boutique, para reducir ruidos y el contacto con otras especies. Allí el michi marca el ritmo: la sesión se adapta, se pausa o se reprograma según su bienestar.",
  },
  {
    question: "¿Cuánto cuesta el grooming para gatos en SanRoque?",
    answer:
      "Depende del manto y del servicio. Para un gato de manto corto va desde $116.000 con el Sanroquero, que solo se ofrece en Cedritos, y desde $126.000 con el Rockstar en las dos sedes. Para manto medio o largo va desde $136.000. Los precios incluyen impuestos y rigen hasta el 31 de enero de 2027.",
  },
  {
    question: "¿Puedo pedir solo el corte de uñas para mi gato?",
    answer:
      "Sí. En SanRoque el corte de uñas individual cuesta $20.000 y puedes pedirlo sin contratar un baño completo. Si tu gato ya viene por un Sanroquero, Rockstar, Superstar o Shanti Pet Spa, el corte de uñas está incluido. Escribe al WhatsApp de tu sede en Bogotá para agendar y cuéntanos cómo reacciona cuando le tocan las patas.",
  },
  {
    question: "¿Cada cuánto se le cortan las uñas a un gato?",
    answer:
      "Como referencia, cada diez días a dos semanas, aunque depende de su edad y de cuánto use el rascador. Recorta solo la punta transparente y evita la zona rosada, que duele y sangra. Si no se deja, no lo fuerces: en SanRoque puedes pedir el corte de uñas individual en The Catverse, en nuestras dos sedes de Bogotá.",
  },
  {
    question: "¿Cuánto cuesta el deslanado o el desenredado de un gato?",
    answer:
      "En SanRoque, el deslanado profundo y el peinado especializado cuestan desde $35.000 cada uno, según valoración. El deslanado retira pelo muerto y subpelo suelto; el peinado trabaja los enredos. El Superstar ya incluye una sesión de desenredado cuando el manto lo permite, y esa sesión no se cobra de nuevo. Los nudos severos se evalúan antes.",
  },
  {
    question: "¿Cómo es el grooming para gatos en SanRoque?",
    answer:
      "En SanRoque el grooming de gatos se hace con técnicas Fear Free y en un ambiente libre de jaulas, en nuestras sedes de Bogotá. Según el servicio, usamos secado silencioso de bajo estrés y un protocolo cat-friendly para que tu michi viva la visita con la mayor calma posible.",
  },
  {
    soloConServicios: true,
    question: "¿Qué incluye el servicio Rockstar para gatos?",
    answer:
      "El Rockstar para gatos incluye doble baño con cosmética Velox, Pelunos y Hydra, secado y cepillado, corte de uñas, limpieza de oídos, limpieza dental y limpieza facial con Hydra Extra Soft Facial Shampoo. Además suma corte de peluquería felina profesional o deslanado especializado, según el estilo que necesite tu michi.",
  },
  {
    soloConServicios: true,
    question: "¿Mi gato puede tomar el servicio OzoneGlow?",
    answer:
      "Sí. SanRoque ofrece OzoneGlow para michis, una experiencia adicional de spa que combina vapor, ozono y cromoterapia para complementar el baño o el grooming. El vapor aporta humedad y ayuda a la cosmética, el ozono hace parte del cuidado de piel y pelaje, y la cromoterapia busca relajación y calma durante la visita.",
  },
  {
    soloConServicios: true,
    question: "¿Qué incluye el servicio Superstar para gatos?",
    answer:
      "El Superstar para gatos es el servicio premium de SanRoque, hecho 100% con productos Hydra Groomers. Incluye baño especializado con mascarilla nutritiva Hydra, tratamiento hidratante de cutícula, secado térmico silencioso de bajo estrés, limpieza facial, corte de uñas, limpieza de oídos y dental, con un protocolo cat-friendly.",
  },
  {
    soloConServicios: true,
    question: "¿Qué es el Shanti Pet Spa para gatos?",
    answer:
      "El Shanti Pet Spa es el servicio terapéutico de SanRoque para gatos, con cosmecéutica italiana Iv San Bernard en un entorno felino libre de jaulas y Fear Free. Incluye baños terapéuticos minerales dermoprotectores con aromaterapia, técnicas de relajación felina, limpieza facial dermoprotectora suave, corte de uñas y limpieza de oídos y dental.",
  },
  {
    soloConServicios: true,
    question: "¿Qué incluye el servicio SanRoquero para gatos?",
    answer:
      "El SanRoquero para gatos es el servicio de mantenimiento de SanRoque con cosmética Velox. Incluye doble baño (baño + enjuague / baño + enjuague), secado y cepillado, corte de uñas, limpieza de oídos, limpieza dental y limpieza facial con Hydra Extra Soft Facial Shampoo. No incluye corte de peluquería ni sesiones de desenredo.",
  },
  {
    soloConServicios: true,
    question: "¿Dónde veo las tarifas de los servicios para gatos?",
    answer:
      "En esta página, en la sección Lista de Precios, están las tarifas de los cuatro servicios felinos de SanRoque (SanRoquero, Rockstar, Superstar y Shanti) para gatos de manto corto y de manto medio o largo. Si tienes dudas sobre el manto de tu michi, escribe al WhatsApp de tu sede en Bogotá y te ayudamos a elegir.",
  },
  {
    question: "¿SanRoque atiende gatos de pelo largo como el persa?",
    answer:
      "Sí. El identificador de manto de la página de gatos de SanRoque incluye razas de pelo largo como el persa, el angora y el ragdoll, y la lista de precios separa manto corto y manto medio o largo. Para michis de pelo largo, el servicio Rockstar suma corte de peluquería felina o deslanado especializado según el estilo.",
    sinServicios: {
      question: "¿SanRoque atiende gatos de pelo largo como el persa?",
      answer:
        "Sí. En SanRoque atendemos gatos de manto medio y largo, como el persa, el angora y el ragdoll, en The Catverse, nuestro espacio exclusivo para michis en Bogotá. Si quieres corte general del pelaje, elige Rockstar, Superstar o Shanti Pet Spa; el Sanroquero no lo incluye. Los nudos severos requieren una valoración previa.",
    },
  },
  {
    question: "¿Con qué frecuencia necesita baño un gato?",
    answer:
      "La mayoría de los gatos sanos no necesita baños frecuentes, porque se acicalan solos y les basta el cepillado regular. El baño ayuda cuando el gato se ensucia mucho, no logra asearse bien o lo indica el veterinario. En ese caso usa champú para gatos, agua tibia y sécalo por completo, sobre todo en el clima frío de Bogotá.",
  },
  {
    question: "¿Qué hago si mi gato tiene nudos en el pelo?",
    answer:
      "No los cortes con tijeras: la piel del gato es muy delgada y es fácil herirla. Si el nudo es pequeño, sepáralo con los dedos y un peine, sin tirar. Si está pegado a la piel, le duele o hay varios, busca ayuda profesional; si ves heridas o enrojecimiento, llévalo primero al veterinario.",
  },
  {
    question: "¿Cómo sé si mi gato tiene demasiado calor?",
    answer:
      "Fíjate si está inquieto, respira rápido o jadea, babea, vomita o parece confundido. Si ves estas señales después de estar al calor, trátalo como una urgencia: pásalo a un lugar fresco, humedece su pelo con agua tibia, nunca helada, y llama al veterinario de inmediato. Para prevenir, déjale varios platos de agua y un rincón ventilado.",
  },
  {
    question: "¿Puedo usar en mi gato un antipulgas para perros?",
    answer:
      "No. Algunos antipulgas para perros son tóxicos para los gatos, así que usa solo un producto cuya etiqueta diga que es para gatos y para su peso y edad, elegido con tu veterinario. Si ya se lo aplicaste y ves temblores, vómito, babeo excesivo o falta de coordinación, llévalo de urgencia al veterinario.",
  },
  {
    question: "¿Cómo preparo a mi gato para su visita a SanRoque?",
    answer:
      "Deja la transportadora abierta en casa varios días antes, con una manta que huela a él y premios adentro. El día de la cita, llévalo en la transportadora cerrada y cubierta con una toalla. Al agendar por WhatsApp en Cedritos o Santa Bárbara, cuéntanos su edad, su tipo de pelo y qué cosas lo asustan.",
  },
  {
    question: "¿Por qué mi gato dejó de acicalarse?",
    answer:
      "Suele ser una señal de que algo le molesta: dolor en las articulaciones o en la boca, sobrepeso, estrés u otra enfermedad. Si notas el pelo opaco, grasoso o con nudos que antes no tenía, llévalo primero al veterinario. Mientras tanto, cepíllalo con suavidad en sesiones cortas y no lo bañes a la fuerza.",
  },
  {
    question: "¿Un gato que no sale de casa necesita identificación?",
    answer:
      "Sí. Un gato de apartamento también puede escaparse por una puerta o una ventana abierta, por ejemplo si se asusta con la pólvora. Lo ideal es un collar con cierre de seguridad y una placa con tu teléfono, además del microchip con los datos al día. El microchip lo identifica, pero no funciona como GPS.",
  },
]

export const HOME_FAQS: Faq[] = visibleFaqs(HOME_FAQ_ENTRIES)
export const DOGS_FAQS: Faq[] = visibleFaqs(DOGS_FAQ_ENTRIES)
export const CATS_FAQS: Faq[] = visibleFaqs(CATS_FAQ_ENTRIES)

/** Servicios de una página (perros o gatos) como JSON-LD Service + catálogo. */
export function servicesJsonLd(opts: { name: string; url: string; animal: string; services: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: `Grooming y spa para ${opts.animal}`,
    url: opts.url,
    areaServed: { "@type": "City", name: "Bogotá" },
    provider: { "@id": `${SITE_URL}/#negocio` },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: opts.name,
      itemListElement: opts.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })),
    },
  }
}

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
  const sedes = BUSINESS.sedes.map((sede) => ({
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#${sede.id}`,
    name: sede.name,
    url: SITE_URL,
    telephone: sede.telephone,
    image: `${SITE_URL}/images/og-sanroque.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: sede.streetAddress,
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    ...(sede.map ? { hasMap: sede.map } : {}),
    ...(sede.opens && sede.closes
      ? {
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              opens: sede.opens,
              closes: sede.closes,
            },
          ],
        }
      : {}),
    ...(sede.parking ? { amenityFeature: [{ "@type": "LocationFeatureSpecification", name: "Parqueadero", value: true }] } : {}),
    parentOrganization: { "@id": `${SITE_URL}/#negocio` },
  }))

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#negocio`,
        name: BUSINESS.name,
        alternateName: ["San Roque", "SanRoque", "San Roque Spa"],
        description: BUSINESS.description,
        url: SITE_URL,
        logo: `${SITE_URL}/images/sanroque-logo-black.webp`,
        sameAs: BUSINESS.sameAs,
        award: "Mejor Spa y Peluquería en Bogotá – 6° Premios PetIndustry 2025",
        knowsAbout: ["Grooming para perros", "Grooming para gatos", "Peluquería canina", "Spa para mascotas"],
        department: sedes.map((x) => ({ "@id": x["@id"] })),
        contactPoint: BUSINESS.sedes.map((sede) => ({
          "@type": "ContactPoint",
          contactType: "customer service",
          name: sede.name,
          telephone: sede.telephone,
          url: sede.whatsapp,
          areaServed: "CO",
          availableLanguage: "es",
        })),
      },
      ...sedes,
    ],
  }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#sitio`,
    name: BUSINESS.name,
    url: SITE_URL,
    inLanguage: "es-CO",
    publisher: { "@id": `${SITE_URL}/#negocio` },
  }
}

/** Lista de artículos del blog como JSON-LD ItemList. */
export function blogItemListJsonLd(posts: { slug: string; title: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Blog de SANROQUE",
    itemListElement: posts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/blog/${p.slug}`,
      name: p.title,
    })),
  }
}

/** Serializa JSON-LD de forma segura para incrustarlo en <script>. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

/** BreadcrumbList JSON-LD a partir de pares [nombre, ruta]. */
export function breadcrumbJsonLd(items: Array<[string, string]>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: new URL(path, SITE_URL).toString(),
    })),
  }
}
