import { z } from "zod";

/** Shared schemas — used by the client forms (React Hook Form) AND the API route (server-side validation). */

const name = z.string().trim().min(2, "Please enter at least 2 characters").max(100);
const email = z.string().trim().toLowerCase().email("Please enter a valid email address").max(160);
const phone = z.string().trim().max(30).regex(/^[+()\d\s.-]{7,30}$/, "Please enter a valid phone number");
const optionalPhone = z.union([z.literal(""), phone]).optional();
const url = z
  .string()
  .trim()
  .max(300)
  .transform((v) => (v && !/^https?:\/\//i.test(v) ? `https://${v}` : v))
  .refine((v) => {
    try { const u = new URL(v); return /\./.test(u.hostname); } catch { return false; }
  }, "Please enter a valid website URL");
const optionalUrl = z.union([z.literal(""), url]).optional();
const message = z.string().trim().max(3000, "Please keep your message under 3,000 characters");

/** Anti-spam fields present on every form. */
export const spamFields = {
  hp: z.string().max(500).optional(),                // honeypot — checked in the API route (silently dropped if filled)
  t: z.number().optional(),                           // render timestamp
};

export const auditSchema = z.object({
  fullName: name,
  email,
  phone,
  website: url,
  country: z.string().min(1, "Please select a country"),
  service: z.string().min(1, "Please select a service"),
  message: message.optional().or(z.literal("")),
  ...spamFields,
});

export const contactSchema = z.object({
  name,
  email,
  phone: optionalPhone,
  company: z.string().trim().max(120).optional().or(z.literal("")),
  website: optionalUrl,
  service: z.string().min(1, "Please select a service"),
  message: message.min(10, "Please tell us a little more (10+ characters)"),
  ...spamFields,
});

export const partnerSchema = z.object({
  agencyName: z.string().trim().min(2, "Please enter your agency name").max(120),
  contactPerson: name,
  email,
  website: url,
  country: z.string().min(1, "Please select a country"),
  clientVolume: z.string().min(1, "Please select a volume"),
  services: z.array(z.string()).min(1, "Select at least one service"),
  message: message.optional().or(z.literal("")),
  ...spamFields,
});

export const newsletterSchema = z.object({ email, ...spamFields });

export const schemas = { audit: auditSchema, contact: contactSchema, partner: partnerSchema, newsletter: newsletterSchema } as const;
export type FormKind = keyof typeof schemas;

export type AuditInput = z.input<typeof auditSchema>;
export type ContactInput = z.input<typeof contactSchema>;
export type PartnerInput = z.input<typeof partnerSchema>;
export type NewsletterInput = z.input<typeof newsletterSchema>;

export const formLabels: Record<FormKind, string> = {
  audit: "Free SEO Audit request",
  contact: "Contact enquiry",
  partner: "White Label Partnership application",
  newsletter: "Newsletter subscription",
};
