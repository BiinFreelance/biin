import type { ReactNode } from "react";
import type { CaseStudy } from "@/content/work";
import styles from "./case-card.module.css";

export function CaseCover({
  study,
  children,
  story = false,
  scrollReveal = false,
}: {
  study: CaseStudy;
  children?: ReactNode;
  story?: boolean;
  scrollReveal?: boolean;
}) {
  return (
    <div
      className={`${styles.cover} ${story ? styles.storyCover : styles.cardCover} ${scrollReveal ? styles.scrollReveal : ""} relative isolate flex overflow-hidden`}
      style={{ backgroundImage: study.cover }}
    >
      <span aria-hidden="true" className={styles.coverPattern} />
      <span aria-hidden="true" className={styles.coverGlyph}>
        {study.client.slice(0, 1)}
      </span>
      <div className="relative z-10 flex w-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
