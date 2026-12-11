require('dotenv').config();
const express = require('express');
const cors = require('cors');
const systemPrompt = require('./prompt');
const { handleContact, contactConfigured } = require('./contact');

const PORT = process.env.PORT || 5000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const OPENAI_BASE_URL = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
const MAX_TOKENS = Number(process.env.CHAT_MAX_TOKENS || 900);

const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGINS ||
  'https://mainaksaha.in,https://www.mainaksaha.in,https://mainaksaha-6c3fd.web.app,https://mainaksaha-6c3fd.firebaseapp.com'
)
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

// Big enough for a pasted job description.
const MAX_MESSAGE_CHARS = 4000;
const MAX_TURNS = 10;
const TIMEOUT_MS = 45_000;
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 20 };
// Ceiling across all visitors per UTC day, so the OpenAI bill has a hard upper bound.
const CHAT_DAILY_MAX = Number(process.env.CHAT_DAILY_MAX || 1500);
const chatDay = { date: '', count: 0 };

const app = express();
app.set('trust proxy', 1); // Render sits behind a proxy; needed for the real client IP.
app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY' });
  next();
});

app.use(
  cors({
    origin(origin, cb) {
      // Allow same-origin/no-origin tools (curl, health checks), the allow-list, and local dev.
      if (!origin || ALLOWED_ORIGINS.includes(origin) || /^http:\/\/localhost(:\d+)?$/.test(origin)) {
        return cb(null, true);
      }
      return cb(null, false);
    },
    methods: ['GET', 'POST'],
  }),
);
app.use(express.json({ limit: '96kb' }));

// --- Small in-memory rate limiter (one instance on Render, so this is enough) ---
const hits = new Map();
function rateLimit(req, res, next) {
  const now = Date.now();
  const key = req.ip;
  const entry = hits.get(key);
  if (!entry || now - entry.start > RATE_LIMIT.windowMs) {
    hits.set(key, { start: now, count: 1 });
    return next();
  }
  entry.count += 1;
  if (entry.count > RATE_LIMIT.max) {
    const retry = Math.ceil((entry.start + RATE_LIMIT.windowMs - now) / 1000);
    res.set('Retry-After', String(retry));
    return res.status(429).json({ error: 'Too many messages. Try again in a few minutes.' });
  }
  return next();
}
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of hits) if (now - v.start > RATE_LIMIT.windowMs) hits.delete(k);
}, 60 * 1000).unref();

app.get('/health', (_req, res) => {
  res.json({ ok: true, model: MODEL, configured: Boolean(OPENAI_API_KEY), contact: contactConfigured() });
});

app.post('/api/chat', rateLimit, async (req, res) => {
  if (!OPENAI_API_KEY) {
    return res.status(503).json({ error: 'Assistant is not configured.' });
  }

  const d = new Date().toISOString().slice(0, 10);
  if (chatDay.date !== d) Object.assign(chatDay, { date: d, count: 0 });
  if (chatDay.count >= CHAT_DAILY_MAX) {
    console.warn('Chat: daily ceiling reached');
    return res.status(429).json({ error: 'The assistant is resting for today. Email works any time.' });
  }

  const raw = Array.isArray(req.body?.messages) ? req.body.messages : null;
  if (!raw || raw.length === 0) {
    return res.status(400).json({ error: 'Send { messages: [{ role, content }] }.' });
  }

  // Only user/assistant turns from the client; the system prompt is ours alone.
  const messages = raw
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) }));

  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'The last message must be from the user.' });
  }

  chatDay.count += 1;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  res.on('close', () => {
    if (!res.writableEnded) controller.abort(); // visitor closed the chat mid-answer
  });

  try {
    const upstream = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
        max_tokens: MAX_TOKENS,
        temperature: 0.4,
        stream: true,
      }),
      signal: controller.signal,
    });

    if (!upstream.ok || !upstream.body) {
      const detail = await upstream.text().catch(() => '');
      console.error('OpenAI error', upstream.status, detail.slice(0, 300));
      return res.status(502).json({ error: 'The assistant is unavailable right now.' });
    }

    // Stream plain text to the browser as it arrives: no SSE parsing needed on the client.
    res.status(200);
    res.set({
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    });
    res.flushHeaders();

    const decoder = new TextDecoder();
    let buffer = '';
    let wrote = false;
    for await (const chunk of upstream.body) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();
      for (const line of lines) {
        const data = line.trim();
        if (!data.startsWith('data:')) continue;
        const payload = data.slice(5).trim();
        if (payload === '[DONE]') continue;
        try {
          const delta = JSON.parse(payload).choices?.[0]?.delta?.content;
          if (delta) {
            res.write(delta);
            wrote = true;
          }
        } catch {
          /* partial or keep-alive line */
        }
      }
    }
    if (!wrote) res.write('Sorry, I could not put an answer together. Try asking another way.');
    return res.end();
  } catch (err) {
    console.error('Chat failed', err.name, err.message);
    if (res.headersSent) return res.end();
    return res.status(504).json({ error: 'The assistant took too long to answer.' });
  } finally {
    clearTimeout(timeout);
  }
});

app.post('/api/contact', handleContact);

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

app.listen(PORT, () => {
  console.log(`Portfolio chat listening on :${PORT} (model ${MODEL}, key ${OPENAI_API_KEY ? 'set' : 'MISSING'})`);
});
