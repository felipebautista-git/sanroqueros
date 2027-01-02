# Cómo trabaja la ronda SEO diaria

Notas para la sesión que hace la ronda diaria (cada día empieza sin memoria; esto es lo que hay que saber).

## Comandos
- Listar posts (publicados y borradores): `NODE_ENV=production npx --yes tsx scripts/list-posts.ts`
- Crear o actualizar un post desde JSON (nunca borra): `NODE_ENV=production npx --yes tsx scripts/upsert-post.ts docs/seo-diario/AAAA-MM-DD-blog.json`. Formato: ver cualquier `docs/seo-diario/*-blog.json` (bloques `p`, `h2`, `h3`, `ul`, `ol`; `published: true`; fecha `AAAA-MM-DDT17:00:00.000Z`).
- Prueba local: `pnpm run build`, luego `PORT=3123 pnpm start` en segundo plano. Para apagarlo usa `pkill -f next-server`: `pkill -f "next start"` deja vivo el proceso hijo, el puerto queda ocupado y las pruebas siguientes leen una versión vieja.
- Enlaces en los posts: `upsert-post.ts` convierte `[texto](/ruta)` y `[texto](https://...)` en enlaces (desde el 2026-12-27).
- No vuelvas a publicar los JSON antiguos (hasta el 2026-12-19): nombran servicios y la versión de la base de datos ya está corregida.
- La variable `NEXT_PUBLIC_SITE_URL` de la sesión puede apuntar a otro dominio. Solo afecta a las pruebas locales; para ver los canonical correctos, ejecuta build y start con `NEXT_PUBLIC_SITE_URL=https://www.sanroqueros.com`.

## Datos del negocio (verificados)
- Dos sedes en Bogotá:
  - **Santa Bárbara:** Calle 118 #15-45, WhatsApp +57 312 311 4435, lunes a sábado de 8:00 a 18:00, parqueadero.
  - **Cedritos:** Calle 140 #17A-13, WhatsApp +57 315 443 3109. Horario sin confirmar: no lo publiques.
- Premio "Mejor Spa y Peluquería en Bogotá – 6° Premios PetIndustry 2025"; certificación Fear Free; espacios libres de jaulas.
- Los servicios, sus contenidos y la cosmética de cada uno están en `lib/seo.ts` (preguntas frecuentes de home, /perros y /gatos). No afirmes nada de un servicio que no esté ahí o en las páginas /perros y /gatos. Ejemplos ya corregidos: el Shanti para perros no lista cepillado ni uñas; no consta que el equipo avise de anomalías en la piel; no consta servicio veterinario ni a domicilio; no sabemos qué es "GuauWash".
- Imágenes que conviene no usar: `sede-santabarbara-dog.jpg` (letrero de otra marca, "Paws & Claws") y, con los servicios ocultos, `two-dogs-spa.webp` (letrero "Shanti Spa").

## Fuentes de datos
- Search Console: el conector no tiene suscripción; el equipo comparte exportaciones manuales (`docs/seo-diario/gsc-*.md`).
- Codex: hasta ahora no disponible (401 y cuota agotada); si falla, dilo en una línea y sigue.

## Pendientes que dependen del equipo
- 404 real para artículos inexistentes (hoy devuelven 200 con noindex por `app/loading.tsx`).
- Horario de Cedritos; mostrar las dos sedes en el pie de página y en los botones de agendar.
- Textos de ejemplo del CMS en las tarjetas de servicios y el título duplicado "Blog SANROQUESANROQUE".

## Menciones en medios ("Lo que Hablan de Nosotros", en /blog)
- Las 3 menciones del CMS (`blog-page` → `mentions`) eran ejemplos de la plantilla con enlaces a example.com. Desde el 28 de diciembre de 2026 la sección solo muestra menciones con un enlace real, y se oculta con su botón "Ver menciones" si no hay ninguna.
- No inventes menciones, medios, premios ni testimonios. Solo el equipo puede cargar menciones reales, con el enlace al artículo publicado.

## Servicios, precios y textos legales (desde el 28 de diciembre de 2026)
- **Fuente única de servicios y precios:** `lib/services-catalog.ts` (Catálogo Maestro de diciembre de 2026 y lista de precios confirmada el 28 de diciembre, vigente hasta el 31 de enero de 2027). Solo se puede nombrar, describir o citar precios de servicios con lo que está ahí. No inventes inclusiones, efectos ni precios.
- Sanroquero se ofrece **solo en Cedritos**. Rockstar, Superstar y Shanti Pet Spa están en las dos sedes, al mismo precio. The Catverse (gatos) en las dos sedes.
- No publiques todavía: espacio VIP, consulta veterinaria, Patichure, The Catverse Ritual, SanRoque Academy, otros planes de baños. Faltan confirmaciones del equipo.
- Ozono, vapor y cromoterapia son experiencias de bienestar, no tratamientos médicos: no prometas efectos de salud.
- `SHOW_SERVICES` en `lib/site-flags.ts` activa el contenido **antiguo** (desactualizado): déjalo en `false`.
- `/terminos` (`lib/legal/terminos.ts`) y `/privacidad` (`lib/legal/privacidad.ts`) son copia literal de los PDF de SanRoque. **No los edites**, ni siquiera para corregir errores; avisa al equipo.

## Textos antiguos del CMS en la home (desde el 29 de diciembre de 2026)
- `lib/cms-text.ts` cambia textos exactos del CMS que contradicen el catálogo. Si aparece otro, agrégalo ahí; no se edita el CMS.
- Muchas secciones de la home cargan el CMS en el navegador: revísalas con Playwright, porque el HTML del servidor muestra otros textos.
- Desde el 2 de enero de 2027, `lib/cms-text.ts` también se aplica a "Productos & Colaboraciones" y a la galería. Para buscar restos, abre la home con Playwright y busca "terap", "salud" y "tratamiento" en el texto visible.
- Las imágenes también pueden llevar promesas escritas: ábrelas antes de usarlas. `french-bulldog-spa.webp` se recortó por eso. `ozone-therapy.webp` dice "¿Conoces los beneficios de la Ozonoterapia?" y `dog-bubble-bath.webp` menciona Semana Santa: no las uses en artículos nuevos.
- El 1 de febrero de 2027 hay que revisar los precios citados en las preguntas frecuentes, llms.txt y el artículo de hand stripping.

## Si el sitio en vivo no responde
- El 30 de diciembre de 2026 respondía 402 `DEPLOYMENT_DISABLED`: Vercel deshabilitó el despliegue (cuenta, factura o límite de uso). No se arregla desde el código: avisa al equipo de inmediato.
- Que la web responda 200 no prueba que el último código esté publicado: el 30 de diciembre Vercel rechazó el despliegue ("Account is blocked") y siguió la versión anterior. Tras el push, revisa `gh api repos/felipebautista-git/sanroqueros/commits/<hash>/status` y busca un cambio del día en la página.
- Para el escaneo, usa la copia local (`pnpm run build` y `PORT=3123 pnpm start`), que lee la misma base de datos. Anota que no se comprobó en producción.
- `sanroqueros.vercel.app` responde, pero no está confirmado que sea este proyecto: no lo uses como prueba.

## Metadatos de los artículos
- La descripción sale del `excerpt`: escríbelo de 150 caracteres o menos para que no se recorte. "| SANROQUE" solo se añade a títulos de 50 caracteres o menos.
- Categorías válidas de un artículo: Cuidado Básico, Grooming, Productos, Bienestar y Consejos. Con otra, `upsert-post.ts` falla y no crea nada.
- El último párrafo se muestra como tarjeta "Agendar por WhatsApp" si menciona agendar o WhatsApp, salvo que vaya justo después de una pregunta (h3). Cierra siempre con un párrafo "Agenda…" después de la última respuesta.
- Los artículos del 3 al 13 de diciembre de 2026 nombran las dos sedes desde el 1 de enero de 2027: se corrigieron en la base de datos, no en los JSON ni los .md antiguos. No los vuelvas a publicar.
