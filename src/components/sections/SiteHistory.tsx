import { motion } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

interface Era {
  id: string;
  year: string;
  codename: string;
  tagline: string;
  description: string;
  screenshot?: string;
  screenshotAlt?: string;
  status: "decommissioned" | "transmuted" | "ascended" | "current";
}

const ERAS: Era[] = [
  {
    id: "v0",
    year: "2024",
    codename: "The Before Times",
    tagline: "it existed. allegedly.",
    description:
      "A website so forgettable it forgot itself. Scholars agree there was a hero section. There may have been projects. No screenshot survives — and honestly, that's probably for the best.",
    status: "decommissioned",
  },
  {
    id: "v1",
    year: "May 2026",
    codename: "Orbital UI Era",
    tagline: "we tried to make it spin. it spun.",
    description:
      "The experimental phase. Orbital navigation. Spatial layering. Big ideas, zero restraint. The screenshot below is the actual crime scene — caught mid-build on localhost, never deployed, never ready. It was, however, vibing.",
    screenshot: "/project-screenshots/site-history-capture.webp",
    screenshotAlt:
      "A localhost screenshot of the orbital UI concept, mid-construction, May 2026.",
    status: "transmuted",
  },
  {
    id: "v2",
    year: "May 2026 — present",
    codename: "Current Regime",
    tagline: "paper, ink, and one too many shrimp",
    description:
      "Restraint, finally. Paper-and-ink editorial system. Mono labels, dashed rules, ink annotations on scroll. Then the shrimp arrived. The shrimp stayed. The shrimp now hold equity.",
    status: "current",
  },
];

const STATUS_META: Record<Era["status"], { label: string; color: string }> = {
  decommissioned: { label: "DECOMMISSIONED", color: "var(--ink-3)" },
  transmuted: { label: "TRANSMUTED → ARCHIVED", color: "var(--ac-blue)" },
  ascended: { label: "ASCENDED", color: "var(--ac-sage)" },
  current: { label: "◉ ONLINE NOW", color: "var(--ac-sage)" },
};

function EraCard({ era }: { era: Era }): JSX.Element {
  const meta = STATUS_META[era.status];

  return (
    <motion.article
      variants={fadeUp}
      style={{
        borderTop: "1px dashed var(--rule-strong)",
        paddingTop: "2.5rem",
        paddingBottom: "2.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--ink-4)",
          }}
        >
          {era.year}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: meta.color,
          }}
        >
          [ {meta.label} ]
        </span>
      </div>

      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
          fontWeight: 700,
          color: "var(--ink)",
          margin: 0,
          lineHeight: 1.2,
        }}
      >
        {era.codename}
      </h2>

      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.8rem",
          color: "var(--ink-3)",
          fontStyle: "italic",
          margin: 0,
          letterSpacing: "0.03em",
        }}
      >
        — {era.tagline}
      </p>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "1rem",
          color: "var(--ink-2)",
          lineHeight: 1.75,
          margin: 0,
          maxWidth: "58ch",
        }}
      >
        {era.description}
      </p>

      {era.screenshot && (
        <figure style={{ margin: 0, marginTop: "0.5rem" }}>
          <div
            style={{
              position: "relative",
              border: "1px solid var(--rule-strong)",
              overflow: "hidden",
              background: "var(--paper-2)",
            }}
          >
            <img
              src={era.screenshot}
              alt={era.screenshotAlt ?? era.codename}
              loading="lazy"
              decoding="async"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                filter: "grayscale(20%) contrast(1.03) sepia(8%)",
                opacity: 0.9,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background:
                  "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.015) 3px, rgba(0,0,0,0.015) 4px)",
                pointerEvents: "none",
              }}
            />
          </div>
          <figcaption
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "var(--ink-4)",
              marginTop: "0.6rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            [ EXHIBIT A: localhost:5173 — captured 2026-05-17 — gone but not deployed ]
          </figcaption>
        </figure>
      )}
    </motion.article>
  );
}

export function SiteHistory(): JSX.Element {
  return (
    <div
      style={{
        background: "var(--paper)",
        color: "var(--ink)",
        minHeight: "100vh",
        padding: "8rem 1.5rem 6rem",
      }}
    >
      <motion.div
        style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* ── Header ─────────────────────────────────────────── */}
        <motion.header variants={fadeUp} style={{ marginBottom: "4rem" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              background: "var(--paper-2)",
              border: "1px solid var(--rule-strong)",
              borderRadius: "2px",
              padding: "0.3rem 0.75rem",
              marginBottom: "1.5rem",
            }}
          >
            <img
              src="/assets/images/shrimp-baddie-cropped.webp"
              alt="shrimp mascot"
              style={{ width: 24, height: 24, objectFit: "contain", imageRendering: "pixelated" }}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--ink-3)",
              }}
            >
              Shrimps Anonymous — Site History Division
            </span>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 6vw, 4rem)",
              fontWeight: 800,
              color: "var(--ink)",
              margin: "0 0 1rem",
              lineHeight: 1.1,
            }}
          >
            The Oral History
            <br />
            <span style={{ color: "var(--ink-3)", fontWeight: 400 }}>
              of This Website
            </span>
          </h1>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              color: "var(--ink-3)",
              lineHeight: 1.7,
              maxWidth: "50ch",
              margin: 0,
            }}
          >
            A rigorous archaeological record of every version that came before.
            Some were brave. Some were confusing. Every single one of them
            thought it was the final one.
          </p>
        </motion.header>

        {/* ── Timeline ───────────────────────────────────────── */}
        <motion.div variants={stagger}>
          {ERAS.map((era) => (
            <EraCard key={era.id} era={era} />
          ))}
        </motion.div>

        {/* ── Footer ─────────────────────────────────────────── */}
        <motion.footer
          variants={fadeUp}
          style={{
            borderTop: "1px dashed var(--rule-strong)",
            paddingTop: "2.5rem",
            marginTop: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--ink-4)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            *** END OF ARCHIVE RECORD — A FOURTH ERA IS INEVITABLE ***
          </p>
          <Link
            to="/"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.8rem",
              color: "var(--ink)",
              textDecoration: "underline",
              textUnderlineOffset: "4px",
              textDecorationThickness: "1px",
              display: "inline-block",
            }}
          >
            ← back to the current regime
          </Link>
        </motion.footer>
      </motion.div>
    </div>
  );
}
