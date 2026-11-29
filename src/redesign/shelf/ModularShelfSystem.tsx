import React, { memo, useMemo } from "react";
import ChromeShelf from "./ChromeShelf";

type Variant = "chrome-light" | "chrome-dark";
type ArmType = "left" | "right" | "both";

export interface ShelfContentRenderArgs {
  bayIndex: number;
  shelfIndex: number;
  shelfHeight: number;
  shelfWidth: number;
  shelfTop: number;
  shelfY: number;
  shelfLeftX: number;
  shelfRightX: number;
  shelfDepthPx: number;
}

interface ModularShelfSystemProps {
  bays?: number;
  shelvesPerBay?: number;
  width?: number;
  height?: number;
  variant?: Variant;
  renderShelfContent?: (args: ShelfContentRenderArgs) => React.ReactNode;
}

const PADDING_X = 20;
const TOP_PADDING = 42;
const BOTTOM_PADDING = 42;
const ROD_WIDTH = 2.4;
const ARM_LENGTH = 16;
const SHELF_GAP = 9;
const CAP_RADIUS = 4.5;
const BOLT_RADIUS = 1.65;
const SHELF_INSET = 18;
const SHELF_TOP_HEIGHT = 2.5;
const SHELF_FRONT_HEIGHT = 4.5;
const SHELF_TOTAL_HEIGHT = SHELF_TOP_HEIGHT + SHELF_FRONT_HEIGHT + 4;

const ModularShelfSystem: React.FC<ModularShelfSystemProps> = ({
  bays = 1,
  shelvesPerBay = 3,
  width = 300,
  height = 500,
  variant = "chrome-light",
  renderShelfContent,
}) => {
  const isDark = variant === "chrome-dark";
  const uniqueId = React.useId();

  const layout = useMemo(() => {
    const bayWidth = width;
    const totalWidth = bayWidth * bays + PADDING_X * 2;
    const availableHeight = height - TOP_PADDING - BOTTOM_PADDING;
    const shelfSpacing = shelvesPerBay > 1 ? availableHeight / (shelvesPerBay - 1) : 0;
    const rawShelfPositions = Array.from({ length: shelvesPerBay }, (_, i) =>
      Math.round(TOP_PADDING + i * shelfSpacing)
    );
    const shelfPositions =
      shelvesPerBay <= 1
        ? rawShelfPositions
        : rawShelfPositions.map((position, index) =>
            index === 0
              ? position + SHELF_INSET
              : index === rawShelfPositions.length - 1
                ? position - SHELF_INSET
                : position
          );

    return {
      bayWidth,
      totalWidth,
      shelfWidth: bayWidth - SHELF_GAP * 2,
      shelfPositions,
      shelfContentZones: shelfPositions.map((position, index) => {
        const top = index === 0 ? 12 : shelfPositions[index - 1] + 18;
        const zoneHeight = Math.max(54, position - top - 2);

        return {
          top,
          height: zoneHeight,
        };
      }),
      topCapY: Math.max(24, shelfPositions[0] - 34),
      bottomCapY: Math.min(height - 24, shelfPositions[shelfPositions.length - 1] + 34),
    };
  }, [bays, shelvesPerBay, width, height]);

  const gradients = {
    rodH: `rodGradientHorizontal-${variant}-${uniqueId}`,
    rodV: `rodGradientVertical-${variant}-${uniqueId}`,
    cap: `capGradient-${variant}-${uniqueId}`,
    capRim: `capRim-${variant}-${uniqueId}`,
    bolt: `boltGradient-${variant}-${uniqueId}`,
    shadow: `bracketShadow-${uniqueId}`,
    jointDepth: `jointDepth-${uniqueId}`,
  };

  const renderBracket = (x: number, key: string) => (
    <g key={key} transform={`translate(${x}, 0)`}>
      <rect
        x={-ROD_WIDTH / 2 - 1.4}
        y={layout.topCapY + 6}
        width={ROD_WIDTH + 2.8}
        height={layout.bottomCapY - layout.topCapY - 12}
        rx={(ROD_WIDTH + 2.8) / 2}
        fill="#000"
        opacity={isDark ? 0.18 : 0.08}
      />
      <rect
        x={-ROD_WIDTH / 2}
        y={layout.topCapY}
        width={ROD_WIDTH}
        height={layout.bottomCapY - layout.topCapY}
        rx={ROD_WIDTH / 2}
        fill={`url(#${gradients.rodV})`}
      />
      <rect
        x={-ROD_WIDTH / 2 + 0.8}
        y={layout.topCapY + 4}
        width={0.7}
        height={layout.bottomCapY - layout.topCapY - 8}
        fill="#FFFFFF"
        opacity={isDark ? 0.36 : 0.62}
        rx={0.35}
      />
      <rect
        x={ROD_WIDTH / 2 - 0.9}
        y={layout.topCapY + 4}
        width={0.65}
        height={layout.bottomCapY - layout.topCapY - 8}
        fill="#1F232C"
        opacity={isDark ? 0.3 : 0.16}
        rx={0.32}
      />

      {[layout.topCapY, layout.bottomCapY].map((y, i) => (
        <g key={i} filter={`url(#${gradients.shadow})`}>
          <circle
            cx={0}
            cy={y}
            r={CAP_RADIUS}
            fill={`url(#${gradients.cap})`}
            stroke={isDark ? "#52525B" : "#A1A1AA"}
            strokeWidth="0.5"
          />
          <circle
            cx={0}
            cy={y}
            r={CAP_RADIUS - 1}
            fill="none"
            stroke={`url(#${gradients.capRim})`}
            strokeWidth="1.5"
            opacity={0.8}
          />
          <circle
            cx={0}
            cy={y}
            r={CAP_RADIUS - 3.5}
            fill="none"
            stroke={isDark ? "#27272A" : "#D4D4D8"}
            strokeOpacity={0.9}
            strokeWidth="1"
          />
          <circle
            cx={0}
            cy={y}
            r={CAP_RADIUS - 5.1}
            fill="none"
            stroke={isDark ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.72)"}
            strokeWidth="0.8"
          />
          <circle cx={0} cy={y} r={BOLT_RADIUS} fill={`url(#${gradients.bolt})`} />
        </g>
      ))}
    </g>
  );

  const renderArms = (x: number, type: ArmType, key: string) => (
    <g key={key} transform={`translate(${x}, 0)`}>
      {layout.shelfPositions.map((y, i) => (
        <g key={i}>
          <g filter={`url(#${gradients.jointDepth})`}>
            <circle cx={0} cy={y} r={ROD_WIDTH / 2 + 3} fill="#000" opacity={isDark ? 0.26 : 0.14} />
          </g>
          <circle
            cx={0}
            cy={y}
            r={ROD_WIDTH / 2 + 2.15}
            fill={`url(#${gradients.cap})`}
            stroke={isDark ? "#50535B" : "#B3B8C0"}
            strokeWidth="0.55"
          />
          <circle
            cx={0}
            cy={y}
            r={ROD_WIDTH / 2 + 1.1}
            fill="none"
            stroke={isDark ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.75)"}
            strokeWidth="0.65"
          />

          {(type === "right" || type === "both") && (
            <g>
              <rect
                x={0}
                y={y - ROD_WIDTH / 2}
                width={ARM_LENGTH + 6}
                height={ROD_WIDTH}
                rx={ROD_WIDTH / 2}
                fill={`url(#${gradients.rodH})`}
              />
              <rect
                x={1.3}
                y={y - ROD_WIDTH / 2 + 0.7}
                width={ARM_LENGTH + 3.2}
                height={0.7}
                fill="#FFFFFF"
                opacity={isDark ? 0.28 : 0.5}
                rx={0.35}
              />
              <rect
                x={ARM_LENGTH + 0.8}
                y={y - ROD_WIDTH / 2 - 1.25}
                width={5.2}
                height={ROD_WIDTH + 2.5}
                rx={1.2}
                fill={isDark ? "#5C616C" : "#C8CDD6"}
                opacity={0.92}
              />
              <circle cx={SHELF_GAP - 4} cy={y} r={2.4} fill={isDark ? "#52525B" : "#A1A1AA"} />
              <circle cx={SHELF_GAP - 4} cy={y} r={1.1} fill={isDark ? "#868B96" : "#FFFFFF"} />
            </g>
          )}

          {(type === "left" || type === "both") && (
            <g>
              <rect
                x={-(ARM_LENGTH + 6)}
                y={y - ROD_WIDTH / 2}
                width={ARM_LENGTH + 6}
                height={ROD_WIDTH}
                rx={ROD_WIDTH / 2}
                fill={`url(#${gradients.rodH})`}
              />
              <rect
                x={-(ARM_LENGTH + 4.5)}
                y={y - ROD_WIDTH / 2 + 0.7}
                width={ARM_LENGTH + 3.2}
                height={0.7}
                fill="#FFFFFF"
                opacity={isDark ? 0.28 : 0.5}
                rx={0.35}
              />
              <rect
                x={-(ARM_LENGTH + 6)}
                y={y - ROD_WIDTH / 2 - 1.25}
                width={5.2}
                height={ROD_WIDTH + 2.5}
                rx={1.2}
                fill={isDark ? "#5C616C" : "#C8CDD6"}
                opacity={0.92}
              />
              <circle cx={-(SHELF_GAP - 4)} cy={y} r={2.4} fill={isDark ? "#52525B" : "#A1A1AA"} />
              <circle cx={-(SHELF_GAP - 4)} cy={y} r={1.1} fill={isDark ? "#868B96" : "#FFFFFF"} />
            </g>
          )}
        </g>
      ))}
    </g>
  );

  return (
    <div
      className="chrome-shelf-frame"
      style={{ width: '100%', aspectRatio: `${layout.totalWidth} / ${height}` }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 28,
          right: 28,
          top: Math.max(10, layout.topCapY - 22),
          height: `${Math.max(150, layout.bottomCapY - layout.topCapY + 38) / height * 100}%`,
          borderRadius: 48,
          background: isDark
            ? "radial-gradient(ellipse at center, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 42%, rgba(255,255,255,0) 76%)"
            : "radial-gradient(ellipse at center, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.34) 44%, rgba(255,255,255,0) 78%)",
          filter: "blur(12px)",
          opacity: isDark ? 0.5 : 0.9,
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          bottom: 12,
          height: 24,
          borderRadius: 999,
          background: "radial-gradient(ellipse at center, rgba(38, 31, 24, 0.18) 0%, rgba(38, 31, 24, 0.08) 48%, rgba(38, 31, 24, 0) 78%)",
          filter: "blur(7px)",
          pointerEvents: "none",
        }}
      />
      <svg
        className="chrome-shelf-hardware"
        viewBox={`0 0 ${layout.totalWidth} ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        shapeRendering="geometricPrecision"
      >
        <defs>
          <linearGradient id={gradients.rodH} x1="0%" y1="0%" x2="0%" y2="100%">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#737883" />
                <stop offset="18%" stopColor="#a1a7b4" />
                <stop offset="46%" stopColor="#4a4f58" />
                <stop offset="68%" stopColor="#646a74" />
                <stop offset="100%" stopColor="#2d3138" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#e6e9ee" />
                <stop offset="18%" stopColor="#ffffff" />
                <stop offset="44%" stopColor="#b7bdc8" />
                <stop offset="58%" stopColor="#7f8794" />
                <stop offset="82%" stopColor="#d5dae1" />
                <stop offset="100%" stopColor="#eef1f5" />
              </>
            )}
          </linearGradient>

          <linearGradient id={gradients.rodV} x1="0%" y1="0%" x2="100%" y2="0%">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#2a2d34" />
                <stop offset="18%" stopColor="#606672" />
                <stop offset="48%" stopColor="#b1b7c2" />
                <stop offset="76%" stopColor="#505660" />
                <stop offset="100%" stopColor="#1f232a" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#cbd1d9" />
                <stop offset="16%" stopColor="#eef2f7" />
                <stop offset="38%" stopColor="#ffffff" />
                <stop offset="64%" stopColor="#9ca4b0" />
                <stop offset="84%" stopColor="#e3e7ed" />
                <stop offset="100%" stopColor="#b9c0ca" />
              </>
            )}
          </linearGradient>

          <radialGradient id={gradients.cap} cx="35%" cy="30%" r="70%">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#d1d5db" />
                <stop offset="25%" stopColor="#7b7f88" />
                <stop offset="60%" stopColor="#34363c" />
                <stop offset="100%" stopColor="#1f2024" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="18%" stopColor="#f3f4f6" />
                <stop offset="45%" stopColor="#b6bbc4" />
                <stop offset="75%" stopColor="#7d838e" />
                <stop offset="100%" stopColor="#d9dde3" />
              </>
            )}
          </radialGradient>

          <linearGradient id={gradients.capRim} x1="0%" y1="0%" x2="100%" y2="100%">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
                <stop offset="35%" stopColor="rgba(255,255,255,0.1)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.55)" />
              </>
            )}
          </linearGradient>

          <radialGradient id={gradients.bolt} cx="35%" cy="35%" r="70%">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#b4b8c0" />
                <stop offset="30%" stopColor="#4b4d55" />
                <stop offset="100%" stopColor="#1f2024" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="25%" stopColor="#eceef1" />
                <stop offset="60%" stopColor="#8e949e" />
                <stop offset="100%" stopColor="#d9dde3" />
              </>
            )}
          </radialGradient>

          <filter id={gradients.shadow} x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="1.2" stdDeviation="1.2" floodOpacity={isDark ? "0.32" : "0.12"} />
          </filter>

          <filter id={gradients.jointDepth} x="-80%" y="-80%" width="260%" height="260%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.1" floodColor="#000000" floodOpacity={isDark ? "0.3" : "0.12"} />
          </filter>
        </defs>

        {Array.from({ length: bays }).map((_, bayIndex) => {
          const xStart = PADDING_X + bayIndex * layout.bayWidth;
          const xEnd = xStart + layout.bayWidth;
          const leftRodX = xStart;
          const rightRodX = xEnd;

          return (
            <React.Fragment key={bayIndex}>
              {bayIndex === 0 && renderBracket(leftRodX, `left-${bayIndex}`)}
              {renderBracket(rightRodX, `right-${bayIndex}`)}

              {renderArms(leftRodX, bayIndex === 0 ? "right" : "both", `arms-left-${bayIndex}`)}
              {renderArms(rightRodX, "left", `arms-right-${bayIndex}`)}
            </React.Fragment>
          );
        })}
      </svg>

      <div className="chrome-shelf-levels">
        {Array.from({ length: bays }).map((_, bayIndex) => {
          const xStart = PADDING_X + bayIndex * layout.bayWidth;

          return (
            <React.Fragment key={bayIndex}>
              {layout.shelfPositions.map((y, shelfIndex) => (
                <div
                  key={`${bayIndex}-${shelfIndex}`}
                  className="chrome-shelf-level"
                  style={{
                    left: `${(xStart + SHELF_GAP) / layout.totalWidth * 100}%`,
                    top: `${(y - SHELF_TOTAL_HEIGHT / 2) / height * 100}%`,
                    width: `${layout.shelfWidth / layout.totalWidth * 100}%`,
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "7%",
                      right: "7%",
                      top: 9,
                      height: 12,
                      borderRadius: 999,
                      background: "radial-gradient(ellipse at center, rgba(36, 30, 24, 0.16) 0%, rgba(36, 30, 24, 0.07) 44%, rgba(36, 30, 24, 0) 76%)",
                      filter: "blur(3px)",
                      pointerEvents: "none",
                    }}
                  />
                  <ChromeShelf
                    width={layout.shelfWidth}
                    topHeight={SHELF_TOP_HEIGHT}
                    frontHeight={SHELF_FRONT_HEIGHT}
                    variant={isDark ? "dark" : "light"}
                  />
                </div>
              ))}
            </React.Fragment>
          );
        })}
      </div>

      {renderShelfContent ? (
        <div className="chrome-shelf-content">
          {Array.from({ length: bays }).map((_, bayIndex) => {
            const xStart = PADDING_X + bayIndex * layout.bayWidth;

            return (
              <React.Fragment key={`content-${bayIndex}`}>
                {layout.shelfContentZones.map((zone, shelfIndex) => (
                  <div
                    key={`content-${bayIndex}-${shelfIndex}`}
                    style={{
                      position: "absolute",
                      left: `${(xStart + SHELF_GAP) / layout.totalWidth * 100}%`,
                      top: `${zone.top / height * 100}%`,
                      width: `${layout.shelfWidth / layout.totalWidth * 100}%`,
                      height: `${zone.height / height * 100}%`,
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "flex-start",
                      padding: "0 12px",
                      boxSizing: "border-box",
                    }}
                  >
                    {renderShelfContent({
                      bayIndex,
                      shelfIndex,
                      shelfHeight: zone.height,
                      shelfWidth: layout.shelfWidth,
                      shelfTop: zone.top,
                      shelfY: layout.shelfPositions[shelfIndex],
                      shelfLeftX: xStart + SHELF_GAP,
                      shelfRightX: xStart + SHELF_GAP + layout.shelfWidth,
                      shelfDepthPx: 12,
                    })}
                  </div>
                ))}
              </React.Fragment>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

export default memo(ModularShelfSystem);
