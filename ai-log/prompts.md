# AI Workflow, Prompts & Iteration Log

Chronological log of the engineering prompts, stack decisions, and debugging iterations used to build the Greedy Adventures AI Booking Assistant.

---

## Prompt 1 — Live Site Audit & Grounded Data Extraction
> Inspect `https://greedyadventures.com/` in a real browser (Playwright) to extract exact typography (`League Gothic` + `Inter`), hex color tokens (`#FFFFFF`, `#111111`, `#E7E7E7`, `#F5F5F5`, `#666666`), layout rhythm, and the live Contact/Callback modal UX. Write `ai-log/scraper/scrape_greedy.py` to pull all 6 live experience pages, exact currencies/prices, inclusions, exclusions, weight/BMI/age limits, FAQs, cancellation policy, `v2studio.greedyadventures.com` photos, and `/media/reels/*.mp4` videos into `src/data/knowledge.ts`. Flag any homepage vs. bookable package price discrepancies and mark destinations without published packages (Indonesia, Russia) so the assistant never invents prices.

## Prompt 2 — AI Guidance System & Guardrails First
> Before writing UI or API code, create the repository's AI guidance system (`CLAUDE.md`, `.cursor/rules/design-system.mdc`, `.cursor/rules/ai-grounding.mdc`, `.cursor/rules/booking-safety.mdc`, `.claude/commands/verify-grounding.md`, `.claude/commands/add-experience.md`, and `.claude/agents/grounding-auditor.md`) to enforce monochrome brand fidelity (zero orange/violet/gradients/sparkle icons or generic chat templates), strict grounding on `src/data/knowledge.ts` with `offerHumanSupport` fallback on unknown topics, and zero DB write side effects from LLM tool calls.

## Prompt 3 — Stack & Architecture Decisions
> Evaluate open-source chat SDKs (Vercel AI SDK, assistant-ui, CopilotKit, LangChain.js) and select Vercel AI SDK (`ai` + `@ai-sdk/react`) for lightweight streaming and custom generative UI cards. Wire Google Gemini Flash (`@ai-sdk/google`) for reliable structured tool calling and full-catalog context without lossy RAG chunking, and configure Neon Postgres (`@neondatabase/serverless`) with parameterized SQL and an automatic local JSON fallback (`./data/local-db.json`).

## Prompt 4 — Two-Step Booking Safety & Homepage Integration
> Embed the chat drawer on a faithful `greedyadventures.com` homepage replica (`Plan your jump` launcher + clickable destination/package cards) with 4 typed tool UI cards (`showPackages`, `showMedia`, `prepareBooking`, `offerHumanSupport`). Keep `src/app/api/chat/route.ts` strictly decoupled from `src/lib/db.ts` so `prepareBooking` only returns a draft for `BookingCard.tsx`, requiring an explicit **Review booking -> Confirm booking** action that calls `POST /api/bookings` (with server-side Zod + catalog price re-verification) and displays persisted reservations in the navbar **My bookings** drawer.

## Prompt 5 — Visual QA, Deployment & Live E2E Verification
> Run `npm run typecheck`, `npm run build`, a banned-token grep audit, and Playwright visual QA on desktop and mobile viewports. Deploy to Vercel with Neon Postgres and `GOOGLE_GENERATIVE_AI_API_KEY`, then run live E2E verification across all 4 flows (grounded package comparison, playable media reels, confirmed booking persistence, and out-of-scope callback escalation) and resolve any runtime issues surfaced in Vercel logs.

---

## Honest Engineering Notes, Dead Ends & Course Corrections

1. **Checked `greedyadventures.com` live before writing any UI:**
   - Used Playwright MCP to inspect the live homepage DOM, computed styles, typography (`League Gothic` + `Inter`), exact hex tokens (`#FFFFFF`, `#111111`, `#E7E7E7`, `#F5F5F5`, `#666666`), package photo URLs (`v2studio.greedyadventures.com`), and direct MP4 reel URLs (`/media/reels/*.mp4`).
   - Clicked the live `Contact us` modal and discovered Greedy Adventures' real human support UX is *"Request a call back — Leave your number and we'll call you back to answer your questions"*, which directly shaped our `HumanSupportCard`.

2. **Caught a subtle catalog discrepancy during scraping:**
   - The homepage destination cards display starting badges (`Nepal: From US$400`, `Mount Abu: From ₹29,999`, `Dubai: From AED 2,199`), while the actual bookable experience pages list live package prices (`Dubai: AED 2,749`, `Mount Abu: ₹35,400 / ₹47,200`, `Pokhara: $750 / $900 / $1,200`, `Pattaya: ฿9,500–฿20,000`).
   - Indonesia and Russia appear on the homepage destination strip with no live published packages yet.
   - Decision: Ground the assistant strictly on the actual bookable package pages, and instruct it to refuse pricing for Indonesia/Russia and immediately invoke `offerHumanSupport`.

3. **Caught Vercel AI SDK v7 breaking API differences early:**
   - `npm install` resolved `ai@7.1.1`, `@ai-sdk/react@4.0.196`, and `@ai-sdk/google@4.0.133`.
   - Instead of guessing older AI SDK v4 (`parameters`, `toDataStreamResponse`, `input`/`handleSubmit`), we inspected `node_modules/ai/dist/*.d.ts` and `node_modules/@ai-sdk/react/dist/index.d.ts` directly.
   - Confirmed v7 uses `inputSchema` in `tool()`, `convertToModelMessages()`, `stepCountIs(5)`, `toUIMessageStreamResponse()`, `DefaultChatTransport`, and `sendMessage({ text })` with `message.parts`. This yielded a zero-error first build.

4. **Tooling quirk — `gh` CLI unavailable locally:**
   - Local environment did not have GitHub CLI (`gh`) installed; used GitHub MCP (`create_repository`) + standard `git push` instead.

5. **Visual QA caught two real UI defects before shipping:**
   - After launching the local production build in Playwright, inspecting the desktop screenshots revealed two issues: (a) the Greedy Adventures logo PNG is dark ink and needed `brightness-0 invert` on the dark unscrolled hero navbar (plus removing a duplicate text span next to it), and (b) `/favicon.ico` logged a 404 in the browser console.
   - Fixed both in commit `798a235` with an inverted hero wordmark, crisp `GA` chat header monogram, and a monochrome `src/app/icon.svg` favicon.

6. **Live E2E deployment check caught a Gemini model deprecation (404):**
   - After provisioning Neon Postgres (`neon-aquamarine-candle`) and adding `GOOGLE_GENERATIVE_AI_API_KEY` on Vercel, live browser E2E testing on `https://greedy-adventures-ai.vercel.app` showed `/api/chat` failing with HTTP 404 in Vercel Runtime Logs: `models/gemini-2.5-flash is no longer available to new users. Please update your code to use models/gemini-3.5-flash-lite`.
   - Updated the default model in `src/app/api/chat/route.ts` to `gemini-3.5-flash-lite`, redeployed, and re-ran live E2E verification across all 4 chat flows.
