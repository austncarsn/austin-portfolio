import { AnimatePresence, motion } from "framer-motion";
import { neu, neuInset, SH_DARK } from "../lib/neu";
import type { Stage } from "../data/stages";
import { CornerBracket } from "./CornerBracket";
import { StatusBar } from "./StatusBar";
import { ScanlineOverlay } from "./ScanlineOverlay";

export interface PhoneTopProps {
  neon: string;
  stage: Stage;
  stageIndex: number;
  time: string;
  pressCount: number;
}

export function PhoneTop({ neon, stage, stageIndex, time, pressCount }: PhoneTopProps) {
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        width: 380,
        height: 340,
        borderRadius: "40px 40px 8px 8px",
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
          borderRadius: 28,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          ...neuInset(neon),
          border: `1px solid ${neon}12`,
        }}
      >
        <ScanlineOverlay neon={neon} />
        <StatusBar time={time} neon={neon} />

        {/* Camera dot */}
        <div
          style={{
            position: "relative",
            zIndex: 20,
            display: "flex",
            justifyContent: "center",
            marginBottom: 4,
          }}
        >
          <div
            aria-hidden="true"
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: `radial-gradient(circle at 35% 35%, ${neon}88, ${SH_DARK})`,
              boxShadow: `0 0 6px ${neon}66`,
            }}
          />
        </div>

        {/* Content area */}
        <div
          style={{
            position: "relative",
            zIndex: 20,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            padding: "0 24px 20px",
          }}
        >
          {/* Emoji — softer spring, no rotation to avoid glitch on fast presses */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`emoji-${stageIndex}`}
              style={{
                fontSize: "3.4rem",
                userSelect: "none",
                filter: `drop-shadow(0 0 14px ${neon}88)`,
              }}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              aria-hidden="true"
            >
              {stage.emoji}
            </motion.div>
          </AnimatePresence>

          {/* Title */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`title-${stageIndex}`}
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 900,
                fontSize: pressCount >= 10 ? "0.75rem" : "0.82rem",
                letterSpacing: "0.06em",
                color: "#fff",
                textShadow: `0 0 16px ${neon}bb, 0 0 32px ${neon}44`,
                lineHeight: 1.4,
                textAlign: "center",
              }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22 }}
            >
              {stage.title}
            </motion.div>
          </AnimatePresence>

          {/* Divider line */}
          <motion.div
            aria-hidden="true"
            style={{
              width: 70,
              height: 1,
              background: `linear-gradient(90deg, transparent, ${neon}, transparent)`,
              boxShadow: `0 0 6px ${neon}`,
            }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />

          {/* Subtitle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`sub-${stageIndex}`}
              style={{
                color: "#ffffff44",
                fontSize: "0.68rem",
                lineHeight: 1.5,
                textAlign: "center",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              {stage.subtitle}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <CornerBracket position="top-left" neon={neon} />
      <CornerBracket position="top-right" neon={neon} />
    </div>
  );
}
