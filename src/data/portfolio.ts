// Todos los textos, piezas y copys reales del portfolio salen de este archivo.
// Actualizá "site" con tu nombre completo, URL de LinkedIn y número de WhatsApp antes de enviar.

export const site = {
  name: "Enzo Tribiani",
  role: "Content & Social Media Designer",
  location: "Buenos Aires, Argentina",
  email: "enzotrib@gmail.com",
  linkedin: "https://www.linkedin.com/in/enzo-tribiani/",
  whatsapp: "https://wa.me/@enzotribiani",
  availability: "Disponible para proyectos freelance",
  intro:
    "Diseño gráfico, carruseles editoriales, video vertical y copywriting técnico para marcas tecnológicas y proyectos digitales. Traduzco conceptos complejos en piezas claras, consistentes y listas para publicar.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/enzo-tribiani/" },
    { label: "WhatsApp", href: "https://wa.me/@enzotribiani" },
    { label: "Email", href: "mailto:enzotrib@gmail.com" },
  ],
};

export const pillars = [
  {
    title: "Diseño & Carruseles",
    text: "Sistemas visuales 4:5, grillas de feed y respeto estricto de manuales de marca.",
  },
  {
    title: "Copywriting técnico",
    text: "Redacción clara para LinkedIn, Instagram y producto, bajando temas complejos a tierra.",
  },
  {
    title: "Video & Reels 9:16",
    text: "Guion, generación visual con Flow y edición en Premiere Pro para video corto.",
  },
  {
    title: "Flujo con IA",
    text: "Producción ágil asistida con Antigravity y Claude para iterar rápido sin perder criterio.",
  },
];

export const clients = [
  "Una Vida Tech",
  "Neuronic",
  "VerbaMeet (Proyecto propio)",
];

export type Slide = {
  image: string;
  alt: string;
  caption: string;
};

export type Work = {
  id: string;
  client: string;
  sector: string;
  year: string;
  channel: string;
  format: string;
  title: string;
  summary: string;
  roles: string[];
  copy: string;
  slides: Slide[];
};

const makeSlides = (
  folder: string,
  count: number,
  captions: string[],
  altPrefix: string,
): Slide[] =>
  Array.from({ length: count }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      image: `/media/${folder}/slide-${num}.webp`,
      alt: `${altPrefix} — placa ${i + 1} de ${count}`,
      caption: captions[i] ?? `Placa ${i + 1} de ${count}`,
    };
  });

export const works: Work[] = [
  {
    id: "unavida-backup",
    client: "Una Vida Tech",
    sector: "Ciberseguridad & IT",
    year: "2026",
    channel: "LinkedIn · Instagram",
    format: "Carrusel 4:5 · 10 placas",
    title: "Tener backup no es lo mismo que poder recuperarte",
    summary:
      "Carrusel educativo B2B diseñado en Photoshop con estética editorial de alto contraste (halftone + acento naranja). Traduce un riesgo técnico crítico —ransomware y recuperación— en una secuencia directa para decisores.",
    roles: ["Diseño en Photoshop", "Dirección de arte", "Copy técnico", "Carrusel 4:5"],
    copy: `Tener backup no es lo mismo que poder recuperarte.

Muchas empresas descubren tarde que sus copias estaban en la misma red que encriptó el ransomware, o que nadie probó nunca cuánto tarda restaurar un servidor crítico.

En este carrusel repasamos qué diferencia a un backup guardado "por las dudas" de un plan real de recuperación ante incidentes:
→ Regla 3-2-1 y copias inmutables.
→ Pruebas periódicas de restauración (no solo alertas verdes).
→ Tiempos objetivos claros de recuperación (RTO y RPO).

Si mañana se frena la operación, ¿tu equipo sabe en cuántas horas vuelve a trabajar?`,
    slides: makeSlides(
      "unavida-backup",
      10,
      [
        "Portada · Gancho de riesgo real para decisores",
        "Placa 02 · El error más común en backups corporativos",
        "Placa 03 · Qué pasa durante un incidente de ransomware",
        "Placa 04 · Backup vs. plan de recuperación",
        "Placa 05 · Copias aisladas e inmutables",
        "Placa 06 · Probar la restauración antes de necesitarla",
        "Placa 07 · Tiempos de recuperación (RTO / RPO)",
        "Placa 08 · Errores frecuentes en pymes y empresas",
        "Placa 09 · Checklist mínimo de continuidad",
        "Cierre · Llamado a la acción consultivo",
      ],
      "Una Vida Tech — Carrusel Backup no es recuperación",
    ),
  },
  {
    id: "unavida-octubre",
    client: "Una Vida Tech",
    sector: "Infraestructura IT",
    year: "2026",
    channel: "LinkedIn · Instagram",
    format: "Carrusel 4:5 · 11 placas",
    title: "Octubre mostró todo lo que hace un área de IT",
    summary:
      "Pieza de storytelling visual para poner en valor el trabajo preventivo de los equipos de soporte e infraestructura. Mantiene la identidad gráfica oscura de Una Vida Tech con foco tipográfico y ritmo de lectura pausado.",
    roles: ["Concepto visual", "Photoshop", "Storytelling B2B", "Copywriting"],
    copy: `Octubre mostró todo lo que hace un área de IT. Y que nadie ve hasta que falta.

Cuando todo funciona —el correo entra, el servidor responde, la VPN conecta y los respaldos corren— el trabajo de infraestructura es invisible.

Solo se nota el día que algo cae y el negocio se detiene.

En esta secuencia recorremos lo que sostiene un equipo de IT todos los días detrás de escena: prevención, monitoreo, parches críticos y respuesta rápida cuando cada minuto cuenta.`,
    slides: makeSlides(
      "unavida-octubre",
      11,
      [
        "Portada · El trabajo invisible de IT",
        "Placa 02 · Contexto y punto de quiebre",
        "Placa 03 · Lo que sostiene la operación diaria",
        "Placa 04 · Prevención vs. urgencia",
        "Placa 05 · Monitoreo y mantenimiento continuo",
        "Placa 06 · Seguridad en el día a día",
        "Placa 07 · Continuidad operativa",
        "Placa 08 · Respuesta ante incidentes",
        "Placa 09 · El costo oculto de improvisar",
        "Placa 10 · Criterio técnico antes que parches",
        "Cierre · Posicionamiento de marca Una Vida Tech",
      ],
      "Una Vida Tech — Carrusel Octubre Negro",
    ),
  },
  {
    id: "neuronic-ai-factories",
    client: "Neuronic",
    sector: "IA & Desarrollo de Software",
    year: "2026",
    channel: "LinkedIn B2B",
    format: "Carrusel 4:5 · 10 placas",
    title: "La fábrica de software se propuso en 1968: AI Factories",
    summary:
      "Carrusel técnico para LinkedIn respetando estrictamente la paleta institucional (azul profundo + verde lima) y el sistema gráfico de Neuronic. Combina dirección de visuales con IA y composición editorial en Photoshop.",
    roles: ["Brand compliance", "Photoshop", "Visuales con IA", "Copy B2B"],
    copy: `La fábrica de software se propuso en 1968. Recién ahora se puede construir.

Durante décadas el desarrollo de software dependió casi por completo de trabajo artesanal paso a paso. Hoy, las AI Factories combinan arquitectura modular, agentes especializados y validación automatizada en un flujo continuo.

En este carrusel desglosamos cómo funciona una AI Factory por dentro:
→ Qué cambia respecto al desarrollo tradicional.
→ Qué rol cumplen los agentes y dónde sigue siendo clave el criterio humano.
→ Cómo pasan los equipos de pruebas aisladas a producción real.`,
    slides: makeSlides(
      "neuronic-factory",
      10,
      [
        "Portada · Hook histórico (1968 → Hoy)",
        "Placa 02 · Origen del concepto de software factory",
        "Placa 03 · Por qué recién hoy es viable",
        "Placa 04 · Arquitectura de una AI Factory",
        "Placa 05 · Flujo de trabajo con agentes",
        "Placa 06 · Control de calidad y verificación",
        "Placa 07 · Rol del equipo de ingeniería",
        "Placa 08 · Impacto en velocidad y consistencia",
        "Placa 09 · Claves para adoptarlo sin fricción",
        "Cierre · Neuronic Ideas Digitales",
      ],
      "Neuronic — Carrusel AI Factories",
    ),
  },
  {
    id: "neuronic-glosario",
    client: "Neuronic",
    sector: "Divulgación Técnica B2B",
    year: "2026",
    channel: "LinkedIn B2B",
    format: "Serie editorial · 2 entregas (muestra de 10 placas)",
    title: "Glosario de IA: Agentes y Harness Engineering",
    summary:
      "Sistema modular de carruseles educativos en serie (Parte 1: Agentes de IA · Parte 2: Harness Engineering). Diseñado bajo guías de marca estrictas con jerarquía tipográfica clara para lectura rápida en LinkedIn.",
    roles: ["Sistema de plantillas", "Brand guidelines", "Redacción técnica", "LinkedIn"],
    copy: `Glosario de IA y Desarrollo Agéntico (Serie Neuronic).

El vocabulario de la inteligencia artificial aplicada al software cambia cada semana, y muchas veces los equipos hablan de cosas distintas usando la misma palabra.

Armamos esta serie de guías rápidas de consulta para bajar a tierra conceptos clave sin humo:
• Parte 1: 10 conceptos esenciales sobre Agentes de IA (cómo razonan, usan herramientas y colaboran).
• Parte 2: Harness Engineering (cómo estructurar, limitar y evaluar agentes en producción).

Guardá esta guía para tenerla a mano con tu equipo técnico.`,
    slides: [
      {
        image: "/media/neuronic-glosario/slide-01.webp",
        alt: "Neuronic Glosario IA Parte 1 — Portada 10 conceptos sobre Agentes de IA",
        caption: "Parte 1 · Portada: 10 conceptos sobre Agentes de IA",
      },
      {
        image: "/media/neuronic-glosario/slide-02.webp",
        alt: "Neuronic Glosario IA Parte 1 — Concepto 01",
        caption: "Parte 1 · Estructura editorial de definiciones",
      },
      {
        image: "/media/neuronic-glosario/slide-03.webp",
        alt: "Neuronic Glosario IA Parte 1 — Concepto 02",
        caption: "Parte 1 · Jerarquía visual y ejemplos aplicados",
      },
      {
        image: "/media/neuronic-glosario/slide-04.webp",
        alt: "Neuronic Glosario IA Parte 1 — Concepto 03",
        caption: "Parte 1 · Lectura escaneable en formato 4:5",
      },
      {
        image: "/media/neuronic-glosario/slide-05.webp",
        alt: "Neuronic Glosario IA Parte 1 — Cierre institucional",
        caption: "Parte 1 · Placa de cierre y continuidad de serie",
      },
      {
        image: "/media/neuronic-glosario/slide-06.webp",
        alt: "Neuronic Glosario IA Parte 2 — Portada Harness Engineering",
        caption: "Parte 2 · Portada: Harness Engineering",
      },
      {
        image: "/media/neuronic-glosario/slide-07.webp",
        alt: "Neuronic Glosario IA Parte 2 — Desarrollo",
        caption: "Parte 2 · Coherencia de sistema entre entregas",
      },
      {
        image: "/media/neuronic-glosario/slide-08.webp",
        alt: "Neuronic Glosario IA Parte 2 — Conceptos clave",
        caption: "Parte 2 · Bajada técnica clara para equipos",
      },
      {
        image: "/media/neuronic-glosario/slide-09.webp",
        alt: "Neuronic Glosario IA Parte 2 — Arquitectura",
        caption: "Parte 2 · Bloques comparativos y acentos de marca",
      },
      {
        image: "/media/neuronic-glosario/slide-10.webp",
        alt: "Neuronic Glosario IA Parte 2 — Cierre",
        caption: "Parte 2 · Cierre institucional Neuronic",
      },
    ],
  },
  {
    id: "verbameet-instagram",
    client: "VerbaMeet",
    sector: "Proyecto propio · SaaS IA",
    year: "2026",
    channel: "Instagram",
    format: "Grilla 3×3 + Piezas destacadas",
    title: "Identidad visual y grilla 3×3 para Instagram",
    summary:
      "Sistema visual completo para el lanzamiento de VerbaMeet (videollamadas con traducción de voz por IA en tiempo real). Incluye diseño del feed 3×3 con ritmo cromático alternado, portadas de destacados y copys SEO.",
    roles: ["Identidad visual", "Grilla 3×3", "Copywriting SEO", "Proyecto propio"],
    copy: `Real-time AI voice translation for video calls — speak your language, and they hear theirs in under 1 second.

No awkward speaking turns. No third-party notetaker bots joining your room. No downloads or plugins.

Open a VerbaMeet room right in your browser, pick the language you want to listen in (15 languages supported), and run your meeting like a normal call — whether you’re closing an international client, coordinating with suppliers abroad, or working with a global team.

After you hang up, everyone gets an automatic AI summary with decisions and next steps straight to their inbox.

Comment “DEMO” and we’ll DM you the free live mic link so you can hear yourself in 15 languages.`,
    slides: [
      {
        image: "/media/verbameet-instagram/slide-01.webp",
        alt: "Captura real del perfil de Instagram de VerbaMeet con grilla 3x3 y destacados",
        caption: "Vista real del perfil · Grilla 3×3 y destacados",
      },
      {
        image: "/media/verbameet-instagram/slide-02.webp",
        alt: "VerbaMeet Pin 01 — Talk global. Zero barriers.",
        caption: "Pin 01 · Portada principal de propuesta de valor",
      },
      {
        image: "/media/verbameet-instagram/slide-03.webp",
        alt: "VerbaMeet Pin 02 — Speak yours. Hear theirs.",
        caption: "Pin 02 · Explicación visual de traducción en vivo",
      },
      {
        image: "/media/verbameet-instagram/slide-04.webp",
        alt: "VerbaMeet Pin 03 — Lost in translation? Not anymore.",
        caption: "Pin 03 · Contraste problema / solución",
      },
      {
        image: "/media/verbameet-instagram/slide-05.webp",
        alt: "VerbaMeet Post 04 — Close deals in any language",
        caption: "Feed · Caso de uso comercial internacional",
      },
      {
        image: "/media/verbameet-instagram/slide-06.webp",
        alt: "VerbaMeet Post 05 — Ready for global teams?",
        caption: "Feed · Equipos remotos distribuidos",
      },
      {
        image: "/media/verbameet-instagram/slide-07.webp",
        alt: "VerbaMeet Post 06 — No bots. No installs. Just talk.",
        caption: "Feed · Diferencial de privacidad y cero bots",
      },
      {
        image: "/media/verbameet-instagram/slide-08.webp",
        alt: "VerbaMeet Post 09 — Hang up. Get the recap.",
        caption: "Feed · Resumen automático post-llamada con IA",
      },
    ],
  },
  {
    id: "verbameet-linkedin",
    client: "VerbaMeet",
    sector: "Proyecto propio · SaaS B2B",
    year: "2026",
    channel: "LinkedIn",
    format: "Carrusel PDF 4:5 · 7 placas",
    title: "El 70% de lo acordado en una reunión se pierde antes del viernes",
    summary:
      "Carrusel editorial para LinkedIn enfocado en productividad de equipos internacionales. Estructura narrativa de problema, fricción, solución y checklist final, acompañada de copy persuasivo en español.",
    roles: ["Diseño editorial", "Copywriting B2B", "Narrativa LinkedIn", "Proyecto propio"],
    copy: `El 70% de lo acordado en una videollamada se pierde antes del viernes.

Cuando trabajás con clientes o equipos en otro idioma, terminás haciendo tres cosas a la vez: traducir mentalmente, tomar notas a las apuradas y pensar qué responder.

Y sumar un "bot fantasma" que te devuelve una transcripción de 20 páginas tampoco resuelve el problema: nadie vuelve a leerla.

En este carrusel te muestro cómo pasar de la llamada al plan de acción en 0 segundos:
→ Traducción de voz nativa en el navegador, sin bots ni descargas.
→ Resumen automático por email con acuerdos, tareas y responsables.
→ Memoria consultable de todas tus reuniones.

Deslizá las 7 placas para ver el flujo completo.`,
    slides: makeSlides(
      "verbameet-linkedin",
      7,
      [
        "Portada · Hook de dolor universal en reuniones",
        "Placa 02 · La trampa de la multitarea en videollamadas",
        "Placa 03 · El problema de los bots intrusivos",
        "Placa 04 · Nuevo flujo: de la llamada al plan de acción",
        "Placa 05 · Asistente con memoria consultable",
        "Placa 06 · Checklist de evaluación para equipos",
        "Cierre · Invitación a probar VerbaMeet",
      ],
      "VerbaMeet — Carrusel LinkedIn",
    ),
  },
];

export type BlogArticle = {
  title: string;
  topic: string;
  href: string;
};

export const editorialWork = {
  id: "neuronic-blog",
  client: "Neuronic",
  sector: "Redacción técnica & SEO B2B",
  year: "2026",
  channel: "Blog corporativo · neuronic.com.ar/blog",
  format: "Artículos técnicos + arquitectura SEO",
  title: "Notas de blog técnico y contenido SEO",
  summary:
    "Redacción, bajada técnica y estrategia de enlazado interno para el blog de Neuronic. Artículos orientados a decisores y equipos de tecnología sobre inteligencia artificial, agentes, desarrollo de software y staff augmentation.",
  roles: ["Redacción técnica", "SEO editorial", "Enlazado interno", "Contenido B2B"],
  blogUrl: "https://neuronic.com.ar/blog",
  articles: [
    {
      title: "Agentes de IA: glosario de 10 conceptos clave",
      topic: "Agentes de IA",
      href: "https://neuronic.com.ar/blog/agentes-de-ia-10-conceptos-glosario",
    },
    {
      title: "IA en empresas 2026: mitos, realidad y ROI",
      topic: "Estrategia IA",
      href: "https://neuronic.com.ar/blog/ia-empresas-2026-mitos-realidad-roi",
    },
    {
      title: "Claude Code vs. OpenCode: comparativa técnica",
      topic: "Herramientas IA",
      href: "https://neuronic.com.ar/blog/claude-code-vs-opencode-comparativa",
    },
    {
      title: "Spec-Driven Development: desarrollo guiado por especificaciones",
      topic: "Ingeniería",
      href: "https://neuronic.com.ar/blog/spec-driven-development",
    },
    {
      title: "Agent Skills: guía definitiva para equipos técnicos",
      topic: "Desarrollo agéntico",
      href: "https://neuronic.com.ar/blog/agent-skills-guia-definitiva",
    },
    {
      title: "RAG y Google File Search aplicados a empresas",
      topic: "Arquitectura IA",
      href: "https://neuronic.com.ar/blog/RAG-y-Google-File-Search",
    },
    {
      title: "Staff Augmentation: developers que trabajan con IA",
      topic: "Talento Tech",
      href: "https://neuronic.com.ar/blog/staff-augmentation-developers-ia",
    },
    {
      title: "¿Qué es Low-Code y cuándo conviene en un proyecto?",
      topic: "Software",
      href: "https://neuronic.com.ar/blog/low-code-que-es",
    },
  ] as BlogArticle[],
};

export type Reel = {
  poster: string;
  video: string;
  alt: string;
  title: string;
  meta: string;
  platform: string;
  caption: string;
};

export const reels: Reel[] = [
  {
    poster: "/media/reels/reel-01-signature-outro.webp",
    video: "/media/reels/reel-01-signature-outro.mp4",
    alt: "Reel VerbaMeet — Audio Shock inglés a japonés en tiempo real",
    title: "Audio Shock: inglés a japonés en 0.8s",
    meta: "VerbaMeet · 15 s · Loop + cierre de marca",
    platform: "Reels",
    caption:
      "Gancho inmediato en los primeros 1.5 segundos: pantalla dividida demostrando traducción de voz en vivo con cierre de marca y Comment-to-DM.",
  },
  {
    poster: "/media/reels/reel-02-zero-bots.webp",
    video: "/media/reels/reel-02-zero-bots.mp4",
    alt: "Reel VerbaMeet — Por qué los clientes odian los bots en llamadas",
    title: "Cero bots, cero descargas",
    meta: "VerbaMeet · 15 s · Dolor B2B",
    platform: "Reels",
    caption:
      "Pieza orientada a ventas B2B: ataca la fricción de los bots de grabación y presenta la sala directa en el navegador.",
  },
  {
    poster: "/media/reels/reel-03-mic-demo.webp",
    video: "/media/reels/reel-03-mic-demo.mp4",
    alt: "Reel VerbaMeet — Demo en vivo del micrófono en 15 idiomas",
    title: "Probá tu voz en 15 idiomas",
    meta: "VerbaMeet · 14 s · Demo de producto",
    platform: "Reels",
    caption:
      "Video product-led enfocado en conversión: muestra la prueba gratuita del micrófono en 10 segundos desde el navegador.",
  },
  {
    poster: "/media/reels/verbameet-launch-es.webp",
    video: "/media/reels/verbameet-launch-es.mp4",
    alt: "Video de lanzamiento vertical de VerbaMeet en español",
    title: "Video de lanzamiento vertical (ES)",
    meta: "VerbaMeet · 50 s · Versión español",
    platform: "Reels / Shorts",
    caption:
      "Pieza completa de lanzamiento en formato 9:16 adaptada al español: problema, demo en vivo, resumen con IA y cierre.",
  },
  {
    poster: "/media/reels/verbameet-launch-en.webp",
    video: "/media/reels/verbameet-launch-en.mp4",
    alt: "Video de lanzamiento vertical de VerbaMeet en inglés",
    title: "Launch video vertical (EN)",
    meta: "VerbaMeet · 50 s · Versión inglés",
    platform: "Reels / Shorts",
    caption:
      "Adaptación internacional en inglés manteniendo ritmo visual, subtítulos legibles sin audio y coherencia de marca.",
  },
];

export const services = [
  {
    title: "Diseño gráfico e institucional",
    description:
      "Piezas estáticas, carruseles 4:5 y sistemas de grilla cuidando jerarquía visual, legibilidad y cumplimiento estricto de manuales de marca.",
    items: ["Carruseles LinkedIn e IG", "Grillas 3×3", "Brand compliance"],
  },
  {
    title: "Copywriting técnico y B2B",
    description:
      "Redacción clara, ordenada y con buena ortografía para bajar temas técnicos o institucionales a mensajes que se leen completos.",
    items: ["Copys LinkedIn", "Guiones de carruseles", "Email y WhatsApp"],
  },
  {
    title: "Video vertical y Reels",
    description:
      "Guionado, generación visual con Flow y edición en Premiere Pro para piezas cortas orientadas a retención y claridad del mensaje.",
    items: ["Reels y Shorts 9:16", "Subtitulado", "Adaptación multicanal"],
  },
  {
    title: "Producción ágil con IA",
    description:
      "Integración de agentes y herramientas modernas para investigar, iterar variantes y sostener calendarios editoriales sin perder calidad.",
    items: ["Plantillas reutilizables", "Flujos con Antigravity y Claude", "Iteración rápida"],
  },
];

export const tools = [
  {
    name: "Adobe Photoshop",
    detail: "Diseño gráfico, composición editorial, retoque y armado de carruseles 4:5.",
  },
  {
    name: "Flow",
    detail: "Generación y dirección visual de imágenes y clips de video para campañas y producto.",
  },
  {
    name: "Adobe Premiere Pro",
    detail: "Edición de video, ritmo, sonido y exportación en 9:16 cuando el proyecto lo requiere.",
  },
  {
    name: "Antigravity & Claude",
    detail: "Agentes de IA para estructurar investigación técnica, guiones, copywriting y sistemas de piezas.",
  },
];

export const process = [
  {
    step: "01",
    title: "Brief y marca",
    text: "Relevamiento del objetivo, audiencia y manual de identidad.",
  },
  {
    step: "02",
    title: "Guion y copy",
    text: "Estructura narrativa, titular con gancho y texto adaptado a cada canal.",
  },
  {
    step: "03",
    title: "Diseño y video",
    text: "Producción en Photoshop, Flow y Premiere Pro con foco en el detalle.",
  },
  {
    step: "04",
    title: "Entrega lista",
    text: "Exportación optimizada por formato y copy listo para programar.",
  },
];
