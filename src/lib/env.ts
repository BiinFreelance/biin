import { z } from "zod";

const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  CONTACT_WEBHOOK_URL: z.union([z.url(), z.literal("")]).optional(),
});

export const env = schema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  CONTACT_WEBHOOK_URL: process.env.CONTACT_WEBHOOK_URL,
});
