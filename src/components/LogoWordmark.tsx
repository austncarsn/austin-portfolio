import React from "react";

interface LogoWordmarkProps {
  className?: string;
}

const WORD = "austincarson";
const TLD = ".dev";
const GRAD_ID = "logo-racing-sweep";

export function LogoWordmark({ className }: LogoWordmarkProps): React.ReactElement {
  return (
    <svg
      className={className}
      viewBox="0 0 252 36"
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMinYMid meet"
    >
      <defs>
        <linearGradient id={GRAD_ID} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" className="logo-sweep-stop-a" />
          <stop offset="33%" className="logo-sweep-stop-b" />
          <stop offset="66%" className="logo-sweep-stop-c" />
          <stop offset="100%" className="logo-sweep-stop-d" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="27"
        className="logo-wordmark__face"
        textLength="206"
        lengthAdjust="spacingAndGlyphs"
      >
        {WORD}
        <tspan className="logo-wordmark__tld">{TLD}</tspan>
      </text>
    </svg>
  );
}
