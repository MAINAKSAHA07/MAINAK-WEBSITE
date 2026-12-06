import { ArrowDown, Github, Linkedin, Mail, MapPin, GraduationCap } from 'lucide-react';
import { mainResumePdfHref } from '../constants/resumeUrls';
import { links } from '../data/profile';

const Hero = () => {
  const toWork = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="container grid items-center gap-14 pb-16 md:pb-24 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div className="page-enter">
          <span className="chip bg-pastel-mint text-deep-mint">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-deep-mint opacity-40 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-deep-mint" />
            </span>
            Backend Engineer at Cetana
          </span>

          <h1 className="mt-7 font-display font-light leading-[0.95] tracking-[-0.035em] [font-size:clamp(3.4rem,9vw,7rem)] [font-variation-settings:'opsz'_144,'SOFT'_100]">
            Mainak
            <br />
            <span className="italic text-deep-lavender">Saha</span>
          </h1>

          <p className="mt-7 max-w-xl text-[19px] leading-[1.6] text-ink-secondary md:text-[21px]">
            Backend and applied-AI engineer. I build multi-tenant APIs, AI agent systems and the
            infrastructure under them, and I own them all the way to production.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" onClick={toWork} className="btn btn-primary">
              See my work
              <ArrowDown className="h-4 w-4" strokeWidth={2} />
            </a>
            <a href={mainResumePdfHref} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Download résumé
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] text-ink-secondary">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-ink-muted" strokeWidth={1.75} />
              Tempe, AZ · open to SF, NYC, remote
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-ink-muted" strokeWidth={1.75} />
              M.S. Robotics &amp; AI, ASU
            </span>
            <span className="flex items-center gap-1">
              {[
                { href: links.github, label: 'GitHub', Icon: Github },
                { href: links.linkedin, label: 'LinkedIn', Icon: Linkedin },
                { href: `mailto:${links.email}`, label: 'Email', Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-ink-raised hover:text-ink-text"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </a>
              ))}
            </span>
          </div>
        </div>

        <div className="page-enter relative mx-auto w-full max-w-[400px] [animation-delay:120ms] lg:mr-0">
          {/* Flat pastel shapes behind the portrait */}
          <div aria-hidden className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-pastel-lavender" />
          <div aria-hidden className="absolute -bottom-6 -right-6 h-32 w-32 rounded-[36px] bg-pastel-peach rotate-12" />

          <figure className="relative rotate-[2deg] rounded-panel bg-pastel-butter p-3 transition-transform duration-500 ease-brand hover:rotate-0">
            <img
              src="/mainak.webp"
              alt="Mainak Saha, smiling, arms crossed, in a mustard hoodie"
              width={640}
              height={640}
              className="aspect-[4/5] w-full rounded-[20px] object-cover object-[50%_20%]"
              {...{ fetchpriority: "high" }}
            />
            <figcaption className="absolute -bottom-5 left-6 right-6 flex items-center justify-between gap-3 rounded-2xl border hairline bg-ink-surface px-4 py-3 shadow-[0_12px_30px_-18px_rgb(var(--text)/0.5)]">
              <span className="text-[13px] leading-snug text-ink-secondary">
                <span className="eyebrow block !text-[10.5px]">Now shipping</span>
                AI agent orchestration &amp; policy systems
              </span>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-deep-mint" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
