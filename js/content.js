// Content layer — examen final. Única fuente: Footage_Brief_Final_USD100k.docx y
// Footage_Escenarios_USD100k.xlsx. Las cifras financieras dinámicas salen de js/model.js.

export const META = {
  game: "FOOTAGE",
  tagline: "Lo que la cámara no muestra",
  pitch: "Briefing de marketing · Examen final",
  course: "UADE · Marketing para videojuegos",
  date: "9 de diciembre de 2026 · Docente: Lic. Romina Luna",
  project: "Footage, de NQS. Proyecto de tesis",
};

// Etiqueta corta y quién defiende cada diapositiva.
export const CHAPTERS = [
  { n: "01", label: "Oportunidad", speaker: "Federico Degraf" },
  { n: "02", label: "Monetización y ROI", speaker: "Federico Degraf" },
  { n: "03", label: "LTV y escenarios", speaker: "Cosme Argerich" },
  { n: "04", label: "Gamificación", speaker: "Cosme Argerich" },
  { n: "05", label: "Funnel 5A", speaker: "Simón Morales Lozano" },
  { n: "06", label: "SEO y plaza", speaker: "Simón Morales Lozano" },
  { n: "07", label: "Storytelling", speaker: "Martin Leandro Rota" },
  { n: "08", label: "Comunidad y cierre", speaker: "Martin Leandro Rota" },
];

export const TEAM = [
  { name: "Federico Degraf", role: "Marketing Manager" },
  { name: "Cosme Argerich", role: "Analista de Datos" },
  { name: "Martin Leandro Rota", role: "Social Media Manager" },
  { name: "Simón Morales Lozano", role: "Growth (Performance y Web)" },
];

// ---------- 01 · Oportunidad ----------
export const OPPORTUNITY = {
  title: "Oportunidad comercial",
  hook: "EEUU no se elige por tamaño sino por ingreso por copia.",
  problem: {
    label: "Problema · causa · efecto",
    cols: [
      { big: "0", cap: "leads", note: "Sin página de Steam, sin fechas de demo ni de lanzamiento y sin wishlists." },
      { big: "+3.000", cap: "juegos con etiqueta de terror llegaron a Steam en 2025", note: "SteamDB." },
      { big: "47,4%", cap: "de los lanzamientos de Steam de 2025 vendió menos de 100 copias", note: "El 40% no llegó a recuperar los 100 USD de alta." },
    ],
    effect: "Un juego sin marca, sin reseñas y sin presupuesto queda invisible.",
  },
  // Demanda total del mercado (sección 7F). value en millones de personas.
  market: {
    label: "Demanda total del mercado · Estados Unidos",
    stages: [
      { value: 212.3, text: "212,3 M", label: "Jugadores en EEUU", source: "ESA 2026", pct: null },
      { value: 110.4, text: "110,4 M", label: "Juegan en PC", source: "ESA 2026", pct: "52%" },
      { value: 14.4, text: "14,4 M", label: "Juegan terror", source: "Attest 2026", pct: "13%" },
      { value: 1.44, text: "1,44 M", label: "Terror psicológico o indie", source: "Supuesto", pct: "10%" },
      { value: 0.617, text: "≈ 617.000", label: "Compraron un juego en el último año", source: "ESA 2026", pct: "43%" },
    ],
    demand: { text: "≈ USD 6,2 M", calc: "Q = n × q × p = 617.000 × 1 × 9,99 USD", label: "Demanda total del mercado" },
    share: [
      { k: "Punto de equilibrio", v: "13.906 copias", pct: "2,3%" },
      { k: "Escenario base", v: "20.250 copias", pct: "3,3%" },
    ],
  },
  positioning: {
    label: "Posicionamiento",
    statement: "El terror psicológico found footage con cámaras fijas que se puede probar gratis",
    facts: [
      { k: "Mercado", v: "Estados Unidos, en inglés" },
      { k: "Precio", v: "9,99 USD, pago único" },
      { k: "Conveniencia", v: "Demo gratuita en Steam" },
      { k: "Lanzamiento", v: "Octubre de 2027, Halloween" },
    ],
  },
};

// ---------- 02 · Monetización ----------
export const MONETIZATION = {
  title: "Precio, presupuesto y retorno",
  hook: "El precio se define por lo que cuesta cada wishlist.",
  // Posicionamiento de precio frente al benchmark (USD).
  prices: [
    { name: "The Complex · Fears to Fathom", price: 4.99, text: "USD 4,99", top: 380 },
    { name: "Iron Lung", price: 7.99, text: "USD 7,99", top: 450 },
    { name: "FOOTAGE", price: 9.99, text: "USD 9,99", top: 540, footage: true },
    { name: "MADiSON", price: 34.99, text: "USD 34,99", top: 450 },
    { name: "Silent Hill 2 Remake", price: 69.99, text: "USD 69,99", top: 380, right: true },
  ],
  model: [
    { k: "Pago único", v: "9,99 USD" },
    { k: "DLC opcional", v: "2,99 USD, banda sonora y artbook" },
    { k: "Sin microtransacciones", v: "Ni compras dentro del juego ni publicidad" },
  ],
  // Tabla de precios de la sección 4B.
  wishlistValue: {
    label: "Valor de una wishlist frente al límite de CPW",
    note: "Una wishlist vale 0,45 copias (15% de conversión la primera semana × 3) por el ingreso neto.",
    rows: [
      { price: "1,99 USD", tag: "Low-ticket", net: "1,39", value: 0.63, text: "0,63 USD", margin: "−69%", copies: "71.800 copias" },
      { price: "4,99 USD", tag: "Igual a The Complex", net: "3,49", value: 1.57, text: "1,57 USD", margin: "−21%", copies: "28.600 copias" },
      { price: "7,99 USD", tag: "Propuesta original", net: "5,59", value: 2.52, text: "2,52 USD", margin: "+26%", copies: "17.900 copias" },
      { price: "9,99 USD", tag: "Elegido", net: "6,99", value: 3.15, text: "3,15 USD", margin: "+57%", copies: "14.300 copias (13.900 con DLC)", chosen: true },
    ],
  },
  // Presupuesto por etapas (Kotler). Montos de la hoja Presupuesto.
  budget: {
    label: "Presupuesto por etapas (Kotler) · USD 100.000",
    stages: [
      {
        key: "intro", name: "Introducción", period: "Dic. 2026 a jun. 2027 (con fijos)", value: 67000, text: "67.000", pct: "67%",
        items: [
          ["Pauta paga para wishlists (Meta, TikTok, Reddit, YouTube)", "35.000"],
          ["Creadores de terror que juegan la demo en Next Fest", "8.000"],
          ["Tráiler profesional, cápsulas de Steam y press kit", "7.900"],
          ["Community manager part-time (16 meses), Steam Direct y medición", "6.100"],
          ["Agencia de prensa de EE. UU. especializada en indies", "5.000"],
          ["Landing page footagegame.com (diseño, dominio, hosting y SEO)", "3.000"],
          ["Producción del DLC (banda sonora y artbook)", "2.000"],
        ],
      },
      { key: "launch", name: "Lanzamiento", period: "Oct. 2027", value: 23000, text: "23.000", pct: "23%", items: [["Pauta de lanzamiento y retargeting", "13.000"], ["Colaboraciones pagas con creadores", "10.000"]] },
      { key: "growth", name: "Crecimiento", period: "Nov. 2027 a mar. 2028", value: 6000, text: "6.000", pct: "6%", items: [["Pauta durante las rebajas de invierno", "5.000"], ["Premios del concurso de teorías", "1.000"]] },
      { key: "mature", name: "Madurez", period: "Desde abr. 2028", value: 4000, text: "4.000", pct: "4%", items: [["Reserva para rebajas, bundles con otros indies de terror y contingencias", "4.000"]] },
    ],
    gate: { title: "Punto de control · Next Fest, 21 de junio de 2027", rule: "≥ 20.000 wishlists y CPW promedio ≤ 2 USD", gated: "29.000 USD sujetos al punto de control" },
    byType: [["B2C", "54.000"], ["B2B", "35.900"], ["Fijo", "6.100"], ["Reserva", "4.000"]],
  },
};

// ---------- 03 · LTV y escenarios ----------
export const FINANCE = {
  title: "LTV, escenarios y punto de equilibrio",
  hook: "Con pauta, el proyecto es viable solo si el CPW no supera los 2 USD y se cumple el punto de control del Next Fest.",
  ltv: [
    { k: "Precio", v: "9,99 USD" },
    { k: "Neto por copia (Steam retiene 30%)", v: "6,99 USD", op: "× 70% =" },
    { k: "10% suma el DLC (2,09 neto)", v: "0,21 USD", op: "+" },
    { k: "LTV · CAC máximo admisible", v: "7,20 USD", op: "=" },
  ],
  disclaimer: "Proyecciones del modelo (Excel de escenarios), no resultados reales.",
};

// ---------- 04 · Gamificación ----------
export const GAMIFICATION = {
  title: "Bartle y Octalysis",
  hook: "En el juego predomina el White Hat: da control y genera descubrimiento, sin presión por perder progreso.",
  bartle: [
    { key: "explorer", name: "Explorador", tag: "Perfil principal", game: "Recorrer el hotel y revelar lo oculto con la cámara.", mkt: "Clips de la mecánica (TOFU) y demo de Next Fest (MOFU)." },
    { key: "socializer", name: "Socializador", tag: "Perfil secundario", game: "El final abierto se discute en comunidad.", mkt: "“Cintas recuperadas” en Discord y concurso de teorías (retención y reseñas)." },
  ],
  bartleOut: "No aplican Achievers ni Killers: no hay puntaje, competencia ni combate.",
  hats: { white: "White Hat para construir comunidad (TOFU y MOFU)", black: "Black Hat moderado para convertir (BOFU)" },
  // Ocho core drives (sección 4.2C) + su acción en el Planner.
  drives: [
    { n: 1, name: "Significado épico", hat: "white", hatText: "White Hat (uso bajo)", low: true, game: "Bajo: no hay misión heroica.", campaign: "Rol de “investigador fundador” para los primeros miembros de Discord.", plan: "Discord: “cintas recuperadas”, una pista por semana · Ask / MOFU", kpi: "3.000 miembros" },
    { n: 2, name: "Desarrollo y logro", hat: "white", hatText: "White Hat", game: "Completar la historia y reunir los CDs.", campaign: "Crédito en el juego para quien resuelve una “cinta”; logros de Steam.", plan: "Discord (Ask / MOFU) y lanzamiento (Act / BOFU)", kpi: "3.000 miembros · 6.750 copias en la primera semana" },
    { n: 3, name: "Creatividad", hat: "white", hatText: "White Hat", game: "Interpretar el final abierto.", campaign: "Concurso de teorías en Discord y en TikTok.", plan: "Concurso de teorías y pedido de reseña · Advocate / retención", kpi: "400 reseñas · 20.250 copias en el año" },
    { n: 4, name: "Propiedad", hat: "neutral", hatText: "Neutro", game: "Colección de notas y CDs.", campaign: "La wishlist como reserva; DLC de banda sonora y artbook.", plan: "Crecimiento (Advocate) y descuentos del 50% en madurez (Act / BOFU)", kpi: "400 reseñas · ventas incrementales" },
    { n: 5, name: "Influencia social", hat: "neutral", hatText: "Neutro", game: "Debate de la trama.", campaign: "Creadores, reseñas y teorías compartidas.", plan: "Discord: “cintas recuperadas” · Ask / MOFU", kpi: "3.000 miembros" },
    { n: 6, name: "Escasez e impaciencia", hat: "black", hatText: "Black Hat", game: "No se usa.", campaign: "Demo disponible solo durante Next Fest; descuento de lanzamiento por una semana.", plan: "Next Fest (Ask a Act) y lanzamiento (Act / BOFU)", kpi: "20.000 jugadores de la demo · 6.750 copias en la primera semana" },
    { n: 7, name: "Impredecibilidad", hat: "black", hatText: "Black Hat", game: "Lo que revela la cámara y el final abierto.", campaign: "Clips que muestran el efecto sin explicarlo, con enlace a Steam.", plan: "Pauta de prueba y escalado · Aware / TOFU a Act", kpi: "CPW por canal · 35.000 wishlists pagas" },
    { n: 8, name: "Pérdida y evitación", hat: "black", hatText: "Black Hat (uso mínimo)", low: true, game: "No se usa: no hay pérdida de progreso.", campaign: "Solo el aviso de fin del descuento.", plan: "Sin acción propia en el planner: se evita para no contradecir el tono White Hat.", kpi: "—" },
  ],
};

// ---------- 05 · Funnel 5A ----------
export const FUNNEL = {
  title: "Funnel 5A y adquisición",
  hook: "Cada etapa tiene un objetivo, un canal y una métrica; el lead es la wishlist.",
  stages: [
    { a: "Aware · Appeal", f: "TOFU", big: "10 M", unit: "impresiones", goal: "Alcance en el segmento", actions: "Pauta en Meta, TikTok, Reddit y YouTube; clips orgánicos; creadores.", kpi: "Impresiones y CTR", meta: "10 millones de impresiones · CTR ≥ 3%" },
    { a: "Ask", f: "MOFU", big: "300.000", unit: "visitas a Steam", goal: "Visitas calificadas y prueba", actions: "Página de Steam, tráiler, demo y “cintas recuperadas” en Discord.", kpi: "Visitas por UTM, jugadores de la demo, miembros de Discord", meta: "300.000 visitas · 20.000 jugadores de demo · 3.000 miembros" },
    { a: "Act · lead", f: "BOFU", big: "45.000", unit: "wishlists", goal: "Captar el lead", actions: "Llamado a la wishlist en cada pieza; demo solo durante Next Fest.", kpi: "Wishlists y CPW", meta: "45.000 wishlists · CPW ≤ 1 USD" },
    { a: "Act · venta", f: "BOFU", big: "20.250", unit: "copias en el año", goal: "Convertir el lead", actions: "Correo de Steam al lanzar; descuento de lanzamiento; creadores; retargeting.", kpi: "Copias, conversión y CAC", meta: "20.250 copias · CAC ≤ 7,20 USD" },
    { a: "Advocate", f: "Retención", big: "400", unit: "reseñas", goal: "Reseñas y recomendación", actions: "Concurso de teorías; pedido de reseña al terminar; DLC.", kpi: "Reseñas, % positivo, ventas del DLC", meta: "400 reseñas · ≥ 80% positivas" },
  ],
  // Tasas que unen cada etapa con la siguiente (supuestos del brief).
  rates: ["CTR ≥ 3%", "15% visita → wishlist", "× 0,45 (15% × 3)"],
  acquisition: {
    label: "Pauta por etapas · se escala lo que funciona",
    steps: [
      { when: "Feb. a may. 2027", what: "Pauta de prueba", v: "5.000 USD", how: "Meta, TikTok, Reddit y YouTube, por canal y audiencia" },
      { when: "Mar. a jun. 2027", what: "Escalado de pauta", v: "30.000 USD", how: "Solo en los canales con CPW ≤ 1 USD" },
    ],
    zones: [
      { to: 1, label: "≤ 1 USD", text: "Meta: se escala" },
      { to: 2, label: "1 a 2 USD", text: "Referencia realista en EEUU" },
      { to: 3, label: "> 2 USD", text: "Se corta la pauta del canal" },
    ],
  },
};

// ---------- 06 · SEO y plaza ----------
export const SEO = {
  title: "Arquitectura SEO y plaza",
  hook: "La página de Steam sigue siendo el punto de conversión.",
  nodes: {
    google: {
      name: "Google", sub: "Búsqueda long tail", lead: "Long tails donde un dominio nuevo puede competir (volumen mensual en EEUU · dificultad).", detail: "Dominio nuevo con 3.000 USD de web: no se apunta a palabras de dificultad alta (horror game, KD 33; Silent Hill 2, KD 49), sino a long tails donde se puede competir.",
      table: [
        ["found footage psychological horror pc", "Sin dato", "SD 12"],
        ["fixed camera horror game", "10", "SD 5"],
        ["liminal horror game", "70", "SD 22"],
        ["ps2 style horror game", "50", "SD 5"],
      ],
      tableNote: "Ubersuggest (volumen y SD). El resto de las keywords está en el respaldo (tecla R).",
    },
    landing: {
      name: "footagegame.com", sub: "Landing page · press kit", detail: "Capta búsquedas en Google y concentra el press kit para prensa.",
      list: ["Título y meta descripción con las long tails del nicho", "Call to action visible: Wishlist on Steam", "Tráiler de YouTube insertado, que también aparece en Google", "Press kit para la prensa"],
    },
    steam: {
      name: "Steam", sub: "Wishlist · demo · compra", detail: "Punto de conversión: 100% de la venta.",
      list: ["Descripción corta con género y gancho en la primera frase", "Etiquetas: Psychological horror, Horror, Indie, Singleplayer", "Página en inglés, idioma del juego y del mercado", "Enlaces con UTM desde pauta, redes, Discord y prensa"],
    },
    ads: { name: "Pauta", sub: "Meta · TikTok · Reddit · YouTube", detail: "53.000 USD en total con UTM a Steam: 35.000 en introducción, 13.000 en lanzamiento y 5.000 en rebajas de invierno." },
    social: { name: "Redes", sub: "TikTok · Instagram · YouTube", detail: "TikTok genera alcance; Instagram y YouTube distribuyen los clips." },
    creators: { name: "Creadores", sub: "Habla inglesa · EEUU", detail: "18.000 USD en colaboraciones. Grandes para alcance (Mazepti, WillowLeefGaming, BigGaming64) y más chicos con la demo, pagados según el CPW (Yervy y creadores a seleccionar)." },
    press: { name: "Prensa", sub: "Agencia de EE. UU.", detail: "Agencia especializada en indies (5.000 USD). Necesita material verificable: tráiler, capturas, demo y press kit." },
    discord: { name: "Discord", sub: "Comunidad", detail: "Retiene a los usuarios entre Next Fest y el lanzamiento: 3.000 miembros antes de salir." },
  },
  plaza: [
    { when: "Feb. 2027", what: "Página de Steam activa" },
    { when: "25 abr. 2027", what: "Cierre de inscripción a Next Fest" },
    { when: "14 a 21 jun. 2027", what: "Demo en Steam Next Fest", gate: true },
    { when: "Oct. 2027", what: "Lanzamiento · Halloween" },
    { when: "Nov. 2027 a mar. 2028", what: "Rebajas de otoño e invierno" },
  ],
  plazaNote: "Steam (PC) concentra la venta y la demo. EEUU es el primer mercado de Steam: ≈ 21% de las ventas (GameDiscoverCo).",
};

// ---------- 07 · Storytelling ----------
export const PERSONA = {
  title: "El jugador ideal",
  hook: "Juegos de terror para PC de menos de 10 USD que se puedan probar antes de comprar.",
  name: "Ryan",
  meta: "31 años · Austin, Texas",
  tagline: "Comprador de indies de terror en rebajas",
  facts: ["Trabaja en soporte técnico y juega en PC entre 8 y 10 horas por semana.", "Compra uno o dos indies por mes en Steam, casi siempre con descuento; rara vez paga más de 10 USD."],
  barriers: { label: "Barreras de compra", items: ["Juegos sin reseñas", "No poder probar antes de pagar"], answer: "La demo y un precio menor a 10 USD atacan las dos." },
  journey: [
    { a: "Aware", text: "Ve gameplays de youtubers de terror, clips de TikTok e hilos de Reddit" },
    { a: "Ask", text: "Cuando algo le interesa, lo busca en Google" },
    { a: "Ask", text: "En Next Fest descarga la demo" },
    { a: "Act", text: "Agrega a la wishlist los que le gustaron" },
    { a: "Act", text: "Espera el correo de Steam del lanzamiento o la rebaja" },
  ],
  promise: {
    label: "Promesa de marca",
    text: "Terror psicológico para PC por menos de 10 USD, con demo gratuita.",
    narrative: "El hotel es protagonista y antagonista.",
    message: "Footage: found footage psychological horror. Free demo on Steam",
  },
};

// ---------- 08 · Comunidad y cierre ----------
export const COMMUNITY = {
  title: "Comunicación y comunidad",
  hook: "Mantener activa a la comunidad aumenta la tasa de conversión.",
  tapes: [
    { code: "CINTA 01", name: "Clips de la videocámara", kind: "Externa · alcance", points: ["Pauta y clips de la mecánica de la videocámara y la teoría del hotel.", "En inglés, sin spoilers y con un solo llamado a la acción."] },
    { code: "CINTA 02", name: "Creadores y prensa", kind: "Externa · adquisición", points: ["Creadores de terror en inglés: Mazepti, WillowLeefGaming, BigGaming64 y Yervy.", "Agencia de prensa de EE. UU. con tráiler, demo y press kit."] },
    { code: "CINTA 03", name: "Cintas recuperadas", kind: "Interna · Discord", points: ["Una pista por semana que se resuelve en grupo en Discord.", "Meta: 3.000 miembros antes del lanzamiento."] },
    { code: "CINTA 04", name: "Concurso de teorías", kind: "Interna · reseñas", points: ["Concurso de teorías en Discord y TikTok.", "Pedido de reseña sin incentivos. Meta: 400 reseñas."] },
    { code: "CINTA 05", name: "Lanzamiento", kind: "Conversión", points: ["Correo de Steam a las wishlists y 15% de descuento por una semana.", "Meta: 6.750 copias en la primera semana."] },
  ],
  goals: ["45.000 wishlists", "20.250 copias", "USD 100.000 recuperados en el año 1", "400 reseñas"],
  closing: "Con 9,99 USD, el escenario base recupera la inversión con margen: ROI proyectado +46%.",
};
