import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 64,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#07040f",
          borderRadius: 14,
        }}
      >
        <svg width="46" height="42" viewBox="0 0 120 110">
          <defs>
            <linearGradient id="g" x1="8" y1="90" x2="112" y2="18">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="48%" stopColor="#e879f9" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          <path fill="url(#g)" d="M20 22 38 8h10v94H38L20 88V22Zm62-14h10l18 14v66L92 102H82V8Z" />
          <path
            fill="url(#g)"
            d="M6 76c24-18 48-30 70-36 14-4 28-8 42-12l-4-13C100 20 86 24 72 28 50 34 26 46 4 64l2 12Z"
          />
        </svg>
      </div>
    ),
    size,
  );
}
