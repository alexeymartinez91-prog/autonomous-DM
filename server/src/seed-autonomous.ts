// Datos reales de arranque DARK MUSCLE AUTONOMOUS (14 dic 2026).
// Cifras entregadas por el sistema; nada inventado.

export const AGENTS_SEED = [
  { key: "ceo", name: "CEO Orchestrator", role: "Coordina los 8 agentes, prioridades, memoria compartida y errores.", cadence: "Diario 06:45 · revisión semanal dom", status: "Activo", lastRunLabel: "", lastSummary: "Sistema en marcha: contenido programado, captación comercial y protección de marca operando con aprobación de Alexey en cada acción de Instagram." },
  { key: "content", name: "Content AI", role: "Carruseles, publicaciones educativas e infografías con fuentes verificadas.", cadence: "Producción diaria 07:44", status: "Activo", lastRunLabel: "", lastSummary: "Carrusel 001 aprobado y programado; producción diaria de borradores en curso." },
  { key: "reels", name: "Reels AI", role: "Reels faceless: guion, narración, subtítulos e identidad visual.", cadence: "Dom · mar · jue 16:00", status: "Activo", lastRunLabel: "", lastSummary: "Cadencia objetivo: 3 Reels/semana (lun · mié · vie 13:00)." },
  { key: "growth", name: "Growth AI", role: "Tendencias, horarios, ganchos y experimentos de crecimiento.", cadence: "Mié · vie", status: "Activo", lastRunLabel: "", lastSummary: "5 experimentos definidos; primeras lecturas desde el 18–21 dic." },
  { key: "community", name: "Community AI", role: "Comentarios, DMs, preguntas frecuentes y bienvenidas permitidas.", cadence: "Revisión cada 3 h", status: "Activo", lastRunLabel: "", lastSummary: "Base FAQ creada; sin mensajes masivos ni spam." },
  { key: "sponsorship", name: "Sponsorship AI", role: "Captación de gifting y colaboraciones; prioridad: productos gratuitos.", cadence: "Mar · jue", status: "Activo", lastRunLabel: "", lastSummary: "30 registros en el CRM, 2 colaboraciones activas, 0 productos gratuitos recibidos aún. Envíos en pausa por orden de Alexey («De momento no envíes nada»): la oleada 1 y los seguimientos quedan preparados sin enviar." },
  { key: "analytics", name: "Analytics AI", role: "Métricas reales de Instagram y aprendizaje semanal.", cadence: "Lunes", status: "Activo", lastRunLabel: "", lastSummary: "Línea base 14 dic 2026 registrada; primera lectura tras publicar el carrusel 001." },
  { key: "brand-protection", name: "Brand Protection AI", role: "Suplantaciones, estafas, spam y uso no autorizado de la marca.", cadence: "Diario 21:30", status: "Activo", lastRunLabel: "14 dic 2026", lastSummary: "Último escaneo sin incidentes: 0 suplantaciones, 0 estafas, 42 comentarios revisados sin spam confirmado." },
  { key: "opportunity", name: "Opportunity AI", role: "Eventos, programas de embajadores y campañas de creadores en España/Europa.", cadence: "Lun · jue", status: "Activo", lastRunLabel: "", lastSummary: "Candidatura DEKA Ambassador 2027 detectada con plazo 14 dic 2026." },
];

export const DECISIONS_SEED = [
  { kind: "decision", title: "Oleada 1 de gifting en pausa — reactivar solo cuando Alexey lo decida", body: "Alexey pausó todos los envíos comerciales el 14 dic 2026 («De momento no envíes nada»). Las propuestas de la oleada 1 y los seguimientos (Gorilla Wear y CrownX incluidos) están preparados y guardados; ninguno se ha enviado y ningún agente contacta marcas hasta que Alexey reactive los envíos. La investigación, el registro y los informes continúan.", severity: "baja", createdLabel: "15 dic 2026" },
  { kind: "decision", title: "Candidatura DEKA Ambassador 2027 — plazo 14 dic 2026", body: "Oportunidad detectada por Opportunity AI con fecha límite hoy. Decide si presentamos la candidatura.", severity: "alta", createdLabel: "14 dic 2026" },
  { kind: "decision", title: "Activar Meta Creator Marketplace en la app", body: "Solo puedes activarlo tú desde la app de Instagram; abre la puerta a campañas de marcas dentro de Meta.", severity: "media", createdLabel: "14 dic 2026" },
  { kind: "decision", title: "Conectar Gmail", body: "Sin Gmail conectado, el email comercial espera: de momento formularios oficiales y DMs. Conectarlo desbloquea la captación por correo.", severity: "media", createdLabel: "14 dic 2026" },
];

export const ALERTS_SEED = [
  { kind: "alerta", title: "Gmail no conectado", body: "La captación comercial por email está en espera hasta conectar Gmail. Se trabaja con formularios oficiales y DMs.", severity: "media", createdLabel: "14 dic 2026" },
  { kind: "alerta", title: "Sin webhooks de Meta en este entorno", body: "Sustituto activo: revisión cada 3 h + alertas locales. Los webhooks requieren una app con endpoint público.", severity: "baja", createdLabel: "14 dic 2026" },
];

export const EXPERIMENTS_SEED = [
  { key: "exp-formato-carrusel", title: "Carrusel educativo diario", hypothesis: "Un carrusel educativo diario genera guardados de forma sostenida.", metric: "Guardados por publicación", status: "pendiente", startLabel: "Primera lectura: 21 dic 2026" },
  { key: "exp-gancho-pregunta", title: "Pregunta en la descripción", hypothesis: "Cerrar la descripción con una pregunta concreta multiplica los comentarios.", metric: "Comentarios por publicación", status: "pendiente", startLabel: "Pendiente de primera lectura" },
  { key: "exp-horario-reel", title: "Horario de Reel: 13:00 vs 19:30/20:00", hypothesis: "El Reel de tarde-noche rinde distinto al de mediodía; se comparan ambas franjas.", metric: "Alcance y envíos por Reel", status: "pendiente", startLabel: "Pendiente de primera lectura" },
  { key: "exp-envios-reel", title: "CTA de envío concreto en Reels", hypothesis: "Un CTA de envío concreto eleva los envíos por alcance.", metric: "Envíos / alcance", status: "en curso", startLabel: "Desde el 18 dic 2026" },
  { key: "exp-hashtags", title: "Palabras clave + máx. 5 hashtags", hypothesis: "Palabras clave en el texto y máximo 5 hashtags rinden mejor que 15–20 genéricos.", metric: "Alcance y guardados", status: "en curso", startLabel: "Desde el carrusel 004" },
];

export const FAQS_SEED = [
  { question: "¿Cómo contacto para una colaboración?", answer: "Por mensaje directo (DM) en Instagram: @alexeymbonafau. Las propuestas comerciales se revisan ahí.", category: "Colaboraciones" },
  { question: "¿Ofreces asesorías de entrenamiento?", answer: "Todavía no ofrece asesorías. Mientras tanto, en la bio está el PACK DARK MUSCLE GRATIS con herramientas para organizar tu entrenamiento.", category: "Servicios" },
  { question: "¿Cuánta proteína necesito al día?", answer: "Para la mayoría, 1,4–2,0 g por kilo de peso corporal al día es suficiente para ganar músculo (ISSN); en déficit puede convenir la parte alta del rango.", category: "Nutrición" },
  { question: "¿La creatina es segura? ¿Cuánta tomo?", answer: "3–5 g al día. Es el suplemento más estudiado y la ISSN la considera segura en personas sanas a esas dosis.", category: "Suplementación" },
  { question: "¿Tengo que entrenar al fallo?", answer: "No hace falta llegar al fallo en cada serie: entrena cerca, dejando 1–3 repeticiones en reserva (RIR 1–3), y progresa semana a semana.", category: "Entrenamiento" },
];

export const INCIDENTS_SEED = [
  { kind: "vigilancia", handle: "@darkmuscle8", detail: "Tienda de suplementos en Israel con nombre similar. En vigilancia; sin suplantación confirmada.", status: "vigilancia", dateLabel: "14 dic 2026" },
  { kind: "vigilancia", handle: "@velora.sportswear.p59", detail: "Engagement genérico detectado. En vigilancia por posible spam.", status: "vigilancia", dateLabel: "14 dic 2026" },
];

export const COMMERCIAL_SEED = {
  crmRecords: 30,
  activeCollabs: 2,
  activeNames: "Zumub · MasMusculo",
  freeProducts: 0,
  nextFollowups: "En pausa — sin envíos",
  note: "Envíos en pausa por orden de Alexey («De momento no envíes nada», 14 dic 2026): los seguimientos previstos para el 15–17 dic (Gorilla Wear y CrownX incluidos) no se enviarán y ninguno se ha enviado; quedan preparados hasta que Alexey reactive los envíos. CRM en el panel de colaboraciones (dark-muscle-panel-colaboraciones). Prioridad: gifting gratuito; se rechaza cualquier oferta que exija pagar, compra obligatoria o envío a cargo de Alexey.",
  updatedLabel: "15 dic 2026",
};

export const INSIGHTS_SEED = {
  followers: 1829,
  views30d: 14664,
  viewers: 2110,
  interactions: 254,
  profileVisits: 1032,
  netFollowers: 2,
  audienceSpain: "82,9 %",
  audienceAge: "25–34 años · 41,4 %",
  activeHours: "18:00–24:00",
  recordedAt: "14 dic 2026",
};
