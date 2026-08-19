import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 ${className}`}>{children}</div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.28em] text-brand">{children}</p>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "gold" | "light";
}) {
  const styles = {
    primary:
      "btn-shine bg-brand text-white shadow-[0_8px_28px_rgba(109,40,255,0.45)] hover:bg-violet-500 hover:shadow-[0_12px_36px_rgba(109,40,255,0.55)]",
    ghost: "border border-ink/15 text-ink hover:bg-white",
    gold:
      "btn-shine bg-brand text-white shadow-[0_8px_28px_rgba(109,40,255,0.45)] hover:bg-violet-500",
    light: "border border-white/25 text-white hover:border-white/50 hover:bg-white/10",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition duration-300 ${styles}`}
    >
      {children}
    </Link>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{value}</p>
      <p className="mt-1 text-sm text-white/65">{label}</p>
    </div>
  );
}

export function Progress({ value }: { value: number }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-violet-100">
      <div
        className="progress-fill h-full rounded-full"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-xs text-brand">
      {children}
    </span>
  );
}

export function ProgressRing({ value, size = 112 }: { value: number; size?: number }) {
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, Math.max(0, value)) / 100) * c;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#ede9fe" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#ring)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="drop-shadow-[0_0_8px_rgba(109,40,255,0.65)] transition-[stroke-dashoffset] duration-700"
        />
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6d28ff" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute font-display text-xl font-semibold text-ink">{value}%</span>
    </div>
  );
}
