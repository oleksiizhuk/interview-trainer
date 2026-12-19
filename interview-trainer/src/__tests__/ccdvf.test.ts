import { afterEach, describe, expect, it, vi } from "vitest";
import { CCDVF_QUESTIONS } from "../topics/assessment/ccdvf/questions";
import { CCDVF_DOMAINS } from "../topics/assessment/ccdvf/types";
import { generateQuestions, mergeBank } from "../topics/assessment/ccdvf/api";

describe("CCDV-F question bank", () => {
  it("covers every blueprint domain", () => {
    for (const domain of CCDVF_DOMAINS) {
      expect(CCDVF_QUESTIONS.filter((question) => question.domain === domain).length).toBeGreaterThanOrEqual(3);
    }
  });

  it("has stable unique ids and valid multi-select contracts", () => {
    expect(new Set(CCDVF_QUESTIONS.map((question) => question.id)).size).toBe(CCDVF_QUESTIONS.length);
    for (const question of CCDVF_QUESTIONS) {
      expect(question.options).toHaveLength(4);
      expect(question.correct.length).toBeGreaterThanOrEqual(1);
      expect(question.correct.length).toBeLessThanOrEqual(2);
      expect(new Set(question.correct).size).toBe(question.correct.length);
      expect(question.correct.every((index) => index >= 0 && index < question.options.length)).toBe(true);
      expect(question.scenario.ru).not.toBe("");
      expect(question.scenario.en).not.toBe("");
      expect(question.explanation.ru).not.toBe("");
      expect(question.explanation.en).not.toBe("");
    }
  });
});

describe("CCDV-F API bank merge", () => {
  const apiItem = (id: string, extra: Record<string, unknown> = {}) => ({
    id, domain: "agents", objective: "o", scenario: "s", question: "q", explanation: "e",
    options: ["A", "B", "C", "D"].map((optionId) => ({ id: optionId, text: optionId })),
    correctOptionIds: ["B", "D"], ...extra,
  });

  it("adds API questions to the offline bank instead of replacing it", () => {
    const merged = mergeBank([apiItem("gen-1"), apiItem("gen-2")], CCDVF_QUESTIONS);
    expect(merged).toHaveLength(CCDVF_QUESTIONS.length + 2);
    expect(merged[0].correct).toEqual([1, 3]);
  });

  it("drops malformed items and keeps the offline bank when nothing is usable", () => {
    expect(mergeBank([], CCDVF_QUESTIONS)).toBe(CCDVF_QUESTIONS);
    expect(mergeBank({ error: 1 }, CCDVF_QUESTIONS)).toBe(CCDVF_QUESTIONS);
    const bad = [apiItem("x1", { domain: "nope" }), apiItem("x2", { correctOptionIds: ["Z"] }), apiItem("x3", { options: [] })];
    expect(mergeBank(bad, CCDVF_QUESTIONS)).toBe(CCDVF_QUESTIONS);
  });

  it("lets an API question with the same id win over the local one", () => {
    const id = CCDVF_QUESTIONS[0].id;
    const merged = mergeBank([apiItem(id)], CCDVF_QUESTIONS);
    expect(merged).toHaveLength(CCDVF_QUESTIONS.length);
    expect(merged.filter((question) => question.id === id)).toHaveLength(1);
  });
});

describe("CCDV-F generate button API", () => {
  afterEach(() => vi.unstubAllGlobals());
  const reply = (status: number, body: unknown) =>
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status })));

  it("calls without any secret and reports inserted questions", async () => {
    reply(200, { status: "generated", generated: 8, inserted: 8 });
    await expect(generateQuestions()).resolves.toEqual({ kind: "ok", inserted: 8 });
    const [url, init] = vi.mocked(fetch).mock.calls[0];
    expect(String(url)).toMatch(/\/cron\/ccdvf\/generate$/);
    expect(new Headers(init?.headers).get("Authorization")).toBeNull();
  });

  it("maps the hourly 429 limit and server errors", async () => {
    reply(429, { nextAllowedAt: "2026-12-18T16:00:00.000Z" });
    await expect(generateQuestions()).resolves.toEqual({ kind: "too-soon", nextAllowedAt: new Date("2026-12-18T16:00:00.000Z") });
    reply(500, { message: "boom" });
    await expect(generateQuestions()).resolves.toEqual({ kind: "error", message: "boom" });
  });
});
