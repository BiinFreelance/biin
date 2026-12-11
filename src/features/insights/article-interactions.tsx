"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import styles from "./article.module.css";

export function ReadingTools({
  headings,
  title,
  url,
}: {
  headings: { id: string; title: string; depth: 2 | 3 }[];
  title: string;
  url: string;
}) {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [showFloating, setShowFloating] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setProgress(
        Math.min(
          1,
          window.scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
      setShowFloating(window.scrollY > window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-130px 0px -55% 0px" },
    );
    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [headings]);
  const toc = (
    <nav aria-label="Table of contents" className="grid gap-3">
      {headings.map((heading) => (
        <a
          key={heading.id}
          href={`#${heading.id}`}
          aria-current={active === heading.id ? "location" : undefined}
          className={`text-sm leading-snug ${heading.depth === 3 ? "pl-5" : ""} ${active === heading.id ? "text-accent font-semibold" : "text-muted hover:text-fg"}`}
        >
          <span aria-hidden="true" className="mr-2">
            {active === heading.id ? "▲" : ""}
          </span>
          {heading.title}
        </a>
      ))}
    </nav>
  );
  const share = (
    <div className="flex flex-wrap gap-3 text-xs font-semibold">
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        }}
        className="text-accent underline"
      >
        {copied ? "Copied" : "Copy link"}
      </button>
      <a
        target="_blank"
        rel="noreferrer"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
      >
        LinkedIn
      </a>
      <a
        target="_blank"
        rel="noreferrer"
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
      >
        X
      </a>
      <a
        target="_blank"
        rel="noreferrer"
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
      >
        WhatsApp
      </a>
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
  return (
    <>
      <div
        aria-hidden="true"
        className="bg-line fixed inset-x-0 top-24 z-40 h-1"
      >
        <div
          className={`${styles.readingProgress} bg-accent h-full origin-left`}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <aside className="hidden lg:block">
        <div className="sticky top-36">
          <p className="eyebrow text-accent mb-6">On this page</p>
          {toc}
          <div className="border-line mt-8 border-t pt-5">{share}</div>
        </div>
      </aside>
      <details className="border-line bg-surface mb-10 rounded-2xl border p-5 lg:hidden">
        <summary className="cursor-pointer font-semibold">On this page</summary>
        <div className="mt-5">{toc}</div>
      </details>
      {showFloating && (
        <div className="theme-light bg-bg text-fg border-line fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full border px-4 py-2 shadow-lg lg:hidden">
          {share}
        </div>
      )}
      {showFloating && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
          aria-label="Back to top"
          className="bg-accent text-accent-fg fixed right-5 bottom-20 z-40 grid size-12 place-items-center rounded-full lg:bottom-5"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="absolute inset-0 size-full -rotate-90"
          >
            <circle
              cx="20"
              cy="20"
              r="17"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".35"
              strokeWidth="2"
            />
            <circle
              cx="20"
              cy="20"
              r="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="107"
              strokeDashoffset={107 * (1 - progress)}
            />
          </svg>
          ↑
        </button>
      )}
    </>
  );
}

export function CodeBlock({ children, ...props }: { children?: ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  return (
    <div className="theme-dark bg-bg text-fg my-8 overflow-hidden rounded-2xl">
      <div className="border-b border-white/20 px-5 py-2 text-xs">
        {String(
          (props as Record<string, unknown>)["data-language"] ?? "Code",
        ).toUpperCase()}{" "}
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(ref.current?.textContent ?? "");
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="float-right underline"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        ref={ref}
        {...props}
        className="overflow-x-auto p-5 text-sm leading-6"
      >
        {children}
      </pre>
    </div>
  );
}

export function MdxImage({ src, alt }: { src?: string; alt?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  if (!src) return null;
  return (
    <figure className="my-10">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="relative block aspect-video w-full overflow-hidden rounded-2xl"
        aria-label={`Enlarge image: ${alt ?? "article image"}`}
      >
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          sizes="(max-width: 768px) 100vw, 68ch"
          className="object-cover"
        />
      </button>
      {alt && (
        <figcaption className="text-muted mt-3 text-sm">{alt}</figcaption>
      )}
      <dialog
        ref={dialog}
        className="m-auto max-h-[90vh] max-w-[90vw] rounded-2xl bg-black p-4 text-white backdrop:bg-black/80"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="mb-3 block rounded-full border px-4 py-2"
        >
          Close image
        </button>
        <Image
          src={src}
          alt={alt ?? ""}
          width={1200}
          height={675}
          className="max-h-[75vh] w-auto object-contain"
        />
      </dialog>
    </figure>
  );
}

export function UsefulVote() {
  const [vote, setVote] = useState("");
  return (
    <div className="border-line mt-12 flex items-center gap-4 border-t py-6">
      <p className="font-semibold">Was this useful?</p>
      <button
        type="button"
        aria-pressed={vote === "yes"}
        onClick={() => setVote("yes")}
      >
        👍 Yes
      </button>
      <button
        type="button"
        aria-pressed={vote === "no"}
        onClick={() => setVote("no")}
      >
        👎 Not yet
      </button>
      <span role="status" className="text-muted text-sm">
        {vote
          ? "Thanks for the feedback. This preview does not store votes."
          : ""}
      </span>
    </div>
  );
}

export function LiteYouTube({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-surface-2 my-8 grid aspect-video place-items-center rounded-2xl">
      {open ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1`}
          title="YouTube video"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="size-full rounded-2xl"
        />
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="bg-accent text-accent-fg rounded-full px-6 py-3"
        >
          Load video
        </button>
      )}
    </div>
  );
}
