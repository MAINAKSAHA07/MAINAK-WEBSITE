import { ArrowUpRight } from 'lucide-react';
import { experience, leadership } from '../data/profile';
import Reveal from './ui/Reveal';
import { inkBg, inkText, tint } from '../utils/pastel';

const Experience = () => (
  <section id="experience" className="section bg-ink-deep/60">
    <div className="container">
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Experience</p>
          <h2 className="section-title mt-3">Where I’ve worked</h2>
          <p className="section-lede">
            Production backend work, a startup I co-founded, and research systems. Newest first.
          </p>
        </Reveal>

        <ol className="relative">
          <span aria-hidden className="absolute bottom-4 left-[7px] top-3 w-px bg-ink-text/10" />
          {experience.map((job, i) => (
            <Reveal as="li" key={`${job.company}-${job.role}`} delay={Math.min(i, 3) * 60} className="relative pb-12 pl-10 last:pb-0">
              <span
                aria-hidden
                className={`absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-[3px] border-ink-bg ${inkBg[job.color]}`}
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="font-mono text-[12.5px] text-ink-muted">{job.period}</p>
                {job.current && <span className={`chip !py-0.5 !text-[11.5px] ${tint.mint} ${inkText.mint}`}>Current</span>}
              </div>
              <h3 className="mt-1.5 text-[21px] font-medium tracking-[-0.01em]">{job.role}</h3>
              <p className={`text-[16px] font-medium ${inkText[job.color]}`}>{job.company}</p>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-secondary">{job.summary}</p>
              <ul className="mt-3 space-y-2">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-ink-secondary">
                    <span aria-hidden className="mt-[11px] h-1 w-3 shrink-0 rounded-full bg-ink-text/20" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal className="mt-24">
        <h3 className="font-display text-[30px] tracking-[-0.02em]">Leadership &amp; recognition</h3>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {leadership.map((item) => {
            const body = (
              <>
                <p className={`font-mono text-[12px] ${inkText[item.color]}`}>{item.org}</p>
                <h4 className="mt-2 flex items-start justify-between gap-3 text-[19px] font-medium">
                  {item.title}
                  {item.href && <ArrowUpRight className={`h-5 w-5 shrink-0 ${inkText[item.color]}`} strokeWidth={1.75} />}
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">{item.text}</p>
              </>
            );
            const cls = `block rounded-card p-7 ${tint[item.color]}`;
            return item.href ? (
              <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer" className={`${cls} lift`}>
                {body}
              </a>
            ) : (
              <div key={item.title} className={cls}>
                {body}
              </div>
            );
          })}
        </div>
      </Reveal>
    </div>
  </section>
);

export default Experience;
