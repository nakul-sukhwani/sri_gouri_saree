import { z } from "zod";

const stripControlChars = (val: string) => val.replace(/[\r\n]+/g, " ").trim();

export const LeadInputSchema = z
  .object({
    name: z
      .string()
      .transform(stripControlChars)
      .pipe(z.string().min(2, "Please enter your name").max(80)),
    phone: z
      .string()
      .transform((v) => v.replace(/[\s\-()+]/g, "").replace(/^91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, ""))
      .pipe(z.string().regex(/^\d{10}$/, "Enter a valid 10-digit Indian phone number")),
    message: z
      .string()
      .transform(stripControlChars)
      .pipe(z.string().min(3, "Please add a short message").max(500)),
    consent: z.literal(true, {
      errorMap: () => ({ message: "Consent is required to submit your enquiry" }),
    }),
    turnstileToken: z.string().min(1, "Verification is required").max(2048),
    website: z.string().max(200).optional(), // Honeypot: bots fill this, humans leave blank
  })
  .strict();

export type LeadInput = z.infer<typeof LeadInputSchema>;
