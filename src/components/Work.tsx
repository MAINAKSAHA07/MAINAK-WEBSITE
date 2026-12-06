import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { archive, caseStudies, clientWork, type ArchiveProject } from '../data/projects';
import ProjectCover from './ui/ProjectCover';
import Reveal from './ui/Reveal';
import { glassTint, inkText } from '../utils/pastel';

const ARCHIVE_PREVIEW = 6;

const Work = () => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? archive : archive.slice(0, ARCHIVE_PREVIEW);

  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title mt-3">Things I’ve built and shipped</h2>
          <p className="section-lede">
            Client and product work, each with a short write-up on the problem, what I built and how it fits together. Client names are withheld.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {caseStudies.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 90}>
              <Link
                to={`/work/${p.slug}`}
                className={`glass glass-hover group flex h-full flex-col overflow-hidden rounded-panel ${glassTint[p.color]}`}
              >
                <div className="px-3 pt-3">
                  <ProjectCover
                    motif={p.motif}
                    color={p.color}
                    label={`${p.name} cover illustration`}
                    className="aspect-[16/10] w-full rounded-[20px]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <p className={`font-mono text-[12px] ${inkText[p.color]}`}>{p.kind}</p>
                  <h3 className="mt-2 font-display text-[28px] leading-tight tracking-[-0.02em]">{p.name}</h3>
                  <p className="mt-2 flex-1 text-[16px] leading-relaxed text-ink-secondary">{p.tagline}</p>
                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 4).map((t) => (
                        <span key={t} className="tag bg-ink-surface/60">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-surface/80 transition-transform duration-200 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${inkText[p.color]}`}
                      aria-hidden
                    >
                      <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                  </div>
                </div>
                <span className="sr-only">Read the {p.name} case study</span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-[28px] tracking-[-0.02em]">Client work at Cetana</h3>
              <p className="mt-1 text-[15px] text-ink-secondary">More engagements, described without client names.</p>
            </div>
            <p className="font-mono text-[12px] text-ink-muted">{clientWork.length} projects</p>
          </div>
          <ProjectList items={clientWork} privateWork />
        </Reveal>

        <Reveal className="mt-24">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-[28px] tracking-[-0.02em]">More work</h3>
              <p className="mt-1 text-[15px] text-ink-secondary">Research, coursework and side projects.</p>
            </div>
            <p className="font-mono text-[12px] text-ink-muted">{archive.length} projects</p>
          </div>

          <ProjectList items={visible} />

          {archive.length > ARCHIVE_PREVIEW && (
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="btn btn-secondary btn-sm mt-8"
              aria-expanded={showAll}
            >
              {showAll ? 'Show fewer' : `Show all ${archive.length}`}
              <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`} strokeWidth={1.75} />
            </button>
          )}
        </Reveal>
      </div>
    </section>
  );
};

const ProjectList = ({ items, privateWork = false }: { items: ArchiveProject[]; privateWork?: boolean }) => (
  <ul className="glass mt-8 rounded-card px-6 md:px-8">
    {items.map((p) => (
      <li key={p.title} className="grid gap-2 border-b hairline py-6 last:border-b-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_9.5rem] md:items-start md:gap-10">
        <h4 className="text-[16px] font-medium leading-snug md:pt-0.5">{p.title}</h4>
        <div>
          <p className="text-[15px] leading-relaxed text-ink-secondary">{p.description}</p>
          <p className="mt-1.5 font-mono text-[12px] text-ink-muted">{p.tags.join(' · ')}</p>
        </div>
        <div className="flex gap-4 md:justify-end md:pt-0.5">
          {privateWork && p.links.length === 0 && <span className="font-mono text-[12px] text-ink-muted md:pt-1">Private</span>}
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet inline-flex items-center gap-1 whitespace-nowrap text-[14px]"
            >
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </li>
    ))}
  </ul>
);

export default Work;
