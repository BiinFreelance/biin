"use client";

import { Fragment, useEffect, useState } from "react";
import styles from "./construction.module.css";

export function HeroHeadline({ lines }: { lines: readonly string[] }) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <h1
      aria-label={lines.join(" ")}
      data-animate={animate}
      className={`${styles.headline} text-fg font-bold`}
    >
      {lines.map((line, lineIndex) => (
        <span key={line} className={styles.headlineLine} aria-hidden="true">
          {line.split(" ").map((word, wordIndex) => (
            <Fragment key={`${lineIndex}-${wordIndex}`}>
              <span className={styles.wordMask}>
                <span
                  style={{
                    animationDelay: `${lineIndex * 160 + wordIndex * 80}ms`,
                  }}
                  className={word === "grow." ? styles.growWord : undefined}
                >
                  {word}
                  {word === "grow." && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 260 22"
                      preserveAspectRatio="none"
                      className={styles.growUnderline}
                    >
                      <path
                        d="M1 4H54V18H205V4H259"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </span>
              </span>
              {wordIndex < line.split(" ").length - 1 ? " " : null}
            </Fragment>
          ))}
        </span>
      ))}
    </h1>
  );
}
