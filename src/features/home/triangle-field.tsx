"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
};

export function TriangleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (
      !canvas ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const particles: Particle[] = [];
    const accent = getComputedStyle(canvas).color;
    let visible = true;
    let frame = 0;
    let pointer = { x: -1000, y: -1000 };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(60, Math.max(18, Math.floor(rect.width / 28)));
      particles.length = 0;
      for (let i = 0; i < count; i++)
        particles.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: 0,
          vy: 0.15 + Math.random() * 0.35,
          size: 6 + Math.random() * 4,
          alpha: 0.1 + Math.random() * 0.3,
        });
    };
    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const draw = () => {
      if (!visible || document.hidden) {
        frame = 0;
        return;
      }
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 65 && distance > 0) {
          p.vx += (dx / distance) * 0.15;
          p.vy += (dy / distance) * 0.1;
        }
        p.vx *= 0.94;
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > height + p.size) {
          p.y = -p.size;
          p.x = Math.random() * width;
        }
        if (p.x < -p.size) p.x = width + p.size;
        if (p.x > width + p.size) p.x = -p.size;
        context.globalAlpha = p.alpha;
        context.fillStyle = accent;
        context.beginPath();
        context.moveTo(p.x + p.size, p.y);
        context.lineTo(p.x + p.size, p.y + p.size);
        context.lineTo(p.x, p.y + p.size);
        context.closePath();
        context.fill();
      }
      context.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };
    const resume = () => {
      if (visible && !document.hidden && !frame)
        frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) resume();
    });
    observer.observe(canvas);
    resize();
    resume();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", resume);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", resume);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="text-accent h-full w-full"
    />
  );
}
