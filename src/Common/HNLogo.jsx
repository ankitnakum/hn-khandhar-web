import React, { useId } from "react";

export default function HNLogo({
  showText = true,
  variant = "dark",
  height = 42,
  subtitle = "ACCOUNTING & TAX",
  className = "",
}) {
  const gradId = useId().replace(/:/g, "");
  const titleColor = variant === "light" ? "#ffffff" : "#14181f";
  const subColor = variant === "light" ? "#d2d2d2" : "#555555";
  const textScale = Math.max(0.75, height / 42);

  return (
    <span
      className={`hn-logo-wrap ${className}`.trim()}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: `${Math.round(10 * textScale)}px`,
        background: "transparent",
        textDecoration: "none",
        lineHeight: 1,
        verticalAlign: "middle",
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width={height}
        height={height}
        role="img"
        aria-label={showText ? "" : "H.N. Khandhar logo"}
        aria-hidden={showText}
        style={{ flexShrink: 0, display: "block" }}
      >
        <defs>
          <linearGradient id={`hn-grad-${gradId}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B00" />
            <stop offset="100%" stopColor="#FFA726" />
          </linearGradient>
        </defs>

        {/* Geometric Hexagon Shield Outline */}
        <path
          d="M32 3.5 L56.5 17.5 L56.5 46.5 L32 60.5 L7.5 46.5 L7.5 17.5 Z"
          fill="none"
          stroke={`url(#hn-grad-${gradId})`}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Subtle Inner Accent Line */}
        <path
          d="M32 8.5 L52 20 L52 44 L32 55.5 L12 44 L12 20 Z"
          fill="none"
          stroke={`url(#hn-grad-${gradId})`}
          strokeWidth="0.9"
          strokeOpacity="0.45"
          strokeLinejoin="round"
        />

        {/* Interlocking H + N Monogram with Upward Growth Arrow */}
        <g
          fill="none"
          stroke={`url(#hn-grad-${gradId})`}
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Left vertical bar of H */}
          <path d="M19 42 V22" />
          {/* Crossbar connecting H to shared middle bar */}
          <path d="M19 32 H30" />
          {/* Shared middle bar (right of H / left of N) */}
          <path d="M30 42 V22" />
          {/* Diagonal upward growth stroke of N */}
          <path d="M30 42 L44.5 22" />
          {/* Right vertical bar of N */}
          <path d="M44.5 42 V22" />
        </g>

        {/* Subtle Growth Arrow Tip at top of N diagonal */}
        <path
          d="M39.5 21.5 H45.5 V27.5"
          fill="none"
          stroke="#FFA726"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showText && (
        <span
          className="hn-logo-text"
          style={{
            display: "inline-flex",
            flexDirection: "column",
            justifyContent: "center",
            textAlign: "left",
          }}
        >
          <span
            className="hn-logo-name"
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontWeight: 800,
              fontSize: `${(1.12 * textScale).toFixed(3)}rem`,
              letterSpacing: "0.04em",
              color: titleColor,
              lineHeight: 1.05,
              whiteSpace: "nowrap",
            }}
          >
            H.N. KHANDHAR
          </span>
          <span
            className="hn-logo-sub"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: `${(0.6 * textScale).toFixed(3)}rem`,
              letterSpacing: "0.14em",
              color: subColor,
              marginTop: `${Math.max(2, Math.round(3 * textScale))}px`,
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            {subtitle}
          </span>
        </span>
      )}
    </span>
  );
}
