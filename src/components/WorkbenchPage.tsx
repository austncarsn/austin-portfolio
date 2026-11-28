import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Code2,
  Command,
  Filter,
  Layers,
  Play,
  Search,
  Zap,
} from "lucide-react";

type ButtonState = "default" | "hover" | "pressed";
type LibraryFamily = "All" | "Minimalist" | "Structural" | "Signal";

type WorkbenchButton = {
  id: string;
  name: string;
  family: Exclude<LibraryFamily, "All">;
  timing: string;
  label: string;
  colors: string[];
  summary: string;
  snippet: string;
  component: React.FC<{ state: ButtonState; children: React.ReactNode }>;
};

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

const UnderlineSlide: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="relative px-4 py-2 font-medium text-white/90"
      animate={{ scale: isPressed ? 0.96 : 1 }}
      transition={{ duration: 0.16 }}
    >
      <span className="relative z-10">{children}</span>
      <motion.span
        className="absolute bottom-0 left-0 h-px bg-indigo-400"
        initial={{ width: 0 }}
        animate={{ width: isHover || isPressed ? "100%" : 0 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      />
    </motion.button>
  );
};

const FillSweep: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="relative overflow-hidden rounded-md border border-white/10 px-6 py-2 font-semibold text-white"
      animate={{ scale: isPressed ? 0.95 : 1 }}
      transition={{ duration: 0.16 }}
    >
      <motion.span
        className="absolute inset-0 bg-white"
        initial={{ x: "-100%" }}
        animate={{ x: isHover ? "0%" : "-100%" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      />
      <span
        className={cx(
          "relative z-10 transition-colors duration-200",
          isHover ? "text-zinc-900" : "text-white"
        )}
      >
        {children}
      </span>
    </motion.button>
  );
};

const GhostFade: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="rounded-full border border-zinc-700 px-6 py-2 font-medium text-zinc-300"
      animate={{
        backgroundColor: isHover ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0)",
        borderColor: isHover ? "#f4f4f5" : "#3f3f46",
        color: isHover ? "#ffffff" : "#d4d4d8",
        scale: isPressed ? 0.95 : 1,
      }}
      transition={{ duration: 0.18 }}
    >
      {children}
    </motion.button>
  );
};

const ConcreteBlock: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="relative border-4 border-black bg-zinc-400 px-10 py-4 font-black uppercase tracking-tight text-black"
      animate={{
        boxShadow: isPressed ? "0 0 0 #000" : isHover ? "10px 10px 0px #000" : "4px 4px 0px #000",
        x: isPressed ? 4 : isHover ? -3 : 0,
        y: isPressed ? 4 : isHover ? -3 : 0,
      }}
      transition={{ duration: 0.14 }}
    >
      <span className="relative z-10 text-lg italic">{children}</span>
    </motion.button>
  );
};

const BlueprintGrid: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";

  return (
    <motion.button
      type="button"
      className="relative overflow-hidden border-2 border-white/40 bg-blue-700 px-8 py-3 font-mono text-sm text-white"
      animate={{ scale: state === "pressed" ? 0.96 : 1 }}
      transition={{ duration: 0.15 }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "10px 10px",
        }}
      />
      <span className="relative z-10">{children}</span>
      {isHover && (
        <span className="absolute right-0 top-0 bg-white px-2 py-1 text-[8px] font-bold uppercase tracking-[0.22em] text-blue-700">
          meas_l 124mm
        </span>
      )}
    </motion.button>
  );
};

const RawFrame: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";

  return (
    <motion.button
      type="button"
      className="relative border border-white/10 bg-transparent px-8 py-3 font-black uppercase tracking-[0.35em] text-white/80"
      animate={{ scale: state === "pressed" ? 0.97 : 1 }}
      transition={{ duration: 0.16 }}
    >
      <motion.span
        className="absolute -left-1 -top-1 h-4 w-4 border-l-4 border-t-4 border-white"
        animate={isHover ? { scale: 1.15 } : { scale: 1 }}
      />
      <motion.span
        className="absolute -bottom-1 -right-1 h-4 w-4 border-b-4 border-r-4 border-white"
        animate={isHover ? { scale: 1.15 } : { scale: 1 }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

const CyberPulse: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="relative isolate overflow-hidden border-2 border-indigo-500 px-8 py-3 font-black uppercase tracking-[0.2em] text-indigo-300"
      animate={{
        scale: isPressed ? 0.95 : 1,
        backgroundColor: isHover ? "rgba(99, 102, 241, 0.08)" : "rgba(99, 102, 241, 0)",
      }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="absolute inset-0 -z-10 bg-indigo-500/20"
        animate={isHover ? { scale: [1, 1.16, 1], opacity: [0, 0.4, 0] } : { opacity: 0 }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

const LaserEdge: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="relative isolate overflow-hidden border border-white/10 bg-black px-9 py-3 font-black uppercase tracking-widest text-white"
      animate={{ scale: isPressed ? 0.96 : 1 }}
      transition={{ duration: 0.16 }}
    >
      <div className="absolute inset-0 border border-white/10" />
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        <motion.rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="none"
          stroke="#ec4899"
          strokeWidth="2"
          strokeDasharray="10 8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: isHover ? 1 : 0,
            opacity: isHover ? 1 : 0,
            strokeDashoffset: isHover ? -36 : 0,
          }}
          transition={{ duration: 0.75, ease: "easeInOut" }}
        />
      </svg>
      <motion.div
        className="absolute inset-0 -z-10 bg-pink-500/5"
        animate={{ opacity: isHover ? 1 : 0 }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

const PlasmaCore: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 px-8 py-3 text-white"
      animate={{
        scale: isPressed ? 0.93 : 1,
        borderColor: isHover ? "rgba(6, 182, 212, 0.4)" : "rgba(39, 39, 42, 1)",
      }}
      transition={{ duration: 0.18 }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{
          background:
            "radial-gradient(circle, rgba(6, 182, 212, 0) 0%, rgba(6, 182, 212, 0) 70%)",
        }}
        animate={{
          background: isHover
            ? "radial-gradient(circle, rgba(6, 182, 212, 0.28) 0%, rgba(6, 182, 212, 0) 70%)"
            : "radial-gradient(circle, rgba(6, 182, 212, 0) 0%, rgba(6, 182, 212, 0) 70%)",
          scale: isHover ? [1, 1.35, 1] : 1,
          opacity: isHover ? 1 : 0,
        }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

const NeonGrid: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="relative overflow-hidden border border-cyan-500/60 bg-black px-10 py-4 font-black uppercase tracking-wider text-cyan-300"
      animate={{
        scale: isPressed ? 0.94 : 1,
        boxShadow: isHover
          ? "0 0 20px rgba(34, 211, 238, 0.6), inset 0 0 20px rgba(34, 211, 238, 0.1)"
          : "0 0 8px rgba(34, 211, 238, 0.2)",
      }}
      transition={{ duration: 0.18 }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(0deg, rgba(34, 211, 238, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.08) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <span className="relative z-10 text-sm">{children}</span>
    </motion.button>
  );
};

const GlitchDouble: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";

  return (
    <motion.button
      type="button"
      className="relative overflow-visible font-black uppercase tracking-[0.08em] text-white"
      animate={{ scale: state === "pressed" ? 0.92 : 1 }}
      transition={{ duration: 0.14 }}
    >
      <span className="absolute inset-0 flex items-center justify-center px-8 py-3">
        <motion.span
          className="absolute bg-white text-black px-8 py-3 font-black uppercase tracking-[0.08em]"
          animate={
            isHover
              ? { x: [0, -2, 2, -2, 0], y: [0, 1, -1, 1, 0] }
              : { x: 0, y: 0 }
          }
          transition={{ duration: 0.3, repeat: isHover ? Infinity : 0 }}
        >
          {children}
        </motion.span>
      </span>
      <motion.span
        className="relative z-10 block border-2 border-white px-8 py-3 text-white"
        animate={
          isHover
            ? { x: [0, 2, -2, 2, 0], y: [0, -1, 1, -1, 0] }
            : { x: 0, y: 0 }
        }
        transition={{ duration: 0.3, repeat: isHover ? Infinity : 0 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};

const ChromaticShift: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="relative overflow-hidden px-10 py-4 font-black uppercase tracking-wider text-white"
      animate={{ scale: isPressed ? 0.93 : 1 }}
      transition={{ duration: 0.16 }}
    >
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-400 to-cyan-500"
        animate={{ x: isHover ? 0 : -2 }}
        transition={{ duration: 0.3 }}
      />
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-pink-500 to-red-500"
        animate={{ x: isHover ? -2 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <span className="relative z-10 mix-blend-lighten text-sm">{children}</span>
    </motion.button>
  );
};

const StrobePulse: WorkbenchButton["component"] = ({ children, state }) => {
  const isHover = state === "hover";
  const isPressed = state === "pressed";

  return (
    <motion.button
      type="button"
      className="relative border-2 border-white bg-white px-10 py-4 font-black uppercase tracking-widest text-black"
      animate={{
        scale: isPressed ? 0.92 : 1,
        backgroundColor: isHover ? ["#ffffff", "#000000", "#ffffff"] : "#ffffff",
        color: isHover ? ["#000000", "#ffffff", "#000000"] : "#000000",
        borderColor: isHover ? "#000000" : "#ffffff",
      }}
      transition={{
        duration: isHover ? 0.4 : 0.3,
        repeat: isHover ? Infinity : 0,
      }}
    >
      <span className="relative z-10 text-sm">{children}</span>
    </motion.button>
  );
};

const LIBRARY: WorkbenchButton[] = [
  {
    id: "underline-slide",
    name: "Underline Slide",
    family: "Minimalist",
    timing: "0.3s horizontal growth",
    label: "Underline",
    colors: ["#6366F1"],
    summary: "Quiet underline sweep for secondary navigation and subtle confirmations.",
    snippet: `<motion.button
  className="relative px-4 py-2 font-medium text-white/90"
  animate={{ scale: isPressed ? 0.96 : 1 }}
>
  <span className="relative z-10">{children}</span>
  <motion.span
    className="absolute bottom-0 left-0 h-px bg-indigo-400"
    animate={{ width: isHover ? "100%" : 0 }}
    transition={{ duration: 0.28 }}
  />
</motion.button>`,
    component: UnderlineSlide,
  },
  {
    id: "fill-sweep",
    name: "Fill Sweep",
    family: "Minimalist",
    timing: "0.35s slide",
    label: "Fill Sweep",
    colors: ["#FFFFFF"],
    summary: "A simple fill pass that reads well for primary actions.",
    snippet: `<motion.button
  className="relative overflow-hidden rounded-md border border-white/10 px-6 py-2 font-semibold text-white"
  animate={{ scale: isPressed ? 0.95 : 1 }}
>
  <motion.span
    className="absolute inset-0 bg-white"
    animate={{ x: isHover ? "0%" : "-100%" }}
    transition={{ duration: 0.35 }}
  />
  <span className="relative z-10 transition-colors" style={{ color: isHover ? '#000' : '#fff' }}>
    {children}
  </span>
</motion.button>`,
    component: FillSweep,
  },
  {
    id: "ghost-fade",
    name: "Ghost Fade",
    family: "Minimalist",
    timing: "0.18s fade",
    label: "Ghost Fade",
    colors: ["#D4D4D8"],
    summary: "Low-friction secondary action with a soft border and border color shift.",
    snippet: `<motion.button
  className="rounded-full border border-zinc-700 px-6 py-2 font-medium text-zinc-300"
  animate={{
    backgroundColor: isHover ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0)",
    borderColor: isHover ? "#f4f4f5" : "#3f3f46",
    color: isHover ? "#ffffff" : "#d4d4d8",
    scale: isPressed ? 0.95 : 1,
  }}
/>`,
    component: GhostFade,
  },
  {
    id: "concrete-block",
    name: "Concrete Block",
    family: "Structural",
    timing: "0.14s offset",
    label: "BRUTAL",
    colors: ["#A1A1AA", "#000000"],
    summary: "Chunky offset block with a hand-built, studio-table feel.",
    snippet: `<motion.button
  className="relative border-4 border-black bg-zinc-400 px-10 py-4 font-black uppercase"
  animate={{
    boxShadow: isPressed ? "0 0 0 #000" : isHover ? "10px 10px 0px #000" : "4px 4px 0px #000",
    x: isPressed ? 4 : isHover ? -3 : 0,
    y: isPressed ? 4 : isHover ? -3 : 0,
  }}
>
  {children}
</motion.button>`,
    component: ConcreteBlock,
  },
  {
    id: "blueprint-grid",
    name: "Blueprint Grid",
    family: "Structural",
    timing: "0.2s overlay",
    label: "DRAFT_MODE",
    colors: ["#2563EB", "#FFFFFF"],
    summary: "Blueprint linework for interface drafting and annotated concepts.",
    snippet: `<motion.button
  className="relative overflow-hidden border-2 border-white/40 bg-blue-700 px-8 py-3 text-white"
  animate={{ scale: isPressed ? 0.96 : 1 }}
>
  <div
    className="absolute inset-0 opacity-20"
    style={{
      backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
      backgroundSize: "10px 10px",
    }}
  />
  <span className="relative z-10">{children}</span>
</motion.button>`,
    component: BlueprintGrid,
  },
  {
    id: "raw-frame",
    name: "Raw Frame",
    family: "Structural",
    timing: "0.16s corner reveal",
    label: "FRAMEWORK",
    colors: ["#FFFFFF"],
    summary: "Bare frame with corner brackets and almost no ornament.",
    snippet: `<motion.button
  className="relative border border-white/10 px-8 py-3 font-black uppercase text-white/80"
  animate={{ scale: isPressed ? 0.97 : 1 }}
>
  <motion.span
    className="absolute -left-1 -top-1 h-4 w-4 border-l-4 border-t-4 border-white"
    animate={isHover ? { scale: 1.15 } : { scale: 1 }}
  />
  <motion.span
    className="absolute -bottom-1 -right-1 h-4 w-4 border-b-4 border-r-4 border-white"
    animate={isHover ? { scale: 1.15 } : { scale: 1 }}
  />
  <span className="relative z-10">{children}</span>
</motion.button>`,
    component: RawFrame,
  },
  {
    id: "cyber-pulse",
    name: "Cyber Pulse",
    family: "Signal",
    timing: "1.4s pulse",
    label: "CYBER_PULSE",
    colors: ["#6366F1"],
    summary: "Soft neon pulse for active systems and signal-heavy surfaces.",
    snippet: `<motion.button
  className="relative isolate overflow-hidden border-2 border-indigo-500 px-8 py-3 font-black uppercase text-indigo-300"
  animate={{
    scale: isPressed ? 0.95 : 1,
    backgroundColor: isHover ? "rgba(99, 102, 241, 0.08)" : "rgba(99, 102, 241, 0)",
  }}
>
  <motion.div
    className="absolute inset-0 -z-10 bg-indigo-500/20"
    animate={isHover ? { scale: [1, 1.16, 1], opacity: [0, 0.4, 0] } : { opacity: 0 }}
    transition={{ duration: 1.4, repeat: Infinity }}
  />
  <span className="relative z-10">{children}</span>
</motion.button>`,
    component: CyberPulse,
  },
  {
    id: "laser-edge",
    name: "Laser Edge",
    family: "Signal",
    timing: "0.75s trace",
    label: "LASER EDGE",
    colors: ["#EC4899", "#FFFFFF"],
    summary: "Perimeter trace with a precise perimeter hit and no excess flourish.",
    snippet: `<motion.button
  className="relative isolate overflow-hidden border border-white/10 bg-black px-9 py-3 font-black uppercase text-white"
  animate={{ scale: isPressed ? 0.96 : 1 }}
>
  <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
    <motion.rect
      x="0" y="0" width="100%" height="100%"
      fill="none" stroke="#ec4899" strokeWidth="2"
      strokeDasharray="10 8"
      animate={{
        pathLength: isHover ? 1 : 0,
        opacity: isHover ? 1 : 0,
        strokeDashoffset: isHover ? -36 : 0,
      }}
      transition={{ duration: 0.75 }}
    />
  </svg>
  <span className="relative z-10">{children}</span>
</motion.button>`,
    component: LaserEdge,
  },
  {
    id: "plasma-core",
    name: "Plasma Core",
    family: "Signal",
    timing: "1.8s bloom",
    label: "PLASMA CORE",
    colors: ["#06B6D4"],
    summary: "Contained glow field that reads like a live core without becoming noisy.",
    snippet: `<motion.div
  animate={{
    background: isHover
      ? "radial-gradient(circle, rgba(6, 182, 212, 0.28) 0%, rgba(6, 182, 212, 0) 70%)"
      : "radial-gradient(circle, rgba(6, 182, 212, 0) 0%, rgba(6, 182, 212, 0) 70%)",
    scale: isHover ? [1, 1.35, 1] : 1,
    opacity: isHover ? 1 : 0,
  }}
  transition={{ duration: 1.8, repeat: Infinity }}
/>`,
    component: PlasmaCore,
  },
  {
    id: "neon-grid",
    name: "Neon Grid",
    family: "Signal",
    timing: "0.18s glow",
    label: "NEON_GRID",
    colors: ["#22D3EE"],
    summary: "Cyberpunk grid pattern with responsive neon glow. High contrast poster aesthetic.",
    snippet: `<motion.button
  className="relative overflow-hidden border border-cyan-500/60 bg-black px-10 py-4 font-black uppercase text-cyan-300"
  animate={{
    scale: isPressed ? 0.94 : 1,
    boxShadow: isHover
      ? "0 0 20px rgba(34, 211, 238, 0.6), inset 0 0 20px rgba(34, 211, 238, 0.1)"
      : "0 0 8px rgba(34, 211, 238, 0.2)",
  }}
>
  <div
    className="pointer-events-none absolute inset-0"
    style={{
      backgroundImage: "linear-gradient(0deg, rgba(34, 211, 238, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.08) 1px, transparent 1px)",
      backgroundSize: "20px 20px",
    }}
  />
  <span className="relative z-10">{children}</span>
</motion.button>`,
    component: NeonGrid,
  },
  {
    id: "glitch-double",
    name: "Glitch Double",
    family: "Signal",
    timing: "0.3s stutter",
    label: "GLITCH",
    colors: ["#FFFFFF", "#000000"],
    summary: "Double-exposure glitch effect with offset layers. Raw, digital, no refinement.",
    snippet: `<motion.button
  className="relative overflow-visible font-black uppercase"
>
  <motion.span
    className="absolute inset-0 bg-white text-black px-8 py-3"
    animate={isHover ? { x: [0, -2, 2, -2, 0], y: [0, 1, -1, 1, 0] } : { x: 0 }}
    transition={{ duration: 0.3, repeat: isHover ? Infinity : 0 }}
  >
    {children}
  </motion.span>
  <motion.span
    className="relative z-10 block border-2 border-white px-8 py-3 text-white"
    animate={isHover ? { x: [0, 2, -2, 2, 0], y: [0, -1, 1, -1, 0] } : { x: 0 }}
    transition={{ duration: 0.3, repeat: isHover ? Infinity : 0 }}
  >
    {children}
  </motion.span>
</motion.button>`,
    component: GlitchDouble,
  },
  {
    id: "chromatic-shift",
    name: "Chromatic Shift",
    family: "Signal",
    timing: "0.3s separation",
    label: "CHROMATIC",
    colors: ["#FF0000", "#FFFF00", "#00FFFF"],
    summary: "Color separation effect like offset printing. Bold, graphic design poster vibes.",
    snippet: `<motion.button
  className="relative overflow-hidden px-10 py-4 font-black uppercase text-white"
  animate={{ scale: isPressed ? 0.93 : 1 }}
>
  <motion.span
    className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-400 to-cyan-500"
    animate={{ x: isHover ? 0 : -2 }}
  />
  <motion.span
    className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-pink-500 to-red-500"
    animate={{ x: isHover ? -2 : 0 }}
  />
  <span className="relative z-10 mix-blend-lighten">{children}</span>
</motion.button>`,
    component: ChromaticShift,
  },
  {
    id: "strobe-pulse",
    name: "Strobe Pulse",
    family: "Signal",
    timing: "0.4s flash",
    label: "STROBE",
    colors: ["#FFFFFF", "#000000"],
    summary: "Fast color inversion stutter. Aggressive, high-energy poster aesthetic.",
    snippet: `<motion.button
  className="relative border-2 border-white bg-white px-10 py-4 font-black uppercase text-black"
  animate={{
    scale: isPressed ? 0.92 : 1,
    backgroundColor: isHover ? ["#ffffff", "#000000", "#ffffff"] : "#ffffff",
    color: isHover ? ["#000000", "#ffffff", "#000000"] : "#000000",
    borderColor: isHover ? "#000000" : "#ffffff",
  }}
  transition={{
    duration: 0.4,
    repeat: isHover ? Infinity : 0,
  }}
>
  {children}
</motion.button>`,
    component: StrobePulse,
  },
];

const FAMILIES: LibraryFamily[] = ["All", "Minimalist", "Structural", "Signal"];

function WorkbenchStat({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <div className="flex items-center justify-between border-b border-[color:var(--rule-soft)] py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[color:var(--ink-3)] last:border-b-0 dark:border-[color:var(--rule-soft)] dark:text-[color:var(--ink-3)]">
      <span>{label}</span>
      <span className="font-mono tabular-nums text-[color:var(--ink-2)] dark:text-[color:var(--ink-2)]">{value}</span>
    </div>
  );
}

function VariantCard({
  button,
  isSelected,
  onSelect,
}: {
  button: WorkbenchButton;
  isSelected: boolean;
  onSelect: (button: WorkbenchButton) => void;
}): JSX.Element {
  const [isHovered, setIsHovered] = React.useState(false);
  const state: ButtonState = isHovered ? "hover" : "default";
  const Component = button.component;

  return (
    <motion.article
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Select ${button.name}`}
      onClick={() => onSelect(button)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(button);
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cx(
        "group flex min-h-[17rem] flex-col overflow-hidden rounded-sm border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-focus)] focus-visible:ring-offset-2",
        isSelected
          ? "border-[color:var(--color-accent)] bg-[color:var(--bone)]  dark:border-[color:var(--color-accent)] dark:bg-[color:var(--bone)]"
          : "border-[color:var(--rule)] bg-[color:var(--bone)] hover:border-[color:var(--rule-strong)] dark:border-[color:var(--rule)] dark:bg-[color:var(--paper-2)] dark:hover:border-[color:var(--rule-strong)]"
      )}
    >
      <div className="flex min-h-9 items-center justify-between gap-3 border-b border-[color:var(--rule-soft)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[color:var(--ink-3)] dark:border-[color:var(--rule-soft)] dark:text-[color:var(--ink-3)]">
        <span>{button.family}</span>
        <span>{button.timing}</span>
      </div>

      <div className="relative flex min-h-36 flex-1 items-center justify-center bg-[#0a0b0d] px-5 py-6">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative z-10">
          <Component state={state}>{button.label}</Component>
        </div>
      </div>

      <div className="min-h-32 border-t border-[color:var(--rule-soft)] px-3 py-3 dark:border-[color:var(--rule-soft)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[13px] font-semibold text-[color:var(--ink)] dark:text-[color:var(--ink)]">{button.name}</h3>
            <p className="mt-1 text-xs leading-5 text-[color:var(--ink-3)] dark:text-[color:var(--ink-3)]">
              {button.summary}
            </p>
          </div>
          <span className="mt-0.5 rounded-[2px] border border-[color:var(--rule)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--ink-3)] dark:border-[color:var(--rule)] dark:text-[color:var(--ink-3)]">
            {isSelected ? "Selected" : "View"}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          {button.colors.map((color) => (
            <span
              key={color}
              className="h-2.5 w-2.5 rounded-[2px] border border-[color:var(--rule)] dark:border-[color:var(--rule)]"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function Inspector({
  button,
  previewState,
  onPreviewStateChange,
}: {
  button: WorkbenchButton;
  previewState: ButtonState;
  onPreviewStateChange: (state: ButtonState) => void;
}): JSX.Element {
  const Component = button.component;

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden rounded-sm border border-[color:var(--rule)] bg-[color:var(--bone)] dark:border-[color:var(--rule)] dark:bg-[color:var(--bone)] lg:sticky lg:top-[5.5rem] lg:max-h-[calc(100vh-6.5rem)]">
      <div className="border-b border-[color:var(--rule-soft)] px-4 py-4 dark:border-[color:var(--rule-soft)]">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-3)]">Inspector</p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[color:var(--ink)] dark:text-[color:var(--ink)]">{button.name}</h2>
            <p className="mt-1 text-sm text-[color:var(--ink-3)] dark:text-[color:var(--ink-3)]">{button.summary}</p>
          </div>
          <span className="rounded-[2px] border border-[color:var(--rule)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--ink-3)] dark:border-[color:var(--rule)] dark:text-[color:var(--ink-3)]">
            {button.family}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <section>
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-3)]">Preview</p>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--ink-3)]">
              <Play size={11} />
              Live state
            </span>
          </div>

          <div className="relative mt-3 rounded-[4px] border border-[color:var(--rule)] bg-[#0a0b0d] px-4 py-8 dark:border-[color:var(--rule)]">
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative z-10 flex min-h-32 items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${button.id}-${previewState}`}
                  initial={{ opacity: 0, scale: 0.96, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -4 }}
                  transition={{ duration: 0.16 }}
                >
                  <Component state={previewState}>{button.label}</Component>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Button preview state"
            className="mt-3 grid grid-cols-3 gap-1 rounded-[4px] border border-[color:var(--rule)] bg-[color:var(--paper-2)] p-1 dark:border-[color:var(--rule)] dark:bg-[color:var(--paper-2)]"
          >
            {(["default", "hover", "pressed"] as ButtonState[]).map((state) => {
              const selected = previewState === state;
              return (
                <button
                  key={state}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onPreviewStateChange(state)}
                  className={cx(
                    "rounded-sm px-2 py-1.5 text-xs font-medium capitalize transition-colors",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-focus)]",
                    selected
                      ? "bg-[color:var(--bone)] text-[color:var(--ink)] shadow-sm dark:bg-[color:var(--paper-3)] dark:text-[color:var(--ink)]"
                      : "text-[color:var(--ink-3)] hover:text-[color:var(--ink)] dark:text-[color:var(--ink-3)] dark:hover:text-[color:var(--ink)]"
                  )}
                >
                  {state}
                </button>
              );
            })}
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-3)]">Notes</p>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--ink-3)]">
              <Code2 size={11} />
              Source
            </span>
          </div>
          <div className="mt-3 rounded-[4px] border border-[color:var(--rule)] bg-[color:var(--paper-2)] p-3 dark:border-[color:var(--rule)] dark:bg-[color:var(--paper-2)]">
            <pre className="overflow-x-auto text-[11px] leading-6 text-[color:var(--ink-2)] dark:text-[color:var(--ink-3)]">
              <code>{button.snippet}</code>
            </pre>
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-3)]">Details</p>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--ink-3)]">
              <Clock size={11} />
              {button.timing}
            </span>
          </div>
          <div className="mt-3 space-y-2 rounded-[4px] border border-[color:var(--rule)] bg-[color:var(--paper-2)] p-3 dark:border-[color:var(--rule)] dark:bg-[color:var(--paper-2)]">
            <WorkbenchStat label="Family" value={button.family} />
            <WorkbenchStat label="Label" value={button.label} />
            <WorkbenchStat label="Timing" value={button.timing} />
          </div>
        </section>
      </div>
    </aside>
  );
}

export default function WorkbenchPage(): JSX.Element {
  const [searchParams] = useSearchParams();
  const buttonParam = searchParams.get("button");

  const [query, setQuery] = React.useState("");
  const [family, setFamily] = React.useState<LibraryFamily>("All");
  const [selectedId, setSelectedId] = React.useState(() => {
    // Check if button param is valid and exists in library
    if (buttonParam && LIBRARY.some((b) => b.id === buttonParam)) {
      return buttonParam;
    }
    return LIBRARY[0].id;
  });
  const [previewState, setPreviewState] = React.useState<ButtonState>("hover");

  const filteredButtons = React.useMemo(
    () =>
      LIBRARY.filter((button) => {
        const matchesQuery =
          button.name.toLowerCase().includes(query.toLowerCase()) ||
          button.family.toLowerCase().includes(query.toLowerCase());
        const matchesFamily = family === "All" || button.family === family;
        return matchesQuery && matchesFamily;
      }),
    [family, query]
  );

  const selectedButton =
    filteredButtons.find((button) => button.id === selectedId) ?? filteredButtons[0] ?? LIBRARY[0];

  React.useEffect(() => {
    if (!filteredButtons.length) return;
    if (filteredButtons.some((button) => button.id === selectedId)) return;
    setSelectedId(filteredButtons[0].id);
  }, [filteredButtons, selectedId]);

  const handleShuffle = React.useCallback(() => {
    if (!filteredButtons.length) return;
    const next = filteredButtons[Math.floor(Math.random() * filteredButtons.length)];
    setSelectedId(next.id);
    setPreviewState("hover");
  }, [filteredButtons]);

  return (
    <section className="px-4 pb-12 pt-7 sm:px-6 sm:pt-10 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-6">
        <header className="border-y border-[color:var(--rule)] py-7 dark:border-[color:var(--rule)] sm:py-9">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-3)]">
                Button component library
              </p>
              <h1 className="mt-2 font-display text-[clamp(3rem,6.5vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-[0.015em] text-[color:var(--ink)] dark:text-[color:var(--ink)]">
                Workbench
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[color:var(--ink-3)] dark:text-[color:var(--ink-3)] sm:text-[0.95rem] sm:leading-7">
                A quiet surface for browsing selected button systems, switching states, and reading the
                small differences that make a component feel finished.
              </p>
            </div>

            <div className="grid grid-cols-3 border-y border-[color:var(--rule)] dark:border-[color:var(--rule)] lg:min-w-[25rem]">
              {[
                ["Variants", String(filteredButtons.length).padStart(2, "0")],
                ["Families", "03"],
                ["Scope", "Curated"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border-r border-[color:var(--rule)] px-3 py-3 last:border-r-0 dark:border-[color:var(--rule)] sm:px-4"
                >
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[color:var(--ink-3)]">
                    {label}
                  </span>
                  <span className="mt-2 block truncate font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ink)] dark:text-[color:var(--ink-2)]">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="grid min-h-[calc(100vh-11rem)] items-start gap-4 lg:grid-cols-[15rem_minmax(0,1fr)_20rem] xl:grid-cols-[16rem_minmax(0,1fr)_22rem]">
          <aside className="flex min-h-0 flex-col overflow-hidden rounded-sm border border-[color:var(--rule)] bg-[color:var(--bone)] dark:border-[color:var(--rule)] dark:bg-[color:var(--bone)] lg:sticky lg:top-[5.5rem] lg:max-h-[calc(100vh-6.5rem)]">
            <div className="border-b border-[color:var(--rule-soft)] p-4 dark:border-[color:var(--rule-soft)]">
              <label className="flex min-h-11 items-center gap-2 rounded-sm border border-[color:var(--rule)] bg-[color:var(--paper-2)] px-3 py-2 text-sm focus-within:border-[color:var(--color-focus)] focus-within:ring-2 focus-within:ring-[color:var(--color-focus)] dark:border-[color:var(--rule)] dark:bg-[color:var(--paper-2)]">
                <Search size={14} className="text-[color:var(--ink-3)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search variants"
                  className="w-full bg-transparent text-sm text-[color:var(--ink)] outline-none placeholder:text-[color:var(--ink-4)] dark:text-[color:var(--ink)] dark:placeholder:text-[color:var(--ink-2)]"
                />
              </label>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-3)]">
                <Filter size={11} />
                Families
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
                {FAMILIES.map((item) => {
                  const selected = family === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFamily(item)}
                      className={cx(
                        "flex min-h-11 items-center justify-between rounded-sm border px-3 py-2 text-left text-sm transition-colors",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-focus)]",
                        selected
                          ? "border-[color:var(--color-accent)] bg-[color:var(--accent-soft)] text-[color:var(--ink)] dark:border-[color:var(--color-accent)] dark:bg-[color:var(--accent-soft)] dark:text-[color:var(--ink)]"
                          : "border-[color:var(--rule)] bg-[color:var(--paper-2)] text-[color:var(--ink-3)] hover:text-[color:var(--ink)] dark:border-[color:var(--rule)] dark:bg-[color:var(--paper-2)] dark:text-[color:var(--ink-3)] dark:hover:text-[color:var(--ink)]"
                      )}
                    >
                      <span>{item}</span>
                      <span className="font-mono text-[11px] tabular-nums">
                        {item === "All"
                          ? LIBRARY.length
                          : LIBRARY.filter((button) => button.family === item).length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 hidden rounded-sm border border-[color:var(--rule)] bg-[color:var(--paper-2)] p-3 dark:border-[color:var(--rule)] dark:bg-[color:var(--paper-2)] lg:block">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-3)]">
                  Status
                </p>
                <div className="mt-3 space-y-1">
                  <WorkbenchStat label="Selected" value={selectedButton.name} />
                  <WorkbenchStat label="Filtered" value={String(filteredButtons.length)} />
                  <WorkbenchStat label="Preview" value={previewState} />
                </div>
              </div>
            </div>
          </aside>

          <main className="flex min-h-0 flex-col overflow-hidden rounded-sm border border-[color:var(--rule)] bg-[color:var(--bone)] dark:border-[color:var(--rule)] dark:bg-[color:var(--bone)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--rule-soft)] px-4 py-3 dark:border-[color:var(--rule-soft)]">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-3)]">
                <Layers size={11} />
                Preview grid
                <span aria-live="polite" className="font-mono tracking-normal text-[color:var(--ink-4)]">
                  / {String(filteredButtons.length).padStart(2, "0")}
                </span>
              </div>
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[color:var(--rule)] bg-[color:var(--paper-2)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--ink-3)] transition-colors hover:text-[color:var(--ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-focus)] dark:border-[color:var(--rule)] dark:bg-[color:var(--paper-2)] dark:text-[color:var(--ink-3)] dark:hover:text-[color:var(--ink)]"
              >
                <Zap size={11} />
                Shuffle
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {filteredButtons.length ? (
                <div className="grid gap-4 xl:grid-cols-2">
                  {filteredButtons.map((button) => (
                    <VariantCard
                      key={button.id}
                      button={button}
                      isSelected={button.id === selectedButton.id}
                      onSelect={(next) => {
                        setSelectedId(next.id);
                        setPreviewState("hover");
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex min-h-[28rem] items-center justify-center rounded-[4px] border border-dashed border-[color:var(--rule)] bg-[color:var(--paper-2)] text-center dark:border-[color:var(--rule)] dark:bg-[color:var(--paper-2)]">
                  <div className="max-w-sm px-6">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[4px] border border-[color:var(--rule)] bg-[color:var(--bone)] dark:border-[color:var(--rule)] dark:bg-[color:var(--bone)]">
                      <Search size={18} className="text-[color:var(--ink-4)]" />
                    </div>
                    <h2 className="mt-4 text-sm font-semibold text-[color:var(--ink)] dark:text-[color:var(--ink)]">
                      No variants found
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[color:var(--ink-3)] dark:text-[color:var(--ink-3)]">
                      Clear the search or switch families to bring the library back into view.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </main>

          <Inspector
            button={selectedButton}
            previewState={previewState}
            onPreviewStateChange={setPreviewState}
          />
        </div>

        <footer className="border-t border-[color:var(--rule)] px-1 py-4 dark:border-[color:var(--rule)]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-3)]">
              <CheckCircle2 size={11} />
              Library status
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--ink-3)]">
              <span className="inline-flex items-center gap-1.5">
                <Command size={11} />
                Developer surface
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ArrowUpRight size={11} />
                Live route
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Code2 size={11} />
                Curated variants
              </span>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
