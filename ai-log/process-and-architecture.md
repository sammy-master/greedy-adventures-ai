# Process, Planning & Architecture Note

## 1. How I Started
Instead of jumping straight into a Next.js template and making up placeholder skydiving data, I started with **evidence gathering**:
1. Opened `https://greedyadventures.com/` in a real browser (Playwright MCP) to capture desktop screenshots, computed typography (`League Gothic` + `Inter`), colors (`#FFFFFF`, `#111111`, `#E7E7E7`, `#F5F5F5`, `#666666`), layout rhythm, and interactive flows (including the `Request a call back` modal).
2. Wrote a small Python scraper (`ai-log/scraper/scrape_greedy.py`) to fetch all 6 live experience pages, the `/cancellations` policy page, and the destination pages, extracting exact prices, currencies (`AED`, `฿`, `₹`, `$`), inclusions, exclusions, weight/BMI/age limits, FAQs, `v2studio.greedyadventures.com` photo URLs, and `/media/reels/*.mp4` video URLs.

## 2. How I Planned the Work
Before writing UI or API code, I created the AI guidance system inside the repository so every subsequent file stayed consistent:
- `CLAUDE.md` — single-page project constitution covering visual tokens, banned AI-slop patterns, grounding rules, two-step booking safety, and verification steps.
- `.cursor/rules/design-system.mdc` — strictly forbids orange, violet, purple, indigo, UI gradients, sparkle icons, and boilerplate chat templates.
- `.cursor/rules/ai-grounding.mdc` — enforces `src/data/knowledge.ts` as the sole source of truth and requires `offerHumanSupport` on uncertainty.
- `.cursor/rules/booking-safety.mdc` — enforces the invariant that LLM tool calls never mutate the database directly.
- `.claude/commands/` and `.claude/agents/grounding-auditor.md` — repeatable workflows for auditing grounding and adding new dropzones.

I then built in incremental, independently committable layers:
1. Project scaffold + AI guidance system
2. Grounded knowledge base + Zod validation + Neon Postgres repository + booking/callback APIs
3. Vercel AI SDK streaming chat endpoint + 4 typed generative UI cards
4. Faithful `greedyadventures.com` homepage replica + `My bookings` verification drawer
5. `ai-log/` engineering dossier + `README.md`
6. Live typecheck, production build, AI-slop audit, and Playwright browser QA

## 3. Why the Code Is Structured This Way

### Single Source of Truth (`src/data/knowledge.ts`)
Both the homepage replica (`GreedyHomepage.tsx`) and the AI backend (`src/app/api/chat/route.ts` + `POST /api/bookings`) read from `src/data/knowledge.ts`.
- Eliminates price/inclusion drift between the webpage and chat responses.
- Keeps the entire curated catalog compact (~18 KB formatted text), which fits cleanly in Gemini 3.5 Flash-Lite's system prompt with zero vector-DB retrieval misses or chunk-boundary bugs—at 6 experiences and 12 packages, deterministic structured context beats brittle embedding RAG on both accuracy and latency.

### Enforced Two-Step Booking Safety (Module Boundary)
- `src/app/api/chat/route.ts` deliberately **never imports `src/lib/db.ts`**.
- The `prepareBooking` tool only returns a typed draft payload (`PrepareBookingOutput`) to render `BookingCard.tsx` with a date picker, jumper stepper, and contact fields.
- Clicking **Review booking** transitions to an explicit summary step (*"Nothing has been saved yet"*).
- Only clicking **Confirm booking** calls `POST /api/bookings`, which validates inputs with Zod (`src/lib/validation.ts`), re-verifies `experienceSlug` and `packageId` against `src/data/knowledge.ts` (so client-spoofed prices are impossible), and writes the confirmed row to Postgres.

### Structured Tool UI Cards Instead of Markdown Walls
First-time skydivers want to *see* the jump and compare inclusions visually, not read a wall of text:
- `showPackages` -> `PackageCards.tsx` (real photo, flag, exact currency, checkmarked inclusions, one-click **Pick date & book** and **Media** triggers).
- `showMedia` -> `MediaGalleryCard.tsx` (real playable HTML5 `<video controls>` reels from `greedyadventures.com/media/reels/` plus zoomable `v2studio.greedyadventures.com` photography).
- `prepareBooking` -> `BookingCard.tsx` (package selector, date picker, jumper count, contact info, explicit two-step confirmation, and persisted booking receipt).
- `offerHumanSupport` -> `HumanSupportCard.tsx` (honest escalation matching Greedy Adventures' real *Request a call back* UX, persisted via `POST /api/callbacks`).

### Dual-Mode Database Repository (`src/lib/db.ts`)
Uses `@neondatabase/serverless` with parameterized tagged-template SQL (`sql\`...\``) and idempotent `CREATE TABLE IF NOT EXISTS` whenever `DATABASE_URL` / `POSTGRES_URL` is configured on Vercel, while transparently falling back to `./data/local-db.json` for zero-setup local development.
