import { education, links, skillGroups } from '../data/profile';
import Reveal from './ui/Reveal';
import { inkText, tint } from '../utils/pastel';

const About = () => (
  <section id="about" className="section">
    <div className="container grid gap-16 lg:grid-cols-2 lg:gap-20">
      <Reveal>
        <p className="eyebrow">About</p>
        <h2 className="section-title mt-3">
          Systems that <span className="italic text-deep-peach">hold up</span> in production
        </h2>
        <div className="mt-8 space-y-5 text-[17px] leading-[1.75] text-ink-secondary">
          <p>
            I’m a backend engineer at Cetana, working on NestJS/TypeScript services, AI agent orchestration and the
            security and policy systems around them. Before that I co-founded Smono as CTO and shipped a multilingual
            recovery product with server-side AI personalization.
          </p>
          <p>
            I finished an M.S. in Robotics and Autonomous Systems (AI) at Arizona State University. My research and
            industry work there covered real-time sensing, computer vision and LLM evaluation. I like owning a system end
            to end: the data model, the API, the deploy and what happens after.
          </p>
          <p>
            GitScore{' '}
            <a href={links.gitscore} target="_blank" rel="noopener noreferrer" className="link-underline text-ink-text">
              90/100
            </a>{' '}
            across 68 repos.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {education.map((e, i) => (
            <div key={e.degree} className={`rounded-card p-6 ${i === 0 ? tint.lavender : 'card'}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[17px] font-medium">{e.degree}</h3>
                <span className="font-mono text-[12px] text-ink-muted">{e.period}</span>
              </div>
              <p className="mt-1 text-[15px] text-ink-secondary">
                {e.school} · {e.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={100}>
        <p className="eyebrow lg:mt-[72px]">Toolbox</p>
        <div className="mt-6 space-y-8">
          {skillGroups.map((g) => (
            <div key={g.label}>
              <h3 className={`text-[15px] font-medium ${inkText[g.color]}`}>{g.label}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className={`rounded-full px-4 py-2 text-[14.5px] text-ink-text ${tint[g.color]}`}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default About;
