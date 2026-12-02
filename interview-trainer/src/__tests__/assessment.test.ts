// Страж банка устной тренировки: у каждого вопроса есть ru/en-текст,
// тезисы и развёрнутый ответ (mockAnswers.ts) на обоих языках.
import { describe, expect, test } from "vitest";
import { MOCK_QUESTIONS } from "../topics/assessment/mockQuestions";
import { MOCK_ANSWERS } from "../topics/assessment/mockAnswers";

describe("assessment: вопросы устной тренировки", () => {
  test("у каждого вопроса есть ответ на RU и EN", () => {
    const missing = MOCK_QUESTIONS.filter((q) => {
      const a = MOCK_ANSWERS[q.q.en];
      return !a || !a.ru.trim() || !a.en.trim();
    }).map((q) => q.q.en);
    expect(missing).toEqual([]);
  });

  test("нет ответов-сирот (ключ без вопроса)", () => {
    const keys = new Set(MOCK_QUESTIONS.map((q) => q.q.en));
    expect(Object.keys(MOCK_ANSWERS).filter((k) => !keys.has(k))).toEqual([]);
  });

  test("у вопросов есть тезисы на обоих языках", () => {
    for (const q of MOCK_QUESTIONS) {
      expect(q.q.ru && q.q.en).toBeTruthy();
      expect(q.points.length).toBeGreaterThan(0);
      for (const p of q.points) expect(p.ru && p.en).toBeTruthy();
    }
  });
});
