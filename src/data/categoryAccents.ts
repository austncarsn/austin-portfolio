export interface CategoryAccent {
  label: string;
  light: string;
  dark: string;
}

export const DEFAULT_CATEGORY_ACCENT: CategoryAccent = {
  label: "Catalog",
  light: "#e8e6dd",
  dark: "#2a2822",
};

const CATEGORY_ACCENTS: Record<string, CategoryAccent> = {
  archive: {
    label: "Archive",
    light: "#e6dcc8",
    dark: "#3d3020",
  },
  "brand experience": {
    label: "Brand Experience",
    light: "#f5d5c0",
    dark: "#4a2c1e",
  },
  "brand identity system": {
    label: "Brand Identity System",
    light: "#ead8c2",
    dark: "#3b2a1c",
  },
  "brand system": {
    label: "Brand System",
    light: "#ead8c2",
    dark: "#3b2a1c",
  },
  "browser tool": {
    label: "Browser Tool",
    light: "#cce5cc",
    dark: "#1e3a1e",
  },
  "civic atlas": {
    label: "Civic Atlas",
    light: "#c5dce8",
    dark: "#1a303c",
  },
  "data site": {
    label: "Data Site",
    light: "#c5dce8",
    dark: "#1a303c",
  },
  "demo shop": {
    label: "Demo Shop",
    light: "#f5d5c0",
    dark: "#4a2c1e",
  },
  "design system": {
    label: "Design System",
    light: "#cce5cc",
    dark: "#1e3a1e",
  },
  "editorial design system": {
    label: "Editorial Design System",
    light: "#e0d0ec",
    dark: "#2e2038",
  },
  "experimental design system": {
    label: "Experimental Design System",
    light: "#e0d0ec",
    dark: "#2e2038",
  },
  "interface experiment": {
    label: "Interface Experiment",
    light: "#faeab0",
    dark: "#3d3010",
  },
  "native ios app": {
    label: "Native iOS App",
    light: "#c9d8f0",
    dark: "#1f3049",
  },
  "learning app": {
    label: "Learning App",
    light: "#c9d8f0",
    dark: "#1f3049",
  },
  "ai interface": {
    label: "AI Interface",
    light: "#c5dce8",
    dark: "#1a303c",
  },
  "personal dashboard": {
    label: "Personal Dashboard",
    light: "#e6dcc8",
    dark: "#3d3020",
  },
  "prompt system": {
    label: "Prompt System",
    light: "#f5cece",
    dark: "#3d1c1c",
  },
  prototype: {
    label: "Prototype",
    light: "#e0d0ec",
    dark: "#2e2038",
  },
  "reference guide": {
    label: "Reference Guide",
    light: "#cce5cc",
    dark: "#1e3a1e",
  },
  "regional history site": {
    label: "Regional History Site",
    light: "#e6dcc8",
    dark: "#3d3020",
  },
  tool: {
    label: "Tool",
    light: "#cce5cc",
    dark: "#1e3a1e",
  },
  "ui concept": {
    label: "UI Concept",
    light: "#faeab0",
    dark: "#3d3010",
  },
  "web app": {
    label: "Web App",
    light: "#e6dcc8",
    dark: "#3d3020",
  },
  "web prototype": {
    label: "Web Prototype",
    light: "#e0d0ec",
    dark: "#2e2038",
  },
};

export function getCategoryAccent(category: string): CategoryAccent {
  return CATEGORY_ACCENTS[category.trim().toLowerCase()] ?? DEFAULT_CATEGORY_ACCENT;
}
