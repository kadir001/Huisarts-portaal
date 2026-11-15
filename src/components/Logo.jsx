 
export function Logo({
  name = "Huisartsportaal",
  tagline,
  size = 44,
  color = "#183B3A",
  variant = "full",
  className,
  style,
  ...svgProps
}) {
  const mark = (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ flex: "none" }}
      {...svgProps}
    >
      <rect x="2" y="2" width="44" height="44" rx="15" fill="#E7F3EF" />
      <path
        d="M24 8.5c-8.56 0-15.5 6.94-15.5 15.5S15.44 39.5 24 39.5 39.5 32.56 39.5 24"
        stroke="#167B72"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M24 15v18M15 24h18" stroke="#167B72" strokeWidth="4" strokeLinecap="round" />
      <circle cx="36.5" cy="11.5" r="4.5" fill="#D99A55" />
      <circle cx="36.5" cy="11.5" r="2" fill="white" />
    </svg>
  );

  if (variant === "mark" || !name) return mark;

  return (
    <span
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: 12, color, ...style }}
    >
      {mark}
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.035em" }}>{name}</span>
        {tagline ? (
          <span style={{ marginTop: 4, fontSize: 12, fontWeight: 400, letterSpacing: "0.01em", opacity: 0.72 }}>
            {tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}

export default Logo;
