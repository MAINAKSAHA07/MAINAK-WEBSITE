import { Plus } from 'lucide-react';
import { faqs } from '../data/faq';
import Reveal from './ui/Reveal';

/** Quick answers. Plain <details> so the text is in the page for crawlers and works without JavaScript. */
const Faq = () => (
  <section id="faq" className="section">
    <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <Reveal>
        <p className="eyebrow">Quick answers</p>
        <h2 className="section-title mt-3">What people usually ask</h2>
        <p className="section-lede">The short version, for recruiters and anyone deciding whether to get in touch.</p>
      </Reveal>

      <Reveal delay={80}>
        <div className="glass rounded-card px-6 md:px-8">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b hairline last:border-b-0" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <Plus
                  className="h-[18px] w-[18px] shrink-0 text-ink-secondary transition-transform duration-200 ease-brand group-open:rotate-45"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </summary>
              <p className="-mt-1 max-w-2xl pb-6 text-[16px] leading-relaxed text-ink-secondary">{f.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default Faq;
