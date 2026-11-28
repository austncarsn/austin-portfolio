import type { CSSProperties } from "react";

export const BASE_BG   = "#0a0a18";
export const SH_DARK   = "#04040e";
export const SH_LIGHT  = "#14142a";
export const PHONE_BG  = "#0d0d1f";

export function neu(neon: string, glow = 0.2): CSSProperties {
  const hex = Math.round(glow * 255).toString(16).padStart(2, "0");
  return {
    background: PHONE_BG,
    boxShadow: `10px 10px 24px ${SH_DARK}, -10px -10px 24px ${SH_LIGHT}, 0 0 32px ${neon}${hex}`,
  };
}

export function neuInset(neon: string): CSSProperties {
  return {
    background: "#0b0b1a",
    boxShadow: `inset 6px 6px 14px ${SH_DARK}, inset -6px -6px 14px ${SH_LIGHT}, 0 0 10px ${neon}22`,
  };
}
