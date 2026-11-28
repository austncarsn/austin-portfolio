import React from "react";

export type ButtonState = "default" | "hover" | "pressed";
export type LibraryFamily = "All" | "Minimalist" | "Structural" | "Signal";

export type WorkbenchButton = {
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

export const FAMILIES: LibraryFamily[] = ["All", "Minimalist", "Structural", "Signal"];

// Button metadata for Hero component to reference
export const BUTTON_NAMES = [
  "Underline Slide",
  "Fill Sweep",
  "Ghost Fade",
  "Concrete Block",
  "Blueprint Grid",
  "Raw Frame",
  "Cyber Pulse",
  "Laser Edge",
  "Plasma Core",
  "Neon Grid",
  "Glitch Double",
  "Chromatic Shift",
  "Strobe Pulse",
];

export const BUTTON_IDS = [
  "underline-slide",
  "fill-sweep",
  "ghost-fade",
  "concrete-block",
  "blueprint-grid",
  "raw-frame",
  "cyber-pulse",
  "laser-edge",
  "plasma-core",
  "neon-grid",
  "glitch-double",
  "chromatic-shift",
  "strobe-pulse",
];

export function getRandomButtonId(): string {
  return BUTTON_IDS[Math.floor(Math.random() * BUTTON_IDS.length)];
}

export function getRandomButtonName(): string {
  return BUTTON_NAMES[Math.floor(Math.random() * BUTTON_NAMES.length)];
}
