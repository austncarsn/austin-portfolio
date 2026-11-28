import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Field constants ──────────────────────────────────────────────────────────

const FW = 198;
const FH = 330;
const BR = 6.5;
const GRAVITY = 0.26;
const MAX_SPEED = 12;
const FLIPPER_LEN = 48;
const FLIPPER_THICK = 7;
// Sub-steps per frame — smoother motion without changing gameplay feel
const SUB_STEPS = 2;

const L_PIV = { x: 44, y: 302 };
const R_PIV = { x: 154, y: 302 };
const L_DOWN = Math.PI * 0.25;
const L_UP = -Math.PI * 0.22;
const R_DOWN = Math.PI - Math.PI * 0.25;
const R_UP = Math.PI + Math.PI * 0.22;

const BUMPERS: ReadonlyArray<{ x: number; y: number; r: number; pts: number }> = [
  { x: 68, y: 82, r: 18, pts: 100 },
  { x: 130, y: 68, r: 18, pts: 100 },
  { x: 97, y: 128, r: 18, pts: 100 },
  { x: 40, y: 164, r: 12, pts: 50 },
  { x: 158, y: 154, r: 12, pts: 50 },
];

const L_GUIDE = { x1: 0, y1: 234, x2: 32, y2: 290 };
const R_GUIDE = { x1: FW, y1: 234, x2: FW - 32, y2: 290 };

// ─── Types ────────────────────────────────────────────────────────────────────

interface Vec2 { x: number; y: number }

interface Bumper {
  x: number; y: number; r: number; pts: number; flash: number;
}

interface GameState {
  ball: Vec2 & { vx: number; vy: number };
  trail: Vec2[];
  lUp: boolean;
  rUp: boolean;
  pLUp: boolean;
  pRUp: boolean;
  lAngle: number;
  rAngle: number;
  bumpers: Bumper[];
  score: number;
  lives: number;
  launched: boolean;
  over: boolean;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function hex2rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

function closestOnSeg(px: number, py: number, x1: number, y1: number, x2: number, y2: number): Vec2 {
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return { x: x1, y: y1 };
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return { x: x1 + t * dx, y: y1 + t * dy };
}

function flipperTip(pivot: Vec2, angle: number): Vec2 {
  return { x: pivot.x + Math.cos(angle) * FLIPPER_LEN, y: pivot.y + Math.sin(angle) * FLIPPER_LEN };
}

function freshState(): GameState {
  return {
    ball: { x: FW - 12, y: 260, vx: 0, vy: 0 },
    trail: [],
    lUp: false, rUp: false, pLUp: false, pRUp: false,
    lAngle: L_DOWN, rAngle: R_DOWN,
    bumpers: BUMPERS.map((b) => ({ ...b, flash: 0 })),
    score: 0, lives: 3,
    launched: false, over: false,
  };
}

// ─── Draw helpers ─────────────────────────────────────────────────────────────

function drawGrid(ctx: CanvasRenderingContext2D, neon: string) {
  ctx.strokeStyle = hex2rgba(neon, 0.04);
  ctx.lineWidth = 0.5;
  for (let x = 0; x < FW; x += 14) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, FH); ctx.stroke();
  }
  for (let y = 0; y < FH; y += 14) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(FW, y); ctx.stroke();
  }
}

function drawGuides(ctx: CanvasRenderingContext2D, neon: string) {
  ctx.lineCap = "round";
  for (const g of [L_GUIDE, R_GUIDE]) {
    ctx.strokeStyle = hex2rgba(neon, 0.12);
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(g.x1, g.y1); ctx.lineTo(g.x2, g.y2); ctx.stroke();
    ctx.strokeStyle = hex2rgba(neon, 0.48);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(g.x1, g.y1); ctx.lineTo(g.x2, g.y2); ctx.stroke();
  }
  ctx.strokeStyle = hex2rgba(neon, 0.08);
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 4]);
  ctx.beginPath();
  ctx.moveTo(FW / 2, FH - 22); ctx.lineTo(FW / 2, FH);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawBumpers(ctx: CanvasRenderingContext2D, bumpers: Bumper[], neon: string) {
  for (const b of bumpers) {
    const lit = b.flash > 0;
    const glowR = b.r * (lit ? 2.8 : 1.9);
    const glow = ctx.createRadialGradient(b.x, b.y, b.r * 0.2, b.x, b.y, glowR);
    glow.addColorStop(0, hex2rgba(neon, lit ? 0.85 : 0.25));
    glow.addColorStop(1, hex2rgba(neon, 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(b.x, b.y, glowR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = lit ? neon : "#0d0d1f";
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = hex2rgba(neon, lit ? 1 : 0.5);
    ctx.lineWidth = lit ? 2 : 1.5;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = lit ? "#000" : hex2rgba(neon, 0.65);
    ctx.font = `bold ${b.r > 14 ? 7 : 6}px "Orbitron", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(b.pts.toString(), b.x, b.y);
  }
}

function drawFlipper(ctx: CanvasRenderingContext2D, pivot: Vec2, angle: number, up: boolean, neon: string) {
  const tip = flipperTip(pivot, angle);
  ctx.lineCap = "round";
  ctx.strokeStyle = hex2rgba(neon, up ? 0.35 : 0.12);
  ctx.lineWidth = 18;
  ctx.beginPath(); ctx.moveTo(pivot.x, pivot.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
  ctx.strokeStyle = hex2rgba(neon, up ? 1 : 0.5);
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(pivot.x, pivot.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
  ctx.strokeStyle = up ? "rgba(255,255,255,0.4)" : hex2rgba(neon, 0.15);
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(pivot.x, pivot.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
  ctx.fillStyle = neon;
  ctx.beginPath(); ctx.arc(pivot.x, pivot.y, 4, 0, Math.PI * 2); ctx.fill();
}

function drawTrail(ctx: CanvasRenderingContext2D, trail: Vec2[], neon: string) {
  if (trail.length < 2) return;
  for (let i = 1; i < trail.length; i++) {
    const alpha = (i / trail.length) * 0.3;
    const radius = BR * (i / trail.length) * 0.7;
    ctx.beginPath();
    ctx.arc(trail[i].x, trail[i].y, Math.max(0.5, radius), 0, Math.PI * 2);
    ctx.fillStyle = hex2rgba(neon, alpha);
    ctx.fill();
  }
}

function drawBall(ctx: CanvasRenderingContext2D, b: Vec2, neon: string) {
  const glow = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, BR * 3.2);
  glow.addColorStop(0, hex2rgba(neon, 0.5));
  glow.addColorStop(1, hex2rgba(neon, 0));
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(b.x, b.y, BR * 3.2, 0, Math.PI * 2); ctx.fill();

  const body = ctx.createRadialGradient(b.x - 1.5, b.y - 1.5, 0.5, b.x, b.y, BR);
  body.addColorStop(0, "#ffffff");
  body.addColorStop(0.35, neon);
  body.addColorStop(1, hex2rgba(neon, 0.45));
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.arc(b.x, b.y, BR, 0, Math.PI * 2); ctx.fill();
}

function drawOverlay(ctx: CanvasRenderingContext2D, neon: string, text1: string, text2: string) {
  ctx.fillStyle = "rgba(4,4,14,0.84)";
  ctx.fillRect(0, 0, FW, FH);
  ctx.fillStyle = neon;
  ctx.shadowColor = neon;
  ctx.shadowBlur = 20;
  ctx.font = "bold 15px 'Orbitron', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text1, FW / 2, FH / 2 - 14);
  ctx.shadowBlur = 0;
  ctx.fillStyle = hex2rgba(neon, 0.38);
  ctx.font = "8px 'Orbitron', monospace";
  ctx.fillText(text2, FW / 2, FH / 2 + 12);
}

// ─── Physics (single sub-step) ────────────────────────────────────────────────

function tickSubStep(
  g: GameState,
  dt: number,
  onScore: (s: number) => void,
  onDrain: () => void
) {
  const ball = g.ball;
  ball.vy += GRAVITY * dt;
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;

  if (ball.x - BR < 0) {
    ball.x = BR;
    ball.vx = Math.abs(ball.vx) * 0.72;
  }
  if (ball.x + BR > FW) {
    ball.x = FW - BR;
    ball.vx = -Math.abs(ball.vx) * 0.72;
  }
  if (ball.y - BR < 0) {
    ball.y = BR;
    ball.vy = Math.abs(ball.vy) * 0.65;
  }

  for (const guide of [L_GUIDE, R_GUIDE]) {
    const cp = closestOnSeg(ball.x, ball.y, guide.x1, guide.y1, guide.x2, guide.y2);
    const dx = ball.x - cp.x, dy = ball.y - cp.y, dist = Math.hypot(dx, dy);
    if (dist > 0.01 && dist < BR + 3) {
      const nx = dx / dist, ny = dy / dist;
      ball.x = cp.x + nx * (BR + 3);
      ball.y = cp.y + ny * (BR + 3);
      const dot = ball.vx * nx + ball.vy * ny;
      ball.vx -= 1.5 * dot * nx;
      ball.vy -= 1.5 * dot * ny;
    }
  }

  for (const b of g.bumpers) {
    const dx = ball.x - b.x, dy = ball.y - b.y;
    const dist = Math.hypot(dx, dy), minD = BR + b.r;
    if (dist > 0.01 && dist < minD) {
      const nx = dx / dist, ny = dy / dist;
      ball.x = b.x + nx * (minD + 1);
      ball.y = b.y + ny * (minD + 1);
      const dot = ball.vx * nx + ball.vy * ny;
      ball.vx -= 2.4 * dot * nx;
      ball.vy -= 2.4 * dot * ny;
      if (Math.hypot(ball.vx, ball.vy) < 5) {
        ball.vx = nx * 6;
        ball.vy = ny * 6;
      }
      g.score += b.pts;
      b.flash = 10;
      onScore(g.score);
    }
    if (b.flash > 0) b.flash--;
  }

  const flipperData = [
    { pivot: L_PIV, angle: g.lAngle, justFired: !g.pLUp && g.lUp, isLeft: true },
    { pivot: R_PIV, angle: g.rAngle, justFired: !g.pRUp && g.rUp, isLeft: false },
  ];
  for (const fl of flipperData) {
    const tip = flipperTip(fl.pivot, fl.angle);
    const cp = closestOnSeg(ball.x, ball.y, fl.pivot.x, fl.pivot.y, tip.x, tip.y);
    const dx = ball.x - cp.x, dy = ball.y - cp.y, dist = Math.hypot(dx, dy);
    const THRESH = BR + FLIPPER_THICK * 0.5 + 1;
    if (dist > 0.01 && dist < THRESH) {
      const nx = dx / dist, ny = dy / dist;
      ball.x = cp.x + nx * THRESH;
      ball.y = cp.y + ny * THRESH;
      const dot = ball.vx * nx + ball.vy * ny;
      if (dot < 0) {
        ball.vx -= 2 * dot * nx;
        ball.vy -= 2 * dot * ny;
      }
      if (fl.justFired) {
        const tipDx = tip.x - fl.pivot.x, tipDy = tip.y - fl.pivot.y;
        const t = Math.max(0, Math.min(1,
          ((cp.x - fl.pivot.x) * tipDx + (cp.y - fl.pivot.y) * tipDy) / (FLIPPER_LEN * FLIPPER_LEN)
        ));
        const impulse = 8 + t * 5;
        ball.vy = Math.min(ball.vy - impulse, -7.5);
        ball.vx += fl.isLeft ? 1.5 + t * 2 : -(1.5 + t * 2);
      }
    }
  }

  g.pLUp = g.lUp;
  g.pRUp = g.rUp;

  const spd = Math.hypot(ball.vx, ball.vy);
  if (spd > MAX_SPEED) {
    ball.vx = (ball.vx / spd) * MAX_SPEED;
    ball.vy = (ball.vy / spd) * MAX_SPEED;
  }

  if (ball.y > FH + 30) onDrain();
}

function tickPhysics(
  g: GameState,
  onScore: (s: number) => void,
  onDrain: () => void
) {
  const dt = 1 / SUB_STEPS;
  for (let i = 0; i < SUB_STEPS; i++) {
    tickSubStep(g, dt, onScore, onDrain);
  }

  // Update motion trail (max 8 points)
  g.trail.push({ x: g.ball.x, y: g.ball.y });
  if (g.trail.length > 8) g.trail.shift();
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

function usePinball(neon: string, enabled = true) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GameState>(freshState());
  const neonRef = useRef(neon);
  const rafRef = useRef(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [over, setOver] = useState(false);
  const [hi, setHi] = useState(() => {
    try { return parseInt(localStorage.getItem("pinball_hi") ?? "0") || 0; }
    catch { return 0; }
  });

  useEffect(() => { neonRef.current = neon; }, [neon]);

  const doLaunch = useCallback(() => {
    const g = stateRef.current;
    if (g.over) {
      Object.assign(stateRef.current, freshState());
      stateRef.current.ball = { x: FW - 12, y: 250, vx: -1.5, vy: -8.5 };
      stateRef.current.launched = true;
      setScore(0); setLives(3); setOver(false);
    } else if (!g.launched) {
      g.ball = { x: FW - 12, y: 250, vx: -1.5, vy: -8.5 };
      g.launched = true;
    }
  }, []);

  const handleDrain = useCallback(() => {
    const g = stateRef.current;
    g.lives--;
    setLives(g.lives);
    if (g.lives <= 0) {
      g.over = true;
      g.launched = false;
      setOver(true);
      setHi((prev) => {
        const next = Math.max(prev, g.score);
        try { localStorage.setItem("pinball_hi", String(next)); } catch { /* noop */ }
        return next;
      });
    } else {
      g.launched = false;
      g.ball = { x: FW - 12, y: 260, vx: 0, vy: 0 };
      g.trail = [];
      setTimeout(() => {
        if (!stateRef.current.over) {
          stateRef.current.ball = { x: FW - 12, y: 250, vx: -1.5, vy: -8.5 };
          stateRef.current.launched = true;
        }
      }, 700);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const kd = (e: KeyboardEvent) => {
      const g = stateRef.current;
      if (["ArrowLeft", "z", "Z", "a", "A"].includes(e.key)) g.lUp = true;
      if (["ArrowRight", "x", "X", "d", "D"].includes(e.key)) g.rUp = true;
      if (e.key === " ") { e.preventDefault(); doLaunch(); }
    };
    const ku = (e: KeyboardEvent) => {
      const g = stateRef.current;
      if (["ArrowLeft", "z", "Z", "a", "A"].includes(e.key)) g.lUp = false;
      if (["ArrowRight", "x", "X", "d", "D"].includes(e.key)) g.rUp = false;
    };
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);
    return () => {
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
    };
  }, [doLaunch, enabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const tick = () => {
      const g = stateRef.current, nc = neonRef.current;

      // Smooth flipper lerp — slightly tighter for more responsive feel
      g.lAngle += ((g.lUp ? L_UP : L_DOWN) - g.lAngle) * 0.42;
      g.rAngle += ((g.rUp ? R_UP : R_DOWN) - g.rAngle) * 0.42;

      if (g.launched && !g.over) {
        tickPhysics(g, setScore, handleDrain);
      } else {
        g.pLUp = g.lUp;
        g.pRUp = g.rUp;
        if (!g.launched) g.trail = [];
      }

      ctx.clearRect(0, 0, FW, FH);
      ctx.fillStyle = "#05050e";
      ctx.fillRect(0, 0, FW, FH);

      drawGrid(ctx, nc);
      drawGuides(ctx, nc);
      drawBumpers(ctx, g.bumpers, nc);
      drawFlipper(ctx, L_PIV, g.lAngle, g.lUp, nc);
      drawFlipper(ctx, R_PIV, g.rAngle, g.rUp, nc);

      if (!g.over && g.ball.y < FH + 20) {
        drawTrail(ctx, g.trail, nc);
        drawBall(ctx, g.ball, nc);
      }

      if (!g.launched && !g.over) {
        ctx.fillStyle = hex2rgba(nc, 0.28);
        ctx.font = "8px 'Orbitron', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("· TAP TO LAUNCH ·", FW / 2, FH - 22);
      }

      if (g.over) drawOverlay(ctx, nc, "GAME OVER", "TAP TO RESTART");

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [handleDrain]);

  return { canvasRef, stateRef, score, lives, over, hi, doLaunch };
}

// ─── Cabinet styling ──────────────────────────────────────────────────────────

const CAB_BG = "#0b0b1e";
const SH_D = "#03030c";
const SH_L = "#141430";

const neuFlat = (extra?: CSSProperties): CSSProperties => ({
  background: CAB_BG,
  boxShadow: `6px 6px 16px ${SH_D}, -6px -6px 16px ${SH_L}`,
  ...extra,
});

const neuInset = (extra?: CSSProperties): CSSProperties => ({
  background: "#07071a",
  boxShadow: `inset 5px 5px 12px ${SH_D}, inset -5px -5px 12px ${SH_L}`,
  ...extra,
});

// ─── Cabinet sub-components ───────────────────────────────────────────────────

function ScorePanel({ score, hi, lives, neon }: { score: number; hi: number; lives: number; neon: string }) {
  return (
    <div
      style={{
        ...neuInset({
          width: "100%",
          borderRadius: 12,
          padding: "7px 14px",
          marginBottom: 8,
          border: `1px solid ${hex2rgba(neon, 0.1)}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 6,
        }),
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 1 }}>
        <span style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "0.36rem",
          letterSpacing: "0.2em",
          color: hex2rgba(neon, 0.38),
        }}>
          SCORE
        </span>
        <motion.span
          key={score}
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 900,
            fontSize: "1.1rem",
            color: neon,
            textShadow: `0 0 10px ${neon}, 0 0 22px ${hex2rgba(neon, 0.3)}`,
            letterSpacing: "0.06em",
            lineHeight: 1,
          }}
          initial={{ scale: 1.3, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 480, damping: 18 }}
        >
          {score.toString().padStart(6, "0")}
        </motion.span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
        <span style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "0.34rem",
          letterSpacing: "0.16em",
          color: hex2rgba(neon, 0.32),
        }}>
          BALLS
        </span>
        <div style={{ display: "flex", gap: 5 }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: i < lives ? neon : hex2rgba(neon, 0.1),
                boxShadow: i < lives ? `0 0 6px ${neon}` : "none",
              }}
              animate={{ scale: i < lives ? 1 : 0.65, opacity: i < lives ? 1 : 0.35 }}
              transition={{ duration: 0.25 }}
            />
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 1 }}>
        <span style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "0.34rem",
          letterSpacing: "0.16em",
          color: hex2rgba(neon, 0.28),
        }}>
          BEST
        </span>
        <span style={{
          fontFamily: "'Orbitron', sans-serif",
          fontWeight: 700,
          fontSize: "0.66rem",
          color: hex2rgba(neon, 0.5),
          letterSpacing: "0.05em",
        }}>
          {Math.max(hi, score).toString().padStart(6, "0")}
        </span>
      </div>
    </div>
  );
}

function FlipperBtn({
  label, icon, neon, onDown, onUp, ariaLabel,
}: {
  label: string;
  icon: "◄" | "►";
  neon: string;
  onDown: () => void;
  onUp: () => void;
  ariaLabel: string;
}) {
  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      style={{
        ...neuFlat({
          width: 78,
          height: 32,
          borderRadius: 100,
          border: `1px solid ${hex2rgba(neon, 0.18)}`,
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "0.44rem",
          letterSpacing: "0.08em",
          color: hex2rgba(neon, 0.7),
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          userSelect: "none",
          outline: "none",
        }),
      }}
      onMouseDown={onDown}
      onMouseUp={onUp}
      onMouseLeave={onUp}
      onTouchStart={(e) => { e.preventDefault(); onDown(); }}
      onTouchEnd={(e) => { e.preventDefault(); onUp(); }}
      whileTap={{ scale: 0.97 }}
    >
      {icon === "◄" && <span aria-hidden="true">{icon}</span>}
      {label}
      {icon === "►" && <span aria-hidden="true">{icon}</span>}
    </motion.button>
  );
}

function CabinetCorners({ neon }: { neon: string }) {
  const corners = [
    { top: 2, left: 2, rotate: 0 },
    { top: 2, right: 2, rotate: 90 },
    { bottom: 2, left: 2, rotate: -90 },
    { bottom: 2, right: 2, rotate: 180 },
  ] as const;
  return (
    <>
      {corners.map(({ rotate, ...position }, i) => (
        <div
          key={i}
          style={{ position: "absolute", pointerEvents: "none", zIndex: 10, transform: `rotate(${rotate}deg)`, ...position }}
          aria-hidden="true"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1 5 L1 1 L5 1" stroke={neon} strokeWidth="1.2" strokeOpacity="0.4" />
          </svg>
        </div>
      ))}
    </>
  );
}

// ─── PinballMachine ───────────────────────────────────────────────────────────

export function PinballMachine({ neon = "#00ffc3", enabled = true }: { neon?: string; enabled?: boolean }) {
  const { canvasRef, stateRef, score, lives, hi, doLaunch } = usePinball(neon, enabled);
  const setL = (v: boolean) => { stateRef.current.lUp = v; };
  const setR = (v: boolean) => { stateRef.current.rUp = v; };

  return (
    <div
      style={{
        ...neuFlat({
          width: 240,
          borderRadius: 26,
          padding: "10px 10px 14px",
          border: `1px solid ${hex2rgba(neon, 0.12)}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transition: "border-color 0.8s ease",
          flexShrink: 0,
        }),
      }}
    >
      {/* Title */}
      <div
        aria-hidden="true"
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "0.44rem",
          letterSpacing: "0.22em",
          color: hex2rgba(neon, 0.38),
          textShadow: `0 0 8px ${hex2rgba(neon, 0.25)}`,
          marginBottom: 7,
        }}
      >
        ∴ NEURO-BALL 2050 ∴
      </div>

      <ScorePanel score={score} hi={hi} lives={lives} neon={neon} />

      {/* Playfield */}
      <div
        role="region"
        aria-label="Pinball playfield — click or tap to launch"
        style={{
          ...neuInset({
            position: "relative",
            borderRadius: 14,
            padding: 7,
            border: `1px solid ${hex2rgba(neon, 0.09)}`,
            cursor: "pointer",
          }),
        }}
        onClick={doLaunch}
      >
        <CabinetCorners neon={neon} />
        <canvas
          ref={canvasRef}
          width={FW}
          height={FH}
          role="img"
          aria-label="Pinball game canvas"
          style={{ display: "block", borderRadius: 8 }}
        />
      </div>

      {/* Flipper buttons */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        marginTop: 10,
        padding: "0 2px",
      }}>
        <FlipperBtn label="LEFT" icon="◄" neon={neon} onDown={() => setL(true)} onUp={() => setL(false)} ariaLabel="Left flipper (Z or ←)" />
        <div style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "0.33rem",
          letterSpacing: "0.05em",
          color: hex2rgba(neon, 0.2),
          textAlign: "center",
          lineHeight: 1.8,
        }}>
          Z / ←<br />X / →
        </div>
        <FlipperBtn label="RIGHT" icon="►" neon={neon} onDown={() => setR(true)} onUp={() => setR(false)} ariaLabel="Right flipper (X or →)" />
      </div>

      {/* Space hint */}
      <div
        aria-hidden="true"
        style={{
          marginTop: 9,
          display: "flex",
          alignItems: "center",
          gap: 7,
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "0.33rem",
          letterSpacing: "0.12em",
          color: hex2rgba(neon, 0.16),
        }}
      >
        <div style={{ width: 18, height: 1, background: `linear-gradient(90deg, transparent, ${neon})`, opacity: 0.24 }} />
        SPACE TO LAUNCH
        <div style={{ width: 18, height: 1, background: `linear-gradient(90deg, ${neon}, transparent)`, opacity: 0.24 }} />
      </div>
    </div>
  );
}
