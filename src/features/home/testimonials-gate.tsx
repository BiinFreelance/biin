"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { TestimonialsFallback } from "./testimonials-fallback";

const Carousel = dynamic(
  () =>
    import("./testimonials-carousel").then(
      (module) => module.TestimonialsCarousel,
    ),
  { ssr: false, loading: () => <TestimonialsFallback /> },
);

export function TestimonialsGate() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref}>{ready ? <Carousel /> : <TestimonialsFallback />}</div>;
}
