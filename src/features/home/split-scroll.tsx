"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { homeCopy } from "@/content/home";
import { Container } from "@/components/ui/container";
import styles from "./split-scroll.module.css";

export function HomeSplitScroll() {
  const ref = useRef<HTMLElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const buildX = useTransform(scrollYProgress, [0.15, 0.45], ["-100%", "0%"]);
  const growX = useTransform(scrollYProgress, [0.15, 0.45], ["100%", "0%"]);
  const openingOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4],
    [1, 1, 0],
  );
  const panelsOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.38, 0.7, 0.86],
    [0, 1, 1, 0],
  );
  const closingOpacity = useTransform(scrollYProgress, [0.72, 0.9], [0, 1]);
  const lineLength = useTransform(scrollYProgress, [0.25, 0.75], [0, 1]);
  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const update = () =>
      setEnhanced(media.matches && navigator.maxTouchPoints === 0);
    media.addEventListener("change", update);
    update();
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <section
      ref={ref}
      data-enhanced={enhanced}
      className={`${styles.section} theme-light bg-bg text-fg`}
    >
      <div className={styles.stage}>
        <Container className={styles.opening}>
          <motion.h2
            style={enhanced ? { opacity: openingOpacity } : undefined}
            className="type-h2 font-normal"
          >
            {homeCopy.split.opening}
          </motion.h2>
        </Container>
        <motion.div
          className={styles.panels}
          style={enhanced ? { opacity: panelsOpacity } : undefined}
        >
          <motion.div
            className={`${styles.panel} theme-dark bg-bg text-fg`}
            style={enhanced ? { x: buildX } : undefined}
          >
            <div>
              <p className="eyebrow text-muted mb-6">01 / Build</p>
              <h3 className="type-h2 font-normal">Build.</h3>
              <ul>
                {homeCopy.split.build.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
          <motion.div
            className={`${styles.panel} theme-maroon bg-bg text-fg`}
            style={enhanced ? { x: growX } : undefined}
          >
            <div>
              <p className="eyebrow text-muted mb-6">02 / Grow</p>
              <h3 className="type-h2 font-normal">Grow.</h3>
              <ul>
                {homeCopy.split.grow.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
          <svg
            aria-hidden="true"
            viewBox="0 0 40 600"
            preserveAspectRatio="none"
            className={styles.splitLine}
          >
            <motion.path
              d="M20 0V210H34V390H20V600"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={enhanced ? { pathLength: lineLength } : undefined}
            />
          </svg>
        </motion.div>
        <Container className={styles.closing}>
          <motion.p
            style={enhanced ? { opacity: closingOpacity } : undefined}
            className="type-h2 font-semibold"
          >
            {homeCopy.split.closing}
          </motion.p>
        </Container>
      </div>
    </section>
  );
}
