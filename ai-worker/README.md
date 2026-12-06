# Ask Brutus AI worker

A small Cloudflare worker, separate from the Teacher Dashboard worker. It answers simple everyday questions for Ask Brutus. The app only sends it questions that none of the banks answered, and only after its own guard says the question isn't about the meeting, the lesson, religion, death, scary or adult topics, or personal info. The worker checks the question again with the same block list. It uses a strict system prompt for a young child, then checks the answer: at most 2 sentences and 260 characters, no links, no blocked words. Anything else comes back as "Great question! Let’s ask Mom or Dad after the meeting!". Limits: 4 questions a minute per device and IP, plus a 7-second upstream timeout. The app adds 3 a minute and 20 an hour per iPad, plus an 8-second timeout.

## Deploy (one time)
```
cd ai-worker
npx wrangler login            # or: export CLOUDFLARE_API_TOKEN=... (Workers Scripts:Edit)
npx wrangler secret put AI_API_KEY      # paste an OpenAI-compatible API key (OpenAI or xAI)
# xAI instead of OpenAI: set AI_BASE_URL = "https://api.x.ai/v1" and AI_MODEL to a small Grok model in wrangler.toml
npx wrangler deploy           # -> https://meeting-buddy-ai.<account>.workers.dev
```
Then set `MMB_ASK_AI_URL` at the top of `../ask-brutus.js` to that URL. While it's empty, the AI is off and every bank still works.

Tested locally against a fake AI model (worker_test.mjs and mock_ai_server.mjs on the build box, /workspace/meeting-buddy/ab2/).
