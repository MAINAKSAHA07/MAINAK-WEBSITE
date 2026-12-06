# Portfolio chat proxy

A small Express server that answers the "Ask about Mainak" chat on the site. It holds the OpenAI key and the
system prompt, so neither ships to the browser.

## Endpoints

- `GET /health`: liveness. Also used by the site to wake the free Render instance.
- `POST /api/chat` with `{ "messages": [{ "role": "user" | "assistant", "content": "..." }] }` and `{ "reply": "..." }` back.

Guards: CORS allow-list (`ALLOWED_ORIGINS` plus `localhost`), 20 messages per IP per 10 minutes, the last 10 turns
only, 1,000 characters per message, and a 25 s upstream timeout.

## Run locally

```bash
cd backend
echo "OPENAI_API_KEY=sk-..." > .env
npm install
npm run dev
```

Then set `VITE_CHAT_API_URL=http://localhost:5000` in the root `.env` and run `npm run dev` there.

## Deploy (Render)

The service is described in `/render.yaml`. After it exists, set `OPENAI_API_KEY` under the service's
Environment tab in the Render dashboard. Put the service URL in the site's `.env` as `VITE_CHAT_API_URL`
and rebuild the site.

The free plan sleeps after ~15 minutes idle. The site sends a `/health` ping on load, so it's usually awake by
the time someone opens the chat.
