// Textos antiguos del CMS de la home que contradicen el catálogo vigente (lib/services-catalog.ts):
// servicios que no están en él o efectos de salud que no podemos prometer.
// Se comparan completos: si el equipo cambia el texto en el CMS, se muestra el nuevo sin tocar el código.
const REPLACEMENTS: Record<string, string> = {
  "Un spa para mascotas es mucho más que un simple baño. Es una experiencia integral de bienestar que combina técnicas profesionales de grooming con tratamientos relajantes y terapéuticos, diseñados específicamente para el cuidado y la salud de perros y gatos.":
    "Un spa para mascotas es mucho más que un simple baño. Es una experiencia de bienestar que combina técnicas profesionales de grooming, cosmética elegida según el manto y un ambiente tranquilo para perros y gatos.",
  "En SANROQUE, transformamos el cuidado tradicional en una experiencia premium que no solo mejora la apariencia de tu mascota, sino que también contribuye a su salud física y bienestar emocional.":
    "En SANROQUE, todos los servicios principales incluyen tres baños reales: tres aplicaciones de producto, cada una con su enjuague completo. El manejo es respetuoso, Fear Free y libre de jaulas.",
  "Evaluación Completa": "Valoración del Manto",
  "Revisión detallada del estado de salud y bienestar.":
    "Adaptamos el servicio al tipo de manto, tamaño, etapa de vida y comportamiento.",
  "Iv San Bernard e Hydra para resultados excepcionales.": "Cosmética profesional según el servicio y el manto.",
  "Tratamientos adaptados a cada mascota.": "Un servicio adaptado a cada mascota.",
  "Baños Terapéuticos": "Tres Baños Reales",
  "Experiencia relajante con productos premium":
    "Tres aplicaciones de producto con su enjuague completo, en todos los servicios principales.",
  Ozonoterapia: "Ozonoterapia y Cromoterapia",
  "Tratamientos avanzados para la salud":
    "Incluidas en Shanti Pet Spa como experiencia de bienestar. No son un tratamiento médico.",
  "Un enfoque integral que combina bienestar, salud y belleza para tu mascota.":
    "Un enfoque integral que combina bienestar, higiene y belleza para tu mascota.",
  // Productos & Colaboraciones
  "Línea premium de productos para el cuidado de la piel y pelaje. Fórmulas avanzadas que proporcionan hidratación profunda y brillo natural.":
    "Línea premium de cosmética profesional para el cuidado del manto. La elegimos según las características y necesidades de cada pelaje.",
  "Piel saludable": "Manto acondicionado",
  "Dermocosmética profesional italiana especializada en el cuidado de mascotas. Productos terapéuticos con resultados visibles desde la primera aplicación.":
    "Cosmética profesional italiana especializada en el cuidado de mascotas.",
  "Dermocosmética italiana": "Cosmética italiana",
  Terapéutico: "Cosmética",
  "Resultados terapéuticos": "Cuidado del manto",
  // Galería
  "Baño terapéutico con productos premium": "Un perro disfruta su baño en SanRoque",
}

// Servicios que no están en el catálogo vigente
const HIDDEN_TITLES = ["Masajes Especializados", "Masaje Especializado"]

export const currentText = (text: string) => REPLACEMENTS[text.trim()] ?? text
export const isCurrentTitle = (title?: string) => !HIDDEN_TITLES.includes((title ?? "").trim())
