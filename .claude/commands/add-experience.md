# /add-experience

Checklist for adding a new skydiving experience scraped from `greedyadventures.com`:

1. Scrape the live destination and experience page from `https://greedyadventures.com/destinations/<dest>/<slug>`.
2. Add a typed `Experience` entry to `EXPERIENCES` in `src/data/knowledge.ts` with verified `v2studio.greedyadventures.com` photo URLs, exact package currencies, inclusions, exclusions, and FAQs.
3. Confirm `buildKnowledgeContext()` automatically includes the new experience in the system prompt.
4. Run `npm run typecheck` and `npm run build`.
5. Test asking the assistant about the new destination in the live chat widget.
