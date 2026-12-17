import { contact } from "./site";
import type { CV } from "./types";

/*
 * French, for Quebec above all.
 *
 * Canada is one market in the salary table and two in practice: a position
 * based in Quebec generally asks for French, written and spoken, and only the
 * multinationals in Montreal are relaxed about it. An English CV there is not
 * foreign-looking, it is often disqualifying.
 *
 * One French rather than one per country, on the same reasoning as the
 * Spanish file: what separates Quebec from France in a résumé is vocabulary
 * this document does not use. Where the two differ — "courriel" against
 * "e-mail" — the neutral term is chosen.
 */
export const fr: CV = {
  locale: "fr",
  lang: "fr",
  hreflang: "fr",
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
  seoTitle: "Roney de Oliveira — Software Engineer Backend, Full Stack et IA",
  seoDescription:
    "CV de Roney de Oliveira, Software Engineer avec 8 ans d'expérience en Node.js, TypeScript, Go, React, AWS et Kubernetes, IA en production et ingénierie agentique. Ouvert aux postes à distance.",
  summary: [
    "Ingénieur logiciel avec 8 ans d'expérience en backend et en full stack, avec Node.js, TypeScript, Go, React et PostgreSQL. Je développe et maintiens des API, des microservices et des traitements asynchrones par files d'attente sur AWS, GCP et Cloudflare, avec une attention particulière à l'idempotence et à l'observabilité.",
    "Je mets aussi en production des fonctionnalités d'IA, avec des LLM, des sorties structurées en JSON Schema, la validation des réponses dans le code, l'anonymisation des données personnelles et des evals avec un LLM comme juge.",
    "Je travaille avec des usines logicielles agentiques de bout en bout, de la conception des agents, des hooks et des contrôles de CI dans Claude Code jusqu'à la livraison quotidienne à travers elles, sur des projets clients et personnels. Les agents planifient, écrivent les tests avant le code, implémentent, relisent et auditent la sécurité, et la fusion est toujours décidée par une personne."
  ],
  contact,
  skillGroups: [
    {
      title: "IA et ingénierie agentique",
      skills: [
        { name: "Ingénierie agentique", alias: ["Usine logicielle agentique", "Agentic SDLC", "Spec-Driven Development"], level: 4 },
        { name: "Claude Code", alias: ["Sous-agents, skills et hooks", "MCP"], level: 5 },
        { name: "Intégration de LLM", alias: ["OpenAI", "Gemini", "Claude"], level: 4 },
        { name: "Ingénierie de prompts", level: 4 },
        { name: "Sorties structurées", alias: ["Structured Outputs", "JSON Schema"], level: 4 },
        { name: "Évaluation de LLM", alias: ["Evals", "LLM comme juge"], level: 4 },
        { name: "Garde-fous de LLM", alias: ["Guardrails", "Validation des sorties", "Anonymisation des données personnelles"], level: 4 },
        { name: "LLM locaux", alias: ["Ollama", "llama.cpp"], level: 4 }
      ]
    },
    {
      title: "Langages et frameworks",
      skills: [
        { name: "Go", alias: ["Golang"], level: 5 },
        { name: "TypeScript", level: 4 },
        { name: "Node.js", level: 4 },
        { name: "JavaScript", level: 4 },
        { name: "Express", level: 4 },
        { name: "React", level: 4 },
        { name: "Next.js", alias: ["App Router"], level: 4 },
        { name: "PHP", level: 4 },
        { name: "C et C++", level: 3 },
        { name: "Python", level: 2 }
      ]
    },
    {
      title: "Backend et architecture",
      skills: [
        { name: "Microservices", level: 5 },
        { name: "API REST", alias: ["REST APIs", "OpenAPI"], level: 5 },
        { name: "GraphQL", level: 3 },
        { name: "Messagerie et files d'attente", alias: ["Amazon SQS", "Google Pub/Sub", "Architecture orientée événements"], level: 4 },
        { name: "Traitement asynchrone", alias: ["Outbox", "Retry", "DLQ"], level: 4 },
        { name: "Idempotence", alias: ["Idempotency", "Concurrence"], level: 4 },
        { name: "Webhooks", level: 4 },
        { name: "Temps réel", alias: ["WebSocket", "Server-Sent Events", "SSE", "MQTT"], level: 4 },
        { name: "Tests automatisés", alias: ["Vitest", "Jest", "Playwright", "Testcontainers", "Tests basés sur les propriétés"], level: 4 },
        { name: "Développement sécurisé", alias: ["Sécurité", "JWT", "RBAC"], level: 4 }
      ]
    },
    {
      title: "Infonuagique et DevOps",
      skills: [
        { name: "AWS", alias: ["Lambda", "Serverless", "S3", "RDS", "API Gateway", "CloudFormation", "Rekognition"], level: 4 },
        { name: "Google Cloud Platform", alias: ["GCP", "Cloud Run", "BigQuery", "Vertex AI"], level: 4 },
        { name: "Cloudflare", alias: ["Workers", "Workflows", "R2", "AI Gateway", "RealtimeKit"], level: 4 },
        { name: "Oracle Cloud", alias: ["OCI", "OKE"], level: 3 },
        { name: "Docker", level: 5 },
        { name: "Kubernetes", alias: ["K8s", "Knative"], level: 4 },
        { name: "Terraform", alias: ["Infrastructure as code", "IaC"], level: 4 },
        { name: "CI/CD avec GitHub Actions", alias: ["Intégration et livraison continues", "GitLab CI"], level: 4 },
        { name: "Observabilité", alias: ["OpenTelemetry", "Prometheus", "Jaeger", "SLO"], level: 4 },
        { name: "Linux", level: 5 }
      ]
    },
    {
      title: "Données",
      skills: [
        { name: "PostgreSQL", alias: ["Bases de données relationnelles"], level: 4 },
        { name: "MongoDB", level: 3 },
        { name: "SQLite", level: 3 },
        { name: "ORM et constructeurs de requêtes", alias: ["Prisma", "Kysely"], level: 3 },
        { name: "Modélisation de données", alias: ["Optimisation de requêtes"], level: 4 }
      ]
    }
  ],
  positions: [
    {
      title: "Ingénieur logiciel full stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "déc/2026",
      end: "en cours",
      startDate: "2026-12-01",
      location: "À distance",
      highlights: [
        "Message de progrès destiné aux familles, généré par IA : un Workflow durable sur Gemini Flash où la progression, les chiffres et les dates viennent du code, jamais du modèle ; un validateur déterministe vérifie les références, les noms et le ton, avec une passe de correction, et les noms, numéros de téléphone et numéros d'identification fiscale sont anonymisés avant l'appel.",
        "Eval avec 11 cas de référence et deux juges LLM (Claude Opus) qui confirment chacun les constats de l'autre, avec suivi du coût par appel et plafond budgétaire par exécution ; les ajustements guidés par l'eval ont réduit de 15 à 1 sur 33 les exécutions comportant une erreur grave.",
        "Enregistrement des séances sur téléphone et tablette : la caméra et le microphone sont réacquis quand la page revient au premier plan, ce qui est modélisé comme un invariant de reducer couvert par un test qui parcourt 204 205 séquences d'événements."
      ]
    },
    {
      title: "Ingénieur logiciel full stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "nov/2026",
      end: "nov/2026",
      startDate: "2026-11-01",
      endDate: "2026-11-30",
      location: "À distance",
      highlights: [
        "Génération de plans d'intervention par IA livrée de bout en bout en six parties : un assistant en cinq étapes, une demande dictée et transcrite de façon asynchrone (202 et callback), un brouillon révisable et un délai maximal qui annule l'appel au modèle.",
        "Enregistrement en direct qui résiste aux coupures de réseau : reconnexion automatique, vérification du microphone et surveillance des silences, ainsi qu'un script idempotent, avec exécution à blanc (dry run) par défaut, qui reconstruit les enregistrements dont les webhooks ont été perdus.",
        "Rapports d'activité individuels et d'équipe, dont la portée dépend des permissions de qui les consulte, avec la progression de chaque enfant par évaluation."
      ]
    },
    {
      title: "Ingénieur logiciel full stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "oct/2026",
      end: "oct/2026",
      startDate: "2026-10-01",
      endDate: "2026-10-31",
      location: "À distance",
      highlights: [
        "Usine logicielle agentique de l'équipe dans Claude Code : six rôles (planificateur, prototypeur, implémenteur, QA, auditeur de sécurité et réviseur de PR), chacun avec son propre modèle et son propre niveau d'effort ; des hooks testés bloquent la fusion par un agent, le push sur main et les PR qui ne suivent pas le gabarit. Porté ensuite sur Google Antigravity.",
        "Anamnèse clinique enregistrée et transcrite, avec des suggestions de remplissage du formulaire extraites par LLM (Gemini Flash, sortie structurée par JSON Schema), chacune ancrée dans l'extrait de parole cité et l'instant où il a été prononcé.",
        "Fondations de la génération de plans sur Cloudflare Workflows : un contrat Zod strict, des données d'entrée en blocs délimités hors du prompt système, des références issues de Vertex AI Search utilisées seulement comme inspiration, avec rejet du texte copié, et chaque étape optimisée de 60–150 ms jusqu'à tenir dans la limite de 10 ms de CPU de Workers."
      ]
    },
    {
      title: "Ingénieur logiciel full stack (IA)",
      company: "Proaba",
      companyUrl: "https://proaba.com.br",
      employment: "Freelance",
      start: "août/2026",
      end: "sept/2026",
      startDate: "2026-08-19",
      endDate: "2026-09-30",
      location: "À distance",
      highlights: [
        "Diffusion en direct et enregistrement de séances avec Cloudflare RealtimeKit sur une plateforme de clinique pédiatrique : création de la salle, émission d'un jeton par participant, provisionnement des préréglages et fermeture à la fin, le tout côté serveur.",
        "Enregistrement écrit directement dans Cloudflare R2, avec transcription automatique et lecture depuis l'écran de la séance.",
        "Webhooks du fournisseur traités de façon idempotente : des événements superposés ne créaient plus deux enregistrements pour une même séance, et le renvoi que l'API réclamait elle-même en répondant 500 a cessé d'être rejeté comme doublon.",
        "Contrôle d'accès exigeant un lien avec l'enfant pour atteindre un enregistrement, autorisation enregistrement par enregistrement, et affichage selon le fuseau horaire de qui regarde plutôt que celui du serveur.",
        "Confidentialité dès la conception : aucun nom de patient n'est transmis au fournisseur ; la salle est identifiée par l'identifiant de la séance."
      ]
    },
    {
      title: "Ingénieur logiciel senior",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Temps plein",
      start: "juil/2024",
      end: "mai/2026",
      startDate: "2024-07-01",
      endDate: "2026-05-31",
      location: "À distance",
      highlights: [
        "Plateforme d'évaluation pour des établissements d'enseignement, avec une quinzaine de services en Node.js (Express), Go, React et PostgreSQL, reliés par REST, MQTT et Pub/Sub.",
        "Une instance de la plateforme par établissement : une vingtaine sur Knative et Kubernetes jusqu'en 2025, puis sur Cloud Run en 2026, avec mise à l'échelle, concurrence et sondes ajustées.",
        "Livraison migrée de GitLab vers GitHub Actions, avec une authentification sans clé auprès de GCP (Workload Identity Federation), Artifact Registry, Skaffold et release-please par service.",
        "Couche de données partagée en Go, avec GORM et des migrations versionnées et transactionnelles, et module de télémétrie avec OpenTelemetry.",
        "Début de la version multi-tenant de l'administration, du front-end enseignant et de l'importateur de classes, avec Cloud Scheduler en Terraform."
      ]
    },
    {
      title: "Ingénieur logiciel intermédiaire",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Temps plein",
      start: "janv/2022",
      end: "juil/2024",
      startDate: "2022-01-01",
      endDate: "2024-07-31",
      location: "À distance",
      highlights: [
        "Développement full stack des systèmes enseignant et étudiant, avec Node.js (Express), PostgreSQL, MongoDB et React.",
        "Banque de questions serverless sur AWS : Lambdas en TypeScript derrière API Gateway, Prisma sur Aurora PostgreSQL Serverless et détection des questions en double par similarité de texte (pg_trgm avec un index GiST).",
        "Biométrie faciale pendant les examens avec AWS Rekognition côté backend et MediaPipe dans le navigateur, qui bloque une photo sans visage.",
        "Suivi d'événements en Go (Gin) publié sur Pub/Sub et consolidé dans BigQuery, exécuté sur Knative.",
        "Lecture de la feuille de réponses en temps réel via MQTT, export des examens et des feuilles de réponses avec QR code en DOCX et PDF, et contrôle d'accès par rôle avec casbin et JWT."
      ]
    },
    {
      title: "Ingénieur logiciel junior",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Temps plein",
      start: "juil/2021",
      end: "janv/2022",
      startDate: "2021-07-01",
      endDate: "2022-01-31",
      location: "À distance",
      highlights: [
        "Développement de fonctionnalités et correction d'anomalies.",
        "Participation au cycle de livraison, avec une attention portée à la qualité et à la stabilité du logiciel."
      ]
    },
    {
      title: "Analyste de soutien technique",
      company: "e-didatico",
      companyUrl: "https://edidatico.com",
      employment: "Indépendant",
      start: "mars/2021",
      end: "juil/2021",
      startDate: "2021-03-01",
      endDate: "2021-07-31",
      location: "À distance",
      highlights: [
        "Assistance aux étudiants pendant la passation d'examens en ligne.",
        "Soutien opérationnel afin d'assurer la continuité et la qualité du service."
      ]
    },
    {
      title: "Développeur Full Stack",
      company: "Early Denver",
      employment: "Temps plein",
      start: "déc/2018",
      end: "déc/2019",
      startDate: "2018-12-01",
      endDate: "2019-12-31",
      location: "Brasilia, DF, Brésil (à distance)",
      highlights: [
        "Développement full stack de fonctionnalités web.",
        "Travail avec Node.js, React.js et PostgreSQL dans le cycle de livraison du produit.",
        "Collaboration à distance avec l'équipe pour faire évoluer l'application en continu."
      ]
    },
    {
      title: "Développeur logiciel junior",
      company: "StutzLab",
      employment: "Temps plein",
      start: "janv/2018",
      end: "nov/2018",
      startDate: "2018-01-01",
      endDate: "2018-11-30",
      location: "São Paulo, SP, Brésil (à distance)",
      highlights: [
        "Développement de fonctionnalités pour des applications web.",
        "Travail avec PHP, JavaScript, MySQL, HTML et CSS pour l'implémentation d'écrans et de règles métier.",
        "Utilisation de Bootstrap pour uniformiser l'interface et gagner en productivité côté frontend."
      ]
    },
    {
      title: "Développeur web",
      company: "Projets personnels",
      employment: "Indépendant",
      start: "nov/2010",
      end: "déc/2017",
      startDate: "2010-11-01",
      endDate: "2017-12-31",
      location: "À distance",
      highlights: [
        "Développement de projets personnels avec HTML, CSS, PHP, MySQL et Nginx.",
        "Monétisation de produits et de contenus numériques au moyen de Google AdSense."
      ]
    }
  ],
  projects: [
    {
      name: "CaseCellShop",
      context: "Usine logicielle agentique · étude de cas technique · 2026",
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
        "Au-delà de la résolution du défi, le dépôt présente une usine logicielle agentique de bout en bout : sur Claude Code, un agent écrit les tests sans lire l'implémentation, un autre implémente sans avoir le droit de les modifier, et un réviseur en lecture seule audite chaque partie ; des hooks arrêtent tout agent qui sort des fichiers de son rôle.",
        "Chaque critère d'acceptation de la spécification porte un identifiant cité par le test qui le prouve ; la CI publie le tableau critère × test et exécute CodeQL, des tests basés sur les propriétés et des tests d'intégration contre PostgreSQL et une file compatible avec SQS (ElasticMQ).",
        "Backend entre une boutique en ligne et un ERP hérité : le checkout répond 202 et la commande passe par une outbox transactionnelle et une file SQS jusqu'à un worker avec nouvelles tentatives à full jitter, DLQ et réconciliation ; un message dupliqué ou un worker tué en plein appel ne facture jamais deux fois.",
        "Réservation de stock atomique et idempotente par `Idempotency-Key` : 50 checkouts simultanés sur un stock de 5 en acceptent exactement 5. Cache de la vitrine avec single-flight et stale-if-error.",
        "Observabilité avec OpenTelemetry et Jaeger, métriques au format Prometheus, SLO et alertes de burn rate en PromQL, avec des runbooks."
      ]
    },
    {
      name: "IA locale pour agents de code",
      context: "Projet personnel · 2026",
      repository: "https://github.com/roneyrogerio",
      stack: [
        "Ollama",
        "llama.cpp",
        "Go",
        "Python",
        "Linux"
      ],
      highlights: [
        "Serveur de LLM auto-hébergé avec Ollama et llama.cpp, au service des agents GitHub Copilot dans VS Code.",
        "Évaluation maison pour choisir le modèle de chaque agent : le code généré est compilé et exécuté contre des tests cachés en Go, TypeScript et Flutter, avec des pièges d'API inventée et des scénarios d'agent avec outils ; en Go, le modèle retenu a réussi 95 % des tâches, contre 48–56 % pour les modèles écartés.",
        "Proxy en Go entre l'éditeur et Ollama, qui ajuste le prompt de l'agent, applique l'échantillonnage de chaque modèle et préchauffe le cache avant chaque nouveau chat : la première réponse est passée de 45–60 s à environ 8 s.",
        "Configuration choisie par la mesure, en sessions réelles d'agent : backend d'inférence, taille de contexte et usage mémoire."
      ]
    },
    {
      name: "Soltar Pipa",
      context: "Projet personnel · multijoueur en temps réel",
      url: "https://soltarpipa.online",
      stack: ["Go", "TypeScript", "Three.js", "WebSocket", "Vite", "Docker", "Kubernetes", "Knative"],
      highlights: [
        "Serveur autoritatif en Go : toute la physique de vol et le duel entre les fils tournent sur le serveur, le navigateur ne fait que dessiner et transmettre les commandes, ce qui supprime la surface de triche côté client.",
        "Protocole binaire maison sur WebSocket, en petit-boutiste, avec une trame de référence écrite par le Go et décodée par le test du client en TypeScript : modifier un côté sans l'autre casse la compilation.",
        "Zone d'intérêt traitant chaque joueur comme un segment de droite, de la main au cerf-volant, sur une grille spatiale de 48 m avec un rayon de 120 m et de l'hystérésis : 12 µs par joueur, sans allocation.",
        "Optimisation guidée par le profilage : balayage trié à la place de la comparaison de toutes les paires (de 28 ms à ~1 ms par tick) et quickselect à la place du tri lors de la sélection des cerfs-volants par envoi (de 16 % à 2,4 % du temps CPU du tick).",
        "Test de charge maison avec 5 000 WebSockets simultanés, sans échec de connexion ni éviction ; en production la salle tourne avec 140 joueurs à 15 images par seconde, limite imposée par la bande passante de 10 Mbps du répartiteur, et non par le processeur.",
        "Production sur Knative au-dessus de Kubernetes, avec deux services et deux domaines, des images sur GHCR et un versionnement automatisé par release-please."
      ]
    },
    {
      name: "CV multilingue",
      context: "Projet personnel",
      repository: "https://github.com/roneyrogerio/curriculum",
      url: "https://roneyrogerio.dev",
      stack: ["Astro", "TypeScript", "Node.js 24", "Docker", "GitHub Actions", "API d'OpenAI", "Kubernetes", "Knative"],
      highlights: [
        "Adaptation du CV à une offre par LLM (API d'OpenAI avec Structured Outputs) : le modèle reçoit des faits identifiés et ne renvoie que la sélection, l'ordre et la formulation ; l'employeur, les dates et les liens viennent de la source.",
        "Vérification automatique de chaque phrase réécrite face à son origine, rejetant toute technologie ou tout chiffre que le fait n'affirme pas.",
        "Site statique multilingue avec une version de lecture et une version imprimable A4, plus des exportateurs PDF et DOCX validés contre un simulateur d'analyse ATS.",
        "Déploiement automatisé par GitHub Actions à chaque version, avec versionnement et journal des modifications par release-please et image multi-architecture (`linux/amd64` et `linux/arm64`) sur GitHub Container Registry.",
        "Exécution comme Knative Service au-dessus de Kubernetes (Oracle Kubernetes Engine), avec un espace de noms dédié et un domaine personnalisé."
      ]
    },
    {
      name: "Receitex",
      context: "Projet personnel · sans maintenance, toujours en ligne",
      url: "https://receitex.com.br",
      stack: ["WordPress", "PHP", "React", "API d'OpenAI", "MySQL", "Docker", "Kubernetes", "Knative"],
      highlights: [
        "Site de recettes avec une extension maison, CulinAI : un panneau React dans l'administration de WordPress qui génère la recette entière (titre, ingrédients avec fractions, préparation, catégories et étiquettes) et la publie comme article.",
        "Texte et photo du plat générés par IA, l'image étant envoyée à la médiathèque par des routes REST propres à l'extension.",
        "Empaqueté en conteneur à partir de l'image officielle de WordPress, exécuté comme Knative Service au-dessus de Kubernetes, avec MySQL, domaine propre et TLS.",
        "Il n'est plus maintenu et reste en ligne à dessein : c'est la trace d'un site entier écrit par IA à une époque où cela était encore nouveau. Les images viennent de la première génération des modèles : reconnaissables comme le bon plat, et visiblement en deçà de ce qui se produit aujourd'hui."
      ]
    },
    {
      name: "Pipefy Client Management API",
      context: "Projet personnel · 2026",
      repository: "https://github.com/roneyrogerio/pipefy-client-management-api",
      stack: ["Go", "Gin", "SQLite", "GraphQL", "OpenTelemetry", "Jaeger", "Docker Compose", "AWS Lambda", "API Gateway"],
      highlights: [
        "API REST en Go avec Gin et persistance dans SQLite, pour l'enregistrement de clients et le traitement du patrimoine investi.",
        "Intégration GraphQL avec Pipefy et réception de webhooks avec contrôle d'idempotence : le même événement livré deux fois n'est pas traité deux fois.",
        "Traçage distribué avec OpenTelemetry et Jaeger, et environnement local complet en Docker Compose (mock GraphQL, collecteur et API avec rechargement automatique) démarrant en une seule commande.",
        "Le même routeur sert le HTTP local et AWS Lambda par proxy integration de l'API Gateway, avec des tests automatisés couvrant les routes."
      ]
    },
    {
      name: "Projets de 42 São Paulo",
      context: "C, C++ et Assembly · 2020–2021",
      repository: "https://github.com/roneyrogerio",
      stack: [
        "C",
        "C++",
        "Assembly",
        "Appels système POSIX",
        "Docker",
        "NGINX"
      ],
      highlights: [
        "minishell : un shell Linux en C avec pipelines, redirections, guillemets, variables d'environnement, signaux et commandes intégrées, sans bibliothèque de lexer.",
        "cub3D : un jeu pseudo-3D par raycasting en C, dont le moteur a été extrait dans une bibliothèque dédiée.",
        "Bibliothèques écrites de zéro : la libc en C (libft, ft_printf et get_next_line), des fonctions de la libc en Assembly (libasm) et la lecture et l'écriture d'images BMP (libbmp).",
        "ft_server et ft_services : NGINX, PHP, MySQL et WordPress configurés de zéro dans Docker, et des services orchestrés en conteneurs."
      ]
    }
  ],
  education: [
    {
      institution: "UNOPAR — Universidade Norte do Paraná",
      degree: "DUT en analyse et développement de systèmes",
      period: "janv/2022 — déc/2023",
      note: "Note finale 9,5",
      url: "/certificados/diploma.png"
    },
    {
      institution: "42 São Paulo",
      degree: "Formation technique en génie logiciel",
      period: "2020 — 2021"
    }
  ],
  certifications: [
    {
      name: "Claude Academy: Claude 101",
      issuer: "Anthropic",
      issued: "déc/2026",
      credentialId: "105004a8650d8f1f1ed5fa6a8edddd34",
      url: "https://academy.claude.com/verify/105004a8650d8f1f1ed5fa6a8edddd34"
    },
    {
      name: "Claude Academy: Claude Code 101",
      issuer: "Anthropic",
      issued: "déc/2026",
      credentialId: "9414c7c03522e1940dc41d03b3ea7f55",
      url: "https://academy.claude.com/verify/9414c7c03522e1940dc41d03b3ea7f55"
    },
    {
      name: "Next.js App Router Fundamentals",
      issuer: "Vercel",
      issued: "août/2026",
      credentialId: "dashboard-app",
      url: "https://nextjs.org/learn/certificate?course=dashboard-app&user=169196&certId=dashboard-app-169196-1786987870264"
    },
    {
      name: "React Foundations for Next.js",
      issuer: "Vercel",
      issued: "août/2026",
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
      name: "Introduction au langage Python",
      issuer: "Unopar",
      workload: "15 h",
      period: "1er semestre 2023",
      url: "/certificados/introducao-a-linguagem-python.pdf"
    },
    {
      name: "Introduction à l'analyse de données avec Python",
      issuer: "Unopar",
      workload: "15 h",
      period: "1er semestre 2023",
      url: "/certificados/introducao-a-analise-de-dados-com-python.pdf"
    },
    {
      name: "Structures de données en Python",
      issuer: "Unopar",
      workload: "10 h",
      period: "1er semestre 2023",
      url: "/certificados/estruturas-de-dados-em-python.pdf"
    }
  ],
  languages: [
    { name: "Portugais", level: "Langue maternelle" },
    { name: "Anglais", level: "Notions (A2)" }
  ],
  keywords: [
    "Ingénieur logiciel",
    "Software Engineer",
    "Développeur back-end",
    "Développeur backend",
    "Backend Engineer",
    "Développeur front-end",
    "Développeur frontend",
    "Frontend Engineer",
    "Développeur full stack",
    "Full Stack Engineer",
    "Intelligence artificielle",
    "IA générative",
    "Développement assisté par IA",
    "Systèmes distribués",
    "Scalabilité",
    "SQL",
    "NoSQL",
    "Amazon Web Services",
    "Haute disponibilité",
    "Fiabilité",
    "Revue de code",
    "Méthodes agiles",
    "Scrum"
  ],
  labels: {
    summary: "Profil professionnel",
    skills: "Compétences techniques",
    experience: "Expérience professionnelle",
    projects: "Projets",
    education: "Formation",
    certifications: "Certifications",
    certificate: "certificat",
    diploma: "diplôme",
    courses: "Formations complémentaires",
    languages: "Langues",
    links: "Contact",
    keywords: "Compétences additionnelles",
    targetRole: "Poste visé",
    print: "Version imprimable",
    printShort: "Imprimer",
    printAction: "Imprimer ou enregistrer en PDF",
    tailor: "Adapter à une offre",
    backToSite: "Retour au CV",
    repository: "Dépôt",
    liveSite: "En ligne à",
    present: "en cours",
    languageSwitch: "Sélecteur de langue",
    languageName: "FR",
    languageLabel: "Français",
    gateNote: "CV complet en français",
    gateSuggested: "suggéré",
    skipToContent: "Aller au contenu",
    skillLevel: "Niveau",
    printHint: "Mise en page A4 sur une colonne, optimisée pour la lecture par un ATS.",
    themeLabel: "Thème",
    themeLight: "Clair",
    themeDark: "Sombre"
  }
};
