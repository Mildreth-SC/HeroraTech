"use client";

import { useEffect, useState } from "react";

export function CountUp({
  value,
  suffix = "",
  duration = 1400,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(value);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return (
    <span>
      {n.toLocaleString("es-EC")}
      {suffix}
    </span>
  );
}

export function PartnerMarquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-[#0b0618]">
      <div className="flex animate-marquee gap-14 py-7 whitespace-nowrap hover:[animation-play-state:paused]">
        {row.map((p, i) => (
          <span
            key={`${p}-${i}`}
            className="shrink-0 text-sm font-medium tracking-[0.22em] text-white/40 transition hover:text-white/80"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}
