// Страж контента Learn Path: id — ключи прогресса на сервере, поэтому они
// уникальны и стабильны; весь текст двуязычный; чеклисты разумного размера.
import { describe, expect, test } from "vitest";
import { TRACKS } from "../learnpath/data";
import type { Bi } from "../learnpath/types";

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const isBi = (b: Bi | undefined) =>
  !!b && b.ru.trim().length > 0 && b.en.trim().length > 0;

describe("learnpath data", () => {
  test("три трека в порядке rn, health, career", () => {
    expect(TRACKS.map((t) => t.id)).toEqual(["rn", "health", "career"]);
  });

  test("все id глобально уникальны, kebab-case и с префиксом трека", () => {
    const seen = new Set<string>();
    const check = (id: string, trackId: string) => {
      expect(id, id).toMatch(KEBAB);
      if (id !== trackId) expect(id.startsWith(`${trackId}-`), `${id}: нет префикса ${trackId}-`).toBe(true);
      expect(seen.has(id), `дубль id: ${id}`).toBe(false);
      seen.add(id);
    };
    for (const track of TRACKS) {
      check(track.id, track.id);
      for (const stage of track.stages) {
        check(stage.id, track.id);
        for (const step of stage.steps) check(step.id, track.id);
      }
      for (const habit of track.habits ?? []) check(habit.id, track.id);
    }
  });

  test("весь текст на двух языках (ru и en не пустые)", () => {
    for (const track of TRACKS) {
      expect(isBi(track.title) && isBi(track.subtitle), track.id).toBe(true);
      expect(track.accent).toMatch(/^#[0-9a-f]{6}$/i);
      for (const stage of track.stages) {
        expect(isBi(stage.title) && isBi(stage.goal), stage.id).toBe(true);
        for (const step of stage.steps) {
          const fields: [string, Bi | undefined][] = [
            ["title", step.title],
            ["why", step.why],
            ["done", step.done],
            ["estimate", step.estimate],
            ...step.tasks.map((task, i): [string, Bi] => [`tasks[${i}]`, task]),
          ];
          for (const [name, b] of fields) {
            if (name === "estimate" && b === undefined) continue;
            expect(isBi(b), `${step.id}.${name}`).toBe(true);
          }
        }
      }
      for (const habit of track.habits ?? []) {
        expect(isBi(habit.title) && isBi(habit.hint), habit.id).toBe(true);
      }
    }
  });

  test("у этапа ≥ 1 шага, у шага 2–6 задач, код ≤ 12 строк", () => {
    for (const track of TRACKS) {
      expect(track.stages.length, track.id).toBeGreaterThan(0);
      for (const stage of track.stages) {
        expect(stage.steps.length, stage.id).toBeGreaterThanOrEqual(1);
        for (const step of stage.steps) {
          expect(step.tasks.length, step.id).toBeGreaterThanOrEqual(2);
          expect(step.tasks.length, step.id).toBeLessThanOrEqual(6);
          if (step.code) expect(step.code.split("\n").length, `${step.id}.code`).toBeLessThanOrEqual(12);
        }
      }
    }
  });

  test("вопросы шагов: 0–5 на шаг, q и a на двух языках", () => {
    for (const track of TRACKS)
      for (const stage of track.stages)
        for (const step of stage.steps) {
          const questions = step.questions ?? [];
          expect(questions.length, `${step.id}.questions`).toBeLessThanOrEqual(5);
          questions.forEach((question, i) => {
            expect(isBi(question.q), `${step.id}.questions[${i}].q`).toBe(true);
            expect(isBi(question.a), `${step.id}.questions[${i}].a`).toBe(true);
          });
        }
  });

  test("RN: каждый этап-фича закрывает хотя бы один вопрос с собеса", () => {
    const rn = TRACKS.find((t) => t.id === "rn");
    expect(rn).toBeDefined();
    for (const stage of rn?.stages ?? []) {
      const withQuestions = stage.steps.filter((s) => (s.questions?.length ?? 0) > 0);
      expect(withQuestions.length, `${stage.id}: нет шага с questions`).toBeGreaterThan(0);
    }
  });

  test("ссылки только https и с подписью", () => {
    for (const track of TRACKS)
      for (const stage of track.stages)
        for (const step of stage.steps)
          for (const link of step.links ?? []) {
            expect(link.url.startsWith("https://"), `${step.id}: ${link.url}`).toBe(true);
            expect(link.label.trim().length, `${step.id}: ${link.url}`).toBeGreaterThan(0);
          }
  });

  test("привычки: perWeek — целое 1–7", () => {
    for (const track of TRACKS)
      for (const habit of track.habits ?? []) {
        expect(Number.isInteger(habit.perWeek), habit.id).toBe(true);
        expect(habit.perWeek, habit.id).toBeGreaterThanOrEqual(1);
        expect(habit.perWeek, habit.id).toBeLessThanOrEqual(7);
      }
  });
});
