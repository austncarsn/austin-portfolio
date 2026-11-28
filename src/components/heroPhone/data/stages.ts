export interface Stage {
  neon: string;
  title: string;
  subtitle: string;
  emoji: string;
  reaction: string | null;
}

export const STAGES: readonly Stage[] = [
  {
    neon: "#ff2d55",
    title: "DO NOT PRESS THIS BUTTON",
    subtitle: "I am warning you.",
    emoji: "🔴",
    reaction: null,
  },
  {
    neon: "#ff6b35",
    title: "I SAID DON'T.",
    subtitle: "Why would you do that??",
    emoji: "😤",
    reaction: "You pressed it. You ACTUALLY pressed it.",
  },
  {
    neon: "#ffd700",
    title: "STOP IT. STOP IT RIGHT NOW.",
    subtitle: "I have a family.",
    emoji: "😰",
    reaction: "The button is trembling. It has feelings.",
  },
  {
    neon: "#39ff14",
    title: "ok fine whatever",
    subtitle: "clearly you can't be stopped",
    emoji: "🥲",
    reaction: "Three presses. Your therapist would have thoughts.",
  },
  {
    neon: "#00ffff",
    title: "ARE YOU NOT ENTERTAINED??",
    subtitle: "...you're kind of entertained aren't you",
    emoji: "🫠",
    reaction: "A pigeon somewhere just looked at you and shook its head.",
  },
  {
    neon: "#4488ff",
    title: "THIS IS FINE.",
    subtitle: "🐶☕🔥",
    emoji: "🔥",
    reaction: "Five presses. You are genuinely unwell and I respect it.",
  },
  {
    neon: "#bf5fff",
    title: "ok new plan",
    subtitle: "what if we pressed it again",
    emoji: "👀",
    reaction: "The button has filed a restraining order. You ignored it.",
  },
  {
    neon: "#ff69b4",
    title: "SEVEN TIMES?!",
    subtitle: "you pressed this button SEVEN TIMES",
    emoji: "💀",
    reaction: "Somewhere a butterfly flapped its wings. You ruined it.",
  },
  {
    neon: "#94a3b8",
    title: "i give up",
    subtitle: "just keep pressing it i don't care anymore",
    emoji: "😶",
    reaction: "Eight presses and nothing matters. Beautiful nihilism.",
  },
  {
    neon: "#ff00ff",
    title: "wait actually—",
    subtitle: "what if THIS time something cool happens",
    emoji: "✨",
    reaction: "Nothing happened. You knew nothing would happen. You pressed it anyway.",
  },
  {
    neon: "#ffd700",
    title: "THE PROPHECY IS FULFILLED",
    subtitle: "you have pressed the button 10 times. you are the chosen one.",
    emoji: "🎺",
    reaction: "A single trumpet plays in the distance. This was your destiny.",
  },
];

export const FLOATING_EMOJIS = [
  "💀", "✨", "🔥", "💥", "🫠", "😭", "👁️", "🎺", "🐸", "⚡",
] as const;
