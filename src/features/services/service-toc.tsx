"use client";

import { useEffect, useState } from "react";
import styles from "./services.module.css";

export const tocItems = [
  { id: "overview", label: "Overview" },
  { id: "included", label: "What's included" },
  { id: "delivery", label: "How we deliver" },
  { id: "tools", label: "Tools & stack" },
  { id: "faqs", label: "FAQs" },
  { id: "related-work", label: "Related work" },
] as const;

export function ServiceToc() {
  const [active, setActive] = useState<string>(tocItems[0].id);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = window.innerHeight * 0.34;
      let current: string = tocItems[0].id;
      for (const item of tocItems) {
        const node = document.getElementById(item.id);
        if (node && node.getBoundingClientRect().top <= threshold)
          current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <nav aria-label="On this page" className={`${styles.toc} sticky top-32`}>
      <p className="eyebrow text-muted mb-5">On this page</p>
      <ol className="border-line border-l">
        {tocItems.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={`${styles.tocLink} ${active === item.id ? styles.tocActive : ""}`}
            >
              <span className="text-xs">0{index + 1}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
