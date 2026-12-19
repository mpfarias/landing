export type ProfessionalLocale = "en" | "pt-br";
type Pair = { en: string; "pt-br": string };
const pair = (en: string, pt: string): Pair => ({ en, "pt-br": pt });

export const copy = {
  en: {
    tagline: "Technical Lead | Applied AI",
    nav: ["About", "Skills", "Portfolio", "Experience", "Contact"],
    skip: "Skip to content", switcher: "Language", contact: "Get in touch",
    eyebrow: "Applied AI · LLM Integration · Automation",
    headline: "I build software that solves real-world problems.",
    intro: "I'm Marcelo Farias, a hands-on technical lead and full-stack developer in Brasília, Brazil, focused on applied AI, LLM integration and workflow automation.",
    context: "I combine a degree in Information Systems with operational experience in public safety and hands-on software development since 2024.",
    portfolioCta: "Explore my work", contactCta: "Contact me",
    imageAlt: "Professional portrait of Marcelo Farias",
    about: "About", aboutTitle: "Technology with a practical purpose",
    aboutText: [
      "Since 2024, I have coordinated software development activities at COPOM, defining architecture, selecting technologies, evaluating requirements and aligning priorities with institutional leadership. I combine hands-on implementation with technical coordination. Technical Lead describes my functional responsibilities, not a formal military rank or management appointment.",
      "I have contributed to AI-assisted emergency communications and independently developed an integrated management platform. I also build public REST APIs and automation solutions.",
      "I'm interested in remote opportunities in applied AI, LLM integration, automation, backend and full-stack development, working with international teams.",
    ],
    skills: "Skills", skillsTitle: "What I work with",
    portfolio: "Portfolio", portfolioTitle: "Selected projects and technical work",
    portfolioIntro: "Public projects, selected product work and institutional case studies. Restricted systems are described without exposing their internal code or operational data.",
    filters: { featured: "Featured", system: "Systems", api: "APIs", all: "All projects" },
    category: { system: "System", api: "API" },
    projectLink: "View project", noProjects: "No projects in this category.",
    experience: "Experience", experienceTitle: "From public safety to applied technology",
    experienceIntro: "My public safety career and my technical software experience are distinct but complementary.",
    contactTitle: "Let's talk", contactText: "Open to remote software development, AI integration and workflow automation opportunities. Based in Brasília, Brazil.",
    email: "Email me", footer: "All rights reserved.",
    metaTitle: "Marcelo Farias | Technical Lead & Applied AI",
    metaDescription: "Portfolio of Marcelo Farias, technical lead and full-stack developer in Brasília focused on applied AI, LLM integration and workflow automation.",
  },
  "pt-br": {
    tagline: "Líder técnico | IA aplicada",
    nav: ["Sobre", "Competências", "Portfólio", "Experiência", "Contato"],
    skip: "Ir para o conteúdo", switcher: "Idioma", contact: "Fale comigo",
    eyebrow: "IA aplicada · Integração de LLMs · Automação",
    headline: "Desenvolvo software para resolver problemas reais.",
    intro: "Sou Marcelo Farias, líder técnico e desenvolvedor full-stack em Brasília, com foco em IA aplicada, integração de LLMs e automação de processos.",
    context: "Combino formação em Sistemas de Informação, experiência operacional em segurança pública e atuação prática em desenvolvimento de software desde 2024.",
    portfolioCta: "Conheça meus projetos", contactCta: "Entre em contato",
    imageAlt: "Retrato profissional de Marcelo Farias",
    about: "Sobre", aboutTitle: "Tecnologia com propósito prático",
    aboutText: [
      "Desde 2024, coordeno atividades de desenvolvimento no COPOM, definindo arquitetura, selecionando tecnologias, avaliando requisitos e alinhando prioridades com o comando. Combino implementação prática com coordenação técnica. Líder técnico descreve a função exercida, não uma patente militar ou um cargo formal de chefia.",
      "Contribuí para soluções de atendimento emergencial com IA e desenvolvi individualmente uma plataforma integrada de gestão. Também desenvolvo APIs REST públicas e soluções de automação.",
      "Tenho interesse em oportunidades remotas de IA aplicada, integração de LLMs, automação, backend e desenvolvimento full-stack, junto a equipes internacionais.",
    ],
    skills: "Competências", skillsTitle: "Com o que trabalho",
    portfolio: "Portfólio", portfolioTitle: "Projetos e trabalhos técnicos",
    portfolioIntro: "Projetos públicos, trabalhos selecionados e estudos de caso institucionais. Sistemas restritos são apresentados sem exposição de código interno ou dados operacionais.",
    filters: { featured: "Destaques", system: "Sistemas", api: "APIs", all: "Todos os projetos" },
    category: { system: "Sistema", api: "API" },
    projectLink: "Conhecer projeto", noProjects: "Nenhum projeto nesta categoria.",
    experience: "Experiência", experienceTitle: "Da segurança pública à tecnologia aplicada",
    experienceIntro: "Minha carreira em segurança pública e minha experiência técnica em software são distintas, mas complementares.",
    contactTitle: "Vamos conversar?", contactText: "Aberto a oportunidades remotas em desenvolvimento de software, integração de IA e automação de processos. Brasília, Brasil.",
    email: "Enviar e-mail", footer: "Todos os direitos reservados.",
    metaTitle: "Marcelo Farias | Liderança Técnica e IA Aplicada",
    metaDescription: "Portfólio de Marcelo Farias, líder técnico e desenvolvedor full-stack em Brasília com foco em IA aplicada, integração de LLMs e automação.",
  },
} as const;

export const skills = [
  { title: pair("Applied AI & LLM Integration", "IA aplicada e integração de LLMs"), description: pair("Generative AI, prompt engineering, speech-to-text and human-in-the-loop workflows.", "IA generativa, engenharia de prompts, reconhecimento de fala e fluxos com revisão humana.") },
  { title: pair("Workflow Automation", "Automação de processos"), description: pair("Structured data collection, automated narratives and process integration.", "Coleta estruturada, geração automatizada de narrativas e integração de processos.") },
  { title: pair("Full-Stack Development", "Desenvolvimento full-stack"), description: pair("Web applications using JavaScript, TypeScript, Node.js, React, Next.js and NestJS.", "Aplicações web com JavaScript, TypeScript, Node.js, React, Next.js e NestJS.") },
  { title: pair("APIs & System Integration", "APIs e integração de sistemas"), description: pair("REST API development, external integrations, telephony and business rules.", "Desenvolvimento de APIs REST, integrações externas, telefonia e regras de negócio.") },
  { title: pair("Data & Architecture", "Dados e arquitetura"), description: pair("PostgreSQL, MongoDB, Prisma, modular architecture and role-based access.", "PostgreSQL, MongoDB, Prisma, arquitetura modular e controle de acesso por perfis.") },
  { title: pair("Public Safety Technology", "Tecnologia para segurança pública"), description: pair("Operational requirements, mission-critical systems and process improvement.", "Requisitos operacionais, sistemas de missão crítica e melhoria de processos.") },
];

export const experience = [
  { date: "2009", title: pair("Bachelor’s in Information Systems", "Bacharel em Sistemas de Informação"), description: pair("União Educacional de Brasília (UNEB).", "União Educacional de Brasília (UNEB).") },
  { date: pair("2010–present", "2010–atual"), title: pair("Military Police Sergeant", "Sargento da Polícia Militar"), description: pair("Public safety and operational experience at the Military Police of the Federal District.", "Experiência em segurança pública e operações na Polícia Militar do Distrito Federal.") },
  { date: pair("2024–present", "2024–atual"), title: pair("Technical Lead | Applied AI & Software Development", "Líder técnico | IA aplicada e desenvolvimento de software"), description: pair("Functional role at COPOM: technical coordination, software architecture, development priorities, hands-on implementation and systems integration.", "Função exercida no COPOM: coordenação técnica, arquitetura, prioridades de desenvolvimento, implementação e integração de sistemas.") },
  { date: pair("2025–present", "2025–atual"), title: pair("Creator & Full-Stack Developer — ORION", "Criador e desenvolvedor full-stack — ÓRION"), description: pair("Independently designed and developed a modular administrative and operational management platform.", "Concepção e desenvolvimento individual de uma plataforma modular de gestão administrativa e operacional.") },
];

export type Project = { id: string; title: Pair; category: "system" | "api"; description: Pair; tech: string[]; featured?: boolean; url?: string; registration?: string; role?: Pair };
export const projects: Project[] = [
  { id: "hefesto", title: pair("HEFESTO — AI-assisted emergency communications", "HEFESTO — atendimento emergencial com IA"), category: "system", featured: true, role: pair("Co-creator & developer", "Coautor e desenvolvedor"), description: pair("AI-assisted emergency call-taking and incident management with speech recognition, structured data, LLM integration and operator validation. Institutional access is restricted.", "Atendimento e gestão de ocorrências com apoio de IA, reconhecimento de fala, dados estruturados, integração de LLMs e validação pelo operador. Acesso institucional restrito."), tech: ["LLMs", "Speech-to-text", "Node.js", "Asterisk", "PostgreSQL"], registration: "BR512025005892-6" },
  { id: "orion", title: pair("ORION — Integrated management platform", "ÓRION — plataforma integrada de gestão"), category: "system", featured: true, role: pair("Creator & full-stack developer", "Criador e desenvolvedor full-stack"), description: pair("Independently developed modular administrative and operational management platform, including workforce workflows, absence tracking, asset management and technical support.", "Plataforma modular de gestão administrativa e operacional, desenvolvida individualmente, com gestão de equipes, afastamentos, patrimônio e suporte técnico."), tech: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma"], registration: "BR512026011494-2" },
  { id: "nexus", title: pair("NEXUS — Institutional ecosystem", "NEXUS — ecossistema institucional"), category: "system", featured: true, role: pair("Contributing developer", "Desenvolvedor colaborador"), description: pair("Contributed to an existing internal PMDF ecosystem for administrative and operational activities, with work on geographic data integration. Not a personal or independently owned project.", "Contribuição em um ecossistema interno da PMDF já existente, voltado a atividades administrativas e operacionais, incluindo integração de dados geográficos. Não é um projeto pessoal ou de autoria individual."), tech: ["Angular", "Geographic data", "System integration"] },
  { id: "ctb", title: pair("Brazilian Traffic Violations API", "API de Infrações do CTB"), category: "api", featured: true, description: pair("Open-source REST API for querying structured traffic violation data, with Swagger documentation, rate limiting and caching.", "API REST aberta para consultar dados estruturados de infrações de trânsito, com documentação Swagger, limitação de requisições e cache."), tech: ["Node.js", "Express", "Swagger"], url: "https://github.com/mpfarias/ctb-api" },
  { id: "energy", title: pair("Brazilian Electricity Tariffs API", "API de Tarifas de Energia"), category: "api", featured: true, description: pair("Open-source REST API integrating ANEEL tariff data to support distributor lookups and estimated energy consumption costs.", "API REST aberta que integra dados tarifários da ANEEL para consultas de distribuidoras e estimativas de custo de consumo."), tech: ["Node.js", "Express", "CSV", "Open data"], url: "https://github.com/mpfarias/tarifas-energia-api" },
  { id: "schedly", title: pair("Schedly", "Schedly"), category: "system", description: pair("Multi-company scheduling platform for clients, services, professionals and administrative workflows.", "Plataforma multiempresa de agendamento para clientes, serviços, profissionais e fluxos administrativos."), tech: ["React", "Express", "Prisma", "PostgreSQL"] },
  { id: "gpecas", title: pair("Gpecas", "Gpecas"), category: "system", description: pair("Inventory management system for products, stock movements, reporting and audit.", "Sistema de gestão de estoque para produtos, movimentações, relatórios e auditoria."), tech: ["FastAPI", "React", "TypeScript", "PostgreSQL"] },
  { id: "assedub", title: pair("ASSEDUB", "ASSEDUB"), category: "system", description: pair("Institutional and administrative association management platform.", "Plataforma de gestão institucional e administrativa de associação."), tech: ["Next.js", "React", "TypeScript", "Prisma"] },
  { id: "chales", title: pair("Chalés Flores do Cerrado", "Chalés Flores do Cerrado"), category: "system", description: pair("Hospitality and reservations management system.", "Sistema de gestão de hospedagem e reservas."), tech: ["NestJS", "React", "Prisma", "PostgreSQL"] },
  { id: "pastoral", title: pair("Pastoral Management System", "Sistema Pastoral"), category: "system", description: pair("Administrative and user management platform with authentication and access roles.", "Plataforma de gestão administrativa e de usuários, com autenticação e perfis de acesso."), tech: ["React", "Express", "MySQL", "JWT"] },
  { id: "redram", title: pair("RedRAM Games", "RedRAM Games"), category: "system", description: pair("Game platform with player authentication, catalog and progress synchronization.", "Plataforma de jogos com autenticação, catálogo e sincronização de progresso."), tech: ["React", "Express", "Prisma", "TypeScript"] },
];

export const technologies = ["JavaScript", "TypeScript", "Node.js", "Express", "NestJS", "React", "Next.js", "Angular", "REST APIs", "PostgreSQL", "MongoDB", "Prisma", "Git", "LLMs", "Asterisk"];
