import React, { useId } from "react";

export default function HNLogo({
  showText = true,
  variant = "dark",
  height = 42,
  subtitle = "ACCOUNTING & TAX",
  className = "",
}) {
  const gradId = useId().replace(/:/g, "");
  const iconSize = Math.max(height, 42);
  const titleColor = variant === "light" ? "#ffffff" : "#111827";
  const subColor = variant === "light" ? "#FDBA74" : "#EA580C";
  const textScale = Math.max(0.82, iconSize / 42);

  return (
    <span
      className={`hn-logo-wrap ${className}`.trim()}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: `${Math.round(11 * textScale)}px`,
        background: "transparent",
        textDecoration: "none",
        lineHeight: 1,
        verticalAlign: "middle",
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width={iconSize}
        height={iconSize}
        role="img"
        aria-label={showText ? "" : "H.N. Khandhar logo"}
        aria-hidden={showText}
        style={{ flexShrink: 0, display: "block" }}
      >
        <defs>
          <linearGradient id={`hn-grad-${gradId}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF5500" />
            <stop offset="100%" stopColor="#FF9900" />
          </linearGradient>
        </defs>

        {/* Solid Deep Charcoal/Navy Hexagon Badge */}
        <path
          d="M32 2.5 L57.5 17.2 L57.5 46.8 L32 61.5 L6.5 46.8 L6.5 17.2 Z"
          fill="#111827"
          stroke={`url(#hn-grad-${gradId})`}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Bold Solid Filled H + N Monogram with Upward Growth Arrow */}
        <g fill={`url(#hn-grad-${gradId})`}>
          {/* Left vertical bar of H */}
          <rect x="14.5" y="19" width="6.2" height="26" rx="1.4" />
          {/* Crossbar of H */}
          <rect x="19" y="29" width="11.5" height="6" />
          {/* Shared middle bar (right of H / left of N) */}
          <rect x="28.2" y="19" width="6.2" height="26" rx="1.4" />
          {/* Ascending diagonal stroke of N leading into arrow */}
          <path d="M29.4 41.8 L43.4 20.6 L48.2 23.6 L34.2 44.8 Z" />
          {/* Right vertical bar of N */}
          <rect x="43.3" y="24" width="6.2" height="21" rx="1.4" />
          {/* Bold upward growth arrow tip */}
          <path d="M38.8 18.2 L50.8 16.5 L49.4 28.2 L45.3 24.4 L42.2 21.5 Z" />
        </g>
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
              letterSpacing: "0.03em",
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
              fontWeight: 700,
              fontSize: `${(0.62 * textScale).toFixed(3)}rem`,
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
