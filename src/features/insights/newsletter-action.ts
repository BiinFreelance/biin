"use server";
import { z } from "zod";

export async function previewNewsletter(
  _state: { message: string },
  data: FormData,
) {
  const result = z.email().safeParse(data.get("email"));
  if (!result.success) return { message: "Enter a valid email address." };
  return {
    message: "Thanks. This newsletter is a preview; your email was not stored.",
  };
}
