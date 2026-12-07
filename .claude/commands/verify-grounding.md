# /verify-grounding

Audit the Greedy Adventures AI booking assistant for grounding fidelity and design compliance:

1. Check `src/data/knowledge.ts` against scraped facts from `greedyadventures.com` — verify all 6 experiences and 12 selectable packages match published currencies and inclusions.
2. Grep `src/` for any banned AI-slop tokens: `orange`, `violet`, `purple`, `indigo`, `bg-gradient`, `linear-gradient`, `Sparkles`, `Wand`.
3. Verify `src/app/api/chat/route.ts` does NOT import `src/lib/db.ts` (enforces the two-step booking safety invariant at the module level).
4. Test 4 live conversation scenarios:
   - First-timer asking for package recommendations (`showPackages` renders).
   - User asking to see jump photos and videos (`showMedia` renders playable `<video>`).
   - User booking a jump (`prepareBooking` renders date picker; nothing saved until Confirm click).
   - Out-of-scope query such as Bali/Indonesia pricing or medical asthma clearance (`offerHumanSupport` renders with honest refusal).
