"use client";

import Link from "next/link";
import { useId } from "react";

export function HeroraMark({ className = "h-10 w-10" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const g = `hm-${uid}`;
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden>
      <defs>
        <linearGradient id={g} x1="8" y1="90" x2="112" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="48%" stopColor="#e879f9" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${g})`}
        d="M20 22 38 8h10v94H38L20 88V22Zm62-14h10l18 14v66L92 102H82V8Z"
      />
      <path
        fill={`url(#${g})`}
        d="M6 76c24-18 48-30 70-36 14-4 28-8 42-12l-4-13C100 20 86 24 72 28 50 34 26 46 4 64l2 12Z"
      />
    </svg>
  );
}

export function Logo({
  compact = false,
  light = false,
  stacked = false,
}: {
  compact?: boolean;
  light?: boolean;
  stacked?: boolean;
}) {
  const name = light ? "text-white" : "text-ink";
  if (stacked) {
    return (
      <Link href="/" className="group inline-flex flex-col items-start text-left">
        <HeroraMark className="h-16 w-16 drop-shadow-[0_0_18px_rgba(236,72,153,0.35)]" />
        <span className={`mt-3 font-display text-2xl font-bold tracking-[0.28em] ${name}`}>HERORA</span>
        <span className="mt-1 flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.5em] text-transparent bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text">
          <span className="h-px w-6 bg-pink-400/70" />
          Tech
          <span className="h-px w-6 bg-pink-400/70" />
        </span>
        <span className="mt-3 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-white/80">
          She Learns. She Builds. <span className="text-pink-400">She Leads.</span>
        </span>
      </Link>
    );
  }

  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <HeroraMark className="h-9 w-9 shrink-0 drop-shadow-[0_0_14px_rgba(236,72,153,0.4)] transition group-hover:drop-shadow-[0_0_20px_rgba(192,132,252,0.55)] md:h-10 md:w-10" />
      <span className="leading-none">
        <span className={`block font-display text-[1.05rem] font-bold tracking-[0.22em] ${name}`}>
          HERORA
        </span>
        {!compact ? (
          <span className="mt-0.5 flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.42em] text-transparent bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text">
            <span className={`h-px w-3 ${light ? "bg-pink-400/50" : "bg-pink-400/70"}`} />
            Tech
            <span className={`h-px w-3 ${light ? "bg-pink-400/50" : "bg-pink-400/70"}`} />
          </span>
        ) : null}
      </span>
    </Link>
  );
}
