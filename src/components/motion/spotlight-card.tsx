"use client";

import type { CSSProperties, ReactNode } from "react";
import { useState } from "react";
import { cn } from "@/lib/cn";

export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [point, setPoint] = useState({ x: "50%", y: "50%" });
  return (
    <div
      className={cn("spotlight-card rounded-card bg-surface p-8", className)}
      style={
        { "--pointer-x": point.x, "--pointer-y": point.y } as CSSProperties
      }
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        setPoint({
          x: `${event.clientX - rect.left}px`,
          y: `${event.clientY - rect.top}px`,
        });
      }}
    >
      {children}
    </div>
  );
}
