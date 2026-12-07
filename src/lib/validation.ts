import { z } from "zod";

function isTodayOrFuture(dateStr: string): boolean {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return parsed >= today;
}

export const createBookingSchema = z.object({
  experienceSlug: z.string().min(1, "Experience is required"),
  packageId: z.string().min(1, "Package is required"),
  jumpDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a valid date (YYYY-MM-DD)")
    .refine(isTodayOrFuture, "Jump date must be today or in the future"),
  jumpers: z.coerce.number().int().min(1).max(6),
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone or WhatsApp number")
    .max(24),
  notes: z.string().trim().max(400).optional().default(""),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createCallbackSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone or WhatsApp number")
    .max(24),
  question: z.string().trim().min(3, "Briefly describe your question").max(600),
});

export type CreateCallbackInput = z.infer<typeof createCallbackSchema>;
