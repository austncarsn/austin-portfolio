import { motion } from "framer-motion";

interface Props {
  neon: string;
}

export function SceneBackground({ neon }: Props) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          filter: "blur(160px)",
          background: neon,
          opacity: 0.04,
          pointerEvents: "none",
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(ellipse 80% 50% at 50% 100%, ${neon}08 0%, transparent 70%)`,
          transition: "background 0.8s ease",
        }}
      />
    </>
  );
}
