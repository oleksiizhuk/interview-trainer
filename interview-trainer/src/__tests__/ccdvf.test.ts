import { describe, expect, it } from "vitest";
import { CCDVF_QUESTIONS } from "../topics/assessment/ccdvf/questions";
import { CCDVF_DOMAINS } from "../topics/assessment/ccdvf/types";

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
