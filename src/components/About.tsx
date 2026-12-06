import React from 'react';
import { Code2, Cpu } from 'lucide-react';

const skillGroups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'Python', 'JavaScript', 'Swift', 'C++', 'SQL'],
  },
  {
    label: 'Backend & AI',
    items: ['NestJS', 'FastAPI', 'Node.js', 'Prisma', 'OpenAI', 'PyTorch'],
  },
  {
    label: 'Data & Cloud',
    items: ['PostgreSQL', 'Redis', 'Docker', 'AWS', 'GitHub Actions', 'Elasticsearch'],
  },
  {
    label: 'Product',
    items: ['React', 'Next.js', 'WebSockets', 'CI/CD', 'Observability', 'RBAC'],
  },
];

const education = [
  {
    degree: 'M.S. Robotics and Autonomous Systems (AI)',
    school: 'Arizona State University · GPA 3.80',
    period: '2024 – 2026',
    icon: Cpu,
  },
  {
    degree: 'B.E. Computer Engineering',
    school: 'Terna Engineering College, Mumbai University · GPA 3.3',
    period: '2020 – 2024',
    icon: Code2,
  },
];

const About = () => {
  return (
    <section id="about" className="section-padding relative z-20">
      <div className="container">
        <h2 className="section-title">About</h2>
        <p className="section-lede">
          Backend and applied AI engineer building systems that hold up in production — agent workflows, multi-tenant APIs, and end-to-end product ownership.
        </p>

        <div className="mt-10 max-w-3xl space-y-4 text-[15px] leading-7 text-ink-secondary">
          <p>
            I currently work as a Backend Engineer at Cetana on NestJS/TypeScript services, AI agent orchestration, and security/policy systems. Before that I was Co-Founder and CTO at Smono, shipping a multilingual recovery product with server-side AI personalization.
          </p>
          <p>
            I completed an M.S. in Robotics and Autonomous Systems (AI) at Arizona State University (GPA 3.80), with research and industry work across real-time sensing, computer vision, and LLM evaluation. GitScore{' '}
            <a
              href="https://githired.tech/developer/MAINAKSAHA07"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-text underline decoration-[var(--hairline)] underline-offset-4 transition-colors hover:decoration-accent"
            >
              90/100
            </a>{' '}
            across 68 repos.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="text-[18px] font-medium text-ink-text">Education</h3>
            <div className="mt-6 space-y-6">
              {education.map((edu) => (
                <div key={edu.degree} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-[var(--hairline)] bg-ink-raised">
                    <edu.icon className="h-[18px] w-[18px] text-ink-muted" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-[15px] font-medium text-ink-text">{edu.degree}</h4>
                    <p className="mt-1 text-[14px] text-ink-secondary">{edu.school}</p>
                    <p className="mono-meta mt-2">{edu.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[18px] font-medium text-ink-text">Skills</h3>
            <div className="mt-6 space-y-6">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="mono-meta mb-3">{group.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-control border border-[var(--hairline)] bg-ink-surface px-3 py-1.5 text-[13px] text-ink-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
