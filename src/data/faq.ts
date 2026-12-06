/**
 * Short, direct answers to the questions people (and answer engines) ask about Mainak.
 * Shown on the home page, emitted as FAQPage structured data, and fed to the chat assistant.
 * Keep every answer factual and consistent with profile.ts and projects.ts.
 */
export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: 'Who is Mainak Saha?',
    a: 'Mainak Saha is a backend and applied-AI engineer at Cetana in the US. He builds multi-tenant APIs, AI agent systems and the cloud infrastructure under them, and holds an M.S. in Robotics and Autonomous Systems (AI) from Arizona State University.',
  },
  {
    q: 'What does Mainak Saha work on at Cetana?',
    a: 'At Cetana he builds client and internal platforms: an AI care-navigation assistant for a health-benefits company on Amazon Bedrock AgentCore, whose AWS platform he took from an empty account to production in 9 days; an AI agent orchestration platform that runs Claude Code agents in containers; a multi-tenant financial risk platform on GCP; and a privacy-first family and clinician app, where he led a 4-person team.',
  },
  {
    q: 'What is his tech stack?',
    a: 'TypeScript and Python first: FastAPI, NestJS, Node.js and Prisma on the backend; PostgreSQL, Redis, Elasticsearch and ClickHouse for data; AWS (EKS, RDS), GCP (Cloud Run, GKE), Terraform, Docker and Argo CD for delivery; React, Next.js and SwiftUI on the front end; and OpenAI, Amazon Bedrock AgentCore, Claude Code and MCP for AI work.',
  },
  {
    q: 'What AI systems has he built?',
    a: 'An AI care-navigation assistant with seven MCP business tools and safety screening, an agent orchestration platform for coding agents, an autonomous AI calling agent on FastAPI, Twilio and the OpenAI Realtime API, plain-English analytics over ClickHouse, and LLM evaluation infrastructure at AfterQuery.',
  },
  {
    q: 'Is Mainak Saha open to new roles?',
    a: 'Yes. He is open to backend, applied-AI and forward-deployed engineering roles in San Francisco, New York or remote, and to interesting product work.',
  },
  {
    q: 'How can I contact Mainak Saha?',
    a: 'Email mainaksaha0807@gmail.com, use the contact form at mainaksaha.in, or message him on LinkedIn at linkedin.com/in/mainaksaha08. His code is on GitHub at github.com/MAINAKSAHA07.',
  },
  {
    q: 'Where did Mainak Saha study?',
    a: 'He earned an M.S. in Robotics and Autonomous Systems (Artificial Intelligence) at Arizona State University (May 2026, GPA 3.80) and a B.E. in Computer Engineering from Terna Engineering College, Mumbai University (June 2024).',
  },
];
