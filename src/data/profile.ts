import type { Pastel } from './projects';

export const links = {
  email: 'msaha4@asu.edu',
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
    summary: 'Backend, AI agent and cloud work on client and internal platforms, from health care to professional services.',
    points: [
      'Health-benefits client: built an AI care-navigation assistant on Amazon Bedrock AgentCore with FastAPI and React, plus its AWS platform (Terraform, EKS, Argo CD GitOps) and a privacy-safe analytics console.',
      'AI agent orchestration: GitHub work items run by Claude Code agents in Docker containers, on an event-sourced hexagonal architecture with full simulation tests.',
      'Commercial and workforce risk engine where deterministic Python owns every number and the LLM only narrates cited facts (439 tests, 42 architecture checks).',
      'Client builds across NestJS, Prisma, FastAPI and PostgreSQL: an HOA portal with Plaid/Moov payments, plain-English analytics over ClickHouse, a privacy-first autism activity monitor and a self-service deployment assistant.',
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
      'Server-side AI proxy with rate limiting, caching and graceful fallback: keys never touch the client.',
      'Behavioral learning and belief tracking that measure change across a 30-day program.',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Supatrack',
    period: 'Feb 2026 – May 2026',
    color: 'peach',
    summary: 'First backend engineer on a live fitness-coaching platform.',
    points: [
      'Owned FastAPI, PostgreSQL and AWS services from architecture through deployment.',
      'AI nutrition pipelines with OpenAI and external APIs for automated meal logging.',
      'WebSocket services for live coach–client chat and notifications.',
    ],
  },
  {
    role: 'Graduate Research Assistant, Adidas project',
    company: 'Arizona State University',
    period: 'May 2025 – Aug 2026',
    color: 'sky',
    summary: 'Real-time sports tech: sensor streaming, computer vision and closed-loop feedback.',
    points: [
      '500 Hz dual-device sensor streaming (ESP32 + iOS) with sync, visualization and haptics.',
      'Swift + OpenCV detection stack for live and recorded training feedback.',
      'End-to-end AI emotion platform with FastAPI, AWS, PostgreSQL and React.',
    ],
  },
  {
    role: 'Software Engineer, LLM Evaluation',
    company: 'AfterQuery Experts',
    period: 'Aug 2025 – Dec 2025',
    color: 'lavender',
    summary: 'High-throughput evaluation infrastructure for frontier LLM agent workflows.',
    points: [
      'Distributed evaluation runs with CI-integrated testing and observability.',
      'Adversarial multi-step Unix and infrastructure scenarios for agent reliability.',
    ],
  },
  {
    role: 'Graduate Research Associate',
    company: 'ASU TEAL Lab',
    period: 'Aug 2025 – Oct 2025',
    color: 'rose',
    summary: 'Interactive haptics research tooling for human-subjects studies.',
    points: [
      'Audio-Vibration Rating Explorer across 1,000+ sounds and 4,000+ ratings.',
      'Real-time audio-to-vibration mapping with WaveSurfer.js, hosted on AWS EC2.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'The Language Network',
    period: 'Aug 2021 – Dec 2022',
    color: 'mint',
    summary: 'Built and scaled the core edtech platform.',
    points: [
      'Full-stack LMS in React, Node.js and MongoDB with third-party integrations.',
      'SEO and analytics work that lifted search visibility and organic traffic.',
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
];

export const education = [
  {
    degree: 'M.S. Robotics & Autonomous Systems (AI)',
    school: 'Arizona State University',
    detail: 'GPA 3.80',
    period: '2024 – 2026',
  },
  {
    degree: 'B.E. Computer Engineering',
    school: 'Terna Engineering College, Mumbai University',
    detail: 'GPA 3.3',
    period: '2020 – 2024',
  },
];

export const skillGroups: { label: string; color: Pastel; items: string[] }[] = [
  { label: 'Languages', color: 'lavender', items: ['TypeScript', 'Python', 'JavaScript', 'Swift', 'C++', 'SQL'] },
  { label: 'Backend & AI', color: 'mint', items: ['NestJS', 'FastAPI', 'Node.js', 'Prisma', 'OpenAI', 'PyTorch'] },
  { label: 'Data & Cloud', color: 'sky', items: ['PostgreSQL', 'Redis', 'Elasticsearch', 'Docker', 'AWS', 'GitHub Actions'] },
  { label: 'Product', color: 'peach', items: ['React', 'Next.js', 'WebSockets', 'CI/CD', 'Observability', 'RBAC'] },
];
