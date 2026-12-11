"use client";

import { useEffect, useState } from "react";
import { contactCopy } from "@/content/contact";

function readKochiTime() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value ?? "";
  const day = part("weekday");
  const hour = Number(part("hour"));
  return {
    time: `${part("hour")}:${part("minute")}`,
    online: day !== "Sat" && day !== "Sun" && hour >= 9 && hour < 18,
  };
}

export function KochiClock() {
  const [clock, setClock] = useState<{ time: string; online: boolean } | null>(
    null,
  );
  useEffect(() => {
    const update = () => setClock(readKochiTime());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div className="border-line border-t pt-7">
      <p className="eyebrow text-muted mb-3">{contactCopy.ui.localTime}</p>
      <p className="text-4xl font-semibold tabular-nums">
        {clock?.time ?? "--:--"}{" "}
        <span className="text-muted text-sm font-medium">IST</span>
      </p>
      <p aria-live="polite" className="mt-4 flex items-center gap-2 text-sm">
        <span
          aria-hidden="true"
          className={`size-2 rounded-full ${clock?.online ? "bg-blush-200" : "bg-maroon-300"}`}
        />
        {clock
          ? clock.online
            ? contactCopy.side.online
            : contactCopy.side.offline
          : contactCopy.ui.checkingHours}
      </p>
      <p className="text-muted mt-3 text-xs">{contactCopy.side.hours}</p>
    </div>
  );
}
