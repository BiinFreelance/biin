"use server";

import { headers } from "next/headers";
import { env } from "@/lib/env";
import { contactCopy } from "@/content/contact";
import {
  contactSchema,
  fieldErrors,
  readContactForm,
  type ContactState,
} from "./schema";

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function allowSubmission(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.resetAt <= now) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (current.count >= MAX_ATTEMPTS) return false;
  current.count += 1;
  return true;
}

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = readContactForm(formData);
  // Do not reveal to bots that the honeypot caught them.
  if (values.website.trim())
    return {
      status: "success",
      errors: {},
      values: null,
      message: "",
      delivery: null,
    };
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      errors: fieldErrors(parsed.error),
      values,
      message: contactCopy.errors.summary,
      delivery: null,
    };
  }

  const requestHeaders = await headers();
  const ip = (
    requestHeaders.get("x-vercel-forwarded-for") ||
    requestHeaders.get("x-forwarded-for") ||
    "local"
  )
    .split(",")[0]!
    .trim();
  if (!allowSubmission(ip)) {
    return {
      status: "error",
      errors: {},
      values,
      message: contactCopy.errors.rateLimit,
      delivery: null,
    };
  }

  const payload = {
    ...parsed.data,
    website: undefined,
    submittedAt: new Date().toISOString(),
  };
  if (!env.CONTACT_WEBHOOK_URL) {
    console.info(
      "[BIIN contact] CONTACT_WEBHOOK_URL is not set. Preview submission:",
      payload,
    );
    return {
      status: "success",
      errors: {},
      values: null,
      message: "",
      delivery: "console",
    };
  }

  try {
    const response = await fetch(env.CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
    return {
      status: "success",
      errors: {},
      values: null,
      message: "",
      delivery: "webhook",
    };
  } catch (error) {
    console.error("[BIIN contact] Delivery failed:", error);
    return {
      status: "error",
      errors: {},
      values,
      message: contactCopy.errors.delivery,
      delivery: null,
    };
  }
}
