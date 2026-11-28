import { motion } from "framer-motion";
import { SH_DARK, SH_LIGHT } from "../lib/neu";

interface Props {
  neon: string;
}

export function PhoneHinge({ neon }: Props) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        zIndex: 10,
        width: 380,
        height: 24,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Bar */}
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(180deg, #08081a, #121228, #08081a)",
          boxShadow: `0 4px 16px #00000088, 0 -4px 16px #00000066, inset 0 1px 0 ${neon}22, inset 0 -1px 0 ${neon}11`,
        }}
      />

      {/* Center pivot */}
      <div
        style={{
          position: "absolute",
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: `radial-gradient(circle at 35% 35%, ${SH_LIGHT}, ${SH_DARK})`,
          boxShadow: `0 0 8px ${neon}44, 3px 3px 6px ${SH_DARK}, -2px -2px 4px ${SH_LIGHT}`,
          border: `1px solid ${neon}22`,
        }}
      />

      {/* Side hinge tabs */}
      {(["left", "right"] as const).map((side, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            [side]: 16,
            width: 36,
            height: 10,
            borderRadius: 5,
            background: `linear-gradient(180deg, ${SH_LIGHT}, ${SH_DARK}, ${SH_LIGHT})`,
            boxShadow: `inset 2px 2px 4px ${SH_DARK}`,
          }}
        />
      ))}

      {/* Glow line */}
      <motion.div
        style={{
          position: "absolute",
          width: "70%",
          height: 1,
          background: `linear-gradient(90deg, transparent, ${neon}66, transparent)`,
          boxShadow: `0 0 6px ${neon}44`,
        }}
        animate={{ opacity: [0.3, 0.9, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </div>
  );
}
