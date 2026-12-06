import type { Pastel } from './projects';

export const links = {
  email: 'mainaksaha0807@gmail.com',
  phone: '623-414-8522',
  linkedin: 'https://www.linkedin.com/in/mainaksaha08/',
  github: 'https://github.com/MAINAKSAHA07',
  gitscore: 'https://githired.tech/developer/MAINAKSAHA07',
  credly: 'https://www.credly.com/badges/2a32c60c-5e92-42c8-9174-1ca4d5f4421e',
};

export interface Role {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  color: Pastel;
  summary: string;
  points: string[];
}

export const experience: Role[] = [
  {
    role: 'Backend Engineer',
    company: 'Cetana, US',
    period: 'Sep 2026 – Present',
    current: true,
    color: 'mint',
    summary: 'AI agent platforms, multi-tenant APIs, payment integrations and the AWS and GCP infrastructure under them, for clients and internal products.',
    points: [
      'Built a member-facing AI care-navigation assistant for a US health-benefits client on Amazon Bedrock AgentCore (Strands, seven MCP tools) with FastAPI and React, plus a privacy-safe staff console with 45 metrics.',
      'Took that platform from code handoff and an empty AWS account to production in 9 days (Terraform, private EKS, RDS, Keycloak, SES, GitHub Actions, Argo CD), running at about $11 a month against a $390 estimate.',
      'Owned an AI agent orchestration platform running Claude Code agents in Docker on GitHub work items, with event sourcing, multi-user OAuth, LLM spending budgets and human approval gates.',
      'Led a 4-person team on a privacy-first family and clinician app (React, Capacitor iOS/Android, FastAPI video scoring, Supabase RLS consent sharing): 38/46 planned capabilities and 45/45 passing end-to-end tests by the pilot deadline.',
      'Took a multi-tenant financial risk platform to production on GCP Cloud Run, added rate limiting and fixed a critical cross-tenant data isolation vulnerability (439 tests, 42 architecture checks).',
      'Rebuilt an enterprise AI security gateway control plane in React and D3, built an OpenAI-compatible proxy, and led the security QA that set the release verdict.',
    ],
  },
  {
    role: 'Co-Founder & CTO',
    company: 'Smono.app',
    period: 'Apr 2026 – Sep 2026',
    color: 'butter',
    summary: 'Architected and shipped the full product across web and mobile, with AI personalization.',
    points: [
      'React/TypeScript + PocketBase product live in 9 languages with country-aware pricing across 30 countries.',
      'Server-side AI proxy with per-user rate limiting, caching and graceful fallback, so API keys never reach the client.',
      'Behavioral learning engine, belief tracking across a 30-day program, an RBAC backoffice and a git-versioned AI knowledge base.',
    ],
  },
  {
    role: 'Backend Developer (Contract)',
    company: 'Supatrack',
    period: 'Feb 2026 – May 2026',
    color: 'peach',
    summary: 'First backend engineer on a live consumer nutrition and coaching app.',
    points: [
      'Owned FastAPI, PostgreSQL and AWS services from architecture through deployment.',
      'AI food-logging pipelines with OpenAI and FatSecret that parse meals from images, voice and text.',
      'Real-time WebSocket chat, notifications and coach sessions; shipped subscriptions and analytics with the Flutter team.',
    ],
  },
  {
    role: 'Graduate Research Assistant, Adidas project',
    company: 'Arizona State University',
    period: 'May 2025 – Aug 2026',
    color: 'sky',
    summary: 'Real-time sports tech: sensor streaming, computer vision and closed-loop feedback.',
    points: [
      'As solo engineer, shipped a real-time iOS computer vision app (Swift, SwiftUI, AVFoundation, OpenCV) giving athletes instant feedback from live and recorded video.',
      'FFT-based ball tracking and contour/color pipelines with HSV tuning, temporal consistency and confidence scoring.',
      'Bee Data Logger: 500 Hz FSR data from two ESP32 loggers over CoreBluetooth, with impact and zone detection, haptics and a HUD.',
    ],
  },
  {
    role: 'Software Engineer, LLM Evaluation',
    company: 'AfterQuery Experts',
    period: 'Aug 2025 – Dec 2025',
    color: 'lavender',
    summary: 'High-throughput evaluation infrastructure for frontier LLM agent workflows.',
    points: [
      'Adversarial multi-step Unix and infrastructure tasks (Terminal Bench) to evaluate frontier LLM agents.',
      'Distributed evaluation runs with CI-integrated testing and observability.',
    ],
  },
  {
    role: 'Graduate Research Associate',
    company: 'ASU TEAL Lab',
    period: 'Aug 2025 – Oct 2025',
    color: 'rose',
    summary: 'Interactive haptics research tooling for human-subjects studies.',
    points: [
      'Audio-Vibration Rating Explorer (React, D3.js) mapping 4 vibration designs to 1,000+ sounds and 4,000+ ratings.',
      'Real-time audio-to-vibration mapping with WaveSurfer.js, hosted on AWS EC2.',
    ],
  },
  {
    role: 'Data Engineering Intern',
    company: 'Looqup.AI',
    period: 'Mar 2025 – Apr 2025',
    color: 'butter',
    summary: 'Revenue forecasting for merchants.',
    points: ['Per-merchant revenue forecasts (Holt-Winters, SARIMA) with Azure feature engineering and Docker.'],
  },
  {
    role: 'Full Stack Developer',
    company: 'The Language Network',
    period: 'Aug 2021 – Dec 2022',
    color: 'mint',
    summary: 'Built and scaled the core edtech platform.',
    points: [
      'Built the web platform and LMS from scratch (React, Node.js, MongoDB) with 5+ third-party integrations.',
      'Raised search visibility 60% through SEO, put 10+ keywords on the first page and lifted traffic 50%.',
    ],
  },
];

export const leadership = [
  {
    title: 'Entrepreneurship Cell Secretary',
    org: 'Terna Engineering College',
    color: 'peach' as Pastel,
    text: 'Ran startup competitions and workshops with 500+ participants, mentored student founders and led a team of 150+ volunteers.',
  },
  {
    title: 'McKinsey.org Forward Program',
    org: 'McKinsey & Company',
    color: 'lavender' as Pastel,
    text: 'Structured problem-solving, communication and a digital toolkit for the future of work.',
    href: links.credly,
  },
  {
    title: 'Adobe Student Ambassador',
    org: 'Arizona State University',
    color: 'sky' as Pastel,
    text: 'Student ambassador for Adobe at ASU (2025 – 2026).',
  },
];

export const education = [
  {
    degree: 'M.S. Robotics & Autonomous Systems (AI)',
    school: 'Arizona State University',
    detail: 'GPA 3.80',
    period: '2024 – May 2026',
  },
  {
    degree: 'B.E. Computer Engineering',
    school: 'Terna Engineering College, Mumbai University',
    detail: 'GPA 3.3',
    period: '2020 – Jun 2024',
  },
];

export const skillGroups: { label: string; color: Pastel; items: string[] }[] = [
  { label: 'Languages', color: 'lavender', items: ['TypeScript', 'Python', 'JavaScript', 'Swift', 'C++', 'SQL'] },
  { label: 'Backend', color: 'mint', items: ['FastAPI', 'NestJS', 'Node.js', 'Prisma', 'SQLAlchemy', 'Celery', 'WebSockets'] },
  { label: 'AI & ML', color: 'butter', items: ['OpenAI', 'Bedrock AgentCore', 'Claude Code', 'MCP', 'LLM evaluation', 'PyTorch', 'OpenCV'] },
  { label: 'Data', color: 'rose', items: ['PostgreSQL', 'Redis', 'Elasticsearch', 'ClickHouse', 'Supabase', 'MongoDB'] },
  { label: 'Cloud & DevOps', color: 'sky', items: ['AWS (EKS, RDS, S3)', 'GCP (Cloud Run, GKE)', 'Terraform', 'Docker', 'Argo CD', 'GitHub Actions'] },
  { label: 'Frontend & mobile', color: 'peach', items: ['React', 'Next.js', 'Tailwind CSS', 'D3.js', 'SwiftUI', 'Capacitor'] },
];
