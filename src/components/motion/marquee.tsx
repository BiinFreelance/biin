import type { ReactNode } from "react";

export function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="marquee overflow-hidden" aria-label="Moving highlights">
      <div className="marquee-track">
        <div className="flex shrink-0 gap-10 pr-10">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 gap-10 pr-10">
          {children}
        </div>
      </div>
    </div>
  );
}
