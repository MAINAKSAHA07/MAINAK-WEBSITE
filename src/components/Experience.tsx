import React from 'react';

const experiences = [
  {
    role: 'Backend Engineer',
    company: 'Cetana, US',
    period: 'Sep 2026 – Present',
    description:
      'Building scalable backend services and APIs for multi-tenant enterprise platforms.',
    achievements: [
      'NestJS, TypeScript, Prisma, PostgreSQL, Python, and FastAPI across architecture, auth, observability, and production deploy',
      'AI agent orchestration: GitHub integrations, containerized agent execution, Redis/Elasticsearch pipelines, automated delivery flows',
      'AI security and policy systems: agent discovery, audit evidence, deployment controls, secure gateway services',
      'Docker-based multi-arch deployment tooling with automated testing and GitHub Actions CI/CD',
    ],
  },
  {
    role: 'Co-Founder · CTO',
    company: 'Smono.app',
    period: 'Apr 2026 – Sep 2026',
    description:
      'Architected and shipped the full product across web and mobile with AI personalization at scale.',
    achievements: [
      'React/TypeScript + PocketBase product live in 9 languages with country-aware pricing across 30 countries',
      'Server-side AI proxy with rate limiting, caching, and graceful fallback — keys never touch the client',
      'Behavioral learning and belief-tracking systems measuring change across a 30-day program',
      'Open Knowledge Format (OKF) git-versioned knowledge base for auditable AI decisions',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Supatrack',
    period: 'Feb 2026 – May 2026',
    description:
      'First engineer on the backend for a live fitness coaching platform.',
    achievements: [
      'Owned FastAPI, PostgreSQL, and AWS services from architecture through deployment',
      'AI nutrition pipelines with OpenAI and external APIs for automated meal logging',
      'WebSocket services for live coach–client chat and notifications',
    ],
  },
  {
    role: 'Graduate Research Assistant — Adidas',
    company: 'Arizona State University',
    period: 'May 2025 – Aug 2026',
    description:
      'Real-time sports tech: sensor streaming, computer vision, and closed-loop feedback.',
    achievements: [
      '500Hz dual-device sensor streaming (ESP32 + iOS) with sync, visualization, and haptics',
      'Swift + OpenCV detection stack for live and recorded training feedback',
      'End-to-end AI emotion platform with FastAPI, AWS, PostgreSQL, and React',
    ],
  },
  {
    role: 'Software Engineer, LLM Evaluation',
    company: 'AfterQuery Experts',
    period: 'Aug 2025 – Dec 2025',
    description:
      'High-throughput evaluation infrastructure for frontier LLM agent workflows.',
    achievements: [
      'Distributed evaluation runs with CI-integrated testing and observability',
      'Adversarial multi-step Unix and infrastructure scenarios for agent reliability',
    ],
  },
  {
    role: 'Graduate Research Associate',
    company: 'ASU TEAL Lab',
    period: 'Aug 2025 – Oct 2025',
    description:
      'Interactive haptic research tooling for human-subjects studies.',
    achievements: [
      'Audio-Vibration Rating Explorer across 1,000+ sounds and 4,000+ ratings',
      'Real-time audio-to-vibration mapping with WaveSurfer.js, hosted on AWS EC2',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'The Language Network',
    period: 'Aug 2021 – Dec 2022',
    description: 'Built and scaled the core edtech platform.',
    achievements: [
      'Full-stack LMS in React, Node.js, and MongoDB with third-party integrations',
      'SEO and analytics work that lifted search visibility and organic traffic',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding relative z-20">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-lede">
          Production engineering, founder shipping, research systems — newest first.
        </p>

        <div className="mt-12 space-y-4">
          {experiences.map((exp) => (
            <article key={`${exp.company}-${exp.role}`} className="surface p-6 md:p-8">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-[18px] font-medium text-ink-text">{exp.role}</h3>
                  <p className="mt-1 text-[15px] text-ink-secondary">{exp.company}</p>
                </div>
                <p className="mono-meta shrink-0 md:pt-1">{exp.period}</p>
              </div>
              <p className="mt-4 text-[15px] leading-6 text-ink-secondary">{exp.description}</p>
              <ul className="mt-5 space-y-2">
                {exp.achievements.map((item) => (
                  <li key={item} className="flex gap-3 text-[14px] leading-6 text-ink-secondary">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
