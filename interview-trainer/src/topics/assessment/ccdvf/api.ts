import { CCDVF_DOMAINS, type CcdvfDomain, type CcdvfQuestion } from "./types";

export type ApiQuestion = {
  id: string; domain: CcdvfDomain; objective: string; scenario: string; question: string;
  options: { id: string; text: string }[]; correctOptionIds: string[]; explanation: string;
};

const isDomain = (value: unknown): value is CcdvfDomain =>
  typeof value === "string" && (CCDVF_DOMAINS as readonly string[]).includes(value);
// A malformed item (unknown domain, not 4 options, unknown answer id) is dropped
// instead of breaking the exam.
export const isApiQuestion = (item: unknown): item is ApiQuestion => {
  if (typeof item !== "object" || item === null) return false;
  const q = item as Partial<ApiQuestion>;
  if (typeof q.id !== "string" || !isDomain(q.domain) || !Array.isArray(q.options) || q.options.length !== 4) return false;
  if (!Array.isArray(q.correctOptionIds) || q.correctOptionIds.length < 1 || q.correctOptionIds.length > 2) return false;
  const ids = q.options.map((option) => option.id);
  return q.correctOptionIds.every((id) => ids.includes(id));
};
export const fromApi = (question: ApiQuestion): CcdvfQuestion => ({
  id: question.id, domain: question.domain, objective: { ru: question.objective, en: question.objective },
  scenario: { ru: question.scenario, en: question.scenario }, question: { ru: question.question, en: question.question },
  options: question.options.map((option) => ({ ru: option.text, en: option.text })) as CcdvfQuestion["options"],
  correct: question.correctOptionIds.map((id) => question.options.findIndex((option) => option.id === id)),
  explanation: { ru: question.explanation, en: question.explanation }, source: "CCDV-F question bank API",
  blueprintVersion: "1.1", reviewedAt: new Date().toISOString().slice(0, 10),
});

// Merge, never replace: the generator adds ~8 questions a week, so the API
// alone would leave too few for the 20/50/70 modes. Returns `local` itself
// when the API gave nothing usable.
export function mergeBank(value: unknown, local: CcdvfQuestion[]): CcdvfQuestion[] {
  if (!Array.isArray(value)) return local;
  const remote = value.filter(isApiQuestion).map(fromApi);
  if (!remote.length) return local;
  const seen = new Set(remote.map((question) => question.id));
  return [...remote, ...local.filter((question) => !seen.has(question.id))];
}
