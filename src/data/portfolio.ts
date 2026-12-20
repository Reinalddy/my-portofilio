export interface ExperienceItem {
  company: string;
  industry: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  company: string;
  role: string;
  category: 'Backend & Distributed' | 'Mobile & Full Stack' | 'AI & Data';
  technologies: string[];
  url: string | null;
  description: string;
  featured?: boolean;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Reinalddy',
  handle: 'reinalddy',
  title: 'Software Engineer',
  location: 'Jakarta, Indonesia (GMT+7)',
  email: 'reinalddyaldy183@gmail.com',
  phone: '+62 812-9645-1496',
  website: 'https://reinalddy.vercel.app/',
  linkedin: 'https://www.linkedin.com/in/reinalddy/',
  github: 'https://github.com/Reinalddy',
  cvPath: '/cv_reinalddy_software_engineering.pdf',
  summary:
    'Software Engineer & IT Operations Specialist with 4+ years of experience building scalable backend systems, web platforms, cross-platform mobile apps (iOS & Android), and AI solutions. Focused on Go, Java (Spring Boot), Python, TypeScript, Node.js, React Native, real-time Kafka/Redis pipelines, and core financial integrations.',
  achievements: [
    {
      title: 'Database Latency Tuning',
      detail:
        'Optimized complex SQL queries and data pipelines, cutting response times from 1 minute down to 1 millisecond.',
    },
    {
      title: 'End-to-End Systems Delivery',
      detail:
        'Led mission-critical applications and core integrations from architecture design to production deployment.',
    },
    {
      title: 'Mentorship & Engineering Standards',
      detail:
        'Guided junior engineers on clean architecture, troubleshooting playbooks, and reliable delivery.',
    },
  ],
  education: {
    institution: 'Pelita Bangsa University',
    degree: 'Bachelor of Computer Science',
    period: 'Aug 2021 - Aug 2025',
    focus: 'Web development, operating systems architecture, relational database design, and data engineering.',
  },
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Adira Finance',
    industry: 'Finance Company',
    role: 'Software Engineer',
    period: 'Apr 2026 - Present',
    highlights: [
      'Engineered core loan origination microservices and customer journey state machines using Java (Spring Boot), TypeScript, Node.js (Express.js, Fastify), Apache Kafka, and PostgreSQL.',
      'Integrated core banking and ledger workflows with Thought Machine Vault for accurate financial calculations and transaction consistency.',
      'Built a centralized Admin Portal, real-time Reporting Application, and Taxasor Appraisal Portal across internal microservices.',
      'Maintained a cross-platform React Native mobile app (iOS & Android) including iOS IPA CI/CD pipelines and DOKU Payment Gateway integration.',
    ],
  },
  {
    company: 'Thovalea',
    industry: 'Entertainment & Gaming Tech',
    role: 'Software Engineer',
    period: 'May 2026 - Present',
    highlights: [
      'Architected a distributed microservices ecosystem using Go, SvelteKit, PostgreSQL, Redis, and Apache Kafka.',
      'Engineered low-latency event-driven pipelines processing QRIS, Duitku, and iPaymu payment webhooks with instant operational alerts.',
      'Integrated live streaming tools (OBS, Streamlabs) and VTube Studio API via WebSockets for real-time telemetry and automated event execution.',
    ],
  },
  {
    company: 'Ahli Bangun Sistem',
    industry: 'Technology Company',
    role: 'Software Engineer',
    period: 'Jan 2023 - May 2026',
    highlights: [
      'Built a secure marketer Wallet System with Google 2FA, multi-vendor E-commerce marketplace, and scalable multi-tier Referral Tree system.',
      'Reduced complex SQL query latency from 1 minute to 1 millisecond across operational reporting workloads.',
      'Integrated OpenAI API with a RAG pipeline for interactive business analytics, plus Facial Recognition biometrics for identity verification.',
      'Integrated MetaTrader 4 & 5 APIs, Python + Mage AI ETL pipelines, and managed Ubuntu/Nginx/Cloudflare production servers.',
    ],
  },
  {
    company: 'PT United Tractors Pandu Engineering',
    industry: 'Heavy Equipment & Engineering',
    role: 'IT Help Desk Support',
    period: 'Jan 2020 - Jan 2021',
    highlights: [
      'Delivered L1/L2 technical support and root-cause troubleshooting across Windows, macOS, and Linux workstations.',
      'Diagnosed hardware, local LAN/Wi-Fi connectivity, and shared device issues while maintaining IT asset inventory and documentation.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Go', 'Java', 'TypeScript', 'JavaScript', 'Python', 'PHP', 'SQL'],
  },
  {
    label: 'Backend, Event & AI',
    items: [
      'Spring Boot',
      'Go (Gin)',
      'Node.js (Express / Fastify)',
      'Laravel',
      'Apache Kafka',
      'Redis',
      'WebSockets',
      'OpenAI / Gemini RAG',
      'Mage AI',
      'Thought Machine Vault',
      'MetaTrader 4/5 API',
    ],
  },
  {
    label: 'Frontend & Mobile',
    items: ['React (Vite)', 'Next.js', 'React Native', 'Expo', 'SvelteKit', 'Vue / Nuxt', 'Tailwind CSS', 'Three.js'],
  },
  {
    label: 'Data & Infrastructure',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Docker', 'AWS (EC2, S3)', 'Linux (Ubuntu)', 'Nginx', 'GitHub Actions', 'Jenkins', 'Cloudflare'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'danadira',
    name: 'DanaDira',
    company: 'Adira Finance',
    role: 'Software Engineer',
    category: 'Mobile & Full Stack',
    technologies: ['React Native', 'Java (Spring Boot)', 'TypeScript', 'Fastify', 'Kafka', 'PostgreSQL', 'Thought Machine Vault'],
    url: null,
    description:
      'Cross-platform mobile loan application (iOS & Android) connected to loan origination microservices, customer journey state machines, and Thought Machine Vault.',
    featured: true,
  },
  {
    id: 'thovalea',
    name: 'Thovalea',
    company: 'Thovalea',
    role: 'Software Engineer',
    category: 'Backend & Distributed',
    technologies: ['Go', 'SvelteKit', 'PostgreSQL', 'Redis', 'Apache Kafka', 'WebSockets', 'Docker'],
    url: 'https://thovalea.com',
    description:
      'Distributed real-time streaming and event platform integrating QRIS, Duitku, and iPaymu webhooks with OBS, Streamlabs, and VTube Studio APIs.',
    featured: true,
  },
  {
    id: 'kureha-rin',
    name: 'Kureha Rin',
    company: 'Personal Project',
    role: 'AI & Backend Engineer',
    category: 'AI & Data',
    technologies: ['TypeScript', 'Node.js', 'Google Gemini API', 'Vertex AI', 'WebSockets'],
    url: null,
    description:
      'Conversational AI companion and voice bot featuring customizable personas, contextual memory, and real-time voice channel interaction.',
    featured: true,
  },
  {
    id: 'admin-portal',
    name: 'AdminPortal',
    company: 'Adira Finance',
    role: 'Software Engineer',
    category: 'Mobile & Full Stack',
    technologies: ['TypeScript', 'React', 'Vite', 'Express.js', 'Fastify', 'PostgreSQL', 'Docker'],
    url: null,
    description:
      'Centralized operational monitoring and health-check portal acting as the single source of truth across internal financial microservices.',
    featured: true,
  },
  {
    id: 'taxasor',
    name: 'Appraisal Portal (Taxasor)',
    company: 'Adira Finance',
    role: 'Software Engineer',
    category: 'Backend & Distributed',
    technologies: ['Express.js', 'Fastify', 'TypeScript', 'React', 'Vite', 'PostgreSQL', 'Docker'],
    url: null,
    description:
      'Collateral submission and verification pipeline built for compliant auditing and fast cross-service communication.',
  },
  {
    id: 'reporting-rag',
    name: 'Automated Reporting & RAG Assistant',
    company: 'Ahli Bangun Sistem',
    role: 'Full Stack & Data Engineer',
    category: 'AI & Data',
    technologies: ['Python', 'Mage AI', 'OpenAI API (RAG)', 'Laravel', 'MySQL', 'WebSockets'],
    url: null,
    description:
      'Automated MT4/MT5 financial reporting pipeline combining Python ETL, optimized MySQL stored procedures, and a natural-language RAG analytics assistant.',
  },
  {
    id: 'bullishfx',
    name: 'BullishFX CRM & Wallet',
    company: 'Ahli Bangun Sistem',
    role: 'Full Stack Developer',
    category: 'Mobile & Full Stack',
    technologies: ['Laravel', 'React Native', 'MySQL', 'Redis', 'AWS S3', 'Cloudflare'],
    url: 'https://dashboard-v4.bullishfx.co',
    description:
      'Financial CRM and wallet ecosystem with Google 2FA security and live MetaTrader 4 API synchronization.',
  },
  {
    id: 'pasarfx',
    name: 'PasarFx Enterprise CRM & Marketplace',
    company: 'PasarFx',
    role: 'Full Stack Developer',
    category: 'Mobile & Full Stack',
    technologies: ['Nuxt.js', 'Laravel', 'React Native', 'MySQL', 'Redis', 'AWS S3'],
    url: 'https://dashboard-v2.pasarfx.co.id',
    description:
      'Multi-vendor e-commerce marketplace and enterprise CRM with automated fraud detection and MT5 API integration.',
  },
  {
    id: 'whatsapp-gateway',
    name: 'WhatsApp Gateway API',
    company: 'Ahli Bangun Sistem',
    role: 'Full Stack Developer',
    category: 'Backend & Distributed',
    technologies: ['Node.js', 'Express.js', 'Redis', 'MySQL', 'Docker', 'Cloudflare'],
    url: 'https://xsender.beoverflow.com/',
    description:
      'High-availability WhatsApp messaging REST API backed by Redis queues and Dockerized workers.',
  },
  {
    id: 'callinghelper',
    name: 'CallingHelper',
    company: 'Ahli Bangun Sistem',
    role: 'Full Stack Developer',
    category: 'Backend & Distributed',
    technologies: ['Laravel', 'Laravel Echo', 'WebSockets', 'MySQL', 'Cloudflare'],
    url: 'https://www.callinghelper.com',
    description:
      'Real-time chat platform with granular RBAC designed for low-latency, high-throughput team messaging.',
  },
  {
    id: 'hrm-platform',
    name: 'Enterprise HRM Platform',
    company: 'Ahli Bangun Sistem',
    role: 'Full Stack Developer',
    category: 'Mobile & Full Stack',
    technologies: ['Laravel', 'MySQL', 'HestiaCP', 'Cloudflare'],
    url: 'https://portal.pasarfx.co.id',
    description:
      'Internal HR suite centralizing automated payroll, attendance tracking, and recruitment workflows.',
  },
  {
    id: 'pos-system',
    name: 'Retail POS System',
    company: 'Ahli Bangun Sistem',
    role: 'Full Stack Developer',
    category: 'Mobile & Full Stack',
    technologies: ['Laravel', 'Vue.js', 'MySQL', 'Cloudflare'],
    url: 'https://pos.beoverflow.com',
    description:
      'Point-of-sale application with real-time inventory synchronization and integrated payment checkouts.',
  },
  {
    id: 'oprtech',
    name: 'Oprtech Procurement',
    company: 'Ahli Bangun Sistem',
    role: 'Full Stack Developer',
    category: 'Backend & Distributed',
    technologies: ['Laravel', 'MySQL', 'HestiaCP', 'Cloudflare'],
    url: 'https://oprtech.com',
    description:
      'Enterprise procurement platform with multi-tier approval workflows and audit-ready tracking.',
  },
];
