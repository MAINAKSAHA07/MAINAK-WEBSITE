import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { caseStudies } from '../data/projects';
import ProjectCover from '../components/ui/ProjectCover';
import Reveal from '../components/ui/Reveal';
import { glassTint, inkBg, inkText, tint } from '../utils/pastel';

const CaseStudy = () => {
  const { slug } = useParams();
  const index = caseStudies.findIndex((c) => c.slug === slug);
  const study = caseStudies[index];

  useEffect(() => {
    document.title = study ? `${study.title} · Mainak Saha` : 'Not found · Mainak Saha';
    return () => {
      document.title = 'Mainak Saha · Backend & Applied AI Engineer';
    };
  }, [study]);

  if (!study) {
    return (
      <div className="container flex min-h-[70vh] flex-col items-start justify-center pt-24">
        <h1 className="section-title">That project isn’t here.</h1>
        <Link to="/#work" className="btn btn-secondary mt-8">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} /> Back to work
        </Link>
      </div>
    );
  }

  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article className="pb-10 pt-28 md:pt-32">
      <div className="container page-enter">
        <Link to="/#work" className="link-quiet inline-flex items-center gap-2 text-[15px]">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          All work
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className={`font-mono text-[13px] ${inkText[study.color]}`}>{study.kind}</p>
            <h1 className="mt-3 font-display font-light leading-[1] tracking-[-0.03em] [font-size:clamp(2.75rem,7vw,5rem)]">
              {study.name}
            </h1>
            <p className="mt-5 max-w-xl text-[20px] leading-relaxed text-ink-secondary">{study.tagline}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-[15px] lg:pb-2">
            <div className="col-span-2">
              <dt className="eyebrow">Role</dt>
              <dd className="mt-1">{study.role}</dd>
            </div>
            <div className="col-span-2">
              <dt className="eyebrow">Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {study.stack.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </dd>
            </div>
            {study.links.length > 0 && (
              <div className="col-span-2 flex flex-wrap gap-2">
                {study.links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {l.label}
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            )}
          </dl>
        </div>

        <div className={`mt-12 overflow-hidden rounded-[32px] p-3 ${tint[study.color]}`}>
          <ProjectCover motif={study.motif} color={study.color} label={`${study.name} cover illustration`} className="aspect-[16/8] w-full rounded-[24px]" />
        </div>
      </div>

      <div className="container mt-20 grid gap-16 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-28 space-y-2 text-[14px]" aria-label="On this page">
            {['Overview', 'The problem', 'What I built', 'How it fits together'].map((h) => (
              <a key={h} href={`#${h.toLowerCase().replace(/\s+/g, '-')}`} className="link-quiet block">
                {h}
              </a>
            ))}
          </nav>
        </aside>

        <div className="max-w-2xl space-y-16">
          <Reveal as="section">
            <h2 id="overview" className="font-display text-[28px] tracking-[-0.02em]">Overview</h2>
            <p className="mt-4 text-[18px] leading-[1.75] text-ink-secondary">{study.overview}</p>
          </Reveal>

          <Reveal as="section">
            <h2 id="the-problem" className="font-display text-[28px] tracking-[-0.02em]">The problem</h2>
            <p className={`glass mt-5 rounded-card p-6 text-[18px] leading-[1.75] text-ink-text ${glassTint[study.color]}`}>{study.problem}</p>
          </Reveal>

          <Reveal as="section">
            <h2 id="what-i-built" className="font-display text-[28px] tracking-[-0.02em]">What I built</h2>
            <ul className="mt-5 space-y-4">
              {study.built.map((b, i) => (
                <li key={b} className="flex gap-4 text-[18px] leading-relaxed text-ink-secondary">
                  <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[12px] text-ink-bg ${inkBg[study.color]}`}>
                    {i + 1}
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section">
            <h2 id="how-it-fits-together" className="font-display text-[28px] tracking-[-0.02em]">How it fits together</h2>
            <ul className="glass mt-5 divide-y divide-ink-text/10 rounded-card">
              {study.architecture.map((a) => (
                <li key={a} className="px-6 py-4 text-[16px] leading-relaxed text-ink-secondary">
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="container mt-24">
        <Link
          to={`/work/${next.slug}`}
          className={`glass glass-hover group flex flex-col gap-4 rounded-[32px] p-8 sm:flex-row sm:items-center sm:justify-between md:p-10 ${glassTint[next.color]}`}
        >
          <div>
            <p className="eyebrow">Next project</p>
            <p className="mt-2 font-display text-[32px] tracking-[-0.02em]">{next.name}</p>
            <p className="mt-1 text-[16px] text-ink-secondary">{next.tagline}</p>
          </div>
          <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink-surface transition-transform duration-300 group-hover:translate-x-1 ${inkText[next.color]}`}>
            <ArrowRight className="h-6 w-6" strokeWidth={1.75} />
          </span>
        </Link>
      </div>
    </article>
  );
};

export default CaseStudy;
