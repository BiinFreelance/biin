"use client";

import { useEffect, useState } from "react";

const chapters = ["challenge", "approach", "outcome"] as const;

export function ChapterNav() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = innerHeight * 0.4;
      let current = 0;
      chapters.forEach((id, index) => {
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <= line
        )
          current = index;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <nav aria-label="Story chapters" className="sticky top-32">
      <p className="eyebrow text-muted mb-5">Story chapters</p>
      <ol className="border-line border-l">
        {chapters.map((id, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === index ? "location" : undefined}
              className={`flex items-center gap-4 border-l-2 px-5 py-3 text-sm capitalize transition-colors ${active === index ? "border-accent text-accent font-semibold" : "text-muted hover:text-fg border-transparent"}`}
            >
              <span className="tabular-nums">0{index + 1}</span>
              {id}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
