// Content source of truth: public/Resume_Le_Thanh_Phat.pdf
// Keep site copy short; full wording lives in the CV.

export interface Project {
  id: string;
  name: string;
  period: string;
  domain: string;
  /** One-line pitch shown on the card. */
  summary: string;
  /** 2–3 word chips floating on the card visual. */
  tags: string[];
  /** Tailwind gradient stops for the card visual. */
  gradient: string;
  /** "What I did" bullets shown in the detail dialog (from the CV). */
  bullets: string[];
  tech: string[];
}

export const personalInfo = {
  name: "Le Thanh Phat",
  role: "Software Engineer",
  /** Rotating hero phrases: "I build …" */
  builds: ["scalable web apps", "AI-powered products", "Android automation", "real-time systems", "multi-agent platforms"],
  location: "Ho Chi Minh City, Vietnam",
  phone: "0968 295 944",
  phoneClean: "0968295944",
  email: "phat30102002@gmail.com",
  githubProfiles: [
    { username: "Lenal-P", url: "https://github.com/Lenal-P" },
    { username: "PuckyIT", url: "https://github.com/PuckyIT" },
  ],
  cvUrl: "/Resume_Le_Thanh_Phat.pdf",
};

/** Newest first; the first entry gets the highlighted timeline dot. */
export const experiences = [
  {
    company: "Mandalay",
    role: "Freelance Full-Stack & Android Engineer",
    period: "Sep 2026 — Nov 2026",
    highlights: [
      "Sole developer, now in production",
      "6 social platform APIs",
      "Kotlin Android automation",
      "1,100+ automated tests",
    ],
  },
  {
    company: "Innotech Vietnam",
    role: "Software Engineer",
    period: "Jan 2025 — Aug 2026",
    highlights: [
      "Apps across HRM, CRM, EdTech & logistics",
      "Business requirements → production systems",
      "PostgreSQL, MySQL & NoSQL design",
      "AI-assisted delivery with agentic tools",
    ],
  },
];

export const education = {
  institution: "HCMC University of Transport",
  degree: "B.Sc. Information Technology",
  period: "2020 — 2024",
};

export const projects: Project[] = [
  {
    id: "mandalay",
    name: "Mandalay",
    period: "2026",
    domain: "Social Publishing",
    summary: "Upload once, auto-publish to every social channel.",
    tags: ["6 platform APIs", "Android automation", "Gemini AI"],
    gradient: "from-blue-600 via-indigo-500 to-purple-400",
    bullets: [
      "Designed and built the whole system as sole developer: Fastify API and worker, React admin web, React PWA and a Kotlin Android app in one TypeScript monorepo, now in production use by the client's staff.",
      "Integrated Facebook Pages, Instagram, Threads, TikTok, X and YouTube Shorts (OAuth 2.0 / PKCE), backed by a PostgreSQL job queue that never posts the same item twice.",
      "Built a Jetpack Compose app that posts to TikTok and Zalo Video from staff phones through an Accessibility Service running versioned JSON UI scripts with ML Kit OCR.",
      "Built the media pipeline (Cloudflare R2 multipart uploads, ffmpeg re-encoding and HDR tone-mapping) and Gemini features: captions, a voice scheduling assistant and English dubbing.",
      "Shipped with 1,100+ Vitest tests, an OpenAPI contract and GitHub Actions CI/CD deploying via Docker Compose to staging and production.",
    ],
    tech: ["TypeScript", "Fastify", "PostgreSQL", "React", "PWA", "Kotlin", "Jetpack Compose", "Cloudflare R2", "ffmpeg", "Gemini API", "Docker", "GitHub Actions"],
  },
  {
    id: "gexim",
    name: "GEXIM",
    period: "2026",
    domain: "Import-Export AI",
    summary: "Logistics platform that automates customs procedures.",
    tags: ["Customs automation", "Semantic search", "AI parsing"],
    gradient: "from-sky-500 via-cyan-400 to-teal-300",
    bullets: [
      "Developed applications and tools that support customs procedures and operational processes.",
      "Translated business requirements into technical solutions with cross-functional teams, including responsive navigation and GEXIM branding alignment.",
      "Used AI-assisted and agentic tools (Kiro, Claude) to explore solutions, accelerate development and troubleshoot issues.",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Qdrant", "Redis", "Docker"],
  },
  {
    id: "kingwork",
    name: "KingWork HRM",
    period: "2025 — 2026",
    domain: "HR & Sales",
    summary: "One platform for HR and sales operations.",
    tags: ["Payroll", "Attendance", "Sales pipeline"],
    gradient: "from-violet-600 via-fuchsia-500 to-pink-400",
    bullets: [
      "Developed and maintained HRM applications, turning business requirements into reliable operational systems.",
      "Used Claude and Windsurf to generate tests, troubleshoot issues and improve productivity.",
      "Improved the stack and infrastructure with Docker and relational databases.",
    ],
    tech: ["React", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "TypeORM", "Docker"],
  },
  {
    id: "spec2s",
    name: "Spec2s",
    period: "2026",
    domain: "Multi-Agent AI",
    summary: "LLM agents that turn requirements into architecture and code.",
    tags: ["LangGraph agents", "Micro-frontends", "Payments"],
    gradient: "from-emerald-500 via-teal-400 to-sky-400",
    bullets: [
      "Wrote requirements, technical instructions and prompts that let AI coding agents produce reliable system architectures.",
      "Worked across departments to integrate corporate payment gateways under tight deadlines.",
    ],
    tech: ["React", "TypeScript", "Module Federation", "NestJS", "FastAPI", "LangGraph", "Redis", "Qdrant", "Docker"],
  },
  {
    id: "ellacy",
    name: "Ellacy",
    period: "2025",
    domain: "EdTech",
    summary: "Connects students, universities and education agents.",
    tags: ["Real-time chat", "Scholarships", "OpenAI"],
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    bullets: [
      "Translated product logic into backend services and relational schemas with Data and Business teams.",
      "Used AI-assisted tools to accelerate delivery and improve software quality.",
      "Reviewed and refined AI-generated code for correctness, security and maintainability.",
    ],
    tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "Socket.IO", "OpenAI", "Docker"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Vite", "TanStack Query", "PWA", "Tailwind CSS", "MUI", "Ant Design"],
  },
  {
    title: "Backend & APIs",
    skills: ["NestJS", "Fastify", "Node.js", "FastAPI", "REST / OpenAPI", "Socket.IO", "JWT / SSO", "OAuth 2.0", "Job queues", "Multi-tenant"],
  },
  {
    title: "Mobile",
    skills: ["Kotlin", "Jetpack Compose", "Foreground services", "Accessibility Service"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Qdrant", "TypeORM", "Kysely"],
  },
  {
    title: "AI",
    skills: ["Gemini API", "Prompt Engineering", "AI Code Review", "Claude", "Kiro", "Antigravity", "Windsurf"],
  },
  {
    title: "DevOps, Cloud & Testing",
    skills: ["AWS", "Cloudflare R2", "Docker", "Linux", "Nginx", "Git / GitLab", "GitHub Actions", "ffmpeg", "Vitest", "Robolectric"],
  },
];

/** Logos scrolling under the hero. */
export const marqueeTech = [
  "React", "Next.js", "TypeScript", "Node.js", "NestJS", "Fastify", "FastAPI", "Python", "PostgreSQL",
  "MongoDB", "Redis", "Docker", "AWS", "Kotlin", "Jetpack Compose", "Tailwind CSS", "Vite", "Socket.IO",
  "Gemini API", "OpenAI", "Claude", "LangGraph", "Cloudflare R2", "GitHub Actions", "Nginx", "Linux", "Git / GitLab",
];

export const stats = [
  { value: 2, suffix: "+", label: "Years shipping" },
  { value: projects.length, suffix: "", label: "Production platforms" },
  {
    value: Math.floor(skillGroups.reduce((n, g) => n + g.skills.length, 0) / 10) * 10,
    suffix: "+",
    label: "Technologies",
  },
];
