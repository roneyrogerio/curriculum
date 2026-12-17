import { contact } from "./site";
import type { CV } from "./types";

/*
 * British English, for the two markets that ask for a CV rather than a resume.
 *
 * It is a small file to justify and an easy one to skip, so the reason is
 * worth stating: in the United Kingdom essentially every advertisement asks
 * for a "CV", and "resume" is not a word used there. Ireland follows the same
 * convention. A document that calls itself a resume announces that it was
 * written for somewhere else before a single line of it is read.
 *
 * The rest is spelling — "optimised", "organisation", "specialisation" — and
 * the -ise forms are what a British reader expects even though both are now
 * accepted. Nothing about the candidate changes between this file and the
 * American one, which is exactly why they must not drift apart.
 */
export const enGb: CV = {
  locale: "en-gb",
  lang: "en-GB",
  hreflang: "en-GB",
  name: "Roney de Oliveira",
  role: "Software Engineer",
  gender: "masculine",
  disciplines: [
    { name: "Backend" },
    { name: "Full Stack" },
    { name: "AI" }
  ],
  technologies: [
    { name: "Node.js" },
    { name: "TypeScript" },
    { name: "Go" },
    { name: "React" },
    { name: "AWS" }
  ],
  seoTitle: "Roney de Oliveira — Backend, Full Stack and AI Software Engineer",
  seoDescription:
    "CV of Roney de Oliveira, a Software Engineer with 8 years in Node.js, TypeScript, Go, React, AWS and Kubernetes, AI in production and agentic engineering. Open to remote roles.",
  summary: [
    "Software engineer with 8 years of experience in backend and full stack development, working with Node.js, TypeScript, Go, React and PostgreSQL. Builds and maintains APIs, microservices and queue-based asynchronous processing on AWS, GCP and Cloudflare, with attention to idempotency and observability.",
    "Also ships AI features to production, using LLMs with JSON Schema structured outputs, response validation in code, personal data anonymisation and LLM-as-judge evals.",
    "Works with agentic software factories end to end, from designing the agents, hooks and CI gates in Claude Code to delivering through them every day, on client and personal projects. The agents plan, write tests before the code, implement, review and audit security, and every merge is decided by a person."
  ],
  contact: { ...contact, location: "Apucarana, Parana, Brazil" },
  skillGroups: [
    {
      title: "AI and agentic engineering",
      skills: [
        { name: "Agentic engineering", alias: ["Agentic software factory", "Agentic SDLC", "Spec-Driven Development"], level: 4 },
        { name: "Claude Code", alias: ["Subagents, skills and hooks", "MCP"], level: 5 },
        { name: "LLM integration", alias: ["OpenAI", "Gemini", "Claude"], level: 4 },
        { name: "Prompt engineering", level: 4 },
        { name: "Structured Outputs", alias: ["JSON Schema"], level: 4 },
        { name: "LLM evaluation", alias: ["Evals", "LLM-as-judge"], level: 4 },
        { name: "LLM guardrails", alias: ["Output validation", "PII anonymisation"], level: 4 },
        { name: "Local LLMs", alias: ["Ollama", "llama.cpp"], level: 4 }
      ]
    },
    {
      title: "Languages and frameworks",
      skills: [
        { name: "Go", alias: ["Golang"], level: 5 },
        { name: "TypeScript", level: 4 },
        { name: "Node.js", level: 4 },
        { name: "JavaScript", level: 4 },
        { name: "Express", level: 4 },
        { name: "React", level: 4 },
        { name: "Next.js", alias: ["App Router"], level: 4 },
        { name: "PHP", level: 4 },
        { name: "C and C++", level: 3 },
        { name: "Python", level: 2 }
      ]
    },
    {
      title: "Backend and architecture",
      skills: [
        { name: "Microservices", level: 5 },
        { name: "REST APIs", alias: ["OpenAPI"], level: 5 },
        { name: "GraphQL", level: 3 },
        { name: "Messaging and queues", alias: ["Amazon SQS", "Google Pub/Sub", "Event-driven architecture"], level: 4 },
        { name: "Asynchronous processing", alias: ["Outbox", "Retry", "DLQ"], level: 4 },
        { name: "Idempotency", alias: ["Concurrency"], level: 4 },
        { name: "Webhooks", level: 4 },
        { name: "Real time", alias: ["WebSocket", "Server-Sent Events", "SSE", "MQTT"], level: 4 },
        { name: "Automated testing", alias: ["Vitest", "Jest", "Playwright", "Testcontainers", "Property-based testing"], level: 4 },
        { name: "Secure development", alias: ["Security", "JWT", "RBAC"], level: 4 }
      ]
    },
    {
      title: "Cloud and DevOps",
      skills: [
        { name: "AWS", alias: ["Lambda", "Serverless", "S3", "RDS", "API Gateway", "CloudFormation", "Rekognition"], level: 4 },
        { name: "Google Cloud Platform", alias: ["GCP", "Cloud Run", "BigQuery", "Vertex AI"], level: 4 },
        { name: "Cloudflare", alias: ["Workers", "Workflows", "R2", "AI Gateway", "RealtimeKit"], level: 4 },
        { name: "Oracle Cloud", alias: ["OCI", "OKE"], level: 3 },
        { name: "Docker", level: 5 },
        { name: "Kubernetes", alias: ["K8s", "Knative"], level: 4 },
        { name: "Terraform", alias: ["Infrastructure as code", "IaC"], level: 4 },
        { name: "CI/CD with GitHub Actions", alias: ["Continuous integration and delivery", "GitLab CI"], level: 4 },
        { name: "Observability", alias: ["OpenTelemetry", "Prometheus", "Jaeger", "SLOs"], level: 4 },
        { name: "Linux", level: 5 }
      ]
    },
    {
      title: "Data",
      skills: [
        { name: "PostgreSQL", alias: ["Relational databases"], level: 4 },
        { name: "MongoDB", level: 3 },
        { name: "SQLite", level: 3 },
        { name: "ORMs and query builders", alias: ["Prisma", "Kysely"], level: 3 },
        { name: "Data modelling", alias: ["Query optimisation"], level: 4 }
      ]
    }
  ],
  positions: [
    {
      title: "Full Stack Software Engineer (AI)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "Dec 2026",
      end: "present",
      startDate: "2026-12-01",
      location: "Remote",
      highlights: [
        "AI-generated progress message for families: a durable Workflow on Gemini Flash where progress, numbers and dates come from code, never from the model; a deterministic validator checks references, names and tone with one repair round, and names, phone numbers and taxpayer numbers are anonymised before the call.",
        "Eval with 11 golden cases and two LLM judges (Claude Opus) that confirm each other's findings, with per-call cost tracking and a per-run budget cap; eval-driven changes cut the runs with a severe error from 15 to 1 out of 33.",
        "Session recording on mobile phones and tablets: camera and microphone reacquired when the page returns to the foreground, modelled as a reducer invariant and covered by a test that walks 204,205 event sequences."
      ]
    },
    {
      title: "Full Stack Software Engineer (AI)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "Nov 2026",
      end: "Nov 2026",
      startDate: "2026-11-01",
      endDate: "2026-11-30",
      location: "Remote",
      highlights: [
        "AI intervention-plan generation shipped end to end in six parts: a five-step wizard, a dictated request transcribed asynchronously (202 plus callback), a reviewable draft and a time cap that cancels the model call.",
        "Live recording that survives network drops: automatic reconnection, microphone check and silence monitor, plus an idempotent script, dry run by default, that rebuilds recordings whose webhooks were lost.",
        "Individual and team activity reports, scoped by the viewer's permissions, with each child's progress by assessment."
      ]
    },
    {
      title: "Full Stack Software Engineer (AI)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "Oct 2026",
      end: "Oct 2026",
      startDate: "2026-10-01",
      endDate: "2026-10-31",
      location: "Remote",
      highlights: [
        "The team's agentic software factory in Claude Code: six roles (planner, prototyper, implementer, QA, security auditor and PR reviewer), each with its own model and effort; tested hooks block agent merges, pushes to main and PRs that skip the template. Later ported to Google Antigravity.",
        "Recorded and transcribed clinical intake, with form-fill suggestions extracted by an LLM (Gemini Flash, JSON Schema structured output), each grounded in the quoted speech and the moment it was said.",
        "Foundation of plan generation on Cloudflare Workflows: a strict Zod contract, input data in delimited blocks outside the system prompt, references retrieved from Vertex AI Search used only as inspiration, with copied text discarded, and each step optimised from 60–150 ms to fit the Workers 10 ms CPU limit."
      ]
    },
    {
      title: "Full Stack Software Engineer (AI)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "Aug 2026",
      end: "Sep 2026",
      startDate: "2026-08-19",
      endDate: "2026-09-30",
      location: "Remote",
      highlights: [
        "Live session broadcast and recording with Cloudflare RealtimeKit on a children's clinic platform: room creation, per-participant tokens, preset provisioning and teardown, all server-side.",
        "Recording written straight to Cloudflare R2, with automatic transcription and playback inside the session screen itself.",
        "Provider webhooks handled idempotently: overlapping events stopped creating two media records for one recording, and the retry the API itself asked for by answering 500 stopped being discarded as a duplicate.",
        "Access control requiring the child relationship to reach a recording, per-recording enablement, and listing by the viewer's timezone rather than the server's.",
        "Privacy by design: no patient name reaches the provider; the room is identified by the session id."
      ]
    },
    {
      title: "Senior Software Engineer",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Full-time",
      start: "Jul 2024",
      end: "May 2026",
      startDate: "2024-07-01",
      endDate: "2026-05-31",
      location: "Remote",
      highlights: [
        "Exam platform for colleges, with about 15 services in Node.js (Express), Go, React and PostgreSQL, connected through REST, MQTT and Pub/Sub.",
        "One platform instance per institution: about 20 on Knative over Kubernetes until 2025 and, in 2026, on Cloud Run, with tuned scaling, concurrency and probes.",
        "Delivery moved from GitLab to GitHub Actions, with keyless authentication to GCP (Workload Identity Federation), Artifact Registry, Skaffold and per-service release-please.",
        "Shared data layer in Go, with GORM and versioned, transactional migrations, plus a telemetry module with OpenTelemetry.",
        "Start of the multi-tenant version of the admin, the teacher front end and the class importer, with Cloud Scheduler in Terraform."
      ]
    },
    {
      title: "Mid-Level Software Engineer",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Full-time",
      start: "Jan 2022",
      end: "Jul 2024",
      startDate: "2022-01-01",
      endDate: "2024-07-31",
      location: "Remote",
      highlights: [
        "Full stack development of the teacher and student systems with Node.js (Express), PostgreSQL, MongoDB and React.",
        "Serverless question bank on AWS: TypeScript Lambdas behind API Gateway, Prisma on Aurora PostgreSQL Serverless, and duplicate-question detection by text similarity (pg_trgm with a GiST index).",
        "Facial biometrics for exams with AWS Rekognition on the backend and MediaPipe in the browser, which blocks a photo with no face.",
        "Event tracking in Go (Gin) published to Pub/Sub and aggregated in BigQuery, running on Knative.",
        "Real-time answer-sheet reading over MQTT, exam and answer-sheet export with QR codes to DOCX and PDF, and role-based access control with casbin and JWT."
      ]
    },
    {
      title: "Junior Software Engineer",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Full-time",
      start: "Jul 2021",
      end: "Jan 2022",
      startDate: "2021-07-01",
      endDate: "2022-01-31",
      location: "Remote",
      highlights: [
        "Developed new features and fixed software defects.",
        "Supported delivery cycles with a focus on quality and product stability."
      ]
    },
    {
      title: "Helpdesk Analyst",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Self-employed",
      start: "Mar 2021",
      end: "Jul 2021",
      startDate: "2021-03-01",
      endDate: "2021-07-31",
      location: "Remote",
      highlights: [
        "Supported students during online exam operations.",
        "Helped ensure service continuity and operational quality."
      ]
    },
    {
      title: "Full Stack Developer",
      company: "Early Denver",
      employment: "Full-time",
      start: "Dec 2018",
      end: "Dec 2019",
      startDate: "2018-12-01",
      endDate: "2019-12-31",
      location: "Brasilia, DF, Brazil (Remote)",
      highlights: [
        "Worked on full stack web feature development.",
        "Used Node.js, React.js and PostgreSQL in product delivery workflows.",
        "Collaborated remotely with the team to continuously evolve the application."
      ]
    },
    {
      title: "Junior Software Developer",
      company: "StutzLab",
      employment: "Full-time",
      start: "Jan 2018",
      end: "Nov 2018",
      startDate: "2018-01-01",
      endDate: "2018-11-30",
      location: "Sao Paulo, SP, Brazil (Remote)",
      highlights: [
        "Developed software features for web applications.",
        "Worked with PHP, JavaScript, MySQL, HTML and CSS to implement UI flows and business rules.",
        "Used Bootstrap to standardize interface components and speed up frontend delivery."
      ]
    },
    {
      title: "Web Developer",
      company: "Independent projects",
      employment: "Self-employed",
      start: "Nov 2010",
      end: "Dec 2017",
      startDate: "2010-11-01",
      endDate: "2017-12-31",
      location: "Remote",
      highlights: [
        "Built independent projects with HTML, CSS, PHP, MySQL and Nginx.",
        "Monetized digital products and content through Google AdSense."
      ]
    }
  ],
  projects: [
    {
      name: "CaseCellShop",
      context: "Agentic software factory · technical case study · 2026",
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
        "Beyond solving the challenge, the repository demonstrates an end-to-end agentic software factory: on Claude Code, one agent writes the tests without reading the implementation, another implements without being allowed to change them, and a read-only reviewer audits each part; hooks stop any agent that leaves its role's files.",
        "Every acceptance criterion in the spec has an ID cited by the test that proves it; CI publishes the criterion × test table and runs CodeQL, property-based tests and integration tests against PostgreSQL and an SQS-compatible queue (ElasticMQ).",
        "Backend between an online shop and a legacy ERP: checkout answers 202 and the order moves through a transactional outbox and an SQS queue to a worker with full-jitter retry, DLQ and reconciliation; a duplicate message or a worker killed mid-call never bills twice.",
        "Atomic, idempotent stock reservation keyed by `Idempotency-Key`: 50 concurrent checkouts against a stock of 5 accept exactly 5. Storefront cache with single-flight and stale-if-error.",
        "Observability with OpenTelemetry and Jaeger, Prometheus-format metrics, SLOs and burn-rate alerts in PromQL, with runbooks."
      ]
    },
    {
      name: "Local AI for coding agents",
      context: "Personal project · 2026",
      repository: "https://github.com/roneyrogerio",
      stack: [
        "Ollama",
        "llama.cpp",
        "Go",
        "Python",
        "Linux"
      ],
      highlights: [
        "Self-hosted LLM server with Ollama and llama.cpp, serving GitHub Copilot agents in VS Code.",
        "Custom eval to pick the model for each agent: generated code is compiled and run against hidden tests in Go, TypeScript and Flutter, with invented-API traps and tool-calling agent scenarios; in Go, the chosen model passed 95% of the tasks, against 48–56% for the rejected ones.",
        "Go proxy between the editor and Ollama that adjusts the agent's prompt, applies each model's sampling settings and warms the cache before every new chat, cutting the first response from 45–60 s to about 8 s.",
        "Configuration chosen by measurement in real agent sessions: inference backend, context size and memory use."
      ]
    },
    {
      name: "Soltar Pipa",
      context: "Personal project · real-time multiplayer",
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
        "Authoritative Go server: all flight physics and line-versus-line duelling run server-side, with the browser only rendering and sending inputs, which removes the client-side cheating surface.",
        "Custom binary WebSocket protocol, little endian, with a reference frame written by Go and decoded by the TypeScript client test: changing one side without the other breaks the build.",
        "Interest management that treats each player as a line segment, hand to kite, on a 48 m spatial grid with a 120 m radius and hysteresis: 12 µs per player, zero allocation.",
        "Profile-guided optimisation: a sorted sweep replacing all-pairs comparison (28 ms to ~1 ms per tick) and quickselect replacing sorting in per-send kite selection (16% to 2.4% of tick CPU).",
        "Purpose-built load test with 5,000 concurrent WebSockets, no connection failures or drops; production runs the room at 140 flyers and 15 frames per second, a limit set by the 10 Mbps load balancer rather than by CPU.",
        "Runs on Knative over Kubernetes with two services and two domains, images on GHCR and automated versioning through release-please."
      ]
    },
    {
      name: "Multilingual CV",
      context: "Personal project",
      repository: "https://github.com/roneyrogerio/curriculum",
      url: "https://roneyrogerio.dev",
      stack: [
        "Astro",
        "TypeScript",
        "Node.js 24",
        "Docker",
        "GitHub Actions",
        "OpenAI API",
        "Kubernetes",
        "Knative"
      ],
      highlights: [
        "Résumé tailoring to a job posting with an LLM (OpenAI API with Structured Outputs): the model receives identified facts and returns only selection, order and wording; employer, dates and links come from the source.",
        "Automatic verification of every rewritten sentence against its source, rejecting any technology or number the fact does not state.",
        "Multilingual static site with a reading version and an A4 print version, plus PDF and DOCX exporters validated against an ATS parsing simulator.",
        "Automated deployment through GitHub Actions on every release, with versioning and changelog by release-please and a multi-architecture image (`linux/amd64` and `linux/arm64`) published to GitHub Container Registry.",
        "Runs as a Knative Service on Kubernetes (Oracle Kubernetes Engine), with a dedicated namespace and custom domain mapping."
      ]
    },
    {
      name: "Receitex",
      context: "Personal project · unmaintained, still online",
      url: "https://receitex.com.br",
      stack: ["WordPress", "PHP", "React", "OpenAI API", "MySQL", "Docker", "Kubernetes", "Knative"],
      highlights: [
        "Recipe site with a plugin of its own, CulinAI: a React panel inside the WordPress admin that generates a whole recipe (title, ingredients with fractions, method, categories and tags) and publishes it as a post.",
        "Text and dish photo generated by AI, with the image uploaded to the media library through the plugin's own REST routes.",
        "Packaged into a container from the official WordPress image, running as a Knative Service on Kubernetes, with MySQL, its own domain and TLS.",
        "No longer maintained, and online on purpose: it is the record of a whole site written by AI back when that was new. The images are from the first generation of those models: recognisable as the right dish, and visibly short of what is produced today."
      ]
    },
    {
      name: "Pipefy Client Management API",
      context: "Personal project · 2026",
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
        "REST API in Go with Gin and SQLite persistence, for client records and invested-assets processing.",
        "GraphQL integration with Pipefy and webhook intake with idempotency control: the same event delivered twice is not processed twice.",
        "Distributed tracing with OpenTelemetry and Jaeger, and a complete local environment in Docker Compose (GraphQL mock, collector and hot-reloading API) brought up with one command.",
        "The same router serves local HTTP and AWS Lambda through API Gateway proxy integration, with automated tests over the routes."
      ]
    },
    {
      name: "42 São Paulo projects",
      context: "C, C++ and Assembly · 2020–2021",
      repository: "https://github.com/roneyrogerio",
      stack: [
        "C",
        "C++",
        "Assembly",
        "POSIX system calls",
        "Docker",
        "NGINX"
      ],
      highlights: [
        "minishell: a Linux shell in C with pipelines, redirections, quoting, environment variables, signals and built-ins, without a lexer library.",
        "cub3D: a pseudo-3D raycasting game in C, with the engine extracted into its own library.",
        "Libraries written from scratch: the C standard library (libft, ft_printf and get_next_line), libc functions in Assembly (libasm) and BMP image reading and writing (libbmp).",
        "ft_server and ft_services: NGINX, PHP, MySQL and WordPress set up from scratch in Docker, and services orchestrated in containers."
      ]
    }
  ],
  education: [
    {
      institution: "UNOPAR — Universidade Norte do Parana",
      degree: "Technology degree in Systems Analysis and Development",
      period: "Jan 2022 — Dec 2023",
      note: "Final grade 9.5/10",
      url: "/certificados/diploma.png"
    },
    {
      institution: "42 Sao Paulo",
      degree: "Technical education in Software Engineering",
      period: "2020 — 2021"
    }
  ],
  certifications: [
    {
      name: "Claude Academy: Claude 101",
      issuer: "Anthropic",
      issued: "Dec 2026",
      credentialId: "105004a8650d8f1f1ed5fa6a8edddd34",
      url: "https://academy.claude.com/verify/105004a8650d8f1f1ed5fa6a8edddd34"
    },
    {
      name: "Claude Academy: Claude Code 101",
      issuer: "Anthropic",
      issued: "Dec 2026",
      credentialId: "9414c7c03522e1940dc41d03b3ea7f55",
      url: "https://academy.claude.com/verify/9414c7c03522e1940dc41d03b3ea7f55"
    },
    {
      name: "Next.js App Router Fundamentals",
      issuer: "Vercel",
      issued: "Aug 2026",
      credentialId: "dashboard-app",
      url: "https://nextjs.org/learn/certificate?course=dashboard-app&user=169196&certId=dashboard-app-169196-1786987870264"
    },
    {
      name: "React Foundations for Next.js",
      issuer: "Vercel",
      issued: "Aug 2026",
      credentialId: "react-foundations",
      url: "https://nextjs.org/learn/certificate?course=react-foundations&user=169196&certId=react-foundations-169196-1785884720767"
    },
    {
      name: "Programming with Google Go Specialization",
      issuer: "University of California, Irvine",
      issued: "May 2026",
      credentialId: "2UUQCPO9MST7",
      url: "https://www.coursera.org/account/accomplishments/specialization/2UUQCPO9MST7"
    },
    {
      name: "Concurrency in Go",
      issuer: "University of California, Irvine",
      issued: "May 2026",
      credentialId: "M2EKXK59LHYI",
      url: "https://www.coursera.org/account/accomplishments/certificate/M2EKXK59LHYI"
    },
    {
      name: "Functions, Methods, and Interfaces in Go",
      issuer: "University of California, Irvine",
      issued: "May 2026",
      credentialId: "WIEGNHPO8TBM",
      url: "https://www.coursera.org/account/accomplishments/certificate/WIEGNHPO8TBM"
    },
    {
      name: "Getting Started with Go",
      issuer: "University of California, Irvine",
      issued: "May 2026",
      credentialId: "KFGD3IF75I0Q",
      url: "https://www.coursera.org/account/accomplishments/certificate/KFGD3IF75I0Q"
    }
  ],
  courses: [
    {
      name: "Introduction to the Python Language",
      issuer: "Unopar",
      workload: "15 h",
      period: "first half of 2023",
      url: "/certificados/introducao-a-linguagem-python.pdf"
    },
    {
      name: "Introduction to Data Analysis with Python",
      issuer: "Unopar",
      workload: "15 h",
      period: "first half of 2023",
      url: "/certificados/introducao-a-analise-de-dados-com-python.pdf"
    },
    {
      name: "Data Structures in Python",
      issuer: "Unopar",
      workload: "10 h",
      period: "first half of 2023",
      url: "/certificados/estruturas-de-dados-em-python.pdf"
    }
  ],
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Basic (A2)" }
  ],
  keywords: [
    "Software Engineer",
    "Backend Engineer",
    "Back-end Developer",
    "Backend Developer",
    "Frontend Engineer",
    "Front-end Developer",
    "Full Stack Engineer",
    "Full Stack Developer",
    "Go Developer",
    "Golang Developer",
    "Artificial intelligence",
    "Generative AI",
    "AI-assisted development",
    "Distributed systems",
    "Scalability",
    "SQL",
    "NoSQL",
    "Amazon Web Services",
    "High availability",
    "Reliability",
    "Code review",
    "Agile",
    "Scrum"
  ],
  labels: {
    summary: "Professional summary",
    skills: "Technical skills",
    experience: "Professional experience",
    projects: "Projects",
    education: "Education",
    certifications: "Certifications",
    certificate: "certificate",
    diploma: "diploma",
    courses: "Additional courses",
    languages: "Languages",
    links: "Contact",
    keywords: "Additional skills",
    targetRole: "Target role",
    print: "Print version",
    printShort: "Print",
    printAction: "Print or save as PDF",
    tailor: "Tailor to a job",
    backToSite: "Back to CV",
    repository: "Repository",
    liveSite: "Live at",
    present: "present",
    languageSwitch: "Language selector",
    languageName: "EN-GB",
    languageLabel: "English (UK)",
    gateNote: "Full CV in British English",
    gateSuggested: "suggested",
    skipToContent: "Skip to content",
    skillLevel: "Level",
    printHint: "Single-column A4 layout, optimised for ATS parsing.",
    themeLabel: "Theme",
    themeLight: "Light",
    themeDark: "Dark",
  }
};
