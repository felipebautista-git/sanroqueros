import type { LegalDoc } from "./types"

// Texto literal de "Política de tratamiento de datos personales y privacidad", versión 1
// (PDF entregado por SanRoque). No modificar sin un documento nuevo aprobado por SanRoque.
// Única corrección autorizada (28 dic 2026): la dirección de Santa Bárbara decía «#1545» en el PDF; se publica «#15-45».
export const PRIVACIDAD: LegalDoc = {
  title: "Política de tratamiento de datos personales y privacidad",
  intro: [
    "Versión 1. Vigente desde la fecha de su publicación en www.sanroqueros.com.",
    "Esta política explica qué datos personales tratamos en SanRoque, para qué los usamos y cómo puedes ejercer tus derechos. Se rige por la Constitución Política, la Ley 1581 de 2012, el Decreto 1377 de 2013, compilado en el Decreto 1074 de 2015, y las normas que los modifiquen.",
  ],
  sections: [
    {
      id: "responsable",
      title: "1. Responsable del tratamiento",
      blocks: [
        {
          table: {
            head: ["Dato", "Información"],
            rows: [
              ["Razón social", "SanRoque Spa and Wellness for Pets S.A.S."],
              ["NIT", "901.796.292-8"],
              ["Domicilio", "Bogotá D.C., Colombia. Calle 140 #17A-13"],
              ["Sedes", "Cedritos, Calle 140 #17A-13. Santa Bárbara, Calle 118 #15-45"],
              ["Teléfonos", "+57 315 443 3109 y +57 312 311 4435"],
              ["Correo para datos personales", "info@sanroqueros.com"],
              ["Área encargada", "Administración, Protección de Datos Personales"],
            ],
          },
        },
      ],
    },
    {
      id: "a-quien-aplica",
      title: "2. A quién aplica",
      blocks: [
        { p: "Aplica a los datos de tutores, personas autorizadas para entregar o recoger, visitantes de las sedes, usuarios del sitio y de nuestros canales digitales, candidatos, trabajadores, contratistas, proveedores y aliados." },
        { p: "Llamamos **tutor** a la persona responsable de un perro o gato, y **sanroquero** al animal que recibe el servicio. La información del sanroquero se trata como dato personal cuando permite identificar a su tutor." },
      ],
    },
    {
      id: "datos-que-tratamos",
      title: "3. Datos que tratamos",
      blocks: [
        {
          ul: [
            "**Identificación y contacto:** nombre, documento, teléfono, correo, dirección y contacto de emergencia.",
            "**Relación comercial:** citas, servicios, programas, compras, facturación, medios de pago usados, encuestas, peticiones y reclamos.",
            "**Información del sanroquero:** nombre, especie, raza, edad, manto, comportamiento, vacunación, antecedentes de salud informados y recomendaciones de cuidado.",
            "**Conversaciones:** mensajes, audios, imágenes y llamadas por WhatsApp, teléfono, correo y redes sociales.",
            "**Imagen y voz:** fotos, videos y grabaciones de las cámaras de nuestras sedes.",
            "**Navegación:** dirección IP, tipo de dispositivo, páginas visitadas y cookies, cuando el sitio las use.",
            "**Relación laboral o contractual:** los datos necesarios para selección, contratación, pagos y obligaciones legales.",
          ],
        },
        { p: "No pedimos el número completo de tu tarjeta, su código de seguridad ni tus claves. Los pagos electrónicos los procesan pasarelas y entidades autorizadas, según sus propias políticas." },
      ],
    },
    {
      id: "finalidades",
      title: "4. Finalidades",
      blocks: [
        { sub: "Necesarias para atenderte" },
        {
          ol: [
            "Agendar, confirmar, recordar, prestar y facturar los servicios.",
            "Identificar a quien entrega y recoge al sanroquero.",
            "Valorar su condición, adaptar el manejo y conservar su historial.",
            "Avisarte de novedades y actuar ante una emergencia, incluso compartiendo la información necesaria con un veterinario.",
            "Administrar programas, saldos, garantías y pagos.",
            "Responder peticiones, quejas y reclamos.",
            "Cumplir obligaciones legales, contables y tributarias.",
            "Cuidar la seguridad de personas, animales y bienes, y conservar prueba de lo ocurrido durante el servicio.",
            "Ejercer o defender derechos ante autoridades, aseguradoras y jueces.",
          ],
        },
        { sub: "Opcionales, solo si las autorizas" },
        {
          ol: [
            "Enviarte publicidad, novedades e invitaciones.",
            "Publicar fotos, videos o testimonios en los que tú o tu sanroquero sean identificables.",
            "Compartir tus datos con aliados para que te ofrezcan sus propios productos.",
          ],
        },
        { p: "Negar una finalidad opcional no impide que recibas nuestros servicios." },
      ],
    },
    {
      id: "autorizacion",
      title: "5. Autorización",
      blocks: [
        { p: "Pedimos tu autorización previa, expresa e informada a más tardar al recoger tus datos. Puedes darla por escrito, de forma verbal o mediante una conducta inequívoca. El silencio nunca equivale a una autorización." },
        { p: "Conservamos prueba de cada autorización, con su fecha, canal y versión del texto. No se requiere autorización en los casos previstos en el artículo 10 de la Ley 1581 de 2012, como los datos públicos, las urgencias médicas o sanitarias y la información que exija una autoridad en ejercicio de sus funciones." },
        { p: "Si nos entregas datos de otra persona, declaras que tienes su autorización para compartirlos." },
      ],
    },
    {
      id: "datos-sensibles-y-menores",
      title: "6. Datos sensibles y de menores",
      blocks: [
        { p: "No necesitamos datos sensibles de los tutores para prestar el servicio. Si llegamos a pedir alguno, te diremos cuál es, para qué se usará y que no estás obligado a entregarlo." },
        { p: "Los servicios se contratan con mayores de edad. Los datos de niños, niñas y adolescentes solo se tratan cuando la ley lo permite, con autorización de su representante legal y respetando su interés superior. No publicamos imágenes de menores sin esa autorización." },
      ],
    },
    {
      id: "camaras-y-video",
      title: "7. Cámaras y video",
      blocks: [
        { p: "Nuestras sedes tienen videovigilancia. Las cámaras registran los procedimientos realizados a los animales y las áreas comunes, con fines de seguridad, calidad, prueba y cumplimiento de la Ley 2480 de 2025." },
        {
          ul: [
            "El acceso a las grabaciones está restringido a personal autorizado.",
            "Las conservamos por el tiempo necesario para estas finalidades y el que fije la reglamentación. Si hay un incidente, reclamo o investigación, se guardan hasta que termine.",
            "Puedes solicitar acceso a las imágenes en las que aparezcas. Protegeremos la identidad de otras personas y podremos entregar solo el fragmento pertinente.",
            "El video que te compartamos durante el servicio es para tu uso personal. No puedes difundir imágenes de otros tutores, sanroqueros o trabajadores sin su autorización.",
          ],
        },
      ],
    },
    {
      id: "fotos-y-redes",
      title: "8. Fotos y redes sociales",
      blocks: [
        { p: "Podemos tomar fotos de tu sanroquero al ingreso, durante el servicio y a la salida para documentar su estado y conservar su historial. Publicarlas en redes, en el sitio o en piezas comerciales exige una autorización aparte." },
        { p: "Puedes retirar esa autorización cuando quieras. Dejaremos de usar el material y lo eliminaremos de los canales que administramos. No podemos controlar las copias que terceros hayan compartido antes, ni recuperar piezas impresas ya distribuidas." },
      ],
    },
    {
      id: "whatsapp-y-asistentes",
      title: "9. WhatsApp y asistentes virtuales",
      blocks: [
        { p: "Usamos WhatsApp, plataformas de mensajería y asistentes automatizados para responder y agendar. Un asistente virtual puede atender parte de la conversación; puedes pedir que te atienda una persona." },
        { p: "Estos servicios funcionan con proveedores externos, que aplican además sus propias condiciones. Te recomendamos no enviar claves, datos de tarjetas ni información innecesaria por chat." },
      ],
    },
    {
      id: "publicidad",
      title: "10. Publicidad",
      blocks: [
        { p: "Solo enviamos publicidad a quien la autoriza, de lunes a viernes de 7:00 a. m. a 7:00 p. m. y los sábados de 8:00 a. m. a 3:00 p. m. No la enviamos los domingos ni los festivos, conforme a la Ley 2300 de 2023." },
        { p: "Puedes dejar de recibirla en cualquier momento si respondes «No más mensajes» o escribes a info@sanroqueros.com. Los avisos sobre tu cita, servicio, pago o reclamo no son publicidad." },
      ],
    },
    {
      id: "con-quien-compartimos",
      title: "11. Con quién compartimos los datos",
      blocks: [
        { p: "No vendemos tus datos. Podemos compartirlos, en la medida necesaria, con:" },
        {
          ul: [
            "**Encargados:** proveedores de agenda, facturación, mensajería, almacenamiento, encuestas, desarrollo web, contabilidad y soporte. Actúan por cuenta nuestra y con obligaciones de seguridad y confidencialidad.",
            "**Entidades de pago**, para procesar y verificar transacciones.",
            "**Profesionales o clínicas veterinarias**, cuando solicites una consulta o haya una emergencia.",
            "**Autoridades, aseguradoras y asesores**, cuando la ley lo exija o se necesite para ejercer o defender un derecho.",
            "**Un eventual comprador o sucesor** de la empresa, que deberá respetar esta política.",
          ],
        },
        { p: "Algunos proveedores pueden almacenar información fuera de Colombia. En esos casos aplicamos las reglas de transmisión y transferencia internacional de la Ley 1581 de 2012 y su reglamentación." },
        { p: "Los terceros que deciden por su cuenta cómo usar los datos que les entregas, como redes sociales, WhatsApp o pasarelas de pago, responden por su propio tratamiento." },
      ],
    },
    {
      id: "tus-derechos",
      title: "12. Tus derechos",
      blocks: [
        { p: "Como titular puedes:" },
        {
          ol: [
            "Conocer, actualizar y rectificar tus datos.",
            "Pedir prueba de la autorización, salvo cuando la ley no la exija.",
            "Saber qué uso les hemos dado.",
            "Revocar la autorización o pedir la supresión de tus datos.",
            "Consultar gratis tus datos al menos una vez al mes y cada vez que esta política cambie de forma sustancial.",
            "Presentar una queja ante la Superintendencia de Industria y Comercio, después de agotar la consulta o el reclamo ante nosotros.",
          ],
        },
        { p: "La supresión y la revocatoria no proceden cuando exista un deber legal o contractual de conservar la información. Por ejemplo, facturas, soportes contables, servicios en curso o reclamos abiertos." },
      ],
    },
    {
      id: "como-ejercerlos",
      title: "13. Cómo ejercerlos",
      blocks: [
        { p: "Escribe a **info@sanroqueros.com** con el asunto «Datos personales». Incluye tu nombre, un medio de contacto, la descripción de tu solicitud y los documentos que quieras aportar. Podemos pedirte que acredites tu identidad o tu representación para evitar entregar datos a quien no corresponde." },
        {
          table: {
            head: ["Trámite", "Plazo de respuesta", "Prórroga"],
            rows: [
              ["Consulta", "10 días hábiles desde su recibo", "Hasta 5 días hábiles más, explicando el motivo"],
              ["Reclamo: corrección, actualización, supresión o revocatoria", "15 días hábiles desde el día siguiente a su recibo", "Hasta 8 días hábiles más, explicando el motivo"],
            ],
          },
        },
        { p: "Si el reclamo está incompleto, te pediremos lo que falta dentro de los 5 días siguientes. Si pasan 2 meses sin respuesta, entenderemos que desististe. Mientras lo resolvemos, el dato llevará la leyenda «reclamo en trámite»." },
        { p: "Pueden presentar solicitudes el titular, sus causahabientes, su representante o apoderado, y quien actúe a favor de otro según la ley." },
      ],
    },
    {
      id: "seguridad",
      title: "14. Seguridad",
      blocks: [
        { p: "Aplicamos medidas técnicas, humanas y administrativas razonables, acordes con el tipo de datos y nuestro tamaño, para evitar su pérdida, alteración o acceso no autorizado. Ningún sistema es infalible. Si ocurre un incidente, lo gestionaremos, informaremos a la autoridad y, cuando corresponda, a los titulares afectados." },
      ],
    },
    {
      id: "tus-responsabilidades",
      title: "15. Tus responsabilidades",
      blocks: [
        {
          ul: [
            "Entregar información veraz, completa y actualizada.",
            "Avisar si cambia tu teléfono, tu correo o la condición del sanroquero.",
            "Contar con autorización cuando compartas datos de otra persona.",
            "Cuidar tus dispositivos, cuentas y claves.",
          ],
        },
        { p: "SanRoque no responde por las consecuencias de información falsa, incompleta o desactualizada que hayas entregado, ni por el uso que hagan de tus datos terceros ajenos a nuestro control. Esto no limita los deberes que la ley nos asigna como responsables del tratamiento." },
      ],
    },
    {
      id: "cookies",
      title: "16. Cookies",
      blocks: [
        { p: "Cuando el sitio use cookies o herramientas de medición que no sean indispensables, te lo informaremos y pediremos tu autorización. Puedes borrarlas o bloquearlas en tu navegador; algunas funciones podrían dejar de operar bien." },
      ],
    },
    {
      id: "conservacion",
      title: "17. Conservación",
      blocks: [
        { p: "Conservamos los datos mientras exista la relación contigo y por el tiempo necesario para cumplir las finalidades, los deberes legales y la atención de posibles reclamos. Después los suprimimos o los volvemos anónimos." },
      ],
    },
    {
      id: "cambios-y-vigencia",
      title: "18. Cambios y vigencia",
      blocks: [
        { p: "Esta política rige desde su publicación y las bases de datos estarán vigentes mientras subsistan sus finalidades. Los cambios sustanciales se comunicarán a más tardar cuando empiecen a aplicarse. Si cambia una finalidad que requiere tu autorización, te la pediremos de nuevo." },
      ],
    },
  ],
}
