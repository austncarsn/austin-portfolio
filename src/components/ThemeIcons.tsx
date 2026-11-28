import React from "react";

interface ThemeIconProps {
  size?: number;
}

const DEFAULT_SIZE = 18;

export function SunGlassIcon({ size = DEFAULT_SIZE }: ThemeIconProps): React.ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.75V5M12 19v2.25M4.43 4.43l1.6 1.6M17.97 17.97l1.6 1.6M2.75 12H5M19 12h2.25M4.43 19.57l1.6-1.6M17.97 6.03l1.6-1.6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function MoonChromeIcon({ size = DEFAULT_SIZE }: ThemeIconProps): React.ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20.2 14.6A7.9 7.9 0 0 1 9.4 3.8 8.4 8.4 0 1 0 20.2 14.6Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
