import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "eyebrow rounded-pill border-line text-fg inline-flex border px-4 py-2",
        className,
      )}
    >
      {children}
    </span>
  );
}
