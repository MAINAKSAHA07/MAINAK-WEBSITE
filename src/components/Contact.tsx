import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { links } from '../data/profile';
import Reveal from './ui/Reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'limited';
type Field = 'name' | 'email' | 'message';

// Primary path: the site's server sends through Resend (key stays server-side, mail comes from mainaksaha.in).
const API = (import.meta.env.VITE_CHAT_API_URL as string | undefined)?.replace(/\/$/, '');

// Fallback only, used when the server can't be reached. EmailJS IDs are public by design.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_0m1sx4t';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_i3y94q5';
const AUTOREPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '8XeqMzGkb4xXmNV1Q';

const COOLDOWN_MS = 60_000;
const SENT_KEY = 'contact-sent-at';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (f: Record<Field, string>): Partial<Record<Field, string>> => {
  const e: Partial<Record<Field, string>> = {};
  if (f.name.trim().length < 2) e.name = 'Add your name';
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Add an email he can reply to';
  if (f.message.trim().length < 10) e.message = 'A sentence or two, please';
  return e;
};

const Contact = () => {
  const [form, setForm] = useState<Record<Field, string>>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [autoReplied, setAutoReplied] = useState(false);
  const [notice, setNotice] = useState('');
  const [slow, setSlow] = useState(false);
  const [copied, setCopied] = useState(false);
  const trap = useRef<HTMLInputElement>(null); // bots fill every field; people never see this one

  useEffect(() => {
    emailjs.init({ publicKey: PUBLIC_KEY, limitRate: { id: 'contact', throttle: 10_000 } });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (trap.current?.value) {
      setStatus('sent'); // quietly drop bot submissions
      return;
    }
    const last = Number(sessionStorage.getItem(SENT_KEY) || 0);
    if (Date.now() - last < COOLDOWN_MS) {
      setStatus('limited');
      return;
    }

    setStatus('sending');
    const params = {
      name: form.name.trim(),
      from_name: form.name.trim(),
      user_name: form.name.trim(),
      email: form.email.trim(),
      user_email: form.email.trim(),
      reply_to: form.email.trim(),
      message: form.message.trim(),
      to_name: 'Mainak',
      title: `Portfolio message from ${form.name.trim()}`,
      time: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
      page: window.location.href,
    };

    // 1. Server (Resend). Returns null when the server is unreachable or not set up, so we fall back.
    const viaServer = async (): Promise<'sent' | 'rejected' | null> => {
      if (!API) return null;
      try {
        const res = await fetch(`${API}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: params.name,
            email: params.email,
            message: params.message,
            page: params.page,
            company: trap.current?.value || '',
          }),
          // The free server can take ~50 s to wake from sleep.
          signal: AbortSignal.timeout(70_000),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          setAutoReplied(Boolean(data.autoReply));
          return 'sent';
        }
        if (res.status === 400 && data.fields) {
          setErrors(data.fields);
          return 'rejected';
        }
        if (res.status === 429) {
          setNotice(data.error || 'Too many messages. Try again later.');
          return 'rejected';
        }
        console.error('Contact form: server could not deliver:', res.status, data.error);
        return null;
      } catch (err) {
        console.error('Contact form: server unreachable:', String(err));
        return null;
      }
    };

    // 2. EmailJS fallback.
    const viaEmailJs = async (): Promise<boolean> => {
      try {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, params);
      } catch (err) {
        const detail = err instanceof EmailJSResponseStatus ? `${err.status} ${err.text}` : String(err);
        console.error('Contact form: EmailJS rejected the message:', detail);
        return false;
      }
      if (AUTOREPLY_TEMPLATE_ID) {
        emailjs.send(SERVICE_ID, AUTOREPLY_TEMPLATE_ID, params).catch(() => undefined);
        setAutoReplied(true);
      } else {
        setAutoReplied(false);
      }
      return true;
    };

    setNotice('');
    const slowTimer = setTimeout(() => setSlow(true), 5000);
    const server = await viaServer().finally(() => {
      clearTimeout(slowTimer);
      setSlow(false);
    });
    if (server === 'rejected') {
      setStatus('idle');
      return;
    }
    const delivered = server === 'sent' || (await viaEmailJs());
    if (!delivered) {
      setStatus('error');
      return;
    }

    sessionStorage.setItem(SENT_KEY, String(Date.now()));
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as Field;
    setForm({ ...form, [name]: e.target.value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
    if (status === 'error' || status === 'limited') setStatus('idle');
  };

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
        <Reveal className="glass glass-lavender rounded-[36px] p-7 sm:p-10 md:p-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <p className="eyebrow !text-deep-lavender">Contact</p>
              <h2 className="section-title mt-3">
                Let’s build something that ships
              </h2>
              <p className="mt-5 max-w-md text-[18px] leading-relaxed text-ink-secondary">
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

              <ul className="mt-10 space-y-3 text-[16px]">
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

            {status === 'sent' ? (
              <div className="glass flex flex-col justify-center rounded-card p-6 sm:p-8" role="status">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pastel-mint text-deep-mint">
                  <Check className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="mt-5 font-display text-[28px] leading-tight tracking-[-0.015em]">Message sent</h3>
                <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-ink-secondary">
                  It’s in Mainak’s inbox{autoReplied ? ', and a confirmation is on its way to you' : ''}.
                  He’ll reply to the email you gave.
                </p>
                <button type="button" onClick={() => setStatus('idle')} className="btn btn-secondary btn-sm mt-6 self-start">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="glass space-y-4 rounded-card p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Name" name="name" value={form.name} onChange={onChange} error={errors.name} autoComplete="name" />
                  <Input label="Email" name="email" type="email" value={form.email} onChange={onChange} error={errors.email} autoComplete="email" />
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-[14px] text-ink-secondary">Message</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    maxLength={3000}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    placeholder="The role or project, and how to reach you"
                    className="input-field"
                  />
                  {errors.message && <FieldError id="message-error" text={errors.message} />}
                </label>
                {/* Honeypot: hidden from people and screen readers. */}
                <input ref={trap} type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                    <Send className="h-4 w-4" strokeWidth={1.75} />
                    {status === 'sending' ? (slow ? 'Still sending…' : 'Sending…') : 'Send message'}
                  </button>
                  <p role="status" className="text-[14px] text-ink-secondary">
                    {status === 'limited' && 'You just sent one. Give it a minute before sending another.'}
                    {status === 'idle' && notice}
                    {status === 'sending' && slow && 'The server was asleep. This can take up to a minute.'}
                    {status === 'error' && (
                      <>
                        That didn’t send. Email{' '}
                        <a href={`mailto:${links.email}`} className="link-underline text-ink-text">
                          {links.email}
                        </a>{' '}
                        instead.
                      </>
                    )}
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;

const FieldError = ({ id, text }: { id: string; text: string }) => (
  <span id={id} className="mt-1.5 block text-[13px] text-deep-rose">
    {text}
  </span>
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: Field;
  error?: string;
}

const Input = ({ label, name, error, ...rest }: InputProps) => (
  <label className="block">
    <span className="mb-1.5 block text-[14px] text-ink-secondary">{label}</span>
    <input
      name={name}
      className="input-field"
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${name}-error` : undefined}
      {...rest}
    />
    {error && <FieldError id={`${name}-error`} text={error} />}
  </label>
);
