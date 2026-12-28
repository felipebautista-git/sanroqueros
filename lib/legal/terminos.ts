import type { LegalDoc } from "./types"

// Texto literal de "Términos y condiciones del sitio web", versión 2 (PDF entregado por SanRoque).
// No modificar sin un documento nuevo aprobado por SanRoque.
export const TERMINOS: LegalDoc = {
  title: "Términos y condiciones del sitio web",
  intro: [
    "Versión 2. Vigente desde la fecha de su publicación en www.sanroqueros.com.",
    "Reemplaza la versión del 22 de diciembre de 2026.",
    "Estos términos regulan el uso del sitio y las condiciones generales de los servicios que agendas con SanRoque. Nada de lo que dicen limita los derechos irrenunciables que te da la ley como consumidor.",
  ],
  sections: [
    {
      id: "quienes-somos",
      title: "1. Quiénes somos",
      blocks: [
        {
          table: {
            head: ["Dato", "Información"],
            rows: [
              ["Razón social", "SanRoque Spa and Wellness for Pets S.A.S."],
              ["NIT", "901.796.292-8"],
              ["Dirección de notificación", "Calle 140 #17A-13, Bogotá D.C."],
              ["Correo", "info@sanroqueros.com"],
              ["Sede Cedritos", "Calle 140 #17A-13, +57 315 443 3109"],
              ["Sede Santa Bárbara", "Calle 118 #15-45, +57 312 311 4435"],
            ],
          },
        },
        { p: "**Tutor** es el mayor de edad que contrata el servicio y responde por el animal. **Sanroquero** es el perro (woofie) o gato (michi) que lo recibe. **Sitio** es www.sanroqueros.com y los dominios que dirijan a él." },
      ],
    },
    {
      id: "aceptacion",
      title: "2. Aceptación",
      blocks: [
        { p: "Al navegar en el sitio debes cumplir las reglas de uso de estos términos. Para contratar un servicio te pediremos una aceptación expresa por WhatsApp, medio digital o documento firmado. Guardaremos constancia de la fecha, la versión y lo aceptado." },
        { p: "Si las condiciones firmadas al ingreso contienen información específica sobre tu sanroquero o tu servicio, esa información complementa estos términos." },
      ],
    },
    {
      id: "uso-del-sitio",
      title: "3. Uso del sitio",
      blocks: [
        { p: "Puedes usar el sitio para informarte, contactarnos y agendar. No está permitido:" },
        {
          ul: [
            "Entregar información falsa o suplantar a otra persona.",
            "Interferir con su seguridad o funcionamiento, introducir código malicioso o extraer datos de forma masiva.",
            "Copiar o explotar su contenido con fines comerciales sin autorización.",
            "Usarlo para actividades ilícitas o que afecten a otras personas.",
          ],
        },
        { p: "Podemos restringir el acceso de quien incumpla estas reglas." },
      ],
    },
    {
      id: "informacion-y-blog",
      title: "4. Información y blog",
      blocks: [
        { p: "Procuramos que la información sea veraz, clara y actualizada. Las fotos muestran resultados reales o ilustrativos; cada resultado depende del manto, la condición, el comportamiento y el cuidado en casa." },
        { p: "El blog, las preguntas frecuentes, el identificador de manto y las respuestas de asistentes virtuales son orientación general. No son diagnóstico ni reemplazan la valoración de un veterinario. Ante una urgencia, acude de inmediato a una clínica veterinaria." },
        { p: "El ozono, el vapor, la cromoterapia y la cosmética que usamos son experiencias de bienestar y estética. No son tratamientos médicos ni prometen curar o prevenir enfermedades." },
      ],
    },
    {
      id: "servicios-y-disponibilidad",
      title: "5. Servicios y disponibilidad",
      blocks: [
        { p: "Cada servicio incluye lo descrito en el sitio al momento de agendar. La oferta puede variar por sede: Sanroquero está disponible solo en Cedritos." },
        { p: "El espacio VIP y cualquier servicio anunciado como «próximamente» no generan reserva ni obligación hasta que se habiliten y publiquemos sus condiciones." },
        { p: "Las consultas veterinarias básicas, cuando estén habilitadas, se prestan a solicitud y según disponibilidad. Las realiza un profesional veterinario habilitado, que responde por su acto profesional sin perjuicio de lo que disponga la ley. Sus condiciones se informan antes de la consulta. No atendemos urgencias." },
      ],
    },
    {
      id: "precios-y-pagos",
      title: "6. Precios y pagos",
      blocks: [
        {
          ul: [
            "Los precios están en pesos colombianos e incluyen los impuestos aplicables. Dependen de la talla, el manto y el servicio.",
            "Si la raza, la talla, el peso o el estado del manto no corresponden a lo informado, te diremos el valor correcto antes de empezar. Podrás aceptarlo o desistir.",
            "Los adicionales, como desenredado, deslanado o stripping, solo se cobran si los aceptas antes.",
            "Si anunciamos dos precios vigentes para el mismo servicio, pagas el menor.",
            "Podemos cambiar los precios hacia el futuro. El cambio no afecta los servicios ya pagados.",
          ],
        },
      ],
    },
    {
      id: "superstar-y-medio-y-evolucion",
      title: "7. Superstar y Medio, y Evolución",
      blocks: [
        { p: "**Superstar y Medio** incluye dos Superstar completos por el valor de uno y medio. **Evolución** incluye dos Shanti Pet Spa completos por el valor de un Shanti y un Superstar." },
        {
          ol: [
            "Son para un mismo sanroquero y no se transfieren.",
            "La segunda visita debe realizarse máximo 15 días después de la primera. Agéndala con anticipación.",
            "Puedes reprogramar dentro de ese plazo, según disponibilidad.",
            "Si no tomas la segunda visita a tiempo por causa ajena a SanRoque, pierdes el precio del programa. La primera visita se liquida a su precio individual y la diferencia que hayas pagado queda a tu favor o se te devuelve si la pides.",
            "Si no podemos atenderte por causa nuestra, ampliaremos el plazo o te devolveremos lo que corresponda.",
            "Los adicionales se pagan por separado y las promociones no se acumulan, salvo que se indique lo contrario.",
          ],
        },
      ],
    },
    {
      id: "citas",
      title: "8. Citas",
      blocks: [
        { p: "La cita queda agendada cuando la sede la confirma. Los tiempos de entrega son estimados, porque dependen del manto, el comportamiento y el bienestar de cada sanroquero." },
        { p: "Avísanos cuanto antes si no puedes asistir o vas a llegar tarde. Si el retraso afecta el servicio o a otros sanroqueros, podremos ajustarlo contigo o reprogramarlo." },
      ],
    },
    {
      id: "lo-que-declaras",
      title: "9. Lo que declaras como tutor",
      blocks: [
        { p: "Al entregar a tu sanroquero declaras que:" },
        {
          ol: [
            "Eres mayor de edad, su propietario o tenedor responsable, o tienes autorización para contratar.",
            "Informaste de forma completa y veraz su edad, enfermedades, alergias, cirugías, medicamentos, embarazo, convulsiones, problemas cardíacos o respiratorios, dolor, lesiones, parásitos, miedos y antecedentes de mordida o agresión.",
            "Su vacunación y desparasitación están al día. Podemos pedirte el soporte.",
            "No tiene, hasta donde sabes, una enfermedad contagiosa.",
            "Cumple las normas sobre animales de compañía, incluidas las de perros de manejo especial, y llega con collar o arnés y traílla, o en guacal.",
            "Dejaste un teléfono activo y atenderás nuestras llamadas durante el servicio.",
          ],
        },
        { p: "Esta información define el manejo. Omitirla o falsearla puede poner en riesgo a tu sanroquero, a otros animales y a las personas." },
      ],
    },
    {
      id: "valoracion-y-registro",
      title: "10. Valoración y registro de ingreso",
      blocks: [
        { p: "Antes de empezar hacemos una valoración externa y de comportamiento. Registramos su estado con observaciones y, cuando sea posible, fotos. Te pediremos firmar un acuerdo de ingreso y recibirás constancia del servicio, el valor y la hora estimada de entrega. Revísala y dinos si algo no coincide." },
        { p: "La valoración no es un examen veterinario. Algunas condiciones, como heridas, hongos, parásitos, masas o irritaciones, pueden estar ocultas bajo el manto y descubrirse solo al bañar, desenredar o cortar. Si las encontramos, te avisaremos y las documentaremos." },
      ],
    },
    {
      id: "no-iniciar-o-detener",
      title: "11. Cuándo podemos no iniciar o detener el servicio",
      blocks: [
        { p: "Podemos hacerlo si vemos riesgo para el sanroquero, otros animales o nuestro equipo. Por ejemplo, por estrés excesivo, agresividad, enfermedad, pulgas o garrapatas, falta de información o imposibilidad de contactarte. Te explicaremos el motivo y cobraremos solo lo que efectivamente se haya prestado y corresponda." },
        { p: "No sedamos. La contención química solo puede hacerla un veterinario, con tu consentimiento informado." },
      ],
    },
    {
      id: "riesgos",
      title: "12. Riesgos que debes conocer",
      blocks: [
        { p: "Bañar, secar y cortar el pelo de un ser vivo implica riesgos aun con cuidado profesional: movimientos bruscos, estrés, enrojecimiento, irritación, pequeñas lesiones o reacciones a productos. Son mayores en cachorros, adultos mayores, razas de hocico corto y animales con enfermedades, sobrepeso, ansiedad o nudos severos." },
        { p: "Cuando hay nudos o compactación, el corte bajo puede ser la opción más segura y puede dejar visibles irritaciones o lesiones previas. No lo hacemos sin tu autorización. El pelo puede tardar en crecer o cambiar de textura, sobre todo en mantos dobles." },
        { p: "Informarte de estos riesgos no nos libera de prestar el servicio con diligencia ni de responder por una falla nuestra." },
      ],
    },
    {
      id: "emergencias",
      title: "13. Emergencias",
      blocks: [
        { p: "Si surge una emergencia, te llamaremos de inmediato. Si no logramos contactarte y la espera pone en riesgo su vida o su salud, nos autorizas a llevarlo a un veterinario y a permitir la atención urgente necesaria para estabilizarlo." },
        { p: "El tutor asume los costos cuando la emergencia venga de una condición propia del animal, de información omitida o de una causa ajena a SanRoque. Los asumimos nosotros cuando resulte de una falla atribuible al servicio. Si la causa no está clara, el pago inicial de cualquiera de las partes no significa aceptar responsabilidad." },
        { p: "Si un sanroquero se extravía bajo nuestro cuidado, te avisaremos de inmediato e iniciaremos su búsqueda. En caso de fallecimiento, te avisaremos de inmediato y no dispondremos del cuerpo sin tu consentimiento, salvo lo que ordene la ley." },
      ],
    },
    {
      id: "entrega-y-recogida",
      title: "14. Entrega y recogida",
      blocks: [
        {
          ul: [
            "Entregamos al sanroquero a quien lo trajo o a la persona que el tutor haya autorizado. Podemos pedir identificación.",
            "Debes recogerlo a la hora acordada. Nuestras sedes no prestan hospedaje y ningún animal puede pasar la noche en ellas.",
            "Si te retrasas, el servicio de guardería se cobra solo si te informamos antes su valor y lo aceptas.",
            "Si al cierre no logramos contactarte, buscaremos a tu contacto de emergencia y tomaremos las medidas necesarias para protegerlo. Asumirás los costos razonables y demostrados que cause tu retraso.",
            "Si pasan tres días sin que lo recojas por causas tuyas, podremos entregarlo a la autoridad competente, conforme a la Ley 2480 de 2025.",
          ],
        },
        { p: "Revisa a tu sanroquero al recibirlo y cuéntanos cualquier observación. Hacerlo pronto ayuda a atenderlo y a aclarar los hechos, pero no hacerlo en ese momento no elimina tus derechos." },
      ],
    },
    {
      id: "objetos-personales",
      title: "15. Objetos personales",
      blocks: [
        { p: "Evita dejar objetos de valor. Respondemos por los elementos que recibamos y queden registrados al ingreso, como collar, arnés o guacal. No respondemos por objetos que no nos hayas entregado o informado, salvo que el daño o la pérdida nos sea atribuible." },
      ],
    },
    {
      id: "camaras",
      title: "16. Cámaras",
      blocks: [
        { p: "Los servicios y las áreas comunes se graban por seguridad, calidad y prueba, según nuestra [Política de tratamiento de datos.](/privacidad) Las grabaciones pueden usarse para aclarar incidentes y reclamos." },
      ],
    },
    {
      id: "responsabilidad",
      title: "17. Responsabilidad",
      blocks: [
        { p: "SanRoque presta sus servicios con diligencia, personal capacitado y protocolos de manejo respetuoso. Responde por los daños que le sean atribuibles conforme a la ley." },
        { p: "SanRoque no responde por los daños que se originen en:" },
        {
          ol: [
            "Fuerza mayor o caso fortuito.",
            "El hecho de un tercero.",
            "Información falsa, incompleta u omitida por el tutor.",
            "No seguir las instrucciones o recomendaciones entregadas.",
            "Enfermedades, lesiones o condiciones previas, o que no tengan relación con el servicio.",
            "La evolución natural de la edad, el manto o la salud del animal.",
          ],
        },
        { p: "Estas exclusiones aplican cuando esa causa explique el daño y no haya una falla de SanRoque que lo haya producido. Si varias causas contribuyeron, cada parte responde en la proporción que determine la ley." },
        { p: "El tutor responde por los daños que su sanroquero cause a personas, animales o bienes cuando le sean atribuibles, en especial si no informó antecedentes de agresividad o enfermedad contagiosa." },
      ],
    },
    {
      id: "garantia",
      title: "18. Garantía",
      blocks: [
        { p: "Nuestros servicios tienen la garantía legal de calidad e idoneidad de la Ley 1480 de 2011. Si algo no cumplió lo ofrecido, escríbenos con la fecha, la sede, una descripción y fotos, si las tienes." },
        { p: "Revisaremos el registro de ingreso, las grabaciones disponibles y el concepto del equipo. Según el caso, corregiremos o repetiremos el servicio, devolveremos lo pagado o aplicaremos la solución que ordene la ley. Una diferencia de gusto que no contradiga lo acordado se atenderá como sugerencia. Por eso es importante definir el corte y las referencias antes de empezar." },
        { p: "Los productos de la boutique tienen la garantía que informe el fabricante o, si no la informa, la que establece la ley." },
      ],
    },
    {
      id: "retracto-y-devoluciones",
      title: "19. Retracto y devoluciones",
      blocks: [
        { p: "Si contratas a distancia, por ejemplo por WhatsApp o en línea, puedes retractarte dentro de los 5 días hábiles siguientes a la celebración del contrato o, si es un producto, a su entrega. Devolveremos el dinero dentro del plazo legal." },
        { p: "El retracto no aplica, entre otros casos, cuando el servicio ya comenzó con tu acuerdo, ni para productos perecederos, de uso personal, hechos a la medida o que por su naturaleza no puedan devolverse. Si devuelves un producto, debe estar en las mismas condiciones y asumes el transporte." },
        { p: "También puedes pedir la reversión de un pago electrónico en los casos y plazos del artículo 51 de la Ley 1480 de 2011." },
      ],
    },
    {
      id: "pqr",
      title: "20. Peticiones, quejas y reclamos",
      blocks: [
        { p: "Escribe a **info@sanroqueros.com**, al WhatsApp de tu sede o preséntalo en persona. Te daremos constancia con fecha y hora, y podrás hacer seguimiento." },
        { p: "Respondemos en máximo **15 días hábiles**. Si no estás de acuerdo, puedes acudir a la [Superintendencia de Industria y Comercio](https://www.sic.gov.co/). También podemos buscar una solución por conciliación, si ambas partes quieren." },
        { p: "Las opiniones deben basarse en hechos reales. Respetamos tu derecho a expresarte y nos reservamos las acciones legales frente a afirmaciones falsas que causen daño." },
      ],
    },
    {
      id: "propiedad-intelectual",
      title: "21. Propiedad intelectual",
      blocks: [
        { p: "La marca SanRoque, los logos, textos, fotos, videos, diseños y nombres de nuestros servicios pertenecen a SanRoque o a sus titulares y se usan con autorización. No puedes copiarlos, modificarlos ni explotarlos comercialmente sin permiso escrito. Las marcas de cosmética pertenecen a sus dueños." },
      ],
    },
    {
      id: "disponibilidad-y-enlaces",
      title: "22. Disponibilidad y enlaces externos",
      blocks: [
        { p: "Trabajamos para que el sitio funcione de forma continua y segura, pero puede interrumpirse por mantenimiento, fallas de terceros o causas fuera de nuestro control." },
        { p: "El sitio enlaza a servicios de terceros, como WhatsApp, Google Maps, redes sociales y pasarelas de pago. Cada uno responde por su contenido, sus condiciones y su funcionamiento." },
      ],
    },
    {
      id: "datos-personales",
      title: "23. Datos personales",
      blocks: [
        { p: "Tratamos tus datos según nuestra [Política de tratamiento de datos personales y privacidad.](/privacidad) La autorización para publicidad o para publicar fotos es opcional y no condiciona el servicio." },
      ],
    },
    {
      id: "cambios",
      title: "24. Cambios",
      blocks: [
        { p: "Podemos actualizar estos términos. La versión vigente es la publicada en el sitio, con su fecha. Los cambios no afectan los servicios ya agendados o pagados, salvo que te beneficien o los aceptes." },
      ],
    },
    {
      id: "ley-aplicable",
      title: "25. Ley aplicable y validez",
      blocks: [
        { p: "Estos términos se rigen por las leyes de Colombia. Las controversias se resolverán ante las autoridades y jueces competentes, sin limitar los que la ley permite elegir al consumidor." },
        { p: "Si una cláusula resulta ineficaz, las demás se mantienen. No exigir de inmediato el cumplimiento de una condición no significa renunciar a ella." },
      ],
    },
  ],
}
