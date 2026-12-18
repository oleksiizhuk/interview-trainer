import { CCDVF_DOMAINS, type CcdvfDomain, type CcdvfQuestion } from "./types";

export const API_BASE = (import.meta.env.VITE_CCDVF_API ?? import.meta.env.VITE_LEARN_PATH_API ?? "https://nest-oleksiizhukatts-projects.vercel.app").replace(/\/+$/, "");

/** NEST's CRON_SECRET, typed once by the owner: localStorage only, never in the bundle. */
export const SECRET_KEY = "ccdvf-generate-secret";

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

export async function loadRemoteBank(local: CcdvfQuestion[], signal?: AbortSignal): Promise<CcdvfQuestion[]> {
  const response = await fetch(`${API_BASE}/ccdvf/questions?limit=70`, { signal });
  if (!response.ok) throw new Error(String(response.status));
  return mergeBank(await response.json() as unknown, local);
}

export type GenerateResult =
  | { kind: "ok"; inserted: number }
  | { kind: "unauthorized" }
  | { kind: "too-soon"; nextAllowedAt: Date | null }
  | { kind: "error"; message: string };

const field = (value: unknown, key: string): unknown =>
  typeof value === "object" && value !== null ? (value as Record<string, unknown>)[key] : undefined;

/** One paid model call on the server (~1–2 min); the server allows one per hour. */
export async function generateQuestions(secret: string): Promise<GenerateResult> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/cron/ccdvf/generate`, { headers: { Authorization: `Bearer ${secret}` } });
  } catch (error) {
    return { kind: "error", message: error instanceof Error ? error.message : String(error) };
  }
  const body: unknown = await response.json().catch(() => null);
  if (response.status === 401) return { kind: "unauthorized" };
  if (response.status === 429) {
    const next = field(body, "nextAllowedAt");
    return { kind: "too-soon", nextAllowedAt: typeof next === "string" ? new Date(next) : null };
  }
  if (!response.ok) {
    const message = field(body, "message");
    return { kind: "error", message: typeof message === "string" ? message : `HTTP ${response.status}` };
  }
  const inserted = field(body, "inserted");
  return { kind: "ok", inserted: typeof inserted === "number" ? inserted : 0 };
}
