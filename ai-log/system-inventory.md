# AI Guidance System Inventory

This repository uses an explicit, version-controlled AI engineering system designed to prevent design drift, hallucinations, and unsafe tool side effects.

## 1. Project Constitution
- [`CLAUDE.md`](../CLAUDE.md) — Top-level architecture map, exact `greedyadventures.com` visual tokens, zero-AI-slop rules, strict grounding mandate, two-step booking safety invariant, and mandatory verification checklist.

## 2. Scoped Rules (`.cursor/rules/`)
| File | Scope | Purpose |
| --- | --- | --- |
| [`.cursor/rules/design-system.mdc`](../.cursor/rules/design-system.mdc) | `src/app/**`, `src/components/**` | Locks in `League Gothic` + `Inter`, `#FFFFFF`/`#111111`/`#E7E7E7` monochrome tokens, and bans orange, violet, purple, indigo, gradients, sparkle icons, and generic chat templates. |
| [`.cursor/rules/ai-grounding.mdc`](../.cursor/rules/ai-grounding.mdc) | `src/app/api/chat/**`, `src/data/**` | Enforces `src/data/knowledge.ts` as the only factual source, forbids inventing prices/discounts/medical clearances, and mandates `offerHumanSupport` on unknown topics. |
| [`.cursor/rules/booking-safety.mdc`](../.cursor/rules/booking-safety.mdc) | `src/app/api/bookings/**`, `BookingCard.tsx`, `src/lib/db.ts` | Guarantees LLM tool calls have zero DB write side effects; requires explicit user confirmation, server-side Zod + catalog validation, and parameterized SQL. |

## 3. Reusable Slash Commands (`.claude/commands/`)
- [`.claude/commands/verify-grounding.md`](../.claude/commands/verify-grounding.md) — End-to-end audit command for catalog fidelity, banned AI-slop token grep, module-level booking safety check, and 4 live conversation test cases.
- [`.claude/commands/add-experience.md`](../.claude/commands/add-experience.md) — Safe workflow template for scraping and adding future Greedy Adventures destinations (e.g., when Indonesia or Russia publish live packages).

## 4. Specialist Agent (`.claude/agents/`)
- [`.claude/agents/grounding-auditor.md`](../.claude/agents/grounding-auditor.md) — Focused review agent checking every prompt, tool schema, and UI component against hallucination risk, booking safety, and brand compliance.

## 5. MCP Servers & Tooling Used During Development
- **Playwright MCP:** Live visual inspection of `https://greedyadventures.com/`, DOM & CSS token extraction, modal UX verification, and post-build desktop/mobile QA of our application.
- **GitHub MCP (`github-mcp-server`):** Repository provisioning.
- **Vercel CLI:** Production deployment and environment variable wiring.
- **Data Extraction Script:** [`ai-log/scraper/scrape_greedy.py`](./scraper/scrape_greedy.py) used to extract authentic packages, FAQs, media URLs, and cancellation terms from `greedyadventures.com`.
