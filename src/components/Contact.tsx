import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { links } from '../data/profile';
import Reveal from './ui/Reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_0m1sx4t';
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_i3y94q5';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '8XeqMzGkb4xXmNV1Q';

    emailjs
      .send(
        serviceID,
        templateID,
        {
          user_name: form.name,
          from_name: form.name,
          name: form.name,
          user_email: form.email,
          reply_to: form.email,
          email: form.email,
          message: form.message,
          to_name: 'Mainak',
        },
        publicKey,
      )
      .then(() => {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      })
      .catch(() => setStatus('error'));
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="rounded-[36px] bg-pastel-lavender p-7 sm:p-10 md:p-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <p className="eyebrow !text-deep-lavender">Contact</p>
              <h2 className="section-title mt-3">
                Let’s build something <span className="italic">that ships.</span>
              </h2>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-secondary">
                Open to backend, applied-AI and forward-deployed roles in SF, NYC or remote, and to interesting
                product work.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${links.email}`} className="btn btn-primary">
                  {links.email}
                </a>
                <button type="button" onClick={copyEmail} className="btn btn-secondary btn-sm !h-12" aria-label="Copy email address">
                  {copied ? <Check className="h-4 w-4" strokeWidth={2} /> : <Copy className="h-4 w-4" strokeWidth={1.75} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <ul className="mt-10 space-y-3 text-[15.5px]">
                {[
                  { label: 'LinkedIn', value: 'in/mainaksaha08', href: links.linkedin },
                  { label: 'GitHub', value: 'MAINAKSAHA07', href: links.github },
                  { label: 'Phone', value: links.phone, href: `tel:${links.phone}` },
                ].map((c) => (
                  <li key={c.label} className="flex items-center gap-4">
                    <span className="w-20 font-mono text-[12px] text-ink-muted">{c.label}</span>
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-1 text-ink-text"
                    >
                      {c.value}
                      {c.href.startsWith('http') && <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 rounded-card bg-ink-surface p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[13.5px] text-ink-secondary">Name</span>
                  <input name="name" value={form.name} onChange={onChange} className="input-field" autoComplete="name" required />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13.5px] text-ink-secondary">Email</span>
                  <input type="email" name="email" value={form.email} onChange={onChange} className="input-field" autoComplete="email" required />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-[13.5px] text-ink-secondary">Message</span>
                <textarea name="message" value={form.message} onChange={onChange} className="input-field" required />
              </label>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                  <Send className="h-4 w-4" strokeWidth={1.75} />
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
                <p role="status" className="text-[14px] text-ink-secondary">
                  {status === 'sent' && 'Thanks, your message is on its way.'}
                  {status === 'error' && `That didn’t send. Email ${links.email} instead.`}
                </p>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
