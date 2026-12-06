import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import OpenAI from 'openai';
import { systemPrompt, trainingData } from '../data/trainingData';

interface Message {
  from: 'user' | 'bot';
  text: string;
}

const suggestions = [
  'What is Mainak working on now?',
  'Summarize his production experience',
  'Why hire him for applied AI?',
  'Where are the projects?',
];

const ChatBot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      from: 'bot',
      text: 'Ask about Mainak’s experience, projects, or fit for a role. I can also point you to the right section of the site.',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const responseCache = useRef<Map<string, string>>(new Map());

  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_chatgptapi,
    dangerouslyAllowBrowser: true,
  });

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const getFallbackResponse = (userMsg: string): string => {
    const msg = userMsg.toLowerCase();
    if (/(hi|hello|hey)\b/.test(msg)) {
      return 'Ask about Cetana, Smono, projects, education, or how to contact Mainak.';
    }
    if (/(experience|work|job|cetana|role)/.test(msg)) {
      return `Mainak is a Backend Engineer at Cetana building multi-tenant APIs and AI agent systems with NestJS, TypeScript, Prisma, FastAPI, Redis, and Docker. Before that he was Co-Founder and CTO at Smono. See Experience at ${trainingData.siteMap.experience}.`;
    }
    if (/(project|portfolio|built)/.test(msg)) {
      return `Flagship work includes Pestyfi, Smono, Rave, restaurant multi-tenant SaaS, AI calling agents, and ASU research tools. Open Projects at ${trainingData.siteMap.projects}.`;
    }
    if (/(education|degree|asu|school)/.test(msg)) {
      return trainingData.education.graduate;
    }
    if (/(contact|email|reach|linkedin|hire)/.test(msg)) {
      return `Email ${trainingData.personalInfo.email} or LinkedIn ${trainingData.personalInfo.linkedin}. Contact form: ${trainingData.siteMap.contact}.`;
    }
    if (/(skill|stack|tech)/.test(msg)) {
      return `Core stack: ${trainingData.skills.join(', ')}.`;
    }
    if (/(why|fit|hire|outreach)/.test(msg)) {
      return 'Strong fit for backend / applied AI roles: production agent systems at Cetana, end-to-end founder shipping at Smono, plus research depth in sensors, CV, and LLM evaluation. Download the resume from the hero or Contact section to continue.';
    }
    return 'I can cover Mainak’s roles, projects, skills, education, and contact paths. Try “What is Mainak working on now?” or open Contact.';
  };

  const getBotResponse = async (userMsg: string): Promise<string> => {
    const cacheKey = userMsg.toLowerCase().trim();
    if (responseCache.current.has(cacheKey)) {
      return responseCache.current.get(cacheKey)!;
    }

    if (!import.meta.env.VITE_chatgptapi || import.meta.env.VITE_chatgptapi === 'your_openai_api_key_here') {
      return getFallbackResponse(userMsg);
    }

    try {
      const recentMessages = messages.slice(1).slice(-10).map((msg) => ({
        role: (msg.from === 'user' ? 'user' : 'assistant') as 'user' | 'assistant',
        content: msg.text,
      }));

      const completion = await openai.chat.completions.create({
        model: import.meta.env.VITE_CHATBOT_MODEL || 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          ...recentMessages,
          { role: 'user', content: userMsg },
        ],
        max_tokens: parseInt(import.meta.env.VITE_CHATBOT_MAX_TOKENS || '700', 10),
        temperature: parseFloat(import.meta.env.VITE_CHATBOT_TEMPERATURE || '0.4'),
      });

      const response =
        completion.choices[0]?.message?.content?.trim() || getFallbackResponse(userMsg);
      responseCache.current.set(cacheKey, response);
      return response;
    } catch (error) {
      console.error('OpenAI API Error:', error);
      return getFallbackResponse(userMsg);
    }
  };

  const sendMessage = async (raw: string) => {
    if (!raw.trim() || isLoading) return;
    const userMsg = raw.trim();
    setMessages((msgs) => [...msgs, { from: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);
    try {
      const response = await getBotResponse(userMsg);
      setMessages((msgs) => [...msgs, { from: 'bot', text: response }]);
    } catch {
      setMessages((msgs) => [...msgs, { from: 'bot', text: getFallbackResponse(userMsg) }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-control border border-[var(--hairline)] bg-ink-surface text-ink-text transition-colors duration-150 ease-brand hover:bg-ink-raised"
        onClick={() => setOpen(true)}
        style={{ display: open ? 'none' : 'flex' }}
        aria-label="Open portfolio assistant"
      >
        <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.5} />
      </button>

      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[min(560px,70vh)] w-[min(380px,92vw)] flex-col overflow-hidden rounded-panel border border-[var(--hairline)] bg-ink-surface shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between border-b border-[var(--hairline)] px-4 py-3">
            <div>
              <p className="text-[14px] font-medium text-ink-text">Portfolio assistant</p>
              <p className="mono-meta mt-0.5 inline-flex items-center gap-2">
                <span className="status-dot" />
                grounded on site facts
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="text-ink-muted transition-colors hover:text-ink-text"
            >
              <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-ink-bg px-4 py-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-control px-3 py-2 text-[13px] leading-5 ${
                    msg.from === 'user'
                      ? 'bg-ink-text text-ink-bg'
                      : 'border border-[var(--hairline)] bg-ink-surface text-ink-secondary'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {messages.length <= 2 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => sendMessage(item)}
                    className="rounded-control border border-[var(--hairline)] bg-ink-raised px-2.5 py-1.5 text-left text-[12px] text-ink-secondary transition-colors hover:text-ink-text"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="inline-flex items-center gap-2 rounded-control border border-[var(--hairline)] bg-ink-surface px-3 py-2">
                <span className="mono-meta">Thinking</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex items-center gap-2 border-t border-[var(--hairline)] bg-ink-surface px-3 py-3">
            <input
              type="text"
              className="input-field h-10 flex-1"
              placeholder="Ask about Mainak"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !isLoading) sendMessage(input);
              }}
              disabled={isLoading}
              autoFocus
            />
            <button
              className="btn btn-primary h-10 w-10 shrink-0 px-0"
              onClick={() => sendMessage(input)}
              disabled={isLoading}
              aria-label="Send message"
            >
              <Send className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
