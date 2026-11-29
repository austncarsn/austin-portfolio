import React from "react";

interface ChromeShelfProps {
  width?: number;
  topHeight?: number;
  frontHeight?: number;
  variant?: "light" | "dark";
}

const ChromeShelf: React.FC<ChromeShelfProps> = ({
  width = 280,
  topHeight = 4,
  frontHeight = 8,
  variant = "light",
}) => {
  const totalHeight = topHeight + frontHeight + 4;
  const id = React.useId();
  const radius = Math.max(0.65, Math.min(1.8, topHeight / 1.8));

  return (
    <svg
      width={width}
      height={totalHeight}
      viewBox={`0 0 ${width} ${totalHeight}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`shelfTop-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          {variant === "dark" ? (
            <>
              <stop offset="0%" stopColor="#535963" />
              <stop offset="28%" stopColor="#bfc5ce" />
              <stop offset="52%" stopColor="#6d737d" />
              <stop offset="78%" stopColor="#c8cdd4" />
              <stop offset="100%" stopColor="#4b515b" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#aeb6c0" />
              <stop offset="24%" stopColor="#f9fbfd" />
              <stop offset="48%" stopColor="#c3cbd3" />
              <stop offset="72%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#9ca6b1" />
            </>
          )}
        </linearGradient>

        <linearGradient id={`shelfFront-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          {variant === "dark" ? (
            <>
              <stop offset="0%" stopColor="#d0d5dd" />
              <stop offset="22%" stopColor="#747b86" />
              <stop offset="48%" stopColor="#30353c" />
              <stop offset="64%" stopColor="#777e88" />
              <stop offset="100%" stopColor="#3c424a" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#fefefe" />
              <stop offset="18%" stopColor="#c4cbd4" />
              <stop offset="42%" stopColor="#69727e" />
              <stop offset="58%" stopColor="#aeb6c0" />
              <stop offset="78%" stopColor="#e8ecf0" />
              <stop offset="100%" stopColor="#a2abb6" />
            </>
          )}
        </linearGradient>

        <pattern id={`brushedMetal-${id}`} patternUnits="userSpaceOnUse" width="120" height="2">
          <line
            x1="0"
            y1="0.5"
            x2="120"
            y2="0.5"
            stroke={variant === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)"}
            strokeWidth="0.5"
          />
          <line
            x1="0"
            y1="1.5"
            x2="120"
            y2="1.5"
            stroke={variant === "dark" ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.4)"}
            strokeWidth="0.5"
          />
        </pattern>

        <linearGradient id={`envReflect-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={variant === "dark" ? "#ffffff" : "#000000"} stopOpacity="0.03" />
          <stop offset="20%" stopColor={variant === "dark" ? "#ffffff" : "#000000"} stopOpacity="0" />
          <stop offset="50%" stopColor={variant === "dark" ? "#ffffff" : "#ffffff"} stopOpacity="0.06" />
          <stop offset="80%" stopColor={variant === "dark" ? "#ffffff" : "#000000"} stopOpacity="0" />
          <stop offset="100%" stopColor={variant === "dark" ? "#ffffff" : "#000000"} stopOpacity="0.03" />
        </linearGradient>

        <filter id={`shelfShadow-${id}`} x="-5%" y="-60%" width="110%" height="220%">
          <feDropShadow
            dx="0"
            dy={radius * 0.9}
            stdDeviation={radius * 0.8}
            floodColor="#000"
            floodOpacity={variant === "dark" ? "0.32" : "0.1"}
          />
        </filter>
      </defs>

      <g filter={`url(#shelfShadow-${id})`}>
        <rect x={0} y={0} width={width} height={topHeight} fill={`url(#shelfTop-${id})`} rx={radius} />
        <rect
          x={0}
          y={0}
          width={width}
          height={topHeight}
          fill={`url(#brushedMetal-${id})`}
          opacity={0.4}
          rx={radius}
        />
        <rect
          x={width * 0.05}
          y={topHeight * 0.18}
          width={width * 0.9}
          height={Math.max(0.8, topHeight * 0.44)}
          rx={radius}
          fill="white"
          opacity={variant === "dark" ? 0.09 : 0.22}
        />

        <path
          d={`
            M 0 ${topHeight - radius}
            L ${width} ${topHeight - radius}
            L ${width} ${topHeight + frontHeight - radius}
            Q ${width} ${topHeight + frontHeight} ${width - radius} ${topHeight + frontHeight}
            L ${radius} ${topHeight + frontHeight}
            Q 0 ${topHeight + frontHeight} 0 ${topHeight + frontHeight - radius}
            Z
          `}
          fill={`url(#shelfFront-${id})`}
        />

        <path
          d={`
            M 0 ${topHeight - radius}
            L ${width} ${topHeight - radius}
            L ${width} ${topHeight + frontHeight - radius}
            Q ${width} ${topHeight + frontHeight} ${width - radius} ${topHeight + frontHeight}
            L ${radius} ${topHeight + frontHeight}
            Q 0 ${topHeight + frontHeight} 0 ${topHeight + frontHeight - radius}
            Z
          `}
          fill={`url(#envReflect-${id})`}
        />

        <path
          d={`
            M ${radius} ${topHeight + 0.6}
            L ${width - radius} ${topHeight + 0.6}
          `}
          stroke="white"
          strokeWidth="0.7"
          strokeOpacity={variant === "dark" ? 0.09 : 0.24}
        />

        <path
          d={`
            M ${radius + 2} ${topHeight + frontHeight - 1.4}
            L ${width - radius - 2} ${topHeight + frontHeight - 1.4}
          `}
          stroke="#000"
          strokeWidth="0.9"
          strokeOpacity={variant === "dark" ? 0.18 : 0.08}
        />

        <line x1={0} y1={topHeight} x2={width} y2={topHeight} stroke="white" strokeOpacity={variant === "dark" ? 0.22 : 0.62} strokeWidth="0.45" />
        <path d={`M ${radius} 0.35 L ${width - radius} 0.35`} stroke="white" strokeWidth="0.65" strokeOpacity={0.34} />
        <path
          d={`M ${radius} ${topHeight + frontHeight - 0.2} L ${width - radius} ${topHeight + frontHeight - 0.2}`}
          stroke="white"
          strokeWidth="0.3"
          strokeOpacity={0.12}
        />
        <path
          d={`M ${radius + 4} ${topHeight + frontHeight * 0.56} L ${width - radius - 4} ${topHeight + frontHeight * 0.56}`}
          stroke={variant === "dark" ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.18)"}
          strokeWidth="0.65"
        />
      </g>
    </svg>
  );
};

export default ChromeShelf;
