/* Datos de referencia: validar canales, políticas, vigencias y enlaces con las fuentes oficiales antes de operar. */
window.BASE_COBA_DATA = {
  version: 1,
  portfolios: [
    { id: "directv-chile", name: "CHILE" },
    { id: "directv-argentina", name: "ARGENTINA" },
    { id: "directv-peru", name: "PERU" }
  ],
  tabs: [
    { id: "novedades", label: "ULTIMAS NOVEDADES", description: "Avisos y cambios operativos recientes." },
    { id: "contacto", label: "CANALES DE CONTACTO", description: "Canales habilitados para orientar y derivar consultas." },
    { id: "pagos", label: "MEDIOS DE PAGO", description: "Información de referencia sobre opciones y consultas de pago." },
    { id: "facturacion", label: "IP / CICLOS DE FACTURACION", description: "Referencias para validar ciclo y datos de facturación." },
    { id: "reclamos", label: "RECLAMOS", description: "Orientación general para el registro y seguimiento de reclamos." },
    { id: "categorias", label: "CATEGORIZACIONES", description: "Criterios y categorías de referencia para clasificar gestiones." },
    { id: "faq", label: "PREGUNTAS FRECUENTES", description: "Respuestas de referencia a consultas frecuentes." },
    { id: "objeciones", label: "OBJECIONES Y REBATES", description: "Pautas de referencia para objeciones y solicitudes de ajuste." },
    { id: "links", label: "LINKS UTILES", description: "Enlaces validados por la supervisión." },
    { id: "descuentos", label: "DESCUENTOS Y CONDICIONES", description: "Condiciones comerciales que requieren validación vigente." },
    { id: "factura-ayuda", label: "MI FACTURA (AYUDA PARA LEER LAS BOLETAS)", description: "Ayuda de referencia para explicar los conceptos de una boleta." }
  ],
  content: {
    "directv-chile": {
      novedades: [
        { title: "Validar información vigente", summary: "Consulta las comunicaciones operativas publicadas por la supervisión antes de informar cambios.", detail: "No se han cargado novedades oficiales en esta versión de ejemplo. La supervisora puede agregar el aviso confirmado y su fecha de vigencia.", validity: "Pendiente de actualización" }
      ],
      contacto: [
        { title: "Canales oficiales", summary: "Usa únicamente los canales de contacto aprobados para CHILE.", detail: "Los teléfonos, horarios y canales digitales deben ser confirmados en la fuente interna vigente antes de compartirlos con el cliente.", validity: "Confirmar con supervisión" }
      ],
      pagos: [
        { title: "Consulta de medios habilitados", summary: "Confirma las opciones disponibles y el estado del pago en los sistemas autorizados.", detail: "No se incluyen datos bancarios ni enlaces de pago de ejemplo. Verifica el método habilitado para la cuenta y entrega instrucciones solo desde una fuente oficial.", validity: "Confirmar con supervisión" }
      ],
      facturacion: [
        { title: "Validación de ciclo", summary: "Revisa los datos de facturación asociados a la cuenta antes de explicar un cobro.", detail: "Los ciclos y fechas de emisión pueden variar. Confirma la información de la cuenta en el sistema interno y evita inferirla a partir de ejemplos.", validity: "Por cuenta" }
      ],
      reclamos: [
        { title: "Registro y seguimiento", summary: "Comprende el motivo, documenta los antecedentes y comunica el mecanismo de seguimiento vigente.", detail: "Los plazos y criterios de resolución deben validarse en el procedimiento interno aplicable. No prometas una fecha de resolución sin confirmación.", validity: "Confirmar procedimiento vigente" }
      ],
      categorias: [
        { title: "Clasificación de gestiones", summary: "Selecciona la categoría que corresponda al motivo expresado por el cliente.", detail: "Utiliza el catálogo oficial vigente. Si no encuentras una categoría adecuada, consulta a supervisión antes de registrar una clasificación aproximada.", validity: "Confirmar catálogo vigente" }
      ],
      faq: [
        { title: "¿Dónde confirmo información de la cuenta?", summary: "Consulta el sistema interno autorizado y valida los datos antes de responder.", detail: "Esta respuesta es una guía general de referencia; no reemplaza los procedimientos ni las políticas vigentes de CHILE.", validity: "Referencia general" }
      ],
      objeciones: [
        { title: "Validar solicitud antes de ofrecer ajustes", summary: "Escucha el motivo de la objeción y revisa las condiciones de la cuenta.", detail: "No ofrezcas rebates, compensaciones ni excepciones sin confirmar elegibilidad y autorización en el procedimiento vigente.", validity: "Sujeto a elegibilidad y autorización" }
      ],
      links: [
        { title: "Enlaces oficiales", summary: "Agrega aquí los accesos internos verificados para la cartera.", detail: "No hay enlaces oficiales cargados en esta versión de ejemplo.", validity: "Pendiente de actualización" }
      ],
      descuentos: [
        { title: "Validar elegibilidad", summary: "Confirma vigencia, condiciones y elegibilidad antes de comunicar un descuento.", detail: "No se han cargado ofertas ni porcentajes de ejemplo para evitar informar condiciones no confirmadas.", validity: "Confirmar oferta vigente" }
      ],
      "factura-ayuda": [
        { title: "Lectura de la boleta", summary: "Revisa el período facturado y cada concepto en el detalle de la cuenta.", detail: "Explica los conceptos que aparezcan en la boleta del cliente. Si un cargo no coincide con la información disponible, deriva la consulta según el procedimiento vigente.", validity: "Por período facturado" }
      ]
    },
    "directv-argentina": {
      novedades: [
        { title: "Validar información vigente", summary: "Consulta las comunicaciones operativas publicadas por la supervisión antes de informar cambios.", detail: "No se han cargado novedades oficiales para ARGENTINA en esta versión de ejemplo. La supervisora puede agregar el aviso confirmado y su fecha de vigencia.", validity: "Pendiente de actualización" }
      ],
      contacto: [
        { title: "Canales oficiales", summary: "Usa únicamente los canales de contacto aprobados para ARGENTINA.", detail: "Los teléfonos, horarios y canales digitales deben ser confirmados en la fuente interna vigente antes de compartirlos con el cliente.", validity: "Confirmar con supervisión" }
      ],
      pagos: [
        { title: "Consulta de medios habilitados", summary: "Confirma las opciones disponibles y el estado del pago en los sistemas autorizados para ARGENTINA.", detail: "No se incluyen datos bancarios ni enlaces de pago de ejemplo. Verifica el método habilitado para la cuenta y entrega instrucciones solo desde una fuente oficial.", validity: "Confirmar con supervisión" }
      ],
      facturacion: [
        { title: "Validación de ciclo", summary: "Revisa los datos de facturación asociados a la cuenta antes de explicar un cobro.", detail: "Los ciclos y fechas de emisión pueden variar. Confirma la información de la cuenta en el sistema interno y evita inferirla a partir de ejemplos.", validity: "Por cuenta" }
      ],
      reclamos: [
        { title: "Registro y seguimiento", summary: "Comprende el motivo, documenta los antecedentes y comunica el mecanismo de seguimiento vigente para ARGENTINA.", detail: "Los plazos y criterios de resolución deben validarse en el procedimiento interno aplicable. No prometas una fecha de resolución sin confirmación.", validity: "Confirmar procedimiento vigente" }
      ],
      categorias: [
        { title: "Clasificación de gestiones", summary: "Selecciona la categoría que corresponda al motivo expresado por el cliente.", detail: "Utiliza el catálogo oficial vigente para ARGENTINA. Si no encuentras una categoría adecuada, consulta a supervisión antes de registrar una clasificación aproximada.", validity: "Confirmar catálogo vigente" }
      ],
      faq: [
        { title: "¿Dónde confirmo información de la cuenta?", summary: "Consulta el sistema interno autorizado y valida los datos antes de responder.", detail: "Esta respuesta es una guía general de referencia; no reemplaza los procedimientos ni las políticas vigentes para ARGENTINA.", validity: "Referencia general" }
      ],
      objeciones: [
        { title: "Validar solicitud antes de ofrecer ajustes", summary: "Escucha el motivo de la objeción y revisa las condiciones de la cuenta.", detail: "No ofrezcas rebates, compensaciones ni excepciones sin confirmar elegibilidad y autorización en el procedimiento vigente para ARGENTINA.", validity: "Sujeto a elegibilidad y autorización" }
      ],
      links: [
        { title: "Enlaces oficiales", summary: "Agrega aquí los accesos internos verificados para ARGENTINA.", detail: "No hay enlaces oficiales cargados en esta versión de ejemplo.", validity: "Pendiente de actualización" }
      ],
      descuentos: [
        { title: "Validar elegibilidad", summary: "Confirma vigencia, condiciones y elegibilidad antes de comunicar un descuento.", detail: "No se han cargado ofertas ni porcentajes de ejemplo para evitar informar condiciones no confirmadas para ARGENTINA.", validity: "Confirmar oferta vigente" }
      ],
      "factura-ayuda": [
        { title: "Lectura del comprobante", summary: "Revisa el período facturado y cada concepto en el detalle de la cuenta.", detail: "Explica los conceptos que aparezcan en el comprobante del cliente. Si un cargo no coincide con la información disponible, deriva la consulta según el procedimiento vigente.", validity: "Por período facturado" }
      ]
    },
    "directv-peru": {
      novedades: [
        { title: "Validar información vigente", summary: "Consulta las comunicaciones operativas publicadas por la supervisión antes de informar cambios.", detail: "No se han cargado novedades oficiales en esta versión de ejemplo. La supervisora puede agregar el aviso confirmado y su fecha de vigencia.", validity: "Pendiente de actualización" }
      ],
      contacto: [
        { title: "Canales oficiales", summary: "Usa únicamente los canales de contacto aprobados para PERU.", detail: "Los teléfonos, horarios y canales digitales deben ser confirmados en la fuente interna vigente antes de compartirlos con el cliente.", validity: "Confirmar con supervisión" }
      ],
      pagos: [
        { title: "Consulta de medios habilitados", summary: "Confirma las opciones disponibles y el estado del pago en los sistemas autorizados.", detail: "No se incluyen datos bancarios ni enlaces de pago de ejemplo. Verifica el método habilitado para la cuenta y entrega instrucciones solo desde una fuente oficial.", validity: "Confirmar con supervisión" }
      ],
      facturacion: [
        { title: "Validación de ciclo", summary: "Revisa los datos de facturación asociados a la cuenta antes de explicar un cobro.", detail: "Los ciclos y fechas de emisión pueden variar. Confirma la información de la cuenta en el sistema interno y evita inferirla a partir de ejemplos.", validity: "Por cuenta" }
      ],
      reclamos: [
        { title: "Registro y seguimiento", summary: "Comprende el motivo, documenta los antecedentes y comunica el mecanismo de seguimiento vigente.", detail: "Los plazos y criterios de resolución deben validarse en el procedimiento interno aplicable. No prometas una fecha de resolución sin confirmación.", validity: "Confirmar procedimiento vigente" }
      ],
      categorias: [
        { title: "Clasificación de gestiones", summary: "Selecciona la categoría que corresponda al motivo expresado por el cliente.", detail: "Utiliza el catálogo oficial vigente. Si no encuentras una categoría adecuada, consulta a supervisión antes de registrar una clasificación aproximada.", validity: "Confirmar catálogo vigente" }
      ],
      faq: [
        { title: "¿Dónde confirmo información de la cuenta?", summary: "Consulta el sistema interno autorizado y valida los datos antes de responder.", detail: "Esta respuesta es una guía general de referencia; no reemplaza los procedimientos ni las políticas vigentes de PERU.", validity: "Referencia general" }
      ],
      objeciones: [
        { title: "Validar solicitud antes de ofrecer ajustes", summary: "Escucha el motivo de la objeción y revisa las condiciones de la cuenta.", detail: "No ofrezcas rebates, compensaciones ni excepciones sin confirmar elegibilidad y autorización en el procedimiento vigente.", validity: "Sujeto a elegibilidad y autorización" }
      ],
      links: [
        { title: "Enlaces oficiales", summary: "Agrega aquí los accesos internos verificados para la cartera.", detail: "No hay enlaces oficiales cargados en esta versión de ejemplo.", validity: "Pendiente de actualización" }
      ],
      descuentos: [
        { title: "Validar elegibilidad", summary: "Confirma vigencia, condiciones y elegibilidad antes de comunicar un descuento.", detail: "No se han cargado ofertas ni porcentajes de ejemplo para evitar informar condiciones no confirmadas.", validity: "Confirmar oferta vigente" }
      ],
      "factura-ayuda": [
        { title: "Lectura del recibo", summary: "Revisa el período facturado y cada concepto en el detalle de la cuenta.", detail: "Explica los conceptos que aparezcan en el recibo del cliente. Si un cargo no coincide con la información disponible, deriva la consulta según el procedimiento vigente.", validity: "Por período facturado" }
      ]
    }
  }
};
