import type { Lang } from "../LangContext";

// Подписи секций квиза (префикс темы до " · "): общие для Quiz и Profile
const SECTION_LABELS: Record<string, string> = {
  JS: "JS Core",
  React: "React",
  Redux: "Redux",
  Native: "React Native",
  GraphQL: "GraphQL",
  TS: "TypeScript",
  EnginX: "EnginX (практики)",
  Claude: "Claude AI 🤖",
  Senior: "Senior RN 🧱",
  Soft: "Soft skills 🤝",
  AI: "AI в разработке 🤖",
};
// EN-подписи только там, где русская отличается
const SECTION_LABELS_EN: Record<string, string> = {
  EnginX: "EnginX (practices)",
  AI: "AI in development 🤖",
};
export const sectionLabel = (s: string, lang: Lang) =>
  (lang === "en" ? SECTION_LABELS_EN[s] : undefined) ?? SECTION_LABELS[s] ?? s;
