# 1908AU AI — starter app

A mobile-first installable web app (PWA) for Android. It includes a purple neon interface and a real AI chat backend.

## Important
This is a starter project, not a published Play Store app. Real AI replies require an OpenAI API key and a server deployment. **Never put your API key in `public/` or in browser JavaScript.** The server keeps it private.

## Run it
1. Install Node.js on a computer or cloud host.
2. Copy `.env.example` to `.env` and add your API key.
3. Run `npm install`, then `npm start`.
4. Open the hosted HTTPS address in Chrome on Android.
5. In Chrome, tap ⋮ → **Add to Home screen** (or **Install app**).

## Deploy
Deploy this folder to a Node.js host that supports environment variables and HTTPS. Set:
- `OPENAI_API_KEY` — secret API key
- `OPENAI_MODEL` — model available to your API project (default in this starter: `gpt-5.5`)
- `PORT` — optional

Create/manage API keys in the OpenAI developer platform. API usage may be billed separately from a ChatGPT subscription. Add rate limits, abuse protection, privacy terms, and usage limits before sharing publicly.

## Current starter features
- Responsive chat interface
- English / Hindi / Urdu language selector
- Local chat history in the browser
- Voice input using browser speech recognition where supported
- Backend proxy for AI chat
- PWA manifest and service worker

Photo editing, image generation, accounts, subscriptions, and Play Store publishing are not connected yet; they need additional services and setup.
