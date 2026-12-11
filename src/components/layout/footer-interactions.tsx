"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { contact } from "@/content/site";
import { subscribeNewsletter, type NewsletterState } from "./footer-actions";
import styles from "./footer.module.css";

export function FooterEmail() {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );
  return (
    <div className="relative flex flex-wrap items-center gap-3">
      <a
        className="type-h3 break-all underline decoration-current/40 underline-offset-8"
        href={`mailto:${contact.email}`}
      >
        {contact.email}
      </a>
      <button
        type="button"
        aria-label="Copy email address"
        className="border-line grid size-11 place-items-center rounded-full border"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(contact.email);
            setCopied(true);
            if (timeout.current) clearTimeout(timeout.current);
            timeout.current = setTimeout(() => setCopied(false), 3000);
          } catch {
            window.location.href = `mailto:${contact.email}`;
          }
        }}
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </button>
      <span role="status" className="text-muted text-sm">
        {copied ? "Copied — talk soon" : ""}
      </span>
    </div>
  );
}

export function KochiClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const interval = setInterval(tick, 30000);
    return () => clearInterval(interval);
  }, []);
  const hour = now
    ? Number(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          hour12: false,
        }).format(now),
      )
    : 0;
  const minute = now
    ? Number(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          minute: "2-digit",
        }).format(now),
      )
    : 0;
  const day = now
    ? new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
      }).format(now)
    : "";
  const open =
    now &&
    day !== "Sat" &&
    day !== "Sun" &&
    (hour > 9 || (hour === 9 && minute >= 30)) &&
    hour < 18;
  return (
    <div className="mt-4 text-sm">
      <p suppressHydrationWarning>
        Kochi ·{" "}
        {now
          ? new Intl.DateTimeFormat("en-IN", {
              timeZone: "Asia/Kolkata",
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            }).format(now)
          : "IST"}
      </p>
      <p className="text-muted mt-2 flex items-center gap-2">
        <span
          className={`size-2 rounded-full ${open ? "bg-blush-200" : "bg-maroon-400"}`}
        />
        {now
          ? open
            ? "Open now"
            : "Back at 9:30 AM"
          : "Studio hours: weekdays 9:30 AM–6 PM IST"}
      </p>
    </div>
  );
}

export function Newsletter() {
  const [state, formAction, pending] = useActionState<
    NewsletterState,
    FormData
  >(subscribeNewsletter, { message: "", success: false });
  return (
    <form action={formAction} className="mt-4">
      <label htmlFor="newsletter-email" className="text-sm">
        Occasional notes from the studio
      </label>
      <div className="rounded-pill border-line mt-3 flex max-w-sm border p-1">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Email address"
          className="placeholder:text-muted min-w-0 flex-1 px-4 text-sm outline-none"
        />
        <button
          disabled={pending}
          type="submit"
          className="rounded-pill bg-accent text-accent-fg px-5 py-2 text-sm font-semibold disabled:opacity-60"
        >
          {pending ? "Sending…" : "Join"}
        </button>
      </div>
      <p role="status" className="text-muted mt-2 min-h-5 text-sm">
        {state.message}
      </p>
    </form>
  );
}

export function BackToTop() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <a
      href="#main-content"
      onClick={(event) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        event.preventDefault();
        window.dispatchEvent(new Event("biin:scroll-top"));
      }}
      className="inline-flex items-center gap-2 text-sm"
    >
      <span className="relative grid size-10 place-items-center">
        <svg
          className="absolute inset-0 size-10 -rotate-90"
          viewBox="0 0 40 40"
          aria-hidden="true"
        >
          <circle
            cx="20"
            cy="20"
            r="17"
            fill="none"
            stroke="currentColor"
            opacity=".3"
          />
          <circle
            cx="20"
            cy="20"
            r="17"
            fill="none"
            stroke="currentColor"
            strokeDasharray="107"
            strokeDashoffset={107 * (1 - progress)}
          />
        </svg>
        ↑
      </span>
      Back to top
    </a>
  );
}

export function FooterProjectLink() {
  return (
    <Magnetic>
      <a href="/contact" className={`${styles.projectCircle} group`}>
        <span className="relative z-10 flex items-center gap-2">
          Start a project{" "}
          <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="absolute inset-0 size-full animate-[spin_18s_linear_infinite] opacity-0 transition-opacity group-hover:opacity-40"
        >
          <defs>
            <path
              id="footer-orbit"
              d="M80 80m-58 0a58 58 0 1 1 116 0a58 58 0 1 1-116 0"
            />
          </defs>
          <text fill="currentColor" fontSize="11" letterSpacing="3">
            <textPath href="#footer-orbit">
              BUILD TOGETHER · BUILD TOGETHER ·{" "}
            </textPath>
          </text>
        </svg>
      </a>
    </Magnetic>
  );
}
