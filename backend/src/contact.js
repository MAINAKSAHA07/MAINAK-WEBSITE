// Contact form delivery through Resend: the message goes to Mainak's inbox (reply goes to the visitor),
// and the visitor gets a short thank-you. The API key and inbox address live only in the server's env.
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_TO = process.env.CONTACT_TO; // Mainak's inbox, kept out of the repo
const CONTACT_FROM = process.env.CONTACT_FROM || 'Mainak Saha <hello@mainaksaha.in>';
const PUBLIC_EMAIL = process.env.CONTACT_PUBLIC_EMAIL || 'mainaksaha0807@gmail.com';
const SITE = 'https://mainaksaha.in';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 100, email: 200, message: 3000 };
const RATE = { windowMs: 60 * 60 * 1000, max: 5 }; // per IP per hour
// Ceilings across all visitors, so rotating IPs can't turn the form into a mail cannon.
const DAILY = { messages: Number(process.env.CONTACT_DAILY_MAX || 40), autoReplies: Number(process.env.CONTACT_AUTOREPLY_DAILY_MAX || 25) };
const day = { date: '', messages: 0, autoReplies: 0 };
function today() {
  const d = new Date().toISOString().slice(0, 10);
  if (day.date !== d) Object.assign(day, { date: d, messages: 0, autoReplies: 0 });
  return day;
}

const configured = () => Boolean(RESEND_API_KEY && CONTACT_TO);

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const clean = (s, max) => (typeof s === 'string' ? s.replace(/\r\n?/g, '\n').trim().slice(0, max) : '');

// Header-safe: no line breaks in subject or names.
const oneLine = (s) => s.replace(/[\r\n]+/g, ' ').trim();

const hits = new Map();
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of hits) if (now - v.start > RATE.windowMs) hits.delete(k);
}, 5 * 60 * 1000).unref();

function limited(ip) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.start > RATE.windowMs) {
    hits.set(ip, { start: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE.max;
}

async function send(payload) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Resend ${res.status}: ${detail.slice(0, 300)}`);
  }
  return res.json();
}

const shell = (inner) => `<!doctype html><html><body style="margin:0;background:#faf7f2;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#2a2433">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #ece6f3;border-radius:18px;padding:28px">${inner}</div>
</body></html>`;

function ownerEmail({ name, email, message, page }) {
  const when = new Date().toUTCString();
  return {
    subject: oneLine(`Portfolio message from ${name}`),
    html: shell(`
<p style="margin:0 0 4px;font-size:13px;color:#7a7186">New message from mainaksaha.in</p>
<h1 style="margin:0 0 20px;font-size:22px;font-weight:500">${esc(name)}</h1>
<p style="margin:0 0 4px;font-size:15px"><a href="mailto:${esc(email)}" style="color:#5b4a8a">${esc(email)}</a></p>
<div style="margin:20px 0;padding:16px 18px;background:#f5f1fb;border-radius:12px;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(message)}</div>
<p style="margin:0;font-size:12px;color:#9a92a6">${esc(when)}${page ? ` · ${esc(page)}` : ''}</p>
<p style="margin:12px 0 0;font-size:12px;color:#9a92a6">Reply to this email to answer ${esc(name)} directly.</p>`),
    text: `New message from mainaksaha.in\n\nFrom: ${name} <${email}>\n\n${message}\n\n${when}${page ? ` · ${page}` : ''}`,
  };
}

// The thank-you goes to an address nobody has verified, so it carries no visitor-written text:
// otherwise anyone could use this form to send their own words from mainaksaha.in to any inbox.
function visitorEmail() {
  return {
    subject: 'Thanks for your message',
    html: shell(`
<p style="margin:0 0 16px;font-size:16px">Hi,</p>
<p style="margin:0 0 16px;font-size:16px;line-height:1.6">Thanks for getting in touch through mainaksaha.in. Your message reached me and I’ll reply to this address.</p>
<p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#7a7186">If you didn’t send a message, you can ignore this email.</p>
<p style="margin:0;font-size:16px">Mainak Saha</p>
<p style="margin:4px 0 0;font-size:13px"><a href="${SITE}" style="color:#5b4a8a">mainaksaha.in</a> · <a href="mailto:${PUBLIC_EMAIL}" style="color:#5b4a8a">${PUBLIC_EMAIL}</a></p>`),
    text: `Hi,\n\nThanks for getting in touch through mainaksaha.in. Your message reached me and I'll reply to this address.\n\nIf you didn't send a message, you can ignore this email.\n\nMainak Saha\n${SITE} · ${PUBLIC_EMAIL}`,
  };
}

async function handleContact(req, res) {
  if (!configured()) return res.status(503).json({ error: 'Contact form is not configured.' });

  const body = req.body || {};
  // Honeypot: people never see this field. Pretend success so bots don't retry.
  if (typeof body.company === 'string' && body.company.trim()) return res.json({ ok: true });

  const name = oneLine(clean(body.name, LIMITS.name));
  const email = oneLine(clean(body.email, LIMITS.email));
  const message = clean(body.message, LIMITS.message);
  const page = typeof body.page === 'string' && body.page.startsWith(SITE) ? body.page.slice(0, 200) : '';

  const errors = {};
  if (name.length < 2) errors.name = 'Add your name';
  if (!EMAIL_RE.test(email)) errors.email = 'Add an email he can reply to';
  if (message.length < 10) errors.message = 'A sentence or two, please';
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Check the highlighted fields.', fields: errors });

  if (limited(req.ip)) {
    res.set('Retry-After', '3600');
    return res.status(429).json({ error: 'Too many messages from this connection. Try again later or email directly.' });
  }

  const counts = today();
  if (counts.messages >= DAILY.messages) {
    console.warn('Contact: daily message ceiling reached');
    return res.status(429).json({ error: 'The form is busy today. Please email directly.' });
  }
  counts.messages += 1;

  try {
    const owner = ownerEmail({ name, email, message, page });
    await send({ from: CONTACT_FROM, to: [CONTACT_TO], reply_to: email, ...owner });
  } catch (err) {
    console.error('Contact: delivery to owner failed', err.message);
    return res.status(502).json({ error: 'The message could not be delivered.' });
  }

  // The thank-you is a courtesy: a failure here never turns a delivered message into an error.
  let autoReply = false;
  if (counts.autoReplies < DAILY.autoReplies) {
    counts.autoReplies += 1;
    try {
      await send({ from: CONTACT_FROM, to: [email], reply_to: PUBLIC_EMAIL, ...visitorEmail() });
      autoReply = true;
    } catch (err) {
      console.warn('Contact: auto-reply failed', err.message);
    }
  }

  return res.json({ ok: true, autoReply });
}

module.exports = { handleContact, contactConfigured: configured };
