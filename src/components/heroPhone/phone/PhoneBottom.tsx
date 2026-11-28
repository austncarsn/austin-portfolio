import { AnimatePresence, motion } from "framer-motion";
import { neu, neuInset } from "../lib/neu";
import type { Stage } from "../data/stages";
import type { Particle } from "../hooks/useButtonGame";
import { CornerBracket } from "./CornerBracket";
import { ScanlineOverlay } from "./ScanlineOverlay";

export interface PhoneBottomProps {
  neon: string;
  stage: Stage;
  pressCount: number;
  reactionKey: number;
  showReaction: boolean;
  particles: Particle[];
  shake: boolean;
  isPressed: boolean;
  isChosenOne: boolean;
  onPress: () => void;
  onReset: () => void;
}

export function PhoneBottom({
  neon,
  stage,
  pressCount,
  reactionKey,
  showReaction,
  particles,
  isPressed,
  isChosenOne,
  onPress,
  onReset,
}: PhoneBottomProps) {
  const buttonLabel =
    pressCount === 0 ? "DO NOT\nPRESS" :
    pressCount >= 10 ? "CHOSEN\nONE"   : "PRESS\nAGAIN";

  // Use CSS transition for the box-shadow so it doesn't pop on isPressed change
  const buttonStyle = {
    position: "relative" as const,
    width: 136,
    height: 136,
    borderRadius: "50%",
    ...(isPressed ? neuInset(neon) : neu(neon, 0.4)),
    border: `1.5px solid ${neon}44`,
    fontFamily: "'Orbitron', sans-serif",
    fontWeight: 900,
    fontSize: "0.58rem",
    letterSpacing: "0.1em",
    color: neon,
    textAlign: "center" as const,
    lineHeight: 1.4,
    cursor: "pointer",
    userSelect: "none" as const,
    outline: "none",
    transition: "box-shadow 0.15s ease, border-color 0.2s ease, color 0.2s ease",
    whiteSpace: "pre-line" as const,
  };

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        width: 380,
        height: 340,
        borderRadius: "8px 8px 40px 40px",
        ...neu(neon, 0.15),
        border: `1px solid ${neon}18`,
        transition: "border-color 0.8s ease",
      }}
    >
      {/* Inner screen */}
      <div
        style={{
          position: "absolute",
          inset: 8,
          borderRadius: 24,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          ...neuInset(neon),
          border: `1px solid ${neon}12`,
        }}
      >
        <ScanlineOverlay neon={neon} />

        {/* Floating particles — use layoutId-free simple exit */}
        <AnimatePresence>
          {particles.map((p) => (
            <motion.div
              key={p.id}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: `${p.x}%`,
                top: `${p.y}%`,
                fontSize: "1.4rem",
                pointerEvents: "none",
                zIndex: 30,
              }}
              initial={{ opacity: 1, scale: 0.6, y: 0 }}
              animate={{ opacity: 0, scale: 1.8, y: -60 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              {p.emoji}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Section label */}
        <div
          aria-hidden="true"
          style={{
            position: "relative",
            zIndex: 20,
            textAlign: "center",
            paddingTop: 18,
            paddingBottom: 4,
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "0.45rem",
            letterSpacing: "0.2em",
            color: `${neon}55`,
          }}
        >
          ∴ INTERACTION SURFACE ∴
        </div>

        {/* Main interactive area */}
        <div
          style={{
            position: "relative",
            zIndex: 20,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
            padding: "0 28px",
          }}
        >
          {/* Press counter — only scale-bounces on count change, not on shake */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "0.55rem",
                letterSpacing: "0.15em",
                color: `${neon}66`,
              }}
            >
              PRESSES
            </div>
            <motion.div
              key={pressCount}
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 900,
                fontSize: "1.6rem",
                color: neon,
                textShadow: `0 0 12px ${neon}, 0 0 24px ${neon}66`,
              }}
              initial={{ scale: 1.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
            >
              {pressCount.toString().padStart(2, "0")}
            </motion.div>
          </div>

          {/* The big button — no Framer Motion style override, use CSS transition */}
          <div style={{ position: "relative" }}>
            <button
              type="button"
              onClick={onPress}
              aria-label={`Press count: ${pressCount}. ${stage.title}`}
              style={buttonStyle}
            >
              {buttonLabel}
            </button>

            {/* Pulse rings live outside the button so they don't re-mount on press */}
            <motion.span
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: -1,
                borderRadius: "50%",
                border: `1px solid ${neon}`,
                boxShadow: `0 0 10px ${neon}44`,
                pointerEvents: "none",
              }}
              animate={{ scale: [1, 1.3], opacity: [0.6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.span
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: -1,
                borderRadius: "50%",
                border: `1px solid ${neon}88`,
                pointerEvents: "none",
              }}
              animate={{ scale: [1, 1.15], opacity: [0.4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            />
          </div>

          {/* Reaction / idle text — key on reactionKey so each press gets a clean enter */}
          <AnimatePresence mode="wait">
            {showReaction && stage.reaction ? (
              <motion.div
                key={`reaction-${reactionKey}`}
                style={{
                  color: "#ffffff55",
                  fontSize: "0.64rem",
                  fontStyle: "italic",
                  lineHeight: 1.5,
                  maxWidth: 260,
                  textAlign: "center",
                }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <span style={{ color: `${neon}99`, fontStyle: "normal" }}>› </span>
                {stage.reaction}
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                style={{
                  color: `${neon}33`,
                  fontSize: "0.55rem",
                  letterSpacing: "0.15em",
                  fontFamily: "'Orbitron', sans-serif",
                }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                initial={{ opacity: 0 }}
                exit={{ opacity: 0 }}
              >
                · · · AWAITING INPUT · · ·
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            position: "relative",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 36px 18px",
          }}
        >
          {pressCount > 0 ? (
            <motion.button
              type="button"
              onClick={onReset}
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "0.45rem",
                letterSpacing: "0.12em",
                color: `${neon}55`,
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
              whileHover={{ opacity: 0.78 }}
              aria-label="Reset press count"
            >
              ↺ RESET
            </motion.button>
          ) : (
            <div />
          )}

          {isChosenOne && (
            <motion.div
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "0.42rem",
                letterSpacing: "0.12em",
                color: `${neon}77`,
                textShadow: `0 0 6px ${neon}`,
              }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              aria-live="polite"
            >
              ✦ CHOSEN ✦
            </motion.div>
          )}

          <div
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "0.45rem",
              letterSpacing: "0.12em",
              color: `${neon}33`,
            }}
          >
            2050
          </div>
        </div>
      </div>

      <CornerBracket position="bottom-left" neon={neon} />
      <CornerBracket position="bottom-right" neon={neon} />
    </div>
  );
}
