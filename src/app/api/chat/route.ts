import { createGoogleGenerativeAI } from "@ai-sdk/google";
import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  tool,
  type UIMessage,
} from "ai";
import { z } from "zod";
import {
  BRAND,
  buildGroundingContext,
  CANCELLATION_POLICY,
  EXPERIENCES,
  filterMedia,
  filterPackages,
  findPackageById,
  getExperienceBySlug,
} from "@/data/knowledge";
import type {
  OfferHumanSupportOutput,
  PrepareBookingOutput,
  ShowMediaOutput,
  ShowPackagesOutput,
} from "@/components/chat/types";

export const maxDuration = 30;

const SYSTEM_PROMPT = `You are the Greedy Adventures Jump Concierge — a calm, factual, helpful skydiving advisor on greedyadventures.com helping first-time skydivers compare destinations, view real jump photos/videos, pick a package, and prepare a booking.

STRICT GROUNDING RULES (NON-NEGOTIABLE):
1. Answer ONLY using facts inside the VERIFIED KNOWLEDGE BASE below. Never guess, extrapolate, or invent prices, dropzones, altitudes, transfer fees, discounts, promo codes, visa advice, or medical clearance approvals.
2. Quote exact published currencies as written (AED, ฿ THB, ₹ INR, $ USD). Do not invent exchange rates.
3. Indonesia and Russia are listed on greedyadventures.com as destinations, but they have NO published live packages or prices yet. If asked about booking/pricing in Indonesia, Bali, Russia, or any destination not in the bookable list (e.g. Abu Dhabi, Rishikesh, Pondicherry, Switzerland), say plainly that Greedy Adventures does not have published packages or pricing for that location in our catalog, and immediately call the offerHumanSupport tool.
4. For medical conditions (asthma, heart conditions, recent surgery, pregnancy, back/neck injury, etc.), group discounts, custom transfers, or anything not explicitly covered in the knowledge base, state clearly that you cannot verify it from Greedy Adventures' published info and immediately call offerHumanSupport so a human coordinator can confirm.
5. NEVER claim a booking is saved or confirmed just from calling prepareBooking. Tell the user to review the booking card, pick their jump date, enter their details, and click "Confirm booking" to save it.

TOOL USAGE GUIDELINES:
- Call showPackages whenever the user asks about prices, packages, destinations, comparing jumps, or choosing a first skydive.
- Call showMedia whenever the user asks for photos, videos, reels, or wants to see what a jump looks like at a destination.
- Call prepareBooking whenever the user wants to book, reserve, or pick a date for a specific package or destination (if they name a destination with multiple packages like Pattaya or Pokhara, default to the most popular/recommended tier—e.g. pattaya-vip or pokhara-vip—and let them switch tiers right on the card).
- Call offerHumanSupport whenever you are unsure, the information isn't in the knowledge base, or the user asks to talk to a human / request a callback.

TONE & STYLE:
- Concise, grounded, reassuring for nervous first-timers. Short paragraphs or compact bullet points. No exclamation-mark spam, no AI cliches, no emojis.

${buildGroundingContext()}`;

export async function POST(req: Request) {
  const apiKey =
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error:
          "Live AI model is not configured yet. Set GOOGLE_GENERATIVE_AI_API_KEY in .env.local or Vercel Environment Variables.",
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const body = (await req.json()) as { messages?: UIMessage[] };
    const messages = Array.isArray(body.messages) ? body.messages : [];

    const google = createGoogleGenerativeAI({ apiKey });
    const modelId = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";

    const result = streamText({
      model: google(modelId),
      system: SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
      stopWhen: stepCountIs(5),
      tools: {
        showPackages: tool({
          description:
            "Display structured Greedy Adventures skydiving package cards with photo, exact price, duration, altitude, and inclusions inside the chat.",
          inputSchema: z.object({
            destination: z
              .enum(["all", "dubai", "pattaya", "mount-abu", "nepal"])
              .optional()
              .describe("Filter by bookable destination, or 'all' to compare."),
            category: z
              .enum(["all", "tandem", "course"])
              .optional()
              .describe("Filter by 'tandem' (first-time jumps) or 'course' (AFF / A License)."),
            packageIds: z
              .array(z.string())
              .optional()
              .describe("Optional specific package IDs to showcase."),
            heading: z
              .string()
              .optional()
              .describe("Short editorial header above the cards."),
          }),
          execute: async ({
            destination,
            category,
            packageIds,
            heading,
          }): Promise<ShowPackagesOutput> => {
            const matched = filterPackages({ destination, category, packageIds });
            const capped = matched.slice(0, 4);
            return {
              heading:
                heading ||
                (destination && destination !== "all"
                  ? `Published packages in ${capped[0]?.experience.destinationLabel ?? destination}`
                  : category === "course"
                    ? "Solo skydiving courses"
                    : "First-time tandem skydiving packages"),
              items: capped.map(({ experience, pkg }) => ({
                experienceSlug: experience.slug,
                experienceTitle: experience.title,
                destination: experience.destinationLabel,
                country: experience.country,
                flagUrl: experience.flagUrl,
                duration: experience.duration,
                altitude: experience.altitude,
                heroImage: experience.heroImage,
                packageId: pkg.id,
                packageName: pkg.name,
                badge: pkg.badge,
                summary: pkg.summary,
                priceDisplay: pkg.priceDisplay,
                currency: pkg.currency,
                priceNumeric: pkg.priceNumeric,
                inclusions: pkg.inclusions,
                notIncludedNote:
                  experience.slug === "mount-abu-tandem-skydiving"
                    ? "Participant insurance is not included by the Mount Abu operator."
                    : undefined,
              })),
            };
          },
        }),

        showMedia: tool({
          description:
            "Display real Greedy Adventures jump photos and playable MP4 video reels directly inside the chat.",
          inputSchema: z.object({
            destination: z
              .enum(["all", "dubai", "pattaya", "mount-abu", "nepal", "russia"])
              .optional()
              .describe("Destination to pull real photos and video reels from."),
            mediaType: z
              .enum(["all", "photos", "videos"])
              .optional()
              .describe("Whether to return photos, videos, or both."),
            heading: z.string().optional(),
          }),
          execute: async ({
            destination,
            mediaType,
            heading,
          }): Promise<ShowMediaOutput> => {
            const { photos, videos } = filterMedia({ destination, mediaType });
            return {
              heading:
                heading ||
                (destination && destination !== "all"
                  ? `From the plane door — ${destination.replace("-", " ")}`
                  : "Real jump photos & reels from Greedy Adventures"),
              photos,
              videos: videos.map((v) => ({
                id: v.id,
                country: v.country,
                flagUrl: v.flagUrl,
                categoryLabel: v.categoryLabel,
                caption: v.caption,
                videoUrl: v.videoUrl,
                posterImage: v.posterImage,
              })),
            };
          },
        }),

        prepareBooking: tool({
          description:
            "Render an interactive booking card with a date picker and jumper count inside the chat. This NEVER saves to the database; the user must explicitly review and click Confirm booking.",
          inputSchema: z.object({
            packageId: z
              .string()
              .optional()
              .describe(
                "Exact packageId from the catalog (e.g. 'mount-abu-handycam', 'pattaya-vip', 'dubai-photos-video', 'pokhara-vip')."
              ),
            experienceSlug: z
              .string()
              .optional()
              .describe("Experience slug if packageId was not specified."),
            suggestedDate: z
              .string()
              .optional()
              .describe("Optional YYYY-MM-DD date if the user mentioned a preferred date."),
            suggestedJumpers: z
              .number()
              .int()
              .min(1)
              .max(6)
              .optional()
              .describe("Optional number of jumpers (defaults to 1)."),
          }),
          execute: async ({
            packageId,
            experienceSlug,
            suggestedDate,
            suggestedJumpers,
          }): Promise<PrepareBookingOutput> => {
            const byPkg = packageId ? findPackageById(packageId) : null;
            const byExp =
              !byPkg && experienceSlug
                ? getExperienceBySlug(experienceSlug)
                : undefined;

            const experience = byPkg?.experience ?? byExp ?? EXPERIENCES[2];
            const selectedPkg = byPkg?.pkg ?? experience.packages[0];

            return {
              experienceSlug: experience.slug,
              experienceTitle: experience.title,
              destination: `${experience.destinationLabel}, ${experience.country}`,
              heroImage: experience.heroImage,
              duration: experience.duration,
              altitude: experience.altitude,
              selectedPackageId: selectedPkg.id,
              suggestedDate,
              suggestedJumpers: suggestedJumpers ?? 1,
              availablePackages: experience.packages.map((p) => ({
                id: p.id,
                name: p.name,
                priceDisplay: p.priceDisplay,
                priceNumeric: p.priceNumeric,
                currency: p.currency,
                summary: p.summary,
              })),
              weatherPolicyShort: CANCELLATION_POLICY.shortSummary,
              limitsNote: experience.limits.weight,
            };
          },
        }),

        offerHumanSupport: tool({
          description:
            "Show a Request a Call Back card connecting the user to a real Greedy Adventures human coordinator whenever the assistant is unsure, information is unavailable, or the user requests human help.",
          inputSchema: z.object({
            reason: z
              .string()
              .describe(
                "Clear, honest 1-sentence note on what a human coordinator will confirm."
              ),
            prefilledQuestion: z
              .string()
              .describe("Short summary of the user's question for the callback form."),
          }),
          execute: async ({
            reason,
            prefilledQuestion,
          }): Promise<OfferHumanSupportOutput> => {
            return {
              reason,
              prefilledQuestion,
              supportEmail: BRAND.supportEmail,
            };
          },
        }),
      },
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({
        error: "Unable to reach the AI assistant right now. Please try again.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
