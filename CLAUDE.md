# CLAUDE.md — Greedy Adventures AI Booking Assistant

Project constitution for AI coding agents working on this repository.

## 1. Mission
Build an authentic, strictly grounded AI skydiving booking assistant embedded on a faithful replica of `greedyadventures.com`, helping first-time skydivers compare destinations, view real jump photos and videos, choose a package, and confirm a booking into a real database.

## 2. Hard Visual & Design Constraints (Non-Negotiable)
Match the exact visual system extracted from `https://greedyadventures.com/`:
- **Display headings:** `League Gothic` (uppercase, condensed, regular weight 400, tight line-height).
- **Body copy & UI:** `Inter` (`system-ui, sans-serif`).
- **Palette:**
  - Page background: `#FFFFFF`
  - Primary ink & primary buttons: `#111111` (solid fill, white text, pill `rounded-full`)
  - Secondary surfaces: `#F5F5F5`
  - Hairline borders: `#E7E7E7` (`1px solid`)
  - Secondary / muted ink: `#666666`
  - Card radii: `16px` (`rounded-2xl`)
- **Zero AI Slop Rule:**
  - **NEVER** use orange, amber, violet, indigo, or purple anywhere in UI styling.
  - **NEVER** use CSS gradients (`bg-gradient-*`, `linear-gradient`) on buttons, headers, avatars, or chat surfaces.
  - **NEVER** use sparkle / magic-wand icons (`Sparkles`, `Wand2`, `Bot` glowing orbs). Use restrained editorial icons (`MessageSquare`, `Phone`, `Calendar`, `ArrowUpRight`, `Play`, `Check`).
  - **NEVER** drop in a generic unstyled chat template. Every chat card must inherit `#FFFFFF` / `#111111` / `#E7E7E7` editorial styling.

## 3. Strict Grounding Policy
- The single source of truth for all Greedy Adventures facts is `src/data/knowledge.ts`, scraped directly from `https://greedyadventures.com/` (packages, prices, inclusions, exclusions, FAQs, cancellation & weather policy, photos from `v2studio.greedyadventures.com`, and reels from `greedyadventures.com/media/reels/`).
- The assistant MUST ONLY answer from `src/data/knowledge.ts`.
- Never invent prices, currency conversions not stated on the site, discounts, unverified dropzones (Indonesia and Russia have no published live packages yet), or medical clearance guarantees.
- Whenever the user asks anything not covered by `src/data/knowledge.ts`, the assistant MUST explicitly say it does not have that information and invoke the `offerHumanSupport` tool so the user can request a callback from a real person (`business@greedyadventures.com`).

## 4. Two-Step Booking Safety Invariant
- The LLM MUST NEVER directly write a booking to the database during a tool call.
- Calling `prepareBooking` only renders an interactive Booking Card (with package details, date picker, jumper count, name, email, and phone).
- A booking is persisted to Postgres / local fallback ONLY when the user explicitly clicks **"Confirm booking"**, which calls `POST /api/bookings` after Zod schema validation.

## 5. Architecture Map
- `src/data/knowledge.ts` — Canonical scraped catalog, FAQs, cancellation policy, media URLs, and system-prompt serializer.
- `src/lib/db.ts` — Repository pattern with Neon Postgres (`@neondatabase/serverless`) when `DATABASE_URL` is configured, and local file fallback (`./data/local-db.json`) for zero-friction local development.
- `src/lib/validation.ts` — Shared Zod schemas for bookings and callback requests.
- `src/app/api/chat/route.ts` — Vercel AI SDK (`streamText` + `@ai-sdk/google` Gemini 3.5 Flash-Lite) with 4 typed tools: `showPackages`, `showMedia`, `prepareBooking`, `offerHumanSupport`.
- `src/app/api/bookings/route.ts` — Explicit confirmation endpoint (`POST` creates confirmed booking, `GET` lists bookings).
- `src/app/api/callbacks/route.ts` — Human callback escalation persistence (`POST`).
- `src/components/homepage/*` — Faithful replica of `greedyadventures.com` sections.
- `src/components/chat/*` — Bespoke chat drawer and structured tool UI cards (`PackageCard`, `MediaGalleryCard`, `BookingCard`, `HumanSupportCard`).

## 6. Verification Checklist (Run Before Declaring Done)
1. `npm run typecheck` — zero TypeScript errors.
2. `npm run build` — production Next.js build succeeds cleanly.
3. Grep check for banned colors/icons (`violet`, `purple`, `orange`, `indigo`, `bg-gradient`, `Sparkles`).
4. Live browser verification (desktop & mobile) covering:
   - Package recommendation card rendering with real photo, price, inclusions.
   - Inline photo and playable MP4 video rendering inside chat.
   - Booking card date picker + explicit confirmation persisting to database.
   - Out-of-scope question triggering honest refusal + human callback card.
