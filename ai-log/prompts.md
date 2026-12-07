# Unedited Prompt & Iteration Log

Every user prompt and decision that drove this project, in chronological order and unedited.

---

## Prompt 1 — Evaluating the brief & opportunity (verbatim)
> is greedy adventures a big and successful companyI applied for their internship and they shortlisted me asking for a 3 dat project submission as ai intern role they asked me to build a skydiving ai powered app , with 10000 stipend per month for 6 months, is it true?They have office in baner according to themBut does it make sense? If they provide sky diving in abu dahi etc why would their office be in puneOn a scale from 1 to 10 how much should I trust themCan't they just download the github code, they asked me for github code
>
> *(Attachments: shortlist email from Anubhav Agarwal and Take-home Assignment PDF brief)*

## Prompt 2 — Deciding whether to pursue (verbatim)
> what do you think is it a good opportunity for me?

## Prompt 3 — Kickoff (verbatim)
> please proceed for the submission and also a reply back mail if required

## Prompt 4 — Stack & deployment alignment (multiple-choice answers, verbatim)
Before writing application code, the AI assistant asked three clarifying questions on model provider, database, and email availability. Unedited selections:

1. **Free live AI API provider:** `(Recommended) Google Gemini 2.5 Flash (free AI Studio key — fast & reliable tool calling)`
2. **Database for confirmed bookings & callbacks on Vercel:** `(Recommended) Neon Postgres (free via Vercel Storage, plus automatic local dev fallback)`
3. **Reply email availability:** `(Recommended) Yes — draft reply confirming Baner hybrid & Mid-December availability`

## Prompt 5 — Clarifying scope & launching live browser wiring (verbatim)
> we just wanted to build a chatbot right?> also open browser mode and do all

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
