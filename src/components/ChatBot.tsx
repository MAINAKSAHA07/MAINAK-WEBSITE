import { useEffect, useRef, useState } from 'react';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { trainingData } from '../data/trainingData';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const API = (import.meta.env.VITE_CHAT_API_URL as string | undefined)?.replace(/\/$/, '');

const suggestions = [
  'What is Mainak working on now?',
  'Summarize his production experience',
  'Why hire him for applied AI?',
  'Show me his best project',
];

const greeting: Message = {
  role: 'assistant',
  content: 'Hi! Ask me about Mainak’s experience, projects, or fit for a role. I can also point you to the right part of the site.',
};

/** Used when the chat server isn't configured or can't be reached. */
const fallback = (q: string): string => {
  const m = q.toLowerCase();
  if (/(project|portfolio|built|best)/.test(m))
    return 'Flagship work: Pestyfi (/work/pestyfi), Smono (/work/smono), an AI calling agent (/work/ai-calling-agent), Rave ticketing, a multi-tenant restaurant SaaS and Adidas sports research. All are under Work on the home page.';
  if (/(why|fit|hire)/.test(m))
    return 'Production backend and AI agent work at Cetana, end-to-end founder shipping as CTO at Smono, plus research depth in sensors, computer vision and LLM evaluation. Next step: the résumé, or email msaha4@asu.edu.';
  if (/(experience|work|job|cetana|role|now)/.test(m))
    return 'Mainak is a Backend Engineer at Cetana: multi-tenant APIs and AI agent systems with NestJS, TypeScript, Prisma, FastAPI, Redis and Docker. Before that he was Co-Founder & CTO at Smono.';
  if (/(education|degree|asu|school)/.test(m)) return trainingData.education.graduate;
  if (/(contact|email|reach|linkedin)/.test(m))
    return `Email ${trainingData.personalInfo.email} or LinkedIn ${trainingData.personalInfo.linkedin}. There's also a form under Contact.`;
  if (/(skill|stack|tech)/.test(m)) return `Core stack: ${trainingData.skills.join(', ')}.`;
  return 'I can cover Mainak’s roles, projects, skills, education and how to reach him. Try “What is Mainak working on now?”';
};

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [loading, setLoading] = useState(false);
  const [waking, setWaking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // The free server sleeps when idle. Nudge it awake shortly after the page loads.
  useEffect(() => {
    if (!API) return;
    const t = setTimeout(() => {
      fetch(`${API}/health`).catch(() => undefined);
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = async (history: Message[]): Promise<string> => {
    const question = history[history.length - 1].content;
    if (!API) return fallback(question);

    const slow = setTimeout(() => setWaking(true), 4000);
    try {
      const res = await fetch(`${API}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(1).slice(-10) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) return data.error || 'That’s a lot of questions. Try again in a few minutes.';
      if (!res.ok || !data.reply) return fallback(question);
      return data.reply as string;
    } catch {
      return fallback(question);
    } finally {
      clearTimeout(slow);
      setWaking(false);
    }
  };

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;
    const next = [...messages, { role: 'user' as const, content: text }];
    setMessages(next);
    setInput('');
    setLoading(true);
    const reply = await ask(next);
    setMessages((m) => [...m, { role: 'assistant', content: reply }]);
    setLoading(false);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open the portfolio assistant"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-ink-text py-3 pl-4 pr-5 text-[14.5px] font-medium text-ink-bg shadow-[0_14px_34px_-14px_rgb(var(--text)/0.6)] transition-transform hover:-translate-y-0.5 sm:bottom-7 sm:right-7"
        >
          <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.9} />
          Ask about Mainak
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Portfolio assistant"
          className="page-enter fixed inset-x-3 bottom-3 z-50 flex h-[min(600px,78vh)] flex-col overflow-hidden rounded-[26px] border hairline bg-ink-surface shadow-[0_24px_60px_-24px_rgb(var(--text)/0.5)] sm:inset-x-auto sm:bottom-7 sm:right-7 sm:w-[400px]"
        >
          <div className="flex items-center justify-between bg-pastel-lavender px-5 py-4">
            <div className="flex items-center gap-3">
              <img src="/mainak.webp" alt="" className="h-9 w-9 rounded-full object-cover object-top" />
              <div>
                <p className="text-[15px] font-medium leading-tight">Ask about Mainak</p>
                <p className="text-[12.5px] text-ink-secondary">AI assistant · answers from his profile</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary hover:bg-ink-surface/60 hover:text-ink-text"
            >
              <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-[18px] px-4 py-2.5 text-[14.5px] leading-relaxed ${
                    m.role === 'user' ? 'rounded-br-md bg-ink-text text-ink-bg' : 'rounded-bl-md bg-ink-raised text-ink-text'
                  }`}
                >
                  {m.content}
                </p>
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border hairline px-3 py-1.5 text-left text-[13px] text-ink-secondary transition-colors hover:bg-pastel-lavender hover:text-ink-text"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex items-center gap-2 text-[13px] text-ink-muted">
                <span className="flex gap-1" aria-hidden>
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 rounded-full bg-ink-muted motion-safe:animate-bounce" style={{ animationDelay: `${d * 120}ms` }} />
                  ))}
                </span>
                {waking ? 'Waking up the assistant…' : 'Thinking…'}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t hairline p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question"
              maxLength={1000}
              className="input-field !h-11 !rounded-full"
              aria-label="Your question"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-text text-ink-bg transition-opacity disabled:opacity-35"
            >
              <ArrowUp className="h-[18px] w-[18px]" strokeWidth={2} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBot;
