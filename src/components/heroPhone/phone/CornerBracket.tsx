import type { CSSProperties } from "react";

export type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

interface Props {
  position: CornerPosition;
  neon: string;
}

// Left side → sharp 90° L-bracket (strokeLinecap: square)
// Right side → true quarter-circle arc (SVG A command, strokeLinecap: round)
export function CornerBracket({ position, neon }: Props) {
  const posStyle: CSSProperties = {
    position: "absolute",
    pointerEvents: "none",
    zIndex: 30,
    ...(position === "top-left"     && { top: 12, left: 12 }),
    ...(position === "top-right"    && { top: 12, right: 12 }),
    ...(position === "bottom-left"  && { bottom: 12, left: 12 }),
    ...(position === "bottom-right" && { bottom: 12, right: 12 }),
  };

  const isRight = position === "top-right" || position === "bottom-right";

  const sharpPath =
    position === "top-left"    ? "M1 7 L1 1 L7 1"  :
    position === "bottom-left" ? "M1 5 L1 11 L7 11" : "";

  // True quarter-circle arcs — center (5,7) for top-right, center (5,5) for bottom-right
  const arcPath =
    position === "top-right"    ? "M5 1 A 6 6 0 0 1 11 7"  :
    position === "bottom-right" ? "M5 11 A 6 6 0 0 0 11 5" : "";

  return (
    <div style={posStyle} aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        {isRight ? (
          <path
            d={arcPath}
            stroke={neon}
            strokeWidth="1.2"
            strokeOpacity="0.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d={sharpPath}
            stroke={neon}
            strokeWidth="1.2"
            strokeOpacity="0.5"
            strokeLinecap="square"
            fill="none"
          />
        )}
      </svg>
    </div>
  );
}
