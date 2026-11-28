import { motion } from "framer-motion";
import type { ButtonGameState } from "../hooks/useButtonGame";
import { PhoneTop } from "./PhoneTop";
import { PhoneHinge } from "./PhoneHinge";
import { PhoneBottom } from "./PhoneBottom";

interface Props {
  game: ButtonGameState;
  time: string;
}

const SHAKE_SEQUENCE = [-2, 2, -1.5, 1.5, -0.5, 0.5, 0];

export function FlipPhone({ game, time }: Props) {
  const {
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
  } = game;

  return (
    <motion.div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        filter: `drop-shadow(0 40px 60px ${neon}22) drop-shadow(0 20px 40px #00000088)`,
      }}
      animate={{ rotate: shake ? SHAKE_SEQUENCE : 0 }}
      transition={shake ? { duration: 0.42, ease: "easeInOut" } : { duration: 0.2 }}
    >
      <PhoneTop
        neon={neon}
        stage={stage}
        stageIndex={stageIndex}
        time={time}
        pressCount={pressCount}
      />

      <PhoneHinge neon={neon} />

      <PhoneBottom
        neon={neon}
        stage={stage}
        pressCount={pressCount}
        reactionKey={reactionKey}
        showReaction={showReaction}
        particles={particles}
        shake={shake}
        isPressed={isPressed}
        isChosenOne={isChosenOne}
        onPress={handlePress}
        onReset={handleReset}
      />

      <div
        aria-hidden="true"
        style={{
          width: 240,
          height: 14,
          marginTop: 18,
          background: `radial-gradient(ellipse, ${neon}22 0%, transparent 70%)`,
          filter: "blur(6px)",
        }}
      />
    </motion.div>
  );
}
