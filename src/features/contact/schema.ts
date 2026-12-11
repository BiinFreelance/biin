import { z } from "zod";
import { services } from "@/content/services";
import { contactCopy } from "@/content/contact";

const serviceSlugs = new Set(services.map((service) => service.slug));

export const contactSchema = z.object({
  name: z.string().trim().min(2, contactCopy.errors.name).max(100),
  email: z.email(contactCopy.errors.email).max(254),
  company: z.string().trim().max(120).optional().default(""),
  interests: z
    .array(z.string().refine((slug) => serviceSlugs.has(slug)))
    .min(1, contactCopy.errors.interests)
    .max(6),
  budget: z.enum(["under-5l", "5-15l", "15-50l", "50l-plus"], {
    error: contactCopy.errors.budget,
  }),
  message: z.string().trim().min(20, contactCopy.errors.message).max(5000),
  timeline: z.enum(["asap", "1-3-months", "3-6-months", "flexible"], {
    error: contactCopy.errors.timeline,
  }),
  source: z.string().trim().max(120).optional().default(""),
  topic: z.string().trim().max(80).optional().default(""),
  website: z.string().max(200).optional().default(""),
});

export type ContactValues = {
  name: string;
  email: string;
  company: string;
  interests: string[];
  budget: string;
  message: string;
  timeline: string;
  source: string;
  topic: string;
  website: string;
};

export type ContactState = {
  status: "idle" | "error" | "success";
  errors: Record<string, string>;
  values: ContactValues | null;
  message: string;
  delivery: "webhook" | "console" | null;
};

export const initialContactState: ContactState = {
  status: "idle",
  errors: {},
  values: null,
  message: "",
  delivery: null,
};

export const contactStepSchemas = [
  contactSchema.pick({ name: true, email: true, company: true }),
  contactSchema.pick({ interests: true, budget: true }),
  contactSchema.pick({ message: true, timeline: true, source: true }),
] as const;

export const stepFieldNames = [
  ["name", "email", "company"],
  ["interests", "budget"],
  ["message", "timeline", "source"],
] as const;

export function readContactForm(formData: FormData): ContactValues {
  const field = (name: string) => String(formData.get(name) ?? "");
  return {
    name: field("name"),
    email: field("email"),
    company: field("company"),
    interests: formData.getAll("interests").map(String),
    budget: field("budget"),
    message: field("message"),
    timeline: field("timeline"),
    source: field("source"),
    topic: field("topic"),
    website: field("website"),
  };
}

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return errors;
}
