import { contact } from "./site";
import type { CV } from "./types";

/*
 * One Spanish, not one per country.
 *
 * The differences between a Spanish and a Latin American CV are real, but they
 * are differences of structure and personal data — age, marital status, a
 * photo, references, expected salary — rather than of the words a technical
 * résumé uses. This document carries none of those either way, and
 * "currículum vitae" is understood everywhere. So Spain, Mexico, Argentina,
 * Chile and Colombia share this file, and the regional vocabulary that does
 * differ ("hoja de vida" in Colombia, "remuneración" in Chile) is left out
 * rather than picked.
 */
export const es: CV = {
  locale: "es",
  lang: "es",
  hreflang: "es",
  name: "Roney de Oliveira",
  role: "Software Engineer",
  gender: "masculine",
  disciplines: [
    { name: "Backend" },
    { name: "Full Stack" },
    { name: "IA" }
  ],
  technologies: [
    { name: "Node.js" },
    { name: "TypeScript" },
    { name: "Go" },
    { name: "React" },
    { name: "AWS" }
  ],
  seoTitle: "Roney de Oliveira — Software Engineer Backend, Full Stack e IA",
  seoDescription:
    "Currículum de Roney de Oliveira, Software Engineer con 8 años en Node.js, TypeScript, Go, React, AWS y Kubernetes, IA en producción e ingeniería agéntica. Disponible para puestos remotos.",
  summary: [
    "Ingeniero de software con 8 años de experiencia en backend y full stack, con Node.js, TypeScript, Go, React y PostgreSQL. Desarrollo y mantengo APIs, microservicios y procesamiento asíncrono con colas en AWS, GCP y Cloudflare, con atención a la idempotencia y la observabilidad.",
    "También llevo funcionalidades de IA a producción, con LLMs, salidas estructuradas en JSON Schema, validación de las respuestas en código, anonimización de datos personales y evals con LLM como juez.",
    "Trabajo con fábricas de software agénticas de punta a punta, desde el diseño de los agentes, los hooks y los controles de CI en Claude Code hasta la entrega diaria a través de ellas, en proyectos de clientes y propios. Los agentes planifican, escriben las pruebas antes del código, implementan, revisan y auditan la seguridad, y el merge siempre lo decide una persona."
  ],
  contact,
  skillGroups: [
    {
      title: "IA e ingeniería agéntica",
      skills: [
        { name: "Ingeniería agéntica", alias: ["Fábrica de software agéntica", "Agentic SDLC", "Spec-Driven Development"], level: 4 },
        { name: "Claude Code", alias: ["Subagentes, skills y hooks", "MCP"], level: 5 },
        { name: "Integración de LLMs", alias: ["OpenAI", "Gemini", "Claude"], level: 4 },
        { name: "Ingeniería de prompts", level: 4 },
        { name: "Salidas estructuradas", alias: ["Structured Outputs", "JSON Schema"], level: 4 },
        { name: "Evaluación de LLMs", alias: ["Evals", "LLM como juez"], level: 4 },
        { name: "Guardrails de LLM", alias: ["Validación de salidas", "Anonimización de datos personales"], level: 4 },
        { name: "LLMs locales", alias: ["Ollama", "llama.cpp"], level: 4 }
      ]
    },
    {
      title: "Lenguajes y frameworks",
      skills: [
        { name: "Go", alias: ["Golang"], level: 5 },
        { name: "TypeScript", level: 4 },
        { name: "Node.js", level: 4 },
        { name: "JavaScript", level: 4 },
        { name: "Express", level: 4 },
        { name: "React", level: 4 },
        { name: "Next.js", alias: ["App Router"], level: 4 },
        { name: "PHP", level: 4 },
        { name: "C y C++", level: 3 },
        { name: "Python", level: 2 }
      ]
    },
    {
      title: "Backend y arquitectura",
      skills: [
        { name: "Microservicios", alias: ["Microservices"], level: 5 },
        { name: "APIs REST", alias: ["REST APIs", "OpenAPI"], level: 5 },
        { name: "GraphQL", level: 3 },
        { name: "Mensajería y colas", alias: ["Amazon SQS", "Google Pub/Sub", "Arquitectura orientada a eventos"], level: 4 },
        { name: "Procesamiento asíncrono", alias: ["Outbox", "Retry", "DLQ"], level: 4 },
        { name: "Idempotencia", alias: ["Idempotency", "Concurrencia"], level: 4 },
        { name: "Webhooks", level: 4 },
        { name: "Tiempo real", alias: ["WebSocket", "Server-Sent Events", "SSE", "MQTT"], level: 4 },
        { name: "Pruebas automatizadas", alias: ["Vitest", "Jest", "Playwright", "Testcontainers", "Pruebas basadas en propiedades"], level: 4 },
        { name: "Desarrollo seguro", alias: ["Seguridad", "JWT", "RBAC"], level: 4 }
      ]
    },
    {
      title: "Cloud y DevOps",
      skills: [
        { name: "AWS", alias: ["Lambda", "Serverless", "S3", "RDS", "API Gateway", "CloudFormation", "Rekognition"], level: 4 },
        { name: "Google Cloud Platform", alias: ["GCP", "Cloud Run", "BigQuery", "Vertex AI"], level: 4 },
        { name: "Cloudflare", alias: ["Workers", "Workflows", "R2", "AI Gateway", "RealtimeKit"], level: 4 },
        { name: "Oracle Cloud", alias: ["OCI", "OKE"], level: 3 },
        { name: "Docker", level: 5 },
        { name: "Kubernetes", alias: ["K8s", "Knative"], level: 4 },
        { name: "Terraform", alias: ["Infraestructura como código", "IaC"], level: 4 },
        { name: "CI/CD con GitHub Actions", alias: ["Integración y entrega continuas", "GitLab CI"], level: 4 },
        { name: "Observabilidad", alias: ["OpenTelemetry", "Prometheus", "Jaeger", "SLOs"], level: 4 },
        { name: "Linux", level: 5 }
      ]
    },
    {
      title: "Datos",
      skills: [
        { name: "PostgreSQL", alias: ["Bases de datos relacionales"], level: 4 },
        { name: "MongoDB", level: 3 },
        { name: "SQLite", level: 3 },
        { name: "ORMs y query builders", alias: ["Prisma", "Kysely"], level: 3 },
        { name: "Modelado de datos", alias: ["Optimización de consultas"], level: 4 }
      ]
    }
  ],
  positions: [
    {
      title: "Ingeniero de Software Full Stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "dic/2026",
      end: "actual",
      startDate: "2026-12-01",
      location: "Remoto",
      highlights: [
        "Mensaje de evolución para la familia generado por IA: Workflow duradero con Gemini Flash en el que el progreso, los números y las fechas vienen del código, nunca del modelo; un validador determinista comprueba referencias, nombres y tono, con una ronda de reparación, y los nombres, teléfonos y números de identificación fiscal se anonimizan antes de la llamada.",
        "Eval con 11 casos golden y dos jueces LLM (Claude Opus) que confirman cada uno los hallazgos del otro, con el gasto medido por llamada y un tope por ejecución; los ajustes guiados por el eval redujeron las ejecuciones con error grave de 15 a 1, sobre un total de 33.",
        "Grabación de sesiones en teléfonos y tabletas: cámara y micrófono reactivados cuando la página vuelve a primer plano, como invariante de un reducer cubierto por una prueba que recorre 204.205 secuencias de eventos."
      ]
    },
    {
      title: "Ingeniero de Software Full Stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "nov/2026",
      end: "nov/2026",
      startDate: "2026-11-01",
      endDate: "2026-11-30",
      location: "Remoto",
      highlights: [
        "Generación de planes de intervención por IA entregada de extremo a extremo en seis partes: asistente de cinco pasos, solicitud dictada y transcrita de forma asíncrona (202 con callback), borrador revisable y límite de tiempo que cancela la llamada al modelo.",
        "Grabación en directo resistente a las caídas de red: reconexión automática, prueba de micrófono y monitor de silencio, y un script idempotente, con dry run por defecto, que reconstruye las grabaciones cuyos webhooks se perdieron.",
        "Informe de actividad individual y de equipo, delimitado por los permisos de quien lo consulta, con la evolución de cada niño por evaluación."
      ]
    },
    {
      title: "Ingeniero de Software Full Stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "oct/2026",
      end: "oct/2026",
      startDate: "2026-10-01",
      endDate: "2026-10-31",
      location: "Remoto",
      highlights: [
        "Fábrica de software agéntica del equipo en Claude Code: seis roles (planificador, prototipador, implementador, QA, auditor de seguridad y revisor de PR), cada uno con su propio modelo y esfuerzo; hooks cubiertos por pruebas bloquean el merge por un agente, el push a main y los PR fuera de la plantilla. Más tarde, portado a Google Antigravity.",
        "Anamnesis grabada y transcrita, con sugerencias para completar el formulario extraídas por LLM (Gemini Flash, salida estructurada con JSON Schema), cada una anclada en el fragmento citado y en el momento en que se dijo.",
        "Base de la generación de planes en Cloudflare Workflows: contrato Zod estricto, datos de entrada en bloques delimitados fuera del prompt de sistema, referencias obtenidas de Vertex AI Search usadas solo como inspiración, con descarte del texto copiado, y cada paso optimizado de 60–150 ms para caber en los 10 ms de CPU de Workers."
      ]
    },
    {
      title: "Ingeniero de Software Full Stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "ago/2026",
      end: "sept/2026",
      startDate: "2026-08-19",
      endDate: "2026-09-30",
      location: "Remoto",
      highlights: [
        "Transmisión en directo y grabación de sesiones con Cloudflare RealtimeKit en una plataforma de clínica infantil: creación de la sala, emisión de token por participante, aprovisionamiento de presets y cierre al final, todo en el servidor.",
        "Grabación escrita directamente en Cloudflare R2, con transcripción automática y reproducción en la propia pantalla de la sesión.",
        "Webhooks del proveedor tratados con idempotencia: los eventos superpuestos dejaron de crear dos registros de medios para una misma grabación, y el reenvío que la propia API pidió al responder 500 dejó de descartarse como duplicado.",
        "Control de acceso que exige vínculo con el niño para alcanzar una grabación, autorización grabación a grabación, y listado según la zona horaria de quien mira en lugar de la del servidor.",
        "Privacidad por diseño: ningún nombre de paciente se envía al proveedor; la sala se identifica por el id de la sesión."
      ]
    },
    {
      title: "Ingeniero de Software Sénior",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Jornada completa",
      start: "jul/2024",
      end: "may/2026",
      startDate: "2024-07-01",
      endDate: "2026-05-31",
      location: "Remoto",
      highlights: [
        "Plataforma de evaluaciones para instituciones educativas, con unos 15 servicios en Node.js (Express), Go, React y PostgreSQL, integrados por REST, MQTT y Pub/Sub.",
        "Una instancia de la plataforma por institución: unas 20 en Knative sobre Kubernetes hasta 2025 y, en 2026, en Cloud Run, con escalado, concurrencia y probes ajustados.",
        "Entrega migrada de GitLab a GitHub Actions, con autenticación en GCP sin clave (Workload Identity Federation), Artifact Registry, Skaffold y release-please por servicio.",
        "Capa de datos compartida en Go, con GORM y migraciones versionadas y transaccionales, y módulo de telemetría con OpenTelemetry.",
        "Inicio de la versión multi-tenant del admin, del front-end del profesor y del importador de grupos, con Cloud Scheduler en Terraform."
      ]
    },
    {
      title: "Ingeniero de Software Semisénior",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Jornada completa",
      start: "ene/2022",
      end: "jul/2024",
      startDate: "2022-01-01",
      endDate: "2024-07-31",
      location: "Remoto",
      highlights: [
        "Desarrollo full stack de los sistemas de profesor y alumno, con Node.js (Express), PostgreSQL, MongoDB y React.",
        "Banco de preguntas serverless en AWS: Lambdas en TypeScript detrás de API Gateway, Prisma sobre Aurora PostgreSQL Serverless y detección de preguntas duplicadas por similitud de texto (pg_trgm con índice GiST).",
        "Biometría facial en los exámenes con AWS Rekognition en el backend y MediaPipe en el navegador, que bloquea la foto sin rostro.",
        "Seguimiento de eventos en Go (Gin) publicado en Pub/Sub y consolidado en BigQuery, ejecutándose en Knative.",
        "Lectura de la hoja de respuestas en tiempo real por MQTT, exportación de exámenes y hojas de respuestas con código QR a DOCX y PDF, y control de acceso por rol con casbin y JWT."
      ]
    },
    {
      title: "Ingeniero de Software Júnior",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Jornada completa",
      start: "jul/2021",
      end: "ene/2022",
      startDate: "2021-07-01",
      endDate: "2022-01-31",
      location: "Remoto",
      highlights: [
        "Desarrollo de funcionalidades y corrección de errores.",
        "Participación en el ciclo de entrega con foco en la calidad y la estabilidad del software."
      ]
    },
    {
      title: "Analista de Soporte",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Autónomo",
      start: "mar/2021",
      end: "jul/2021",
      startDate: "2021-03-01",
      endDate: "2021-07-31",
      location: "Remoto",
      highlights: [
        "Atención a los alumnos durante la aplicación de exámenes en línea.",
        "Soporte operativo para garantizar la continuidad y la calidad del servicio."
      ]
    },
    {
      title: "Desarrollador Full Stack",
      company: "Early Denver",
      employment: "Jornada completa",
      start: "dic/2018",
      end: "dic/2019",
      startDate: "2018-12-01",
      endDate: "2019-12-31",
      location: "Brasilia, DF, Brasil (Remoto)",
      highlights: [
        "Desarrollo full stack de funcionalidades web.",
        "Trabajo con Node.js, React.js y PostgreSQL en el ciclo de entrega de producto.",
        "Colaboración remota con el equipo para la evolución continua de la aplicación."
      ]
    },
    {
      title: "Desarrollador de Software Júnior",
      company: "StutzLab",
      employment: "Jornada completa",
      start: "ene/2018",
      end: "nov/2018",
      startDate: "2018-01-01",
      endDate: "2018-11-30",
      location: "São Paulo, SP, Brasil (Remoto)",
      highlights: [
        "Desarrollo de funcionalidades para aplicaciones web.",
        "Trabajo con PHP, JavaScript, MySQL, HTML y CSS en la implementación de pantallas y reglas de negocio.",
        "Uso de Bootstrap para estandarizar la interfaz y ganar productividad en el frontend."
      ]
    },
    {
      title: "Desarrollador Web",
      company: "Proyectos propios",
      employment: "Autónomo",
      start: "nov/2010",
      end: "dic/2017",
      startDate: "2010-11-01",
      endDate: "2017-12-31",
      location: "Remoto",
      highlights: [
        "Desarrollo de proyectos propios con HTML, CSS, PHP, MySQL y Nginx.",
        "Monetización de productos y contenido digital mediante Google AdSense."
      ]
    }
  ],
  projects: [
    {
      name: "CaseCellShop",
      context: "Fábrica de software agéntica · caso técnico · 2026",
      repository: "https://github.com/roneyrogerio/casecellshop-backend",
      stack: [
        "Node.js",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Amazon SQS",
        "OpenTelemetry",
        "Prometheus",
        "Docker",
        "Claude Code"
      ],
      highlights: [
        "Además de resolver el desafío, el repositorio demuestra una fábrica de software agéntica de punta a punta: en Claude Code, un agente escribe las pruebas sin leer la implementación, otro implementa sin poder modificarlas y un revisor de solo lectura audita cada parte; los hooks bloquean al agente que sale de los archivos de su rol.",
        "Cada criterio de aceptación de la especificación tiene un ID citado por la prueba que lo demuestra; el CI publica la tabla criterio × prueba y ejecuta CodeQL, pruebas basadas en propiedades y pruebas de integración contra PostgreSQL y una cola compatible con SQS (ElasticMQ).",
        "Backend entre una tienda en línea y un ERP heredado: el checkout responde 202 y el pedido avanza por un outbox transaccional y una cola SQS hasta un worker con reintentos con full jitter, DLQ y conciliación; ni un mensaje duplicado ni un worker que muere a mitad de la llamada generan una segunda factura.",
        "Reserva de stock atómica e idempotente por `Idempotency-Key`: 50 checkouts simultáneos con un stock de 5 aceptan exactamente 5. Caché de la tienda con single-flight y stale-if-error.",
        "Observabilidad con OpenTelemetry y Jaeger, métricas en formato Prometheus, SLOs y alertas de burn rate en PromQL, con runbooks."
      ]
    },
    {
      name: "IA local para agentes de código",
      context: "Proyecto personal · 2026",
      repository: "https://github.com/roneyrogerio",
      stack: [
        "Ollama",
        "llama.cpp",
        "Go",
        "Python",
        "Linux"
      ],
      highlights: [
        "Servidor de LLMs autoalojado con Ollama y llama.cpp, que atiende a los agentes de GitHub Copilot en VS Code.",
        "Evaluación propia para elegir el modelo de cada agente: el código generado se compila y se ejecuta contra pruebas ocultas en Go, TypeScript y Flutter, con trampas de API inventada y escenarios de agente con herramientas; en Go, el modelo elegido superó el 95% de las tareas, frente al 48–56% de los descartados.",
        "Proxy en Go entre el editor y Ollama que ajusta el prompt del agente, aplica el muestreo de cada modelo y precalienta la caché antes de cada chat nuevo: la primera respuesta bajó de 45–60 s a unos 8 s.",
        "Configuración elegida por medición en sesiones reales de agente: backend de inferencia, tamaño de contexto y uso de memoria."
      ]
    },
    {
      name: "Soltar Pipa",
      context: "Proyecto personal · multijugador en tiempo real",
      url: "https://soltarpipa.online",
      stack: [
        "Go",
        "TypeScript",
        "Three.js",
        "WebSocket",
        "Vite",
        "Docker",
        "Kubernetes",
        "Knative"
      ],
      highlights: [
        "Servidor autoritativo en Go: toda la física de vuelo y el duelo entre hilos corren en el servidor, y el navegador solo dibuja y envía los controles, lo que elimina la superficie de trampa en el cliente.",
        "Protocolo binario propio sobre WebSocket, little endian, con un frame de referencia grabado por el Go y decodificado por la prueba del cliente en TypeScript: cambiar un lado sin el otro rompe la build.",
        "Área de interés que trata a cada jugador como un segmento de recta, de la mano a la cometa, en una rejilla espacial de 48 m con radio de 120 m e histéresis: 12 µs por jugador, sin asignación de memoria.",
        "Optimización guiada por perfilado: barrido ordenado en lugar de comparar todos los pares (de 28 ms a ~1 ms por tick) y quickselect en lugar de ordenación al seleccionar cometas por envío (del 16% al 2,4% de la CPU del tick).",
        "Prueba de carga propia con 5.000 WebSockets simultáneos, sin fallos de conexión ni expulsiones; en producción la sala funciona con 140 jugadores a 15 fotogramas por segundo, límite impuesto por el ancho de banda del balanceador de 10 Mbps, no por la CPU.",
        "Producción en Knative sobre Kubernetes, con dos servicios y dos dominios, imágenes en GHCR y versionado automatizado con release-please."
      ]
    },
    {
      name: "Currículum multilingüe",
      context: "Proyecto personal",
      repository: "https://github.com/roneyrogerio/curriculum",
      url: "https://roneyrogerio.dev",
      stack: [
        "Astro",
        "TypeScript",
        "Node.js 24",
        "Docker",
        "GitHub Actions",
        "API de OpenAI",
        "Kubernetes",
        "Knative"
      ],
      highlights: [
        "Adaptación del currículum a una oferta mediante LLM (API de OpenAI con Structured Outputs): el modelo recibe hechos identificados y devuelve solo selección, orden y redacción; el empleador, las fechas y los enlaces vienen de la fuente.",
        "Verificación automática de cada frase reescrita contra su origen, rechazando toda tecnología o cifra que el hecho no afirme.",
        "Sitio estático multilingüe con versión de lectura y versión de impresión A4, más exportadores de PDF y DOCX validados contra un simulador de análisis de ATS.",
        "Despliegue automatizado con GitHub Actions en cada release, con versionado y changelog por release-please e imagen multiarquitectura (`linux/amd64` y `linux/arm64`) en GitHub Container Registry.",
        "Ejecución como Knative Service sobre Kubernetes (Oracle Kubernetes Engine), con namespace dedicado y dominio propio."
      ]
    },
    {
      name: "Receitex",
      context: "Proyecto personal · sin mantenimiento, todavía en línea",
      url: "https://receitex.com.br",
      stack: ["WordPress", "PHP", "React", "API de OpenAI", "MySQL", "Docker", "Kubernetes", "Knative"],
      highlights: [
        "Sitio de recetas con plugin propio, CulinAI: un panel en React dentro del admin de WordPress que genera la receta entera (título, ingredientes con fracciones, elaboración, categorías y etiquetas) y la publica como entrada.",
        "Texto y foto del plato generados por IA, con la imagen enviada a la biblioteca de medios mediante rutas REST propias del plugin.",
        "Empaquetado en contenedor a partir de la imagen oficial de WordPress, ejecutándose como Knative Service sobre Kubernetes, con MySQL, dominio propio y TLS.",
        "Ya no se mantiene, y sigue en línea a propósito: es el registro de un sitio entero escrito por IA cuando eso todavía era una novedad. Las imágenes son de la primera generación de los modelos: reconocibles como el plato correcto, y visiblemente por debajo de lo que se produce hoy."
      ]
    },
    {
      name: "Pipefy Client Management API",
      context: "Proyecto personal · 2026",
      repository: "https://github.com/roneyrogerio/pipefy-client-management-api",
      stack: [
        "Go",
        "Gin",
        "SQLite",
        "GraphQL",
        "OpenTelemetry",
        "Jaeger",
        "Docker Compose",
        "AWS Lambda",
        "API Gateway"
      ],
      highlights: [
        "API REST en Go con Gin y persistencia en SQLite, para el registro de clientes y el procesamiento de patrimonio invertido.",
        "Integración GraphQL con Pipefy y recepción de webhooks con control de idempotencia: el mismo evento entregado dos veces no se procesa dos veces.",
        "Trazado distribuido con OpenTelemetry y Jaeger, y entorno local completo en Docker Compose (mock GraphQL, colector y API con recarga automática) levantándose con un solo comando.",
        "El mismo enrutador sirve HTTP local y AWS Lambda mediante proxy integration de API Gateway, con pruebas automatizadas que cubren las rutas."
      ]
    },
    {
      name: "Proyectos de 42 São Paulo",
      context: "C, C++ y Assembly · 2020–2021",
      repository: "https://github.com/roneyrogerio",
      stack: [
        "C",
        "C++",
        "Assembly",
        "Llamadas al sistema POSIX",
        "Docker",
        "NGINX"
      ],
      highlights: [
        "minishell: terminal Linux en C con pipelines, redirecciones, comillas, variables de entorno, señales y built-ins, sin biblioteca de lexer.",
        "cub3D: juego pseudo-3D por raycasting en C, con el motor extraído a una biblioteca propia.",
        "Bibliotecas escritas desde cero: la libc en C (libft, ft_printf y get_next_line), funciones de la libc en Assembly (libasm) y lectura y escritura de imágenes BMP (libbmp).",
        "ft_server y ft_services: NGINX, PHP, MySQL y WordPress configurados desde cero en Docker, y servicios orquestados en contenedores."
      ]
    }
  ],
  education: [
    {
      institution: "UNOPAR — Universidade Norte do Paraná",
      degree: "Técnico Superior en Análisis y Desarrollo de Sistemas",
      period: "ene/2022 — dic/2023",
      note: "Nota final 9,5",
      url: "/certificados/diploma.png"
    },
    {
      institution: "42 São Paulo",
      degree: "Formación técnica en Ingeniería de Software",
      period: "2020 — 2021"
    }
  ],
  certifications: [
    {
      name: "Claude Academy: Claude 101",
      issuer: "Anthropic",
      issued: "dic/2026",
      credentialId: "105004a8650d8f1f1ed5fa6a8edddd34",
      url: "https://academy.claude.com/verify/105004a8650d8f1f1ed5fa6a8edddd34"
    },
    {
      name: "Claude Academy: Claude Code 101",
      issuer: "Anthropic",
      issued: "dic/2026",
      credentialId: "9414c7c03522e1940dc41d03b3ea7f55",
      url: "https://academy.claude.com/verify/9414c7c03522e1940dc41d03b3ea7f55"
    },
    {
      name: "Next.js App Router Fundamentals",
      issuer: "Vercel",
      issued: "ago/2026",
      credentialId: "dashboard-app",
      url: "https://nextjs.org/learn/certificate?course=dashboard-app&user=169196&certId=dashboard-app-169196-1786987870264"
    },
    {
      name: "React Foundations for Next.js",
      issuer: "Vercel",
      issued: "ago/2026",
      credentialId: "react-foundations",
      url: "https://nextjs.org/learn/certificate?course=react-foundations&user=169196&certId=react-foundations-169196-1785884720767"
    },
    {
      name: "Programming with Google Go Specialization",
      issuer: "University of California, Irvine",
      issued: "may/2026",
      credentialId: "2UUQCPO9MST7",
      url: "https://www.coursera.org/account/accomplishments/specialization/2UUQCPO9MST7"
    },
    {
      name: "Concurrency in Go",
      issuer: "University of California, Irvine",
      issued: "may/2026",
      credentialId: "M2EKXK59LHYI",
      url: "https://www.coursera.org/account/accomplishments/certificate/M2EKXK59LHYI"
    },
    {
      name: "Functions, Methods, and Interfaces in Go",
      issuer: "University of California, Irvine",
      issued: "may/2026",
      credentialId: "WIEGNHPO8TBM",
      url: "https://www.coursera.org/account/accomplishments/certificate/WIEGNHPO8TBM"
    },
    {
      name: "Getting Started with Go",
      issuer: "University of California, Irvine",
      issued: "may/2026",
      credentialId: "KFGD3IF75I0Q",
      url: "https://www.coursera.org/account/accomplishments/certificate/KFGD3IF75I0Q"
    }
  ],
  courses: [
    {
      name: "Introducción al Lenguaje Python",
      issuer: "Unopar",
      workload: "15 h",
      period: "1.er semestre de 2023",
      url: "/certificados/introducao-a-linguagem-python.pdf"
    },
    {
      name: "Introducción al Análisis de Datos con Python",
      issuer: "Unopar",
      workload: "15 h",
      period: "1.er semestre de 2023",
      url: "/certificados/introducao-a-analise-de-dados-com-python.pdf"
    },
    {
      name: "Estructuras de Datos en Python",
      issuer: "Unopar",
      workload: "10 h",
      period: "1.er semestre de 2023",
      url: "/certificados/estruturas-de-dados-em-python.pdf"
    }
  ],
  languages: [
    { name: "Portugués", level: "Nativo" },
    { name: "Inglés", level: "Básico (A2)" }
  ],
  keywords: [
    "Ingeniero de Software",
    "Software Engineer",
    "Desarrollador Back-end",
    "Desarrollador Backend",
    "Backend Engineer",
    "Desarrollador Front-end",
    "Desarrollador Frontend",
    "Frontend Engineer",
    "Desarrollador Full Stack",
    "Full Stack Engineer",
    "Inteligencia artificial",
    "IA generativa",
    "Desarrollo asistido por IA",
    "Sistemas distribuidos",
    "Escalabilidad",
    "SQL",
    "NoSQL",
    "Amazon Web Services",
    "Alta disponibilidad",
    "Fiabilidad",
    "Revisión de código",
    "Metodologías ágiles",
    "Scrum"
  ],
  labels: {
    summary: "Resumen profesional",
    skills: "Competencias técnicas",
    experience: "Experiencia profesional",
    projects: "Proyectos",
    education: "Formación académica",
    certifications: "Certificaciones",
    certificate: "certificado",
    diploma: "diploma",
    courses: "Cursos complementarios",
    languages: "Idiomas",
    links: "Contacto",
    keywords: "Competencias adicionales",
    targetRole: "Puesto objetivo",
    print: "Versión para imprimir",
    printShort: "Imprimir",
    printAction: "Imprimir o guardar en PDF",
    tailor: "Adaptar a una oferta",
    backToSite: "Volver al currículum",
    repository: "Repositorio",
    liveSite: "En línea en",
    present: "actual",
    languageSwitch: "Selector de idioma",
    languageName: "ES",
    languageLabel: "Español",
    gateNote: "Currículum completo en español",
    gateSuggested: "sugerido",
    skipToContent: "Ir al contenido",
    skillLevel: "Nivel",
    printHint: "Diseño A4 de una sola columna, optimizado para su lectura por un ATS.",
    themeLabel: "Tema",
    themeLight: "Claro",
    themeDark: "Oscuro"
  }
};
