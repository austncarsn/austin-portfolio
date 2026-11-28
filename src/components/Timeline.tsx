import React, { useRef } from "react";

export interface Milestone {
  date: string;
  title?: string;
  description: string;
}

const itemStyle: React.CSSProperties = {
  borderRadius: "4px",
  padding: "0.6rem 0.75rem",
  border: "1px solid transparent",
  transition: "background 180ms ease, border-color 180ms ease",
  cursor: "default",
  position: "relative",
  paddingLeft: "1.25rem",
};

const metaStyle: React.CSSProperties = {
  color: "var(--ink-3)",
  fontFamily: "var(--font-mono)",
  fontSize: "0.72rem",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  lineHeight: 1.35,
  marginBottom: "0.3rem",
};

const bodyStyle: React.CSSProperties = {
  color: "var(--ink)",
  fontSize: "0.9rem",
  lineHeight: 1.6,
  whiteSpace: "pre-wrap",
};

const connectorStyle: React.CSSProperties = {
  position: "absolute",
  left: 0,
  top: 0,
  bottom: 0,
  width: "2px",
  background: "var(--rule-strong)",
  borderRadius: "99px",
};

export default function Timeline({ milestones }: { milestones?: Milestone[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  if (!milestones || milestones.length === 0) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const container = containerRef.current;
    if (!container) return;
    const items = Array.from(container.querySelectorAll<HTMLDivElement>("[role='listitem']"));
    const currentIndex = items.findIndex((it) => it === document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = items[Math.min(currentIndex + 1, items.length - 1)];
      next?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = items[Math.max(currentIndex - 1, 0)];
      prev?.focus();
    }
  };

  return (
    <div
      ref={containerRef}
      onKeyDown={onKeyDown}
      role="list"
      aria-label="Project milestones"
      style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
    >
      {milestones.map((m, i) => (
        <div
          key={m.date + i}
          role="listitem"
          tabIndex={0}
          style={itemStyle}
          onFocus={(el) => {
            (el.currentTarget as HTMLDivElement).style.background = "var(--paper-2)";
            (el.currentTarget as HTMLDivElement).style.borderColor = "var(--rule-strong)";
            (el.currentTarget as HTMLDivElement).style.outline = "2px solid var(--ink)";
            (el.currentTarget as HTMLDivElement).style.outlineOffset = "2px";
          }}
          onBlur={(el) => {
            (el.currentTarget as HTMLDivElement).style.background = "transparent";
            (el.currentTarget as HTMLDivElement).style.borderColor = "transparent";
            (el.currentTarget as HTMLDivElement).style.outline = "none";
          }}
          onMouseEnter={(el) => {
            (el.currentTarget as HTMLDivElement).style.background = "var(--paper-2)";
            (el.currentTarget as HTMLDivElement).style.borderColor = "var(--rule)";
          }}
          onMouseLeave={(el) => {
            (el.currentTarget as HTMLDivElement).style.background = "transparent";
            (el.currentTarget as HTMLDivElement).style.borderColor = "transparent";
          }}
        >
          <span style={connectorStyle} aria-hidden="true" />
          <div style={metaStyle}>
            {m.date}
            {m.title ? ` — ${m.title}` : ""}
          </div>
          <div style={bodyStyle}>{m.description}</div>
        </div>
      ))}
    </div>
  );
}
