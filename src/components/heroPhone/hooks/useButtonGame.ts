import { useState, useRef, useCallback } from "react";
import { STAGES, FLOATING_EMOJIS, type Stage } from "../data/stages";

export interface Particle {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

export interface ButtonGameState {
  pressCount: number;
  reactionKey: number;
  showReaction: boolean;
  particles: Particle[];
  shake: boolean;
  isPressed: boolean;
  stage: Stage;
  stageIndex: number;
  neon: string;
  isChosenOne: boolean;
  handlePress: () => void;
  handleReset: () => void;
}

export function useButtonGame(): ButtonGameState {
  const [pressCount, setPressCount] = useState(0);
  const [reactionKey, setReactionKey] = useState(0);
  const [showReaction, setShowReaction] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [shake, setShake] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const particleIdRef = useRef(0);
  const shakeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pressedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reactionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stageIndex = Math.min(pressCount, STAGES.length - 1);
  const stage = STAGES[stageIndex];
  const { neon } = stage;
  const isChosenOne = pressCount >= 10;

  const handlePress = useCallback(() => {
    // Clear any pending timers so rapid presses don't pile up
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    if (pressedTimerRef.current) clearTimeout(pressedTimerRef.current);
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);

    setPressCount((c) => c + 1);
    setReactionKey((k) => k + 1);
    setShowReaction(false); // reset first so AnimatePresence can exit cleanly
    setShake(true);
    setIsPressed(true);

    const nextCount = pressCount + 1;
    const burst = nextCount > 5 ? 6 : 3;
    const newParticles: Particle[] = Array.from({ length: burst }, () => ({
      id: particleIdRef.current++,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      emoji: FLOATING_EMOJIS[Math.floor(Math.random() * FLOATING_EMOJIS.length)],
    }));
    const ids = new Set(newParticles.map((p) => p.id));
    setParticles((prev) => [...prev, ...newParticles]);

    // Show reaction after a short delay so the exit animation completes first
    reactionTimerRef.current = setTimeout(() => setShowReaction(true), 80);

    shakeTimerRef.current = setTimeout(() => setShake(false), 440);
    pressedTimerRef.current = setTimeout(() => setIsPressed(false), 160);

    // Remove particles after their animation completes
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1400);
  }, [pressCount]);

  const handleReset = useCallback(() => {
    setPressCount(0);
    setReactionKey(0);
    setShowReaction(false);
    setParticles([]);
    setShake(false);
    setIsPressed(false);
  }, []);

  return {
    pressCount,
    reactionKey,
    showReaction,
    particles,
    shake,
    isPressed,
    stage,
    stageIndex,
    neon,
    isChosenOne,
    handlePress,
    handleReset,
  };
}
