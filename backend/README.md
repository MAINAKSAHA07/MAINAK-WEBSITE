# Portfolio server: chat and contact form

A small Express server behind the "Ask about Mainak" chat and the contact form. It holds the OpenAI and Resend
keys and the system prompt, so none of them ship to the browser.

## Endpoints

- `GET /health`: liveness. Also used by the site to wake the free Render instance.
- `POST /api/chat` with `{ "messages": [{ "role": "user" | "assistant", "content": "..." }] }`. The answer streams
  back as plain text. The prompt includes `src/knowledge.md`, generated from the site's data by `npm run knowledge`.
- `POST /api/contact` with `{ name, email, message, page?, company? }` (`company` is the honeypot). Sends the
  message to `CONTACT_TO` through Resend with the visitor as reply-to, then a thank-you to the visitor.

Guards: CORS allow-list (`ALLOWED_ORIGINS` plus `localhost`). Chat: 20 messages per IP per 10 minutes, the last 10
turns, 4,000 characters per message, 45 s timeout. Contact: 5 messages per IP per hour, field validation.

## Environment

| Variable | Needed for | Notes |
|---|---|---|
| `OPENAI_API_KEY` | chat | |
| `RESEND_API_KEY` | contact form | The sending domain (`mainaksaha.in`) must be verified in Resend |
| `CONTACT_TO` | contact form | Inbox that receives messages; kept out of the repo |
| `CONTACT_FROM` | optional | Default `Mainak Saha <hello@mainaksaha.in>` |
| `OPENAI_MODEL`, `CHAT_MAX_TOKENS`, `ALLOWED_ORIGINS` | optional | |

## Run locally

```bash
cd backend
echo "OPENAI_API_KEY=sk-..." > .env
npm install
npm run dev
```

Then set `VITE_CHAT_API_URL=http://localhost:5000` in the root `.env` and run `npm run dev` there.

## Deploy (Render)

The service is described in `/render.yaml`. After it exists, set `OPENAI_API_KEY`, `RESEND_API_KEY` and `CONTACT_TO` under the service's
Environment tab in the Render dashboard. Put the service URL in the site's `.env` as `VITE_CHAT_API_URL`
and rebuild the site.

The free plan sleeps after ~15 minutes idle. The site sends a `/health` ping on load, so it's usually awake by
the time someone opens the chat.

## Abuse limits

All optional env vars; the defaults are shown.

- `CHAT_DAILY_MAX=1500`: chat requests per UTC day across all visitors, so the OpenAI bill has a ceiling.
- `CONTACT_DAILY_MAX=40`: contact messages per UTC day.
- `CONTACT_AUTOREPLY_DAILY_MAX=25`: thank-you emails per UTC day.

The thank-you email never repeats anything the visitor typed. It goes to an unverified address, so echoing the message would let anyone send their own words from mainaksaha.in to any inbox.
