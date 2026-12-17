import { contact } from "./site";
import type { CV } from "./types";

/*
 * European Portuguese, which is not the Brazilian file with a flag changed.
 *
 * The two share a language and not a vocabulary. A team is an "equipa", a
 * file a "ficheiro", a user an "utilizador", a container a "contentor", and
 * seniority is spelled with an acute rather than a circumflex. A Portuguese
 * recruiter reads the Brazilian spelling as foreign the way an English one
 * reads "organization" — understood, and visibly from somewhere else.
 *
 * Kept as its own file rather than generated from the other, because the
 * differences are editorial and not mechanical: "pleno" has no Portuguese
 * equivalent and becomes "intermédio", "salvar em PDF" becomes "guardar", and
 * a first pass by find-and-replace turned "containers" into a word that does
 * not exist.
 */
export const ptPt: CV = {
  locale: "pt-pt",
  lang: "pt-PT",
  hreflang: "pt-PT",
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
    "Currículo de Roney de Oliveira, Software Engineer com 8 anos em Node.js, TypeScript, Go, React, AWS e Kubernetes, IA em produção e engenharia agêntica. Disponível para funções remotas.",
  summary: [
    "Engenheiro de software com 8 anos de experiência em backend e full stack, com Node.js, TypeScript, Go, React e PostgreSQL. Desenvolvo e mantenho APIs, microsserviços e processamento assíncrono com filas na AWS, no GCP e na Cloudflare, com atenção à idempotência e à observabilidade.",
    "Também coloco funcionalidades de IA em produção, com LLMs, saídas estruturadas em JSON Schema, validação das respostas em código, anonimização de dados pessoais e evals com LLM como juiz.",
    "Trabalho com fábricas de software agênticas de ponta a ponta, do desenho dos agentes, hooks e controlos de CI no Claude Code à entrega diária através delas, em projetos de clientes e próprios. Os agentes planeiam, escrevem os testes antes do código, implementam, revêem e auditam a segurança, e o merge é sempre decidido por uma pessoa."
  ],
  contact,
  skillGroups: [
    {
      title: "IA e engenharia agêntica",
      skills: [
        { name: "Engenharia agêntica", alias: ["Fábrica de software agêntica", "Agentic SDLC", "Spec-Driven Development"], level: 4 },
        { name: "Claude Code", alias: ["Subagentes, skills e hooks", "MCP"], level: 5 },
        { name: "Integração de LLMs", alias: ["OpenAI", "Gemini", "Claude"], level: 4 },
        { name: "Engenharia de prompt", level: 4 },
        { name: "Saídas estruturadas", alias: ["Structured Outputs", "JSON Schema"], level: 4 },
        { name: "Avaliação de LLMs", alias: ["Evals", "LLM como juiz"], level: 4 },
        { name: "Guardrails de LLM", alias: ["Validação de saída", "Anonimização de dados pessoais"], level: 4 },
        { name: "LLMs locais", alias: ["Ollama", "llama.cpp"], level: 4 }
      ]
    },
    {
      title: "Linguagens e frameworks",
      skills: [
        { name: "Go", alias: ["Golang"], level: 5 },
        { name: "TypeScript", level: 4 },
        { name: "Node.js", level: 4 },
        { name: "JavaScript", level: 4 },
        { name: "Express", level: 4 },
        { name: "React", level: 4 },
        { name: "Next.js", alias: ["App Router"], level: 4 },
        { name: "PHP", level: 4 },
        { name: "C e C++", level: 3 },
        { name: "Python", level: 2 }
      ]
    },
    {
      title: "Backend e arquitetura",
      skills: [
        { name: "Microsserviços", alias: ["Microservices"], level: 5 },
        { name: "APIs REST", alias: ["REST APIs", "OpenAPI"], level: 5 },
        { name: "GraphQL", level: 3 },
        { name: "Mensagens e filas", alias: ["Amazon SQS", "Google Pub/Sub", "Arquitetura orientada a eventos"], level: 4 },
        { name: "Processamento assíncrono", alias: ["Outbox", "Retry", "DLQ"], level: 4 },
        { name: "Idempotência", alias: ["Idempotency", "Concorrência"], level: 4 },
        { name: "Webhooks", level: 4 },
        { name: "Tempo real", alias: ["WebSocket", "Server-Sent Events", "SSE", "MQTT"], level: 4 },
        { name: "Testes automatizados", alias: ["Vitest", "Jest", "Playwright", "Testcontainers", "Testes de propriedade"], level: 4 },
        { name: "Desenvolvimento seguro", alias: ["Segurança", "JWT", "RBAC"], level: 4 }
      ]
    },
    {
      title: "Cloud e DevOps",
      skills: [
        { name: "AWS", alias: ["Lambda", "Serverless", "S3", "RDS", "API Gateway", "CloudFormation", "Rekognition"], level: 4 },
        { name: "Google Cloud Platform", alias: ["GCP", "Cloud Run", "BigQuery", "Vertex AI"], level: 4 },
        { name: "Cloudflare", alias: ["Workers", "Workflows", "R2", "AI Gateway", "RealtimeKit"], level: 4 },
        { name: "Oracle Cloud", alias: ["OCI", "OKE"], level: 3 },
        { name: "Docker", level: 5 },
        { name: "Kubernetes", alias: ["K8s", "Knative"], level: 4 },
        { name: "Terraform", alias: ["Infraestrutura como código", "IaC"], level: 4 },
        { name: "CI/CD com GitHub Actions", alias: ["Integração e entrega contínuas", "GitLab CI"], level: 4 },
        { name: "Observabilidade", alias: ["OpenTelemetry", "Prometheus", "Jaeger", "SLOs"], level: 4 },
        { name: "Linux", level: 5 }
      ]
    },
    {
      title: "Dados",
      skills: [
        { name: "PostgreSQL", alias: ["Bases de dados relacionais"], level: 4 },
        { name: "MongoDB", level: 3 },
        { name: "SQLite", level: 3 },
        { name: "ORMs e query builders", alias: ["Prisma", "Kysely"], level: 3 },
        { name: "Modelação de dados", alias: ["Otimização de consultas"], level: 4 }
      ]
    }
  ],
  positions: [
    {
      title: "Engenheiro de Software Full Stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "dez/2026",
      end: "atual",
      startDate: "2026-12-01",
      location: "Remoto",
      highlights: [
        "Mensagem de evolução para a família gerada por IA: Workflow durável com Gemini Flash em que progresso, números e datas vêm do código, nunca do modelo; um validador determinístico verifica referências, nomes e tom, com uma ronda de reparação, e nomes, telefones e CPF são anonimizados antes da chamada.",
        "Eval com 11 casos de ouro e dois juízes LLM (Claude Opus) que confirmam os achados um do outro, com custo medido por chamada e limite por execução; os ajustes guiados pelo eval levaram as execuções com erro grave de 15 para 1, em 33.",
        "Gravação de sessões no telemóvel e no tablet: câmara e microfone religados quando a página volta ao primeiro plano, como invariante de um reducer coberto por um teste que percorre 204.205 sequências de eventos."
      ]
    },
    {
      title: "Engenheiro de Software Full Stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "nov/2026",
      end: "nov/2026",
      startDate: "2026-11-01",
      endDate: "2026-11-30",
      location: "Remoto",
      highlights: [
        "Geração de plano de intervenção por IA entregue de ponta a ponta em seis partes: assistente de cinco passos, pedido ditado e transcrito de forma assíncrona (202 com callback), rascunho revisável e limite de tempo que cancela a chamada ao modelo.",
        "Gravação ao vivo à prova de quebras de rede: reconexão automática, teste de microfone e monitor de silêncio, e um script idempotente, com dry run por omissão, que reconstrói as gravações cujos webhooks se perderam.",
        "Relatório de atividade individual e de equipa, com âmbito definido pelas permissões de quem consulta e a evolução de cada criança por avaliação."
      ]
    },
    {
      title: "Engenheiro de Software Full Stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "out/2026",
      end: "out/2026",
      startDate: "2026-10-01",
      endDate: "2026-10-31",
      location: "Remoto",
      highlights: [
        "Fábrica de software agêntica da equipa no Claude Code: seis papéis (planeador, prototipador, implementador, QA, auditor de segurança e revisor de PR), cada um com modelo e esforço próprios; hooks testados bloqueiam merge por agente, push para a main e PR fora do template. Depois, portado para o Google Antigravity.",
        "Anamnese gravada e transcrita, com sugestões de preenchimento do formulário extraídas por LLM (Gemini Flash, saída estruturada por JSON Schema), cada uma ancorada no excerto citado e no instante em que foi dito.",
        "Base da geração de plano em Cloudflare Workflows: contrato Zod estrito, dados de entrada em blocos delimitados fora do prompt de sistema, referências obtidas no Vertex AI Search usadas só como inspiração, com descarte do texto copiado delas, e cada passo otimizado de 60–150 ms para caber nos 10 ms de CPU do Workers."
      ]
    },
    {
      title: "Engenheiro de Software Full Stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "ago/2026",
      end: "set/2026",
      startDate: "2026-08-19",
      endDate: "2026-09-30",
      location: "Remoto",
      highlights: [
        "Transmissão ao vivo e gravação de sessões com Cloudflare RealtimeKit numa plataforma de clínica infantil: criação da sala, emissão de token por participante, provisionamento de presets e encerramento ao fim, tudo no servidor.",
        "Gravação escrita direto no Cloudflare R2, com transcrição automática e reprodução na própria tela da sessão.",
        "Webhooks do provedor tratados com idempotência: eventos sobrepostos deixaram de criar dois registros de mídia para a mesma gravação, e o reenvio que a própria API pediu ao responder 500 deixou de ser descartado como duplicata.",
        "Controle de acesso exigindo vínculo com a criança para alcançar uma gravação, liberação gravação a gravação, e listagem pelo fuso de quem olha em vez do fuso do servidor.",
        "Privacidade por desenho: nenhum nome de paciente é enviado ao provedor; a sala é identificada pelo id da sessão."
      ]
    },
    {
      title: "Engenheiro de Software Sénior",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Tempo inteiro",
      start: "jul/2024",
      end: "mai/2026",
      startDate: "2024-07-01",
      endDate: "2026-05-31",
      location: "Remoto",
      highlights: [
        "Plataforma de avaliações para instituições de ensino, com cerca de 15 serviços em Node.js (Express), Go, React e PostgreSQL, integrados por REST, MQTT e Pub/Sub.",
        "Uma instância da plataforma por instituição: cerca de 20 em Knative sobre Kubernetes até 2025 e, em 2026, no Cloud Run, com escala, concorrência e probes ajustadas.",
        "Entrega migrada do GitLab para o GitHub Actions, com autenticação no GCP sem chave (Workload Identity Federation), Artifact Registry, Skaffold e release-please por serviço.",
        "Camada de dados partilhada em Go, com GORM e migrações versionadas e transacionais, e módulo de telemetria com OpenTelemetry.",
        "Início da versão multi-tenant do admin, do front-end de professor e do importador de turmas, com Cloud Scheduler em Terraform."
      ]
    },
    {
      title: "Engenheiro de Software Intermédio",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Tempo inteiro",
      start: "jan/2022",
      end: "jul/2024",
      startDate: "2022-01-01",
      endDate: "2024-07-31",
      location: "Remoto",
      highlights: [
        "Desenvolvimento full stack dos sistemas de professor e aluno, com Node.js (Express), PostgreSQL, MongoDB e React.",
        "Banco de questões serverless na AWS: Lambdas em TypeScript por detrás do API Gateway, Prisma sobre Aurora PostgreSQL Serverless e deteção de questões duplicadas por semelhança de texto (pg_trgm com índice GiST).",
        "Biometria facial nas provas com AWS Rekognition no backend e MediaPipe no navegador, que bloqueia a fotografia sem rosto.",
        "Registo de eventos em Go (Gin) publicado no Pub/Sub e consolidado no BigQuery, a correr em Knative.",
        "Leitura da folha de respostas em tempo real por MQTT, exportação de prova e folha de respostas com código QR em DOCX e PDF, e controlo de acesso por papel com casbin e JWT."
      ]
    },
    {
      title: "Engenheiro de Software Júnior",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Tempo inteiro",
      start: "jul/2021",
      end: "jan/2022",
      startDate: "2021-07-01",
      endDate: "2022-01-31",
      location: "Remoto",
      highlights: [
        "Desenvolvimento de funcionalidades e correção de bugs.",
        "Participação no ciclo de entrega com foco em qualidade e estabilidade do software."
      ]
    },
    {
      title: "Analista de Helpdesk",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Autónomo",
      start: "mar/2021",
      end: "jul/2021",
      startDate: "2021-03-01",
      endDate: "2021-07-31",
      location: "Remoto",
      highlights: [
        "Atendimento aos alunos durante a aplicação de provas online.",
        "Suporte operacional para garantir continuidade e qualidade do serviço."
      ]
    },
    {
      title: "Desenvolvedor Full Stack",
      company: "Early Denver",
      employment: "Tempo inteiro",
      start: "dez/2018",
      end: "dez/2019",
      startDate: "2018-12-01",
      endDate: "2019-12-31",
      location: "Brasília, DF, Brasil (Remoto)",
      highlights: [
        "Desenvolvimento full stack de funcionalidades web.",
        "Trabalho com Node.js, React.js e PostgreSQL no ciclo de entrega de produto.",
        "Colaboração remota com o time para evolução contínua da aplicação."
      ]
    },
    {
      title: "Desenvolvedor de Software Júnior",
      company: "StutzLab",
      employment: "Tempo inteiro",
      start: "jan/2018",
      end: "nov/2018",
      startDate: "2018-01-01",
      endDate: "2018-11-30",
      location: "São Paulo, SP, Brasil (Remoto)",
      highlights: [
        "Desenvolvimento de funcionalidades para aplicações web.",
        "Trabalho com PHP, JavaScript, MySQL, HTML e CSS na implementação de telas e regras de negócio.",
        "Uso de Bootstrap para padronização de interface e ganho de produtividade no frontend."
      ]
    },
    {
      title: "Desenvolvedor Web",
      company: "Projetos próprios",
      employment: "Autónomo",
      start: "nov/2010",
      end: "dez/2017",
      startDate: "2010-11-01",
      endDate: "2017-12-31",
      location: "Remoto",
      highlights: [
        "Desenvolvimento de projetos próprios com HTML, CSS, PHP, MySQL e Nginx.",
        "Monetização de produtos e conteúdo digital por meio do Google AdSense."
      ]
    }
  ],
  projects: [
    {
      name: "CaseCellShop",
      context: "Fábrica de software agêntica · estudo de caso técnico · 2026",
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
        "Além de resolver o desafio, o repositório demonstra uma fábrica de software agêntica de ponta a ponta: no Claude Code, um agente escreve os testes sem ler a implementação, outro implementa sem os poder alterar e um revisor só de leitura audita cada parte; hooks bloqueiam o agente que sai dos ficheiros do seu papel.",
        "Cada critério de aceitação da especificação tem um ID citado pelo teste que o prova; o CI publica a tabela critério × teste e corre CodeQL, testes de propriedade e de integração contra PostgreSQL e uma fila compatível com SQS (ElasticMQ).",
        "Backend entre uma loja online e um ERP legado: o checkout responde 202 e a encomenda segue por outbox transacional e fila SQS até um worker com retry com full jitter, DLQ e reconciliação; uma mensagem duplicada ou um worker morto a meio da chamada não geram segunda fatura.",
        "Reserva de stock atómica e idempotente pela `Idempotency-Key`: 50 checkouts simultâneos com stock de 5 aceitam exatamente 5. Montra com cache single-flight e stale-if-error.",
        "Observabilidade com OpenTelemetry e Jaeger, métricas no formato do Prometheus, SLOs e alertas de burn rate em PromQL, com runbooks."
      ]
    },
    {
      name: "IA local para agentes de código",
      context: "Projeto pessoal · 2026",
      repository: "https://github.com/roneyrogerio",
      stack: [
        "Ollama",
        "llama.cpp",
        "Go",
        "Python",
        "Linux"
      ],
      highlights: [
        "Servidor de LLMs auto-alojado com Ollama e llama.cpp, a servir os agentes do GitHub Copilot no VS Code.",
        "Avaliação própria para escolher o modelo de cada agente: o código gerado é compilado e testado contra testes ocultos em Go, TypeScript e Flutter, com armadilhas de API inventada e cenários de agente com ferramentas; em Go, o modelo escolhido passou em 95% das tarefas, contra 48–56% dos descartados.",
        "Proxy em Go entre o editor e o Ollama, que ajusta o prompt do agente, aplica a amostragem de cada modelo e aquece a cache antes de cada nova conversa: a primeira resposta desceu de 45–60 s para cerca de 8 s.",
        "Configuração escolhida por medição em sessões reais de agente: backend de inferência, tamanho de contexto e uso de memória."
      ]
    },
    {
      name: "Soltar Pipa",
      context: "Projeto pessoal · multijogador em tempo real",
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
        "Servidor autoritativo em Go: toda a física de voo e o duelo entre linhas correm no servidor, e o navegador apenas desenha e envia os controlos, o que remove a superfície de batota no cliente.",
        "Protocolo binário próprio sobre WebSocket, little endian, com frame de referência gravado pelo Go e decodificado pelo teste do cliente em TypeScript: mudar um lado sem o outro quebra a build.",
        "Área de interesse que trata cada jogador como um segmento de reta, da mão até a pipa, em grade espacial de 48 m com raio de 120 m e histerese: 12 µs por jogador, sem alocação.",
        "Otimização guiada por perfil: varrimento ordenada no lugar da comparação de todos os pares (28 ms para ~1 ms por tick) e quickselect no lugar de ordenação na seleção de pipas por envio (16% para 2,4% da CPU do tick).",
        "Teste de carga próprio com 5.000 WebSockets simultâneos, sem falha de conexão nem expulsão; em produção a sala roda com 140 voadores a 15 fotogramas por segundo, limite definido pela banda do balanceador de 10 Mbps, e não pela CPU.",
        "Produção em Knative sobre Kubernetes, com dois serviços e dois domínios, imagens no GHCR e versionamento automatizado por release-please."
      ]
    },
    {
      name: "Currículo multilingue",
      context: "Projeto pessoal",
      repository: "https://github.com/roneyrogerio/curriculum",
      url: "https://roneyrogerio.dev",
      stack: [
        "Astro",
        "TypeScript",
        "Node.js 24",
        "Docker",
        "GitHub Actions",
        "API da OpenAI",
        "Kubernetes",
        "Knative"
      ],
      highlights: [
        "Adaptação do currículo a uma vaga por LLM (API da OpenAI com Structured Outputs): o modelo recebe fatos identificados e devolve só seleção, ordem e redação; empregador, datas e links vêm da fonte.",
        "Verificação automática de cada frase reescrita contra sua origem, recusando tecnologia ou número que o fato não afirme.",
        "Site estático multilingue com versão de leitura e versão de impressão A4, mais exportadores de PDF e DOCX validados contra um simulador de parsing de ATS.",
        "Deploy automatizado por GitHub Actions a cada release, com versionamento e changelog por release-please e imagem multi-arquitetura (`linux/amd64` e `linux/arm64`) no GitHub Container Registry.",
        "Execução como Knative Service sobre Kubernetes (Oracle Kubernetes Engine), com namespace dedicado e domínio customizado."
      ]
    },
    {
      name: "Receitex",
      context: "Projeto pessoal · sem manutenção, ainda disponível",
      url: "https://receitex.com.br",
      stack: ["WordPress", "PHP", "React", "API da OpenAI", "MySQL", "Docker", "Kubernetes", "Knative"],
      highlights: [
        "Site de receitas com plugin próprio, o CulinAI: um painel em React dentro do admin do WordPress que gera a receita inteira (título, ingredientes com frações, modo de preparo, categorias e tags) e a publica como post.",
        "Texto e foto do prato gerados por IA, com a imagem enviada à biblioteca de mídia por rotas REST próprias do plugin.",
        "Empacotado em contentor a partir da imagem oficial do WordPress, a correr como Knative Service sobre Kubernetes, com MySQL, domínio próprio e TLS.",
        "Não é mais mantido, e continua disponível de propósito: é o registro de um site inteiro escrito por IA quando isso ainda era novidade. As imagens são da primeira geração dos modelos: reconhecíveis como o prato certo, e visivelmente aquém do que se produz hoje."
      ]
    },
    {
      name: "Pipefy Client Management API",
      context: "Projeto pessoal · 2026",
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
        "API REST em Go com Gin e persistência em SQLite, para registo de clientes e processamento de patrimônio investido.",
        "Integração GraphQL com o Pipefy e recebimento de webhooks com controle de idempotência: o mesmo evento entregue duas vezes não é processado duas vezes.",
        "Rastreamento distribuído com OpenTelemetry e Jaeger, e ambiente local completo em Docker Compose (mock GraphQL, coletor e API com recarga automática) subindo com um comando.",
        "O mesmo roteador serve HTTP local e AWS Lambda por proxy integration do API Gateway, com testes automatizados cobrindo as rotas."
      ]
    },
    {
      name: "Projetos da 42 São Paulo",
      context: "C, C++ e Assembly · 2020–2021",
      repository: "https://github.com/roneyrogerio",
      stack: [
        "C",
        "C++",
        "Assembly",
        "Chamadas de sistema POSIX",
        "Docker",
        "NGINX"
      ],
      highlights: [
        "minishell: terminal Linux em C com pipelines, redirecionamentos, aspas, variáveis de ambiente, sinais e built-ins, sem biblioteca de lexer.",
        "cub3D: jogo pseudo-3D por raycasting em C, com o motor extraído para uma biblioteca própria.",
        "Bibliotecas escritas de raiz: a libc em C (libft, ft_printf e get_next_line), funções da libc em Assembly (libasm) e leitura e escrita de imagens BMP (libbmp).",
        "ft_server e ft_services: NGINX, PHP, MySQL e WordPress configurados de raiz em Docker, e serviços orquestrados em contentores."
      ]
    }
  ],
  education: [
    {
      institution: "UNOPAR — Universidade Norte do Paraná",
      degree: "CST em Análise e Desenvolvimento de Sistemas",
      period: "jan/2022 — dez/2023",
      note: "Nota final 9,5",
      url: "/certificados/diploma.png"
    },
    {
      institution: "42 São Paulo",
      degree: "Ensino técnico em Engenharia de Software",
      period: "2020 — 2021"
    }
  ],
  certifications: [
    {
      name: "Claude Academy: Claude 101",
      issuer: "Anthropic",
      issued: "dez/2026",
      credentialId: "105004a8650d8f1f1ed5fa6a8edddd34",
      url: "https://academy.claude.com/verify/105004a8650d8f1f1ed5fa6a8edddd34"
    },
    {
      name: "Claude Academy: Claude Code 101",
      issuer: "Anthropic",
      issued: "dez/2026",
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
      issued: "mai/2026",
      credentialId: "2UUQCPO9MST7",
      url: "https://www.coursera.org/account/accomplishments/specialization/2UUQCPO9MST7"
    },
    {
      name: "Concurrency in Go",
      issuer: "University of California, Irvine",
      issued: "mai/2026",
      credentialId: "M2EKXK59LHYI",
      url: "https://www.coursera.org/account/accomplishments/certificate/M2EKXK59LHYI"
    },
    {
      name: "Functions, Methods, and Interfaces in Go",
      issuer: "University of California, Irvine",
      issued: "mai/2026",
      credentialId: "WIEGNHPO8TBM",
      url: "https://www.coursera.org/account/accomplishments/certificate/WIEGNHPO8TBM"
    },
    {
      name: "Getting Started with Go",
      issuer: "University of California, Irvine",
      issued: "mai/2026",
      credentialId: "KFGD3IF75I0Q",
      url: "https://www.coursera.org/account/accomplishments/certificate/KFGD3IF75I0Q"
    }
  ],
  courses: [
    {
      name: "Introdução à Linguagem Python",
      issuer: "Unopar",
      workload: "15 h",
      period: "1º semestre de 2023",
      url: "/certificados/introducao-a-linguagem-python.pdf"
    },
    {
      name: "Introdução à Análise de Dados com Python",
      issuer: "Unopar",
      workload: "15 h",
      period: "1º semestre de 2023",
      url: "/certificados/introducao-a-analise-de-dados-com-python.pdf"
    },
    {
      name: "Estruturas de Dados em Python",
      issuer: "Unopar",
      workload: "10 h",
      period: "1º semestre de 2023",
      url: "/certificados/estruturas-de-dados-em-python.pdf"
    }
  ],
  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Básico (A2)" }
  ],
  keywords: [
    "Engenheiro de Software",
    "Software Engineer",
    "Desenvolvedor Back-end",
    "Desenvolvedor Backend",
    "Backend Engineer",
    "Desenvolvedor Front-end",
    "Desenvolvedor Frontend",
    "Frontend Engineer",
    "Desenvolvedor Full Stack",
    "Full Stack Engineer",
    "Inteligência artificial",
    "IA generativa",
    "Desenvolvimento assistido por IA",
    "Sistemas distribuídos",
    "Escalabilidade",
    "SQL",
    "NoSQL",
    "Amazon Web Services",
    "Alta disponibilidade",
    "Confiabilidade",
    "Revisão de código",
    "Metodologias ágeis",
    "Scrum"
  ],
  labels: {
    summary: "Resumo profissional",
    skills: "Competências técnicas",
    experience: "Experiência profissional",
    projects: "Projetos",
    education: "Formação académica",
    certifications: "Certificações",
    certificate: "certificado",
    diploma: "diploma",
    courses: "Formação complementar",
    languages: "Idiomas",
    links: "Contato",
    keywords: "Competências adicionais",
    targetRole: "Cargo pretendido",
    print: "Versão para impressão",
    printShort: "Imprimir",
    printAction: "Imprimir ou guardar em PDF",
    tailor: "Adaptar a uma vaga",
    backToSite: "Voltar ao currículo",
    repository: "Repositório",
    liveSite: "Disponível em",
    present: "atual",
    languageSwitch: "Seletor de idioma",
    languageName: "PT-PT",
    languageLabel: "Português (Portugal)",
    gateNote: "Currículo completo em português europeu",
    gateSuggested: "sugerido",
    skipToContent: "Ir para o conteúdo",
    skillLevel: "Nível",
    printHint: "Layout A4 de coluna única, otimizado para leitura por ATS.",
    themeLabel: "Tema",
    themeLight: "Claro",
    themeDark: "Escuro",
  }
};
