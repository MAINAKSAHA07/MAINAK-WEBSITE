export type Pastel = 'lavender' | 'mint' | 'peach' | 'sky' | 'butter' | 'rose';
export type CoverMotif = 'calendar' | 'sunrise' | 'waveform' | 'ticket' | 'floorplan' | 'sensor' | 'care' | 'agents';

export interface Link {
  label: string;
  href: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** Short name used on cards and covers */
  name: string;
  tagline: string;
  color: Pastel;
  motif: CoverMotif;
  kind: string;
  role: string;
  overview: string;
  problem: string;
  built: string[];
  architecture: string[];
  stack: string[];
  links: Link[];
}

export interface ArchiveProject {
  title: string;
  description: string;
  tags: string[];
  links: Link[];
}

const href = {
  gh: (repo: string): Link => ({ label: 'Code', href: `https://github.com/${repo}` }),
  live: (url: string, label = 'Live site'): Link => ({ label, href: url }),
};

/** Text is drawn from the existing project and experience entries on this site. */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'ai-care-navigation',
    title: 'AI Care Navigation Assistant for a Health-Benefits Client',
    name: 'AI care navigator',
    tagline: 'A member-facing AI assistant for a US health-benefits company, from sign-up to a booked nurse callback.',
    color: 'sky',
    motif: 'care',
    kind: 'Client work · Cetana',
    role: 'Backend, agent and platform engineer at Cetana (client name withheld)',
    overview:
      'An AI assistant that helps members of employer health plans with onboarding and specialty care: it checks who they are and what they are covered for, matches providers, estimates costs, reads their documents and books a nurse callback. The agent runs on Amazon Bedrock AgentCore with Claude Haiku. The platform runs on AWS, built with Terraform and deployed through Argo CD.',
    problem:
      'Finding specialty care meant phone calls about eligibility, providers, costs and nurses. The client wanted one assistant to handle all of it safely: verify the member, use only approved data, catch urgent symptoms, and never expose protected health information.',
    built: [
      'Passwordless sign-up and sign-in (Keycloak magic links sent through Amazon SES) with checks for census identity, adult age, current coverage and four versioned consents.',
      'Agent runtime on Amazon Bedrock AgentCore: Strands orchestration, seven Gateway/MCP business tools, AgentCore Memory and member context resolved on the server.',
      'Provider matching, plan-benefit cost estimates, encrypted document uploads with knowledge-base retrieval, and nurse callback booking through Cal.com.',
      'Red-flag screening in the backend with fixed urgent guidance. Guest chats are rate-limited and can never call member tools.',
      'Analytics console for staff: 8 sections and 45 defined metrics. Small counts are hidden on the server before they reach the browser, every read goes to an append-only access log, and sign-in is an email link limited to the company domain.',
      'Imaging hand-off: exam lookup and nearby-center search through an imaging marketplace API, with orders and files passed to the client’s Salesforce.',
    ],
    architecture: [
      'React 19 + TypeScript web app, FastAPI backend (async SQLAlchemy, Alembic, PostgreSQL), and the agent runtime deployed separately on AgentCore.',
      'Every action writes an event to a transactional outbox (31 event types) that is delivered to S3. The analytics aggregator reads it read-only and stores counts only.',
      'AWS in Terraform: EKS, ALB, RDS, ECR, KMS and External Secrets. Argo CD GitOps with Image Updater promotes builds through dev, stage and prod.',
      'Security Hub controls handled in Terraform rather than by hand, and a 13-stage setup guide with an architecture and cost review handed to the client.',
      'From code handoff and an empty AWS account to production in 9 days, running at about $11 a month against a $390 estimate.',
    ],
    stack: ['FastAPI', 'Bedrock AgentCore', 'React', 'Terraform', 'EKS', 'Argo CD', 'PostgreSQL', 'Keycloak'],
    links: [],
  },
  {
    slug: 'agent-orchestration-platform',
    title: 'AI Agent Orchestration Platform',
    name: 'Agent orchestration platform',
    tagline: 'AI coding agents that pick up GitHub work items and run in containers, with every step event-sourced.',
    color: 'lavender',
    motif: 'agents',
    kind: 'Internal platform · Cetana',
    role: 'Backend engineer at Cetana',
    overview:
      'A platform that automates software delivery with specialized AI agents. GitHub work items come in, Claude Code agents work on them in isolated Docker containers, and results go back to the repository. Built on a hexagonal architecture with event sourcing, so every run has a full audit trail and whole workflows can be simulated in tests.',
    problem:
      'Handing development work to AI agents only helps if a team can see and trust what happened: which ticket, which agent, what changed and why a run failed. It also has to be testable without spending model credits or touching real repositories.',
    built: [
      'Workflow engine that moves GitHub work items through pipeline stages to specialized agents.',
      'Containerized agent execution with Claude Code, isolated per run.',
      'Event-sourced audit trail of every workflow step, with web API, CLI, WebSocket and webhook entry points.',
      'Multi-user OAuth, real-time controls, LLM spending budgets and human approval gates, so a team can trust agents with real repositories.',
      'Web UI for configuration, with settings stored in the database instead of files. Delivered the first full end-to-end run for the CTO demo.',
      'Simulation adapters (in-memory GitHub, Docker and agent) so full workflows run end to end in tests.',
    ],
    architecture: [
      'Hexagonal (ports and adapters): pure domain models, ports such as ITicketSystem, ICodingAgent and IContainer, and adapters for GitHub, Docker and Claude Code.',
      'Python 3.11 services with Redis and Elasticsearch pipelines and an OpenTelemetry collector.',
      'Unit, integration and full-workflow simulation test suites, with Docker multi-arch builds and GitHub Actions CI.',
    ],
    stack: ['Python', 'Docker', 'Claude Code', 'GitHub API', 'Redis', 'OpenTelemetry'],
    links: [],
  },
  {
    slug: 'pestyfi',
    title: 'Pestyfi — Pest Control Booking Platform',
    name: 'Pestyfi',
    tagline: 'A live booking platform for Hindustan Pest Control, from first tap to technician dispatch.',
    color: 'mint',
    motif: 'calendar',
    kind: 'Production · Live',
    role: 'Full-stack engineer, built end to end',
    overview:
      'Production booking platform for Hindustan Pest Control: multi-step scheduling, pin-code serviceability, realtime updates, WhatsApp and web-push notifications, and an admin operations dashboard.',
    problem:
      'Booking a pest-control visit meant phone calls and manual follow-up. Customers needed to see rates, check whether their area is served and pick a slot themselves, while staff needed one place to run the day.',
    built: [
      'Live booking flow with service rates, property types, calendar scheduling and address validation by pin code.',
      'Realtime booking status sync, with WhatsApp and web-push alerts for both customers and staff.',
      'Admin dashboard for operations, customer profiles and sales notifications.',
    ],
    architecture: [
      'React client talking to PocketBase for auth, data and realtime subscriptions.',
      'Express service for notification fan-out (WhatsApp + Web Push).',
      'Pin-code serviceability checked before a slot can be booked.',
    ],
    stack: ['React', 'PocketBase', 'Express', 'WhatsApp', 'Web Push'],
    links: [href.live('https://pestyfi.com'), href.gh('MAINAKSAHA07/pestify')],
  },
  {
    slug: 'smono',
    title: 'Smono — Addiction Recovery Platform',
    name: 'Smono',
    tagline: 'A multilingual quit program with private, server-side AI personalization.',
    color: 'butter',
    motif: 'sunrise',
    kind: 'Startup · Co-Founder & CTO',
    role: 'Co-Founder & CTO (Apr 2026 – Sep 2026)',
    overview:
      'Mobile-first behavioral quit program with KYC onboarding, quit archetypes, craving support, journaling, a structured multi-day program and an RBAC admin backoffice.',
    problem:
      'People trying to quit need support at the moment a craving hits, in their own language, and personalized without their data or the AI keys leaking into the client.',
    built: [
      'Full product on React/TypeScript + PocketBase, live in 9 languages with country-aware pricing across 30 countries.',
      '10-day and smoke-free support flows: daily sessions, craving support, journaling and achievement tracking.',
      'Multi-step KYC, archetype assignment, reminders and web-push notifications.',
      'Behavioral learning and belief tracking that measure change across a 30-day program.',
      'Admin backoffice with RBAC, analytics, support tickets and Recharts progress views.',
    ],
    architecture: [
      'Server-side AI proxy with rate limiting, caching and graceful fallback: keys never touch the client.',
      'Open Knowledge Format (OKF), a git-versioned knowledge base so AI decisions are auditable.',
      'React Query caching over PocketBase, shipped in Docker.',
    ],
    stack: ['React', 'TypeScript', 'PocketBase', 'Docker', 'React Query', 'Recharts', 'OpenAI'],
    links: [href.gh('MAINAKSAHA07/QUITHERO')],
  },
  {
    slug: 'ai-calling-agent',
    title: 'AI Calling Agent System',
    name: 'AI Calling Agent',
    tagline: 'An outbound voice agent that qualifies leads and books meetings on its own.',
    color: 'lavender',
    motif: 'waveform',
    kind: 'Applied AI · Voice',
    role: 'Solo build: architecture and implementation',
    overview:
      'Outbound sales calling bot using Twilio telephony and the OpenAI Realtime API for natural conversations, lead qualification, objection handling and autonomous meeting booking.',
    problem:
      'Sales teams spend hours dialing lists to find the few people ready to talk. The agent needed to hold a natural, low-latency conversation and hand back only booked, qualified meetings.',
    built: [
      'CSV lead upload, queueing and timezone-aware scheduling of calls.',
      'Natural conversations with lead qualification and objection handling, in an Indian English voice.',
      'Google Calendar booking straight from the call.',
      'Analytics, call-recording hooks and DNC/compliance-minded lead handling.',
    ],
    architecture: [
      'Twilio media stream → WebSocket → FastAPI → OpenAI Realtime, a full-duplex audio pipeline.',
      'Celery workers on Redis for call queueing and scheduling.',
      'PostgreSQL for leads, call outcomes and analytics.',
    ],
    stack: ['FastAPI', 'Twilio', 'OpenAI Realtime', 'PostgreSQL', 'Redis', 'Celery'],
    links: [],
  },
  {
    slug: 'rave',
    title: 'Rave — Event Ticketing Platform',
    name: 'Rave',
    tagline: 'Ticketing with real-time seat inventory, refunds and QR check-in.',
    color: 'rose',
    motif: 'ticket',
    kind: 'Full-stack · Payments',
    role: 'Full-stack engineer, built end to end',
    overview:
      'Full-stack ticketing platform with real-time seat inventory, concurrent payment processing, automated refunds, QR check-in and D3.js organizer dashboards.',
    problem:
      'Selling seats for live events means many buyers racing for the same inventory, money that has to settle correctly, and a door team that needs to check people in fast.',
    built: [
      'Multi-currency ticketing with a Next.js frontend, organizer dashboard and Node.js service layer.',
      'Razorpay integration with automated refunds and GST-aware T+2 settlements.',
      'Real-time seat inventory and QR check-in.',
      'D3.js dashboards for sales, attendance and revenue.',
    ],
    architecture: [
      'PocketBase + Google OAuth with RBAC roles: owner, organizer, marketer, volunteer.',
      'Separate customer app and back-office app.',
      'AWS-ready Docker infrastructure.',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Razorpay', 'PocketBase', 'D3.js', 'Docker'],
    links: [
      href.live('https://rave-eta.vercel.app/'),
      href.live('https://ravebackoffice.vercel.app/', 'Back office'),
      href.gh('MAINAKSAHA07/rave'),
    ],
  },
  {
    slug: 'restaurant-saas',
    title: 'Restaurant Management System — Multi-Tenant SaaS',
    name: 'Restaurant OS',
    tagline: 'One multi-tenant platform for QR ordering, the kitchen and the books.',
    color: 'peach',
    motif: 'floorplan',
    kind: 'SaaS · Multi-tenant',
    role: 'Full-stack engineer, built end to end',
    overview:
      'Operating platform for restaurants: QR ordering, live table state, a Kitchen Display System, payments, GST-aware financial reporting and analytics dashboards.',
    problem:
      'Restaurants juggle separate tools for ordering, the kitchen, payments and tax reports. Each restaurant’s data also had to stay isolated on shared infrastructure.',
    built: [
      'QR ordering with coupons, GST-aware carts and Razorpay payments.',
      'Interactive floor plans with drag-and-drop tables and live table state.',
      'Kitchen Display System for real-time tickets.',
      'Reservations, reporting, daily sales and GST summaries.',
    ],
    architecture: [
      'TurboRepo monorepo: customer web app and back office sharing packages.',
      'Tenant isolation on PocketBase with Admin / Manager / Staff RBAC.',
      'D3.js analytics dashboards.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'TurboRepo', 'PocketBase', 'Razorpay', 'D3.js'],
    links: [
      href.live('https://restaurant-customer-web.netlify.app/'),
      href.live('https://restaurant-backoffice.netlify.app/orders', 'Back office'),
      href.gh('MAINAKSAHA07/resturantmanager'),
    ],
  },
  {
    slug: 'adidas-sports-research',
    title: 'Adidas Sports Research — BounceBackTrainer & Bee Data Logger',
    name: 'Adidas Research',
    tagline: '500 Hz sensor streaming and computer-vision feedback for athletes, on iPhone.',
    color: 'sky',
    motif: 'sensor',
    kind: 'Research · iOS + Hardware',
    role: 'Graduate Research Assistant, ASU (May 2025 – Aug 2026)',
    overview:
      'Real-time sports tech for an Adidas-sponsored project at Arizona State University: dual-device sensor streaming, computer vision and closed-loop training feedback.',
    problem:
      'Coaches wanted objective, instant feedback on ball control and force during training, which meant fast, reliable data from two sensors and the camera at once, on a phone.',
    built: [
      'Bee Data Logger: a SwiftUI app that connects to two ESP32 loggers at once and streams FSR readings at 500 Hz, with per-device reconnect and diagnostics.',
      'BounceBackTrainer: live and recorded video analysis for trajectory, target hits and instant accuracy feedback.',
      'FFT-based and contour/color ball detection with temporal consistency and confidence scores.',
      'Bullseye target and boundary-tape detection for structured training sessions.',
    ],
    architecture: [
      'Single-central CoreBluetooth manager on a dedicated queue for dual-device scan, connect and notify.',
      'CSV sensor packets (epoch + FSR channels) parsed off the main thread into live dashboard cards.',
      'Swift + OpenCV detection pipeline for camera and offline video.',
    ],
    stack: ['Swift', 'SwiftUI', 'CoreBluetooth', 'OpenCV', 'ESP32', 'iOS 17'],
    links: [
      { label: 'BounceBackTrainer code', href: 'https://github.com/MAINAKSAHA07/Bounceapp' },
      { label: 'Bee Data Logger code', href: 'https://github.com/MAINAKSAHA07/volleyball-app' },
    ],
  },
];

/** Client and internal work at Cetana. Client names are withheld. */
export const clientWork: ArchiveProject[] = [
  {
    title: 'Commercial and workforce risk engine',
    description:
      'Multi-tenant platform for professional-services firms that ties contracts (MSAs, SOWs, rate cards) to capacity, timesheets and actuals, taken to production on GCP Cloud Run. Deterministic Python owns every financial number; the LLM only narrates cited facts. Added rate limiting and fixed a critical cross-tenant isolation flaw. 439 tests, 42 architecture checks.',
    tags: ['FastAPI', 'Next.js', 'Supabase', 'PostgreSQL', 'Terraform', 'Cloud Run'],
    links: [],
  },
  {
    title: 'Natural-language analytics',
    description:
      'Built in one week: plain-English questions over a 68-model ClickHouse warehouse. A FastAPI service plans the query with GPT-4o-mini, runs it through the Wren semantic layer and streams a narrated answer, with a DuckDB fallback.',
    tags: ['FastAPI', 'Wren Engine', 'ClickHouse', 'OpenAI', 'EC2'],
    links: [],
  },
  {
    title: 'HOA community portal',
    description:
      'Portal for homeowners and boards plus a platform admin console on one shared API: dues payments through Plaid and Moov, Google sign-in and Gmail, a Gemini assistant and WhatsApp messaging.',
    tags: ['NestJS', 'TypeORM', 'PostgreSQL', 'React', 'Plaid', 'Supabase'],
    links: [],
  },
  {
    title: 'Privacy-first family and clinician app',
    description:
      'Led a 4-person team to a pilot deadline. Families record on their own device (React + Capacitor for iOS and Android); clips are scored after capture by a FastAPI X-CLIP action-detection service, and families decide what clinicians see through consent-based Supabase RLS sharing. 38/46 planned capabilities, 45/45 end-to-end tests passing.',
    tags: ['React', 'Capacitor', 'FastAPI', 'X-CLIP', 'Supabase RLS'],
    links: [],
  },
  {
    title: 'Enterprise AI security gateway',
    description:
      'Rebuilt the control plane in React and D3 and built an OpenAI-compatible proxy. Led the security QA that found release blockers (a streaming bypass, a ReDoS vulnerability, authentication off by default) and set the release-readiness verdict.',
    tags: ['React', 'D3.js', 'OpenAI API', 'Security QA'],
    links: [],
  },
  {
    title: 'Portfolio and project operations platform',
    description:
      'Portfolios, projects, capacity, financials, RAID logs and people operations for services teams, in one NestJS and React monorepo.',
    tags: ['NestJS', 'Prisma', 'Supabase Auth', 'React', 'MUI'],
    links: [],
  },
  {
    title: 'Self-service deployment assistant',
    description:
      'Browser-guided installer that clients run locally: verified release download (SHA-256), preflight, install, validation, an evidence bundle and rollback. Privileged steps go through a root helper that accepts only five commands.',
    tags: ['Python', 'Streamlit', 'nginx', 'GKE'],
    links: [],
  },
];

export const archive: ArchiveProject[] = [
  {
    title: 'AI-Powered Emotion Detection Platform',
    description: 'LLM conversation flows, real-time inference APIs and analytics dashboards. Built and deployed solo.',
    tags: ['FastAPI', 'React', 'PostgreSQL', 'AWS EC2', 'OpenAI'],
    links: [],
  },
  {
    title: 'Audio-Vibration Rating Explorer',
    description: 'How vibration designs map to 1,000+ real-world sounds across 4,000+ ratings, for ASU TEAL Lab.',
    tags: ['React', 'TypeScript', 'WaveSurfer.js', 'D3.js', 'AWS EC2'],
    links: [href.live('https://sound2hap.netlify.app/', 'Live'), href.gh('MAINAKSAHA07/Audio-Vibration-Rating-Explorer')],
  },
  {
    title: 'AI Resume Checker',
    description: 'Scores a résumé against any job description: skills gaps, risk flags and rewrite suggestions via GPT-4.',
    tags: ['Python', 'Flask', 'OpenAI'],
    links: [href.live('https://resumejdcustom.netlify.app/', 'Live'), href.gh('MAINAKSAHA07/AI-RESUME-CHECKER')],
  },
  {
    title: 'Stitch3D — 3D Clothing Configurator',
    description: 'Real-time fabric dyeing, decal and text placement, undo/redo and studio lighting.',
    tags: ['React', 'Three.js', 'R3F', 'Valtio'],
    links: [href.gh('MAINAKSAHA07/clothingbrand')],
  },
  {
    title: 'AI Travel Planner',
    description: 'LLM itineraries with Google Maps routing, weather context and saveable trips.',
    tags: ['Next.js', 'OpenAI', 'Google Maps', 'PocketBase'],
    links: [],
  },
  {
    title: 'E-commerce Platform',
    description: 'Storefront, seller panel, admin moderation, Razorpay payments and cloud media.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    links: [href.gh('MAINAKSAHA07/Ecommerce')],
  },
  {
    title: 'TLS Handshake with PAKE',
    description: 'OPAQUE-flavored protocol: OPRF hardening, X25519 PAKE, HKDF secrets and AES-GCM data.',
    tags: ['Python', 'Cryptography'],
    links: [href.gh('MAINAKSAHA07/CSE-539-project')],
  },
  {
    title: 'VizCoach',
    description: 'Classroom toolkit for teaching visualization design, iteration and critique.',
    tags: ['React', 'MUI', 'Monaco', 'TipTap'],
    links: [href.gh('svl-at-asu/viz-coach')],
  },
  {
    title: 'Soccer Ball Detection',
    description: 'Custom-trained YOLOv8 detector served from Flask on Google Cloud Run.',
    tags: ['YOLOv8', 'Flask', 'OpenCV', 'Cloud Run'],
    links: [href.gh('MAINAKSAHA07/Soccer-ball-image-recoginazation-ml-models')],
  },
  {
    title: 'Multi-Drone Distributed SLAM',
    description: 'ROS 2 multi-UAV mapping with PX4 SITL, Gazebo and RTAB-Map, with offline map fusion.',
    tags: ['ROS 2', 'PX4', 'Gazebo', 'SLAM'],
    links: [href.gh('khushalrs/multi_drone_slam')],
  },
  {
    title: 'AgenticVQA',
    description: 'Multi-agent visual question answering with OCR/detection tools and evaluator agents.',
    tags: ['Python', 'LLMs', 'Multimodal'],
    links: [href.gh('KaramSahoo/VR-Visual-Question-Answering')],
  },
  {
    title: 'Emotion Classification: Excitement vs Fear',
    description: 'CNN and LSTM models on HRV and SpO₂ signals.',
    tags: ['Python', 'TensorFlow', 'scikit-learn'],
    links: [href.gh('MAINAKSAHA07/MLA_Project')],
  },
  {
    title: 'Ball Tracking with Live Trajectory',
    description: 'Real-time tracking with physics-based prediction and Rerun 3D views.',
    tags: ['Python', 'OpenCV'],
    links: [href.gh('MAINAKSAHA07/Balltracking_pathploting')],
  },
  {
    title: 'iOS SDK for Scosche Rhythm Sensors',
    description: 'BLE SDK and demo app for heart-rate and HRV data.',
    tags: ['Swift', 'Bluetooth'],
    links: [href.gh('MAINAKSAHA07/Wearable-band')],
  },
  {
    title: 'Smart Wearable Safety Device',
    description: 'Concept for GPS tracking, emergency alerts and stress detection.',
    tags: ['IoT', 'Embedded'],
    links: [href.live('https://streeguardian.netlify.app/', 'Live')],
  },
  {
    title: 'Automated Warehouse Scenario',
    description: 'Answer Set Programming simulation of multi-robot warehouse coordination.',
    tags: ['ASP', 'Python', 'Robotics'],
    links: [href.gh('MAINAKSAHA07/Automated-Warehouse_Scenario')],
  },
];
