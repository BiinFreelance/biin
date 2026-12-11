"use server";

import { z } from "zod";

export type NewsletterState = { message: string; success: boolean };

export async function subscribeNewsletter(
  _previous: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const result = z.email().safeParse(formData.get("email"));
  if (!result.success)
    return { message: "Enter a valid email address.", success: false };
  // Stub until BIIN connects a mailing list. Never imply that an address was saved.
  return {
    message: "Thanks for your interest. Newsletter signup is coming soon.",
    success: true,
  };
}
