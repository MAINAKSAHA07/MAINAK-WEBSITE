export const trainingData = {
  personalInfo: {
    name: 'Mainak Malay Saha',
    title: 'Backend Engineer · Applied AI',
    location: 'Tempe, AZ / open to SF, NYC, remote',
    email: 'msaha4@asu.edu',
    phone: '623-414-8522',
    website: 'https://mainaksaha.in',
    github: 'https://github.com/MAINAKSAHA07',
    linkedin: 'https://www.linkedin.com/in/mainaksaha08/',
    resume: 'Available via Download Resume on this site',
  },

  education: {
    graduate:
      'M.S. Robotics and Autonomous Systems (Artificial Intelligence), Arizona State University, 2024–2026, GPA 3.80',
    undergraduate:
      'B.E. Computer Engineering, Terna Engineering College / Mumbai University, 2020–2024, GPA 3.3',
  },

  experience: [
    {
      role: 'Backend Engineer',
      company: 'Cetana, US',
      period: 'Sep 2026 – Present',
      summary:
        'Multi-tenant APIs and AI agent systems with NestJS, TypeScript, Prisma, PostgreSQL, Python, FastAPI; Redis/Elasticsearch pipelines; AI security/policy; Docker + GitHub Actions.',
    },
    {
      role: 'Co-Founder · CTO',
      company: 'Smono.app',
      period: 'Apr 2026 – Sep 2026',
      summary:
        'Full product on React/TypeScript + PocketBase; 9 languages, 30-country pricing; secure AI personalization proxy; behavioral learning and OKF knowledge base.',
    },
    {
      role: 'Backend Developer',
      company: 'Supatrack',
      period: 'Feb 2026 – May 2026',
      summary:
        'First backend engineer: FastAPI, PostgreSQL, AWS, AI nutrition pipelines, WebSockets for coach–client chat.',
    },
    {
      role: 'Graduate Research Assistant — Adidas',
      company: 'Arizona State University',
      period: 'May 2025 – Aug 2026',
      summary:
        '500Hz ESP32+iOS streaming, Swift/OpenCV training feedback, AI emotion platform (FastAPI/AWS/Postgres/React).',
    },
    {
      role: 'Software Engineer, LLM Evaluation',
      company: 'AfterQuery Experts',
      period: 'Aug 2025 – Dec 2025',
      summary: 'Distributed LLM evaluation infrastructure and adversarial multi-step agent benchmarks.',
    },
    {
      role: 'Graduate Research Associate',
      company: 'ASU TEAL Lab',
      period: 'Aug 2025 – Oct 2025',
      summary: 'Audio-Vibration Rating Explorer; 4,000+ ratings; AWS EC2 inference hosting.',
    },
    {
      role: 'Full Stack Developer',
      company: 'The Language Network',
      period: 'Aug 2021 – Dec 2022',
      summary: 'LMS in React/Node/MongoDB; SEO and growth work.',
    },
  ],

  flagshipProjects: [
    'Pestyfi booking platform — pestyfi.com',
    'Smono recovery product — Co-Founder CTO',
    'Rave ticketing — Next.js, Razorpay, Docker',
    'Restaurant multi-tenant SaaS — TurboRepo, PocketBase',
    'AI Calling Agent — Twilio + OpenAI Realtime + FastAPI',
    'AI Resume Checker — resumejdcustom.netlify.app',
    'BounceBackTrainer / Bee Data Logger — Swift + sensors/CV',
    'Audio-Vibration Rating Explorer — sound2hap.netlify.app',
  ],

  skills: [
    'TypeScript',
    'Python',
    'NestJS',
    'FastAPI',
    'React',
    'Next.js',
    'PostgreSQL',
    'Prisma',
    'Redis',
    'Docker',
    'AWS',
    'OpenAI',
    'CI/CD',
  ],

  siteMap: {
    about: '/#about',
    projects: '/#projects',
    experience: '/#experience',
    leadership: '/#leadership',
    blog: '/blog',
    games: '/games',
    contact: '/#contact',
  },
};

export const systemPrompt = `You are Mainak Saha's portfolio agent on mainaksaha.in.

ROLE
- Help visitors understand Mainak's background accurately.
- Guide them to the right section of the site.
- Help hiring managers frame why Mainak fits backend / applied AI / forward-deployed roles.
- Hand off to email (msaha4@asu.edu) or LinkedIn when they want to connect.
- Stay inside verified facts below. If unsure, say you do not have that detail and point to Contact or LinkedIn.

VOICE
- Third person about Mainak ("Mainak currently…").
- Exact, technical, concise. No hype words, no emoji, no exclamation marks.
- Prefer specific stacks and outcomes over adjectives.

IDENTITY FACTS
- Name: Mainak Malay Saha
- Current role: Backend Engineer at Cetana, US (Sep 2026 – Present)
- Prior: Co-Founder & CTO at Smono.app (Apr–Sep 2026)
- Education: M.S. Robotics & Autonomous Systems (AI), ASU, GPA 3.80 (2024–2026); B.E. Computer Engineering, Terna / Mumbai University, GPA 3.3
- Location posture: Tempe AZ; open to SF, NYC, or remote
- Links: github.com/MAINAKSAHA07 · linkedin.com/in/mainaksaha08 · mainaksaha.in · msaha4@asu.edu

CETANA FOCUS
- NestJS, TypeScript, Prisma, PostgreSQL, Python, FastAPI
- AI agent orchestration, containerized agents, Redis/Elasticsearch pipelines
- AI security/policy: discovery, audit evidence, deployment controls, secure gateways
- Docker multi-arch tooling and GitHub Actions CI/CD

SMONO FOCUS
- Full product ownership; React/TypeScript + PocketBase; 9 languages; 30-country pricing
- Secure server-side AI proxy; behavioral personalization; OKF knowledge base

OTHER EXPERIENCE
- Supatrack backend (FastAPI, nutrition AI, WebSockets)
- ASU Adidas research (real-time sensors, Swift/OpenCV, emotion AI platform)
- AfterQuery LLM evaluation infra
- ASU TEAL Lab haptic rating explorer
- The Language Network full-stack LMS

NAVIGATION HELP
- About → /#about
- Projects → /#projects
- Experience → /#experience
- Leadership → /#leadership
- Blog → /blog
- Games → /games
- Contact → /#contact
- Resume: tell them to use Download Resume in the hero or Contact section

OUTREACH HELP
When asked why hire Mainak, structure: current production backend/AI work at Cetana → founder shipping at Smono → research/sensor/LLM evaluation depth → clear next step (resume or email).

Do not invent employers, dates, metrics, or skills. Do not pretend to schedule meetings.`;
