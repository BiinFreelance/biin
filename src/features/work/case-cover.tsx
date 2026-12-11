import type { ReactNode } from "react";
import type { CaseStudy } from "@/content/work";
import styles from "./case-card.module.css";

export function CaseCover({
  study,
  children,
  story = false,
}: {
  study: CaseStudy;
  children?: ReactNode;
  story?: boolean;
}) {
  return (
    <div
      className={`${styles.cover} ${story ? styles.storyCover : styles.cardCover} relative isolate flex overflow-hidden`}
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
