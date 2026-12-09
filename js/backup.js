// Información de respaldo por diapositiva (tecla R): fórmulas, fuentes y preguntas del docente.
// "Derivado del modelo" = calculado con las fórmulas del Excel de escenarios, no figura textual del brief.

import { FUNNEL } from "./content.js";

export const BACKUP = [
  {
    notes: [
      ["Demanda (sección 7F)", "212,3 M jugadores en EEUU × 52% en PC × 13% juegan terror × 10% terror psicológico o indie (supuesto) × 43% compró un juego en el último año ≈ 617.000. Q = 617.000 × 1 × 9,99 USD ≈ 6,2 M USD."],
      ["Fuentes", "ESA Essential Facts 2026, Attest 2026, SteamDB (más de 3.000 juegos de terror en 2025), GameDiscoverCo (EEUU ≈ 21% de las ventas de Steam)."],
      ["Equilibrio sobre el mercado", "13.906 copias = 2,3% de los compradores potenciales; escenario base 20.250 = 3,3%."],
      ["Causa (sección 2A)", "Más de 3.000 juegos de terror en Steam en 2025 (SteamDB); el 40% de los lanzamientos no recuperó los 100 USD de alta y el 47,4% vendió menos de 100 copias."],
      ["Posicionamiento", "Mercado: Estados Unidos, en inglés. Precio: 9,99 USD, pago único. Conveniencia: demo gratuita en Steam. Lanzamiento: octubre de 2027, Halloween."],
    ],
    qa: [
      ["¿Por qué Estados Unidos y no Latinoamérica?", "El juego está solo en inglés y sin precio regional, y EEUU es el primer mercado de Steam (≈ 21% de las ventas). No se elige por tamaño sino por ingreso por copia: a 9,99 USD una wishlist vale 3,15 USD, más que el CPW realista de 1 a 2 USD."],
      ["¿El 10% de terror psicológico o indie está medido?", "No: es un supuesto del equipo y así figura en la sección 7F. El resto de los pasos tiene fuente (ESA 2026, Attest 2026)."],
      ["¿Es realista vender 13.906 copias sin marca?", "Equivale al 2,3% de los compradores potenciales. The Complex, comparable directo y autopublicado, vendió ≈ 20.000 sin editor ni prensa (SteamSpy, estimación)."],
      ["¿Qué tenía el estudio hasta ahora?", "Cero leads: sin página de Steam, sin demo ni lanzamiento con fecha y sin wishlists. Los 200.000 ARS de Playday no se midieron porque los QR llevaban a Instagram y no a un punto de conversión."],
    ],
  },
  {
    notes: [
      ["Economía por unidad", "Ingreso neto por copia: 9,99 × 70% = 6,99 USD (antes de impuestos). Valor de una wishlist: 0,45 copias (15% semana 1 × 3) × 6,99 = 3,15 USD."],
      ["Presupuesto (hoja Presupuesto)", "Introducción 67.000 (con fijos) · lanzamiento 23.000 · crecimiento 6.000 · madurez 4.000 = 100.000. Por tipo: B2C 54.000, B2B 35.900, fijo 6.100, reserva 4.000. Control del Excel: suma por tipo − total = 0."],
      ["Copias para recuperar 100.000 USD según el precio", "1,99 USD: 71.800 · 4,99 USD: 28.600 · 7,99 USD: 17.900 · 9,99 USD: 14.300 (13.900 con DLC)."],
      ["Benchmark de precio", "The Complex y Fears to Fathom 4,99 · Iron Lung 7,99 · FOOTAGE 9,99 · MADiSON 34,99 · Silent Hill 2 Remake 69,99 USD."],
      ["Partidas de introducción (67.000)", "Pauta para wishlists 35.000 · creadores en Next Fest 8.000 · tráiler, cápsulas y press kit 7.900 · community manager, Steam Direct y medición 6.100 · agencia de prensa 5.000 · landing 3.000 · DLC 2.000."],
      ["Partidas posteriores", "Lanzamiento: pauta y retargeting 13.000, creadores 10.000. Crecimiento: pauta en rebajas de invierno 5.000, premios del concurso 1.000. Madurez: reserva de 4.000 para rebajas, bundles y contingencias."],
      ["Descuentos", "15% la semana de lanzamiento; 50% en rebajas desde la etapa de madurez."],
      ["ROI base", "ROI = (ingreso neto − monto a recuperar) ÷ monto. (145.800 − 100.118) ÷ 100.118 = +46%. El monto incluye 118 USD ya gastados en Playday (200.000 ARS ÷ 1.700)."],
    ],
    qa: [
      ["¿Por qué no un low-ticket de 1,99 USD?", "A ese precio una wishlist vale 0,63 USD y cuesta entre 1 y 2 USD en pauta: la inversión no se recupera (−69% frente al límite de CPW). El volumen del low-ticket se busca con la demo gratuita, el descuento de lanzamiento y las rebajas."],
      ["¿9,99 USD no es caro para un juego sin reseñas?", "Es el riesgo reconocido en el brief: depende de la demo para justificar el precio. Queda 5 USD sobre The Complex y a menos de un tercio de MADiSON; lo compensan tráiler, prensa y creadores que The Complex no tuvo."],
      ["¿Qué pasa si la pauta no funciona?", "El dinero se libera por etapas. Si al cierre de Next Fest (21/6/2027) hay menos de 20.000 wishlists o el CPW promedio supera 2 USD, no se liberan los 29.000 USD de lanzamiento y crecimiento: la exposición queda en los 67.000 de introducción."],
      ["¿El ROI incluye impuestos?", "No: el ingreso neto es después de la comisión de Steam (30%) y antes de impuestos, como en el brief."],
    ],
  },
  {
    notes: [
      ["Fórmulas (hoja Escenarios)", "Wishlists = 35.000 ÷ CPW + 8.000 ÷ 2 + 6.000. Copias año 1 = wishlists × conversión semana 1 × 3. Ingreso neto = copias × LTV (7,20). CAC = 100.118 ÷ copias. ROI = (ingreso − 100.118) ÷ 100.118."],
      ["LTV", "6,99 USD por copia + 10% de compradores del DLC × 2,09 USD netos = 7,20 USD (redondeado, como en el Excel). Es el CAC máximo admisible."],
      ["Escenarios", "Pesimista: CPW 2 · 10% → 8.250 copias, USD 59.400, ROI −41%, pérdida ≈ 40.718. Base: CPW 1 · 15% → 20.250, USD 145.800, +46%. Optimista: CPW 0,70 · 20% → 36.000, USD 259.200, +159%."],
      ["Sensibilidad (derivado del modelo)", "Con 15% de conversión, el equilibrio pide CPW ≤ 1,67 USD. Con CPW 1, la conversión puede caer hasta ≈ 10,3%. Con CPW 2, hace falta ≈ 16,9% de conversión."],
    ],
    qa: [
      ["¿De dónde salen el 15% y el ×3?", "GameDiscoverCo: 0,15 de conversión de wishlist en la primera semana (0,10 para juegos de más de 10 USD; Footage está por debajo) y un primer año que suele triplicar la primera semana."],
      ["En el pesimista, ¿por qué se liberan los fondos si pierden plata?", "Porque cumple el punto de control: 27.500 wishlists ≥ 20.000 y CPW de 2 USD ≤ 2. El Excel usa las wishlists al lanzar como aproximación de las de Next Fest. Con esa regla la pérdida es ≈ 40.718 USD (ROI −41%); es el caso que mostramos para no ocultar el riesgo."],
      ["¿Las cifras son resultados?", "No: son proyecciones del modelo con supuestos de la industria. El simulador recalcula con las mismas fórmulas del Excel."],
      ["¿Qué pasa si el CPW sube a 2,50 USD?", "No pasa el punto de control: se detiene la inversión y la exposición máxima queda en 67.000 USD. El simulador lo muestra como corte, sin proyectar ventas."],
    ],
  },
  {
    notes: [
      ["Bartle", "Explorador principal (recorrer el hotel y revelar lo oculto con la cámara) y Socializador secundario (el final abierto se discute en comunidad). Sin Achievers ni Killers: no hay puntaje, competencia ni combate."],
      ["Octalysis", "En el juego predomina el White Hat. En la campaña: White Hat para comunidad (TOFU y MOFU) y Black Hat moderado para convertir (BOFU). No se asignaron puntajes numéricos: la clasificación es cualitativa, como en el brief."],
    ],
    qa: [
      ["Si el juego es White Hat, ¿por qué usan Black Hat?", "Solo en la campaña y para convertir: demo disponible solo durante Next Fest y descuento de lanzamiento por una semana (CD6), y clips que muestran el efecto sin explicarlo (CD7). CD8 se usa al mínimo para no contradecir el tono."],
      ["¿Cómo se conecta la gamificación con las ventas?", "Cada core drive tiene una acción en el planner y un KPI: CD7 en la pauta (CPW por canal, 35.000 wishlists pagas), CD6 en Next Fest (20.000 jugadores de demo) y CD3 en el concurso de teorías (400 reseñas)."],
      ["¿Por qué no hay puntajes en el octágono?", "El brief no los justifica con datos; preferimos una clasificación defendible antes que números inventados."],
    ],
  },
  {
    notes: [
      ["Cadena de conversión", "10 M impresiones × CTR 3% = 300.000 visitas × 15% visita → wishlist = 45.000 wishlists × 0,45 = 20.250 copias."],
      ["Supuestos", "15% de las visitas agrega a wishlist (mediana de 8% a 15% en páginas “Próximamente”); 16% de los jugadores de una demo agrega a wishlist (mediana del sector)."],
      ["Origen de las 45.000 wishlists", "Pauta 35.000 USD ÷ CPW 1 = 35.000; creadores 8.000 ÷ 2 = 4.000; Next Fest, prensa y orgánico = 6.000 (supuesto)."],
      ["Canales y metas por etapa", FUNNEL.stages.map((s) => `${s.a}: ${s.actions} Meta: ${s.meta}.`).join(" ")],
    ],
    qa: [
      ["¿Cuándo cortan un canal?", "Cuando su CPW supera 2 USD, el límite operativo único (el mismo del punto de control de Next Fest). La meta es ≤ 1 USD; lo que da eso se escala."],
      ["¿Por qué la wishlist es el lead y no los seguidores?", "Porque las ventas del lanzamiento salen sobre todo de las wishlists: Steam avisa por correo a cada usuario. Los seguidores no son meta."],
      ["¿Qué pasa con el 85% que visita y no agrega?", "El plan suma un segundo punto de captación: la demo en Next Fest (16% de sus jugadores agrega a wishlist) y retargeting en el lanzamiento."],
    ],
  },
  {
    notes: [
      ["Keywords (EEUU, inglés)", "indie horror game 14.800/mes (KD 0, CPC 1,15 USD) · psychological horror game 3.600 (KD 0) · found footage game 110 · liminal horror game 70 (SD 22) · ps2 style horror game 50 (SD 5) · fixed camera horror game 10 (SD 5). Ubersuggest y Ahrefs; escalas no comparables."],
      ["Plaza", "Steam (PC): venta y demo, 100% de la venta. Página activa en febrero de 2027; Next Fest del 14 al 21 de junio (inscripción hasta el 25 de abril); lanzamiento en octubre de 2027."],
    ],
    qa: [
      ["Si convierten en Steam, ¿para qué una landing?", "Para captar búsquedas long tail en Google y concentrar el press kit. Steam sigue siendo el punto de conversión: ahí se juntan las wishlists, se descarga la demo y se compra."],
      ["¿Por qué long tail y no “horror game”?", "Es un dominio nuevo con 3.000 USD de web: “horror game” tiene KD 33 y “Silent Hill 2”, KD 49. Las long tail tienen poco volumen, pero baja dificultad y la intención de búsqueda coincide con el juego."],
      ["¿Por qué lanzar en octubre?", "Coincide con la temporada de Halloween, pico estacional del terror, y con el Indie Horror Showcase de DreadXP."],
    ],
  },
  {
    notes: [
      ["Segmentación", "Geográfica: EEUU. Demográfica: 25 a 40 años con ingresos propios; terror psicológico como subgénero favorito de los millennials (Blumhouse). Conductual: compra en Steam, en rebajas, menos de 10 USD, prueba demos y descubre por creadores, TikTok y Reddit."],
      ["Marca", "Lema: “Lo que la cámara no muestra”. Narrativa: el hotel es protagonista y antagonista. Mensaje que debe recordar: “Footage: found footage psychological horror. Free demo on Steam”."],
      ["5W", "Quién: ≈ 617.000 compradores potenciales. Qué: ticket menor a 10 USD. Dónde: descubre en TikTok, YouTube, Reddit y Next Fest; compra en Steam. Cuándo: Next Fest, lanzamiento y rebajas. Por qué: precio, reseñas, demo y recomendación."],
    ],
    qa: [
      ["¿Ryan es una persona real?", "No: es un buyer persona construido con los datos de segmentación del brief (ESA, Blumhouse, GameDiscoverCo)."],
      ["¿Cuál es la diferencia entre la promesa y el lema?", "La promesa es comercial: terror psicológico para PC por menos de 10 USD, con demo gratuita. El lema, “Lo que la cámara no muestra”, es la narrativa: el hotel como protagonista y antagonista."],
      ["¿Qué barrera ataca la demo?", "Las dos barreras de compra: los juegos sin reseñas y no poder probar antes de pagar."],
    ],
  },
  {
    notes: [
      ["Comunicación interna", "Retiene leads entre Next Fest (junio) y el lanzamiento (octubre) y convierte compradores en reseñas: 3.000 miembros en Discord y 400 reseñas en el primer año."],
      ["Comunicación externa", "Posiciona el juego como “el terror psicológico found footage con cámaras fijas que se puede probar gratis”: 300.000 visitas y 45.000 wishlists, CPW pago ≤ 1 USD."],
      ["Objetivos de la campaña", "45.000 wishlists antes de octubre de 2027 (equilibrio 30.900); 20.250 copias en el año; recuperar los 100.000 USD en el primer año y superar las 400 reseñas."],
    ],
    qa: [
      ["¿Van a incentivar las reseñas?", "No: el pedido de reseña al terminar es sin incentivos, por la política de Steam. Los premios (keys) son del concurso de teorías."],
      ["¿Quién modera Discord?", "Un community manager part-time durante 16 meses (dentro de los 6.100 USD de costos fijos), supervisado por el Social Media Manager."],
      ["¿Cómo eligieron a los creadores?", "Cubren terror indie en inglés con audiencia mayoritaria en EEUU: pocos grandes para alcance y muchos chicos con la demo, pagados según el CPW (18.000 USD en total)."],
    ],
  },
];
