// Contenido de los artículos del blog de SANROQUE.
// Formato sencillo: cada bloque es { h2 | h3 | p | ul | ol }. El script
// replace-blog-posts.ts lo convierte a Lexical (richText de Payload).
// En los textos, **negrita** se convierte en texto en negrita.

export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }

export type BlogPost = {
  title: string
  slug: string
  excerpt: string
  category: 'Cuidado Básico' | 'Grooming' | 'Productos' | 'Bienestar' | 'Consejos'
  author: string
  date: string
  readTime: string
  featured: boolean
  imageUrl: string
  imageAlt: string
  blocks: Block[]
}

const AUTOR = 'Equipo SanRoque'
const CTA =
  'Agenda la cita de tu mascota por WhatsApp al **+57 312 311 4435** o visítanos en la **Calle 118 #15-45, Bogotá**, de lunes a sábado de 8:00 a. m. a 6:00 p. m.'

export const posts: BlogPost[] = [
  {
    title: '¿Cada cuánto bañar a tu perro? Guía según su tipo de pelo',
    slug: 'cada-cuanto-banar-a-tu-perro',
    excerpt:
      'La frecuencia ideal de baño depende del pelo, la piel y el estilo de vida de tu perro. Te explicamos cómo saber cuándo le toca y qué incluye un baño profesional.',
    category: 'Cuidado Básico',
    author: AUTOR,
    date: '2026-12-04T17:00:00.000Z',
    readTime: '5 min',
    featured: true,
    imageUrl: '/images/dog-bubble-bath.webp',
    imageAlt: 'Perro en un baño con espuma en el spa de mascotas SanRoque en Bogotá',
    blocks: [
      {
        p: '**Respuesta corta:** la mayoría de los perros se sienten bien con un baño cada 3 a 6 semanas. Los de pelo largo o con mucha actividad al aire libre suelen necesitarlo más seguido, y los de pelo corto pueden esperar más. Si tu perro tiene una condición de piel, la frecuencia la define su veterinario.',
      },
      { h2: '¿De qué depende la frecuencia de baño?' },
      {
        ul: [
          '**Tipo de pelo:** largo, rizado o con doble capa acumula más suciedad y se enreda con facilidad.',
          '**Estilo de vida:** paseos diarios por parques, lluvia o barro piden baños más frecuentes.',
          '**Piel:** las pieles sensibles agradecen productos suaves y no excederse con los baños.',
          '**Edad y salud:** cachorros, perros mayores o en tratamiento necesitan indicaciones del veterinario.',
        ],
      },
      { h2: '¿Cada cuánto se baña según el tipo de pelo?' },
      {
        ul: [
          '**Pelo corto** (bulldog, pug, beagle): por lo general cada 6 a 8 semanas, con cepillado semanal.',
          '**Pelo largo o sedoso** (shih tzu, yorkshire, maltés): cada 3 a 4 semanas, con cepillado varias veces por semana para evitar nudos.',
          '**Pelo rizado** (poodle, bichón): cada 3 a 4 semanas, junto con corte de peluquería periódico.',
          '**Doble capa** (golden, husky, pastor): cada 4 a 8 semanas, con cepillado frecuente en épocas de muda.',
        ],
      },
      {
        p: 'Estos rangos son orientativos. La mejor señal es tu perro: si huele mal, el pelo se ve opaco o graso, o se rasca más de lo normal, es momento de revisar su rutina.',
      },
      { h2: '¿Qué pasa si lo bañas demasiado?' },
      {
        p: 'Bañar en exceso o con productos inadecuados puede quitar los aceites naturales de la piel y dejarla reseca o irritada. Por eso es clave usar champús formulados para perros, enjuagar muy bien y secar por completo, en especial en clima frío y húmedo como el de Bogotá.',
      },
      { h2: '¿Qué incluye un baño profesional en SanRoque?' },
      {
        p: 'Nuestro servicio **SanRoquero** es el cuidado esencial de mantenimiento con cosmética Velox. Incluye doble baño (baño + enjuague / baño + enjuague), secado y cepillado, corte de uñas, limpieza de oídos, limpieza dental y limpieza facial con Hydra Extra Soft Facial Shampoo. Si además tu perro necesita corte de peluquería, el servicio **Rockstar** suma el grooming profesional según la raza o el estilo.',
      },
      { h2: 'Preguntas frecuentes' },
      { h3: '¿Puedo bañar a mi perro cada semana?' },
      {
        p: 'No es lo recomendable para la mayoría de los perros, porque el baño muy frecuente puede resecar la piel. Si tu perro se ensucia a diario, es mejor limpiar patas y zonas puntuales y reservar el baño completo para cada 3 a 6 semanas, salvo que el veterinario indique otra cosa.',
      },
      { h3: '¿Desde qué edad se puede bañar a un cachorro?' },
      {
        p: 'Lo habitual es esperar a que el cachorro esté adaptado a su nuevo hogar y tenga el visto bueno del veterinario sobre su plan de vacunas. El primer baño debe ser corto, con agua tibia, champú para cachorros y un secado completo para que no pase frío.',
      },
      { h3: '¿El SanRoquero incluye corte de pelo?' },
      {
        p: 'No. El SanRoquero es el servicio de mantenimiento e higiene: doble baño, secado, cepillado, uñas, oídos, limpieza dental y facial. No incluye corte de peluquería ni sesiones de desenredo. Si tu perro necesita corte, el servicio indicado es Rockstar.',
      },
      { p: CTA },
    ],
  },
  {
    title: 'Grooming para gatos: qué incluye y cómo preparar a tu michi',
    slug: 'grooming-para-gatos-que-incluye',
    excerpt:
      'Los gatos se asean solos, pero también necesitan ayuda con el pelo, las uñas y los oídos. Te contamos cuándo conviene un grooming profesional y cómo hacer que la visita sea tranquila.',
    category: 'Grooming',
    author: AUTOR,
    date: '2026-12-03T17:00:00.000Z',
    readTime: '5 min',
    featured: false,
    imageUrl: '/images/ragdoll-cat.webp',
    imageAlt: 'Gato ragdoll de pelo largo, ejemplo de raza que necesita grooming frecuente',
    blocks: [
      {
        p: '**Respuesta corta:** aunque los gatos se acicalan solos, un grooming profesional ayuda a prevenir nudos y bolas de pelo, mantener las uñas cortas y revisar oídos y piel. Es especialmente útil en gatos de pelo largo, gatos mayores que ya no se asean igual y en épocas de muda.',
      },
      { h2: '¿Los gatos necesitan grooming si se bañan solos?' },
      {
        p: 'El acicalamiento propio no siempre es suficiente. Los gatos de pelo largo (persa, maine coon, angora) forman nudos que tiran de la piel y pueden lastimarla. Los gatos mayores o con sobrepeso tienen dificultad para alcanzar algunas zonas. Y al tragar pelo muerto durante la muda se forman las conocidas bolas de pelo.',
      },
      { h2: '¿Qué incluye el grooming de un gato?' },
      {
        ul: [
          '**Cepillado y retiro de pelo muerto** para reducir la muda en casa y las bolas de pelo.',
          '**Baño con productos para gatos**, solo cuando es necesario y con un secado cuidadoso.',
          '**Corte de uñas** para proteger muebles, personas y al propio gato.',
          '**Limpieza de oídos y zona de los ojos.**',
          '**Revisión de la piel**: si detectamos algo fuera de lo normal, te recomendamos consultar al veterinario.',
        ],
      },
      { h2: '¿Cómo preparar a tu gato para su cita?' },
      {
        ol: [
          'Deja el guacal abierto en casa unos días antes, con una manta que huela a él, para que no lo asocie solo con salidas.',
          'Corta la comida unas horas antes del viaje si tu gato se marea en el carro (consulta con tu veterinario).',
          'Tráelo siempre en guacal cerrado, nunca suelto ni en brazos.',
          'Cuéntanos su historial: si ha tenido experiencias difíciles, alergias o zonas donde no le gusta que lo toquen.',
        ],
      },
      { h2: '¿Por qué importa un ambiente sin jaulas y con manejo amable?' },
      {
        p: 'Los gatos son muy sensibles al estrés. En SanRoque trabajamos en un espacio libre de jaulas y con un enfoque de bajo estrés: tiempos tranquilos, manipulación suave y pausas cuando el gato las necesita. Nuestro servicio **Shanti Pet Spa** está pensado justamente como una experiencia terapéutica en entorno Fear Free, con cosmecéutica italiana Iv San Bernard.',
      },
      { h2: 'Preguntas frecuentes' },
      { h3: '¿Cada cuánto debo llevar a mi gato a grooming?' },
      {
        p: 'Depende del pelo. Un gato de pelo largo suele beneficiarse de una sesión cada 4 a 8 semanas, y uno de pelo corto puede necesitarla solo de vez en cuando o en época de muda. Entre visitas, el cepillado en casa varias veces por semana es lo que más ayuda.',
      },
      { h3: '¿Es malo bañar a un gato?' },
      {
        p: 'No es malo si se hace bien y cuando hace falta: con agua tibia, champú formulado para gatos y un secado completo. La mayoría de los gatos no necesitan baños frecuentes; el cepillado regular suele ser suficiente. Si tu gato tiene un problema de piel, sigue las indicaciones de su veterinario.',
      },
      { h3: '¿Atienden gatos en SanRoque Bogotá?' },
      {
        p: 'Sí. En nuestra sede de la Calle 118 #15-45 en Bogotá atendemos perros y gatos en un espacio libre de jaulas. Escríbenos por WhatsApp para contarnos sobre tu gato y agendar el servicio que mejor se adapte a él.',
      },
      { p: CTA },
    ],
  },
  {
    title: 'OzoneGlow: qué es el spa de vapor, ozono y cromoterapia para mascotas',
    slug: 'ozoneglow-spa-vapor-ozono-cromoterapia-mascotas',
    excerpt:
      'OzoneGlow es la experiencia de spa de SanRoque que combina vapor térmico, ozono y cromoterapia para complementar el grooming. Te contamos en qué consiste y para quién es.',
    category: 'Bienestar',
    author: AUTOR,
    date: '2026-12-02T17:00:00.000Z',
    readTime: '4 min',
    featured: false,
    imageUrl: '/images/ozone-glow-spa.jpg',
    imageAlt: 'Mascota en la experiencia OzoneGlow de vapor, ozono y cromoterapia en SanRoque',
    blocks: [
      {
        p: '**Respuesta corta:** OzoneGlow es un servicio adicional de spa de SanRoque que combina vapor térmico con ozono y cromoterapia sensorial. Se hace como complemento del grooming para brindarle a tu mascota un momento de bienestar y un cuidado extra de piel y pelaje.',
      },
      { h2: '¿En qué consiste OzoneGlow?' },
      { p: 'La experiencia se basa en tres pilares:' },
      {
        ul: [
          '**Vapor:** aporta humedad profunda al manto y favorece el trabajo de la cosmética que usamos en el baño.',
          '**Ozono:** forma parte de nuestro protocolo de higiene, oxigenación y cuidado de piel y pelaje.',
          '**Cromoterapia:** luces de colores en un ambiente tranquilo que buscan relajación, menos estrés y bienestar sensorial.',
        ],
      },
      { h2: '¿Para qué mascotas es ideal?' },
      {
        ul: [
          'Perros y gatos que ya disfrutan su rutina de baño y quieren un plus de consentimiento.',
          'Mascotas con pelaje que se ve opaco o reseco y se benefician de una cosmética mejor aprovechada.',
          'Quienes buscan que la visita al spa sea, además de higiene, un momento de calma.',
        ],
      },
      {
        p: 'Si tu mascota tiene alguna condición de salud, problemas respiratorios o de piel, consulta antes con su veterinario y cuéntanoslo al agendar.',
      },
      { h2: '¿Cómo se combina con los demás servicios?' },
      {
        p: 'OzoneGlow no reemplaza el baño: lo complementa. Puedes sumarlo a **SanRoquero** (mantenimiento con cosmética Velox), a **Rockstar** (doble baño más corte de peluquería) o a **Superstar** (nutrición e hidratación profunda con Hydra Groomers).',
      },
      { h2: 'Preguntas frecuentes' },
      { h3: '¿OzoneGlow es un tratamiento médico?' },
      {
        p: 'No. OzoneGlow es una experiencia de spa y bienestar que complementa el grooming; no es un tratamiento veterinario ni reemplaza la consulta con un médico veterinario. Si tu mascota tiene una enfermedad de piel o cualquier síntoma, lo primero es la valoración de su veterinario.',
      },
      { h3: '¿Puedo pedir OzoneGlow sin baño?' },
      {
        p: 'OzoneGlow está diseñado como complemento del servicio de grooming, porque el vapor ayuda a que la cosmética del baño actúe mejor. Por eso se agenda junto con SanRoquero, Rockstar o Superstar. Escríbenos por WhatsApp y te ayudamos a elegir la combinación ideal para tu mascota.',
      },
      { h3: '¿Dónde puedo hacer OzoneGlow en Bogotá?' },
      {
        p: 'OzoneGlow es un servicio exclusivo de SanRoque, en la Calle 118 #15-45 en Bogotá. Atendemos de lunes a sábado de 8:00 a. m. a 6:00 p. m. en instalaciones libres de jaulas, con parqueadero y fácil acceso.',
      },
      { p: CTA },
    ],
  },
]
