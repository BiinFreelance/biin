"use client";
import { useActionState } from "react";
import { previewNewsletter } from "./newsletter-action";

export function NewsletterCard() {
  const [state, action, pending] = useActionState(previewNewsletter, {
    message: "",
  });
  return (
    <aside className="theme-blush bg-bg text-fg rounded-3xl p-8 md:col-span-2">
      <p className="eyebrow text-accent">The occasional note</p>
      <h3 className="type-h3 mt-4 font-semibold">Ideas worth opening.</h3>
      <p className="text-muted mt-3 max-w-lg">
        A preview of the BIIN newsletter. Subscription delivery is not connected
        yet.
      </p>
      <form action={action} className="mt-6 flex flex-wrap gap-3">
        <label className="sr-only" htmlFor="insights-email">
          Email address
        </label>
        <input
          id="insights-email"
          type="email"
          name="email"
          required
          placeholder="Email address"
          className="bg-surface text-fg border-line min-h-12 min-w-0 flex-1 rounded-full border px-5"
        />
        <button
          disabled={pending}
          className="bg-accent text-accent-fg min-h-12 rounded-full px-6 font-semibold disabled:opacity-50"
        >
          {pending ? "Checking…" : "Keep me posted"}
        </button>
      </form>
      <p role="status" aria-live="polite" className="mt-3 text-sm">
        {state.message}
      </p>
    </aside>
  );
}
