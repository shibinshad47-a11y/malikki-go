import { z } from "zod";

export const EVENT_TYPES = [
  "Weddings",
  "Birthday Celebrations",
  "Corporate Events",
  "Family Gatherings",
  "School and College Events",
  "Private Parties",
  "Other",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export function getTodayDateISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number.")
  .max(25, "Phone number is too long.")
  .regex(
    /^[+\d\s\-().]{7,25}$/,
    "Phone number may only include digits, spaces, +, -, and parentheses."
  );

const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.")
  .max(160, "Email address is too long.");

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  phone: phoneSchema,
  email: emailSchema,
  eventType: z.enum(EVENT_TYPES, {
    errorMap: () => ({ message: "Please select an event type." }),
  }),
  eventDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid event date.")
    .refine(
      (val) => val >= getTodayDateISO(),
      "Event date cannot be in the past."
    ),
  location: z
    .string()
    .trim()
    .min(2, "Please enter the event location.")
    .max(160, "Location must be 160 characters or fewer."),
  quantity: z.coerce
    .number({ invalid_type_error: "Please enter a valid quantity." })
    .int("Quantity must be a whole number.")
    .min(1, "Required quantity must be at least 1 bottle.")
    .max(1000000, "Please enter a quantity under 1,000,000."),
  message: z
    .string()
    .trim()
    .max(500, "Additional message must be 500 characters or fewer.")
    .optional()
    .default(""),
  website: z.string().max(0).optional().default(""),
});

export type EnquiryFormValues = z.input<typeof enquirySchema>;
export type EnquiryPayload = z.output<typeof enquirySchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your contact name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  phone: phoneSchema,
  email: emailSchema,
  message: z
    .string()
    .trim()
    .min(5, "Please enter a message (at least 5 characters).")
    .max(1000, "Message must be 1000 characters or fewer."),
  website: z.string().max(0).optional().default(""),
});

export type ContactFormValues = z.input<typeof contactSchema>;
export type ContactPayload = z.output<typeof contactSchema>;
