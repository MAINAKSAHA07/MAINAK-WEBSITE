import React from 'react';
import { Github, Linkedin, Mail, FileDown } from 'lucide-react';
import { mainResumePdfHref } from '../constants/resumeUrls';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Hero = () => {
  const sectionRef = useIntersectionObserver();

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-x-hidden pb-16 pt-24 md:pb-20 md:pt-28"
    >
      <div className="container enter grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 flex-col items-start text-left">
          <div className="mb-6 inline-flex items-center gap-2">
            <span className="status-dot" aria-hidden />
            <span className="mono-meta">Backend Engineer · Cetana</span>
          </div>

          <h1 className="max-w-xl text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink-text">
            Mainak Saha
          </h1>

          <p className="mt-4 max-w-xl text-[18px] leading-7 text-ink-secondary md:text-[20px] md:leading-8">
            Backend and applied AI engineer who ships production systems — agents, APIs, and infrastructure with full ownership.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={mainResumePdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FileDown className="h-4 w-4" strokeWidth={1.5} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Contact
            </a>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <a
              href="https://github.com/mainaksaha07"
              target="_blank"
              rel="noreferrer"
              className="link-quiet p-1"
              aria-label="GitHub"
            >
              <Github className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </a>
            <a
              href="https://www.linkedin.com/in/mainaksaha08/"
              target="_blank"
              rel="noreferrer"
              className="link-quiet p-1"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </a>
            <a href="mailto:msaha4@asu.edu" className="link-quiet p-1" aria-label="Email">
              <Mail className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="w-full">
          <div className="surface overflow-hidden rounded-panel">
            <div className="flex items-center justify-between border-b border-[var(--hairline)] px-4 py-3">
              <span className="mono-meta">shipping · now</span>
              <span className="inline-flex items-center gap-2 mono-meta">
                <span className="status-dot" />
                live
              </span>
            </div>
            <div className="space-y-5 p-5 md:p-6">
              <div>
                <p className="text-[13px] text-ink-muted">Current</p>
                <p className="mt-1 text-[16px] font-medium text-ink-text">Cetana · Backend Engineer</p>
                <p className="mt-1 text-[14px] leading-6 text-ink-secondary">
                  NestJS, TypeScript, Prisma, FastAPI — multi-tenant APIs, agent orchestration, policy enforcement
                </p>
              </div>
              <div className="h-px bg-[var(--hairline)]" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="surface-raised p-4">
                  <p className="mono-meta">Shipped</p>
                  <p className="mt-2 text-[15px] font-medium text-ink-text">Smono</p>
                  <p className="mt-1 text-[13px] leading-5 text-ink-secondary">
                    Co-Founder CTO · React, PocketBase, AI personalization across 30 countries
                  </p>
                </div>
                <div className="surface-raised p-4">
                  <p className="mono-meta">Education</p>
                  <p className="mt-2 text-[15px] font-medium text-ink-text">ASU M.S. AI</p>
                  <p className="mt-1 text-[13px] leading-5 text-ink-secondary">
                    Robotics & Autonomous Systems · GPA 3.80
                  </p>
                </div>
              </div>
              <div className="rounded-control border border-[var(--hairline)] bg-ink-deep px-4 py-3 font-mono text-[12px] leading-5 text-ink-secondary">
                <span className="text-accent">→</span> agents · redis pipelines · docker ci · audit evidence
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
