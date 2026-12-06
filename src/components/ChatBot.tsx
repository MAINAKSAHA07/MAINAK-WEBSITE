import { useEffect, useRef, useState } from 'react';
import { ArrowUp, FileText, Mail, MessageCircle, RotateCcw, X } from 'lucide-react';
import { trainingData } from '../data/trainingData';
import { links } from '../data/profile';
import Markdown from './chat/Markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const API = (import.meta.env.VITE_CHAT_API_URL as string | undefined)?.replace(/\/$/, '');

const MAX_CHARS = 4000;
const JD_PROMPT = 'Paste a job description';

const suggestions = [
  'What is Mainak working on now?',
  'How did he build the AI calling agent?',
  'Which projects show backend depth?',
  JD_PROMPT,
];

const greeting: Message = {
  role: 'assistant',
  content:
    'Ask about Mainak’s experience, projects or stack, and I’ll point you to the right page. Recruiters: paste a job description and I’ll map his experience to it.',
};

/** Used when the chat server isn't configured or can't be reached. */
const fallback = (q: string): string => {
  const m = q.toLowerCase();
  if (/(project|portfolio|built|best)/.test(m))
    return 'Flagship work: [Pestyfi](/work/pestyfi), [Smono](/work/smono), the [AI calling agent](/work/ai-calling-agent), [Rave](/work/rave) ticketing, a [multi-tenant restaurant SaaS](/work/restaurant-saas) and [Adidas sports research](/work/adidas-sports-research).';
  if (/(why|fit|hire)/.test(m))
    return 'Production backend and AI agent work at Cetana, end-to-end founder shipping as CTO at Smono, plus research depth in sensors, computer vision and LLM evaluation. Next step: the [résumé](/assets/MAINAKSAHA.pdf), or email mainaksaha0807@gmail.com.';
  if (/(experience|work|job|cetana|role|now)/.test(m))
    return 'Mainak is a Backend Engineer at Cetana: multi-tenant APIs and AI agent systems with NestJS, TypeScript, Prisma, FastAPI, Redis and Docker. Before that he was Co-Founder & CTO at Smono.';
  if (/(education|degree|asu|school)/.test(m)) return trainingData.education.graduate;
  if (/(contact|email|reach|linkedin)/.test(m))
    return `Email ${trainingData.personalInfo.email} or LinkedIn ${trainingData.personalInfo.linkedin}. There's also the [contact form](/#contact).`;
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
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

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
    if (!open) abortRef.current?.abort();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Grow the textarea with its content, up to a few lines.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [input, open]);

  /** Replaces the text of the last (assistant) message. */
  const setReply = (text: string) =>
    setMessages((m) => [...m.slice(0, -1), { role: 'assistant', content: text }]);

  const ask = async (history: Message[]) => {
    const question = history[history.length - 1].content;
    setMessages([...history, { role: 'assistant', content: '' }]);
    if (!API) return setReply(fallback(question));

    const controller = new AbortController();
    abortRef.current = controller;
    const slow = setTimeout(() => setWaking(true), 4000);
    let text = '';
    try {
      const res = await fetch(`${API}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(1).filter((m) => m.content).slice(-10) }),
        signal: controller.signal,
      });
      clearTimeout(slow);
      setWaking(false);
      if (res.status === 429) {
        const data = await res.json().catch(() => ({}));
        return setReply(data.error || 'That’s a lot of questions. Try again in a few minutes.');
      }
      if (!res.ok || !res.body) return setReply(fallback(question));

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        setReply(text);
      }
      if (!text.trim()) setReply(fallback(question));
    } catch {
      if (controller.signal.aborted) {
        if (text) setReply(text);
        else setMessages((m) => m.slice(0, -1));
      } else {
        setReply(text || fallback(question));
      }
    } finally {
      clearTimeout(slow);
      setWaking(false);
      abortRef.current = null;
    }
  };

  const send = async (raw: string) => {
    const text = raw.trim();
    if (loading) return;
    if (text === JD_PROMPT) {
      setInput('');
      inputRef.current?.focus();
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: 'Paste the job description below (up to about 600 words) and send it. I’ll list where Mainak matches, with the projects that show it, and anything the site doesn’t cover.' },
      ]);
      return;
    }
    if (!text) return;
    const next = [...messages, { role: 'user' as const, content: text.slice(0, MAX_CHARS) }];
    setInput('');
    setLoading(true);
    await ask(next);
    setLoading(false);
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([greeting]);
    setInput('');
    inputRef.current?.focus();
  };

  const last = messages[messages.length - 1];
  const streaming = loading && last.role === 'assistant' && last.content.length > 0;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open the portfolio assistant"
          className="btn-primary fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full py-3 pl-4 pr-5 text-[15px] font-medium transition-transform active:scale-[0.97] sm:bottom-7 sm:right-7"
        >
          <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.9} />
          Ask about Mainak
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Portfolio assistant"
          className="glass page-enter fixed inset-x-3 bottom-3 z-50 flex h-[min(600px,78vh)] flex-col overflow-hidden rounded-[28px] [--glass-bg:rgb(var(--surface)/0.72)] sm:inset-x-auto sm:bottom-7 sm:right-7 sm:w-[400px]"
        >
          <div className="flex items-center justify-between border-b hairline bg-pastel-lavender/50 px-5 py-4">
            <div className="flex items-center gap-3">
              <img src="/mainak.webp" alt="" className="h-9 w-9 rounded-full object-cover object-top" />
              <div>
                <p className="text-[15px] font-medium leading-tight">Ask about Mainak</p>
                <p className="text-[13px] text-ink-secondary">Answers from his site, résumé and posts</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
            {messages.length > 1 && (
              <button
                type="button"
                onClick={reset}
                aria-label="Start a new conversation"
                title="New conversation"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary hover:bg-ink-surface/60 hover:text-ink-text"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary hover:bg-ink-surface/60 hover:text-ink-text"
            >
              <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
            {messages.map((m, i) =>
              m.role === 'assistant' && !m.content ? null : (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.role === 'user' ? (
                    <p className="btn-primary max-h-60 max-w-[85%] overflow-y-auto whitespace-pre-wrap rounded-[18px] rounded-br-md px-4 py-2.5 text-[15px] leading-relaxed">
                      {m.content}
                    </p>
                  ) : (
                    <div className="glass max-w-[88%] rounded-[18px] rounded-bl-md px-4 py-3 text-[15px] leading-relaxed text-ink-text">
                      <Markdown text={m.content} onNavigate={() => setOpen(false)} />
                    </div>
                  )}
                </div>
              ),
            )}

            {messages.length === 1 && !loading && (
              <>
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="glass rounded-full px-3 py-1.5 text-left text-[13px] text-ink-secondary transition-colors hover:text-ink-text"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <a
                  href="/assets/MAINAKSAHA.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm flex-1 justify-center"
                >
                  <FileText className="h-4 w-4" strokeWidth={1.75} />
                  Résumé
                </a>
                <a href={`mailto:${links.email}`} className="btn btn-secondary btn-sm flex-1 justify-center">
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  Email Mainak
                </a>
              </div>
              </>
            )}

            {loading && !streaming && (
              <div className="flex items-center gap-2 text-[13px] text-ink-muted">
                <span className="flex gap-1" aria-hidden>
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 rounded-full bg-ink-muted motion-safe:animate-pulse" style={{ animationDelay: `${d * 160}ms` }} />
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
            className="flex items-end gap-2 border-t hairline p-3"
          >
            <textarea
              ref={inputRef}
              value={input}
              rows={1}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Ask a question or paste a job description"
              maxLength={MAX_CHARS}
              className="input-field !min-h-[44px] !resize-none !rounded-[22px] !py-[11px] leading-snug"
              aria-label="Your question"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="btn-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-opacity disabled:opacity-35"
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
