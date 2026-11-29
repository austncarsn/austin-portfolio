import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import type { MouseEvent } from "react";
import { CONTACT_EMAIL } from "../lib/contact";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: EASE, delay },
  },
});

const reveal = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.36, ease: EASE, delay },
  },
});

function HeroContent({
  onScrollToWork,
}: {
  onScrollToWork: (e: MouseEvent<HTMLAnchorElement>) => void;
}): JSX.Element {
  const motionProps = { initial: "visible", animate: "visible" };

  return (
    <div className="hc-content">
      <motion.p className="hc-eyebrow" variants={fadeUp(0.16)} {...motionProps}>
        <span>Design Engineer &amp; Creative Technologist</span>
      </motion.p>

      <motion.h1 className="hc-name" variants={fadeUp(0.22)} {...motionProps}>
        <span className="hc-name-line" data-text="Austin">
          Austin
        </span>
        <span className="hc-name-line" data-text="Carson">
          Carson
        </span>
      </motion.h1>

      <motion.figure className="hero-portrait" variants={reveal(0.3)} {...motionProps}>
        <img
          src="/assets/images/austin-carson-selfie-900.webp"
          alt="austin carson kneeling in a field of white daffodils beneath a blue sky"
          width="900"
          height="1599"
          loading="eager"
          decoding="async"
          // React 18 forwards unknown lowercase attributes; fetchPriority (camelCase) lands in React 19.
          {...{ fetchpriority: "high" }}
        />
      </motion.figure>

      <motion.p className="hc-positioning" variants={fadeUp(0.38)} {...motionProps}>
        Independent practice in interfaces, tools, and digital objects.
      </motion.p>

      <motion.p className="hc-tagline" variants={fadeUp(0.56)} {...motionProps}>
        I turn ambiguous product ideas into structured interfaces, reusable systems, and working
        software with a sharp point of view.
      </motion.p>

      <motion.div
        className="hc-actions hc-actions--lead"
        variants={fadeUp(0.68)}
        {...motionProps}
      >
        <a
          href="/#work"
          className="hc-btn hc-btn--primary hc-btn--cta"
          onClick={onScrollToWork}
          aria-label="View selected work"
        >
          <span>[ View selected work ]</span>
          <ArrowDown size={13} strokeWidth={1.5} aria-hidden="true" />
        </a>

        <Link to="/#about" className="hc-btn hc-btn--ghost hc-btn--cta" aria-label="About Austin">
          <span>[ About Austin ]</span>
          <span aria-hidden="true">↓</span>
        </Link>
      </motion.div>

      <motion.div className="hc-snapshot" variants={reveal(0.78)} {...motionProps}>
        <div>
          <span>Focus</span>
          <p>AI interfaces, button systems, frontend prototypes</p>
        </div>
        <div>
          <span>Tools</span>
          <p>React, TypeScript, motion, Figma, AI workflows</p>
        </div>
        <div>
          <span>Looking for</span>
          <p>
            Design Engineer, Product Designer, AI UX roles —{" "}
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Resume request — austincarson.dev")}`}>
              resume on request
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero(): JSX.Element {
  const scrollToWork = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    const el = document.getElementById("work");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    window.location.href = "/#work";
  };

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-fallback" aria-hidden="true" />
        <div className="hero-bg-veil" />
      </div>

      <div className="hero-layout">
        <HeroContent onScrollToWork={scrollToWork} />
      </div>

      <div className="hero-floor" aria-hidden="true" />
    </section>
  );
}
