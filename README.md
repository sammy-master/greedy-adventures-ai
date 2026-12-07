# Greedy Adventures — AI Booking Assistant

A grounded AI skydiving concierge embedded on a faithful replica of [greedyadventures.com](https://greedyadventures.com), built with Next.js App Router, Vercel AI SDK, Gemini 3.5 Flash-Lite, and Neon Postgres.

> **Evaluation Notice:** Copyright © 2026 Saksham Sharma. Submitted exclusively for evaluation as part of the Greedy Adventures Full-Stack AI Intern application. Not licensed for commercial redistribution or production use without permission.

---

## Live Demo & Engineering Dossier

- **Live App:** [https://greedy-adventures-ai.vercel.app](https://greedy-adventures-ai.vercel.app)
- **AI Workflow & Unedited Prompts:** [`ai-log/prompts.md`](./ai-log/prompts.md)
- **Architecture & Planning Note:** [`ai-log/process-and-architecture.md`](./ai-log/process-and-architecture.md)
- **AI Guidance System:** [`CLAUDE.md`](./CLAUDE.md), [`.cursor/rules/`](./.cursor/rules), [`.claude/`](./.claude), [`ai-log/system-inventory.md`](./ai-log/system-inventory.md)

---

## What It Does

1. **Faithful `greedyadventures.com` Homepage Replica** — Matches the exact typography (`League Gothic` + `Inter`), monochrome palette (`#FFFFFF`, `#111111`, `#E7E7E7`, `#F5F5F5`, `#666666`), destination cards, tandem packages, solo courses, playable jump reels, and *"Nervous? Good. Ask away."* section—with zero orange, violet, gradients, sparkle icons, or boilerplate chat templates.
2. **Inline Package Cards (`showPackages`)** — Renders real `v2studio.greedyadventures.com` photos, exact currencies (`AED`, `฿`, `₹`, `$`), duration, altitude, inclusions, and direct **Pick date & book** / **Media** buttons inside chat.
3. **Inline Photos & Playable Videos (`showMedia`)** — Streams real MP4 jump reels from `greedyadventures.com/media/reels/` and zoomable dropzone photos right inside the conversation.
4. **Two-Step Confirmed Booking Card (`prepareBooking` -> `POST /api/bookings`)** — Interactive date picker, package switcher, jumper stepper, and contact form. The LLM **never** writes directly to the database; nothing is saved until the user reviews the summary and explicitly clicks **Confirm booking**. Confirmed bookings persist to Neon Postgres and can be verified immediately in the navbar **My bookings** drawer.
5. **Strict Grounding & Human Escalation (`offerHumanSupport`)** — Answers strictly from verified scraped Greedy Adventures data (`src/data/knowledge.ts`). When asked about unlisted destinations (e.g., Indonesia/Russia pricing, Abu Dhabi), medical conditions, or custom discounts, it explicitly says so and renders a **Request a call back** card persisted via `POST /api/callbacks`.

---

## Chat SDK & AI Model Choice

### Why Vercel AI SDK (`ai` v7 + `@ai-sdk/react`)?
I researched four open-source chat SDKs before picking:

| SDK | Strengths | Why Chosen / Not Chosen |
| --- | --- | --- |
| **Vercel AI SDK (`ai` + `@ai-sdk/react`)** ✅ | Lightweight (~15 KB client), native Next.js App Router streaming (`toUIMessageStreamResponse`), Zod-typed tool calls with structured `message.parts`, zero forced UI chrome, provider-agnostic. | **Chosen.** Gives full control over custom monochrome Greedy Adventures UI cards (no fighting opinionated default chat themes) while keeping streaming, tool state, and provider switching clean. |
| **assistant-ui** | Polished accessible primitives and thread management built on top of Vercel AI SDK. | Adds extra abstraction and default styling overhead when we explicitly need a bespoke, lightweight, non-template drawer matching `greedyadventures.com`. |
| **CopilotKit** | Strong for deep app-state co-pilots and multi-agent LangGraph workflows. | Heavier runtime footprint than needed for a focused, fast consumer booking widget. |
| **LangChain.js** | Rich RAG / chain orchestration ecosystem. | Over-engineered for a structured 6-experience catalog; adds latency and boilerplate compared to direct typed tools in Vercel AI SDK. |

### Why Google Gemini 3.5 Flash-Lite (`@ai-sdk/google`)?
- **Reliable structured tool calling** across multi-step turns (calling `showPackages`, `showMedia`, `prepareBooking`, and `offerHumanSupport` accurately with Zod schemas).
- **Large context window + low latency** — holds the entire verified Greedy Adventures catalog, FAQs, and cancellation policy cleanly in the system prompt without lossy chunking or RAG misses.
- **Generous free tier** via Google AI Studio, and because it runs through Vercel AI SDK, swapping to Claude, OpenAI, or Groq is a 2-line provider change.

### Why Neon Postgres (`@neondatabase/serverless`)?
- Serverless HTTP driver designed for Vercel Functions (no connection-pool exhaustion).
- Idempotent `CREATE TABLE IF NOT EXISTS` initialization for `bookings` and `callback_requests`.
- Automatic local JSON fallback (`./data/local-db.json`) when `DATABASE_URL` is omitted locally, so evaluators can run the app in under 60 seconds.

---

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local
# Add your free Google AI Studio key to GOOGLE_GENERATIVE_AI_API_KEY
# (Optional) Add Neon Postgres DATABASE_URL; if left blank, bookings save to ./data/local-db.json

# 3. Run development server
npm run dev
```

Open `http://localhost:3000` and click **Plan your jump** (bottom-right) or any destination/experience card.

### Useful Commands
- `npm run typecheck` — strict TypeScript check (`tsc --noEmit`)
- `npm run build` — production build check

---

## What's Missing (Honest Production Gaps)

1. **Real Dropzone Availability & Operator Sync** — The date picker validates future dates, but does not query live aircraft load slots or seasonal dropzone closures (e.g., monsoon schedules in Mount Abu or Pokhara weather holds).
2. **Payment / Deposit Checkout** — Confirmed bookings are saved as confirmed booking requests in Postgres rather than charging a deposit via Razorpay / Stripe.
3. **WhatsApp & Email Dispatch** — Greedy Adventures confirms slots via WhatsApp; wiring Twilio / WhatsApp Cloud API + Resend confirmation emails would be the next step.
4. **Authentication & Scoped `My bookings`** — Currently the `My bookings` drawer shows recent bookings for easy reviewer verification; in production it should be gated behind user auth or a signed booking-ref + email lookup.
5. **Automated Catalog Sync** — `src/data/knowledge.ts` is a snapshot scraped from `greedyadventures.com`; production should pull directly from Greedy Adventures' CMS/studio API or trigger a webhook revalidation whenever prices change.
6. **Abuse Protection** — Adding IP-based rate limiting (e.g., Upstash Ratelimit) and Turnstile/bot protection on `/api/chat`, `/api/bookings`, and `/api/callbacks`.
