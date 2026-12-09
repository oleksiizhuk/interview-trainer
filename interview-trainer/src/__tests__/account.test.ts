// Локальные аккаунты + статистика квизов + ссылки «Почитать»
import { beforeEach, describe, expect, test } from "vitest";
import {
  aggregate, clearRuns, createAccount, deleteAccount, recordRun, switchAccount, type QuizRun,
} from "../account/store";
import { readMoreFor } from "../quiz/readMore";
import { QUESTIONS } from "../quiz/questions";

const run = (correct: number, total: number, topic = "Senior · Security"): QuizRun => ({
  at: Date.now(),
  source: "quiz",
  total,
  correct,
  bySection: { [topic.split(" · ")[0]]: { ok: correct, total } },
  byTopic: { [topic]: { ok: correct, total } },
});
const stats = (user: string | null): QuizRun[] => JSON.parse(localStorage.getItem(user === null ? "quiz-stats-guest" : `quiz-stats:${user}`) ?? "[]");

beforeEach(() => localStorage.clear());

describe("аккаунты и статистика", () => {
  test("без аккаунта прогон пишется гостю, при создании переносится", () => {
    recordRun(run(3, 5));
    expect(stats(null)).toHaveLength(1);
    expect(createAccount("  Олексій ", true)).toBe("ok");
    expect(stats("Олексій")).toHaveLength(1);
    expect(stats(null)).toHaveLength(0);
  });

  test("пустое имя и дубликат (без учёта регистра) отклоняются", () => {
    expect(createAccount("   ", false)).toBe("empty");
    createAccount("Anna", false);
    expect(createAccount("anna", false)).toBe("exists");
  });

  test("статистика раздельная по аккаунтам; удаление стирает только свою", () => {
    createAccount("A", false);
    recordRun(run(1, 2));
    createAccount("B", false);
    recordRun(run(2, 2));
    recordRun(run(0, 2));
    expect(stats("A")).toHaveLength(1);
    expect(stats("B")).toHaveLength(2);
    deleteAccount("B");
    expect(stats("B")).toHaveLength(0);
    switchAccount("A");
    clearRuns("A");
    expect(stats("A")).toHaveLength(0);
  });

  test("aggregate суммирует по темам", () => {
    const agg = Object.fromEntries(aggregate([run(1, 2), run(2, 3), run(1, 1, "JS · Closures")], "byTopic"));
    expect(agg["Senior · Security"]).toEqual({ ok: 3, total: 5 });
    expect(agg["JS · Closures"]).toEqual({ ok: 1, total: 1 });
  });
});

describe("ссылки «Почитать»", () => {
  test("вопрос про refresh token даёт ссылку на MMKV и Keychain", () => {
    const q = QUESTIONS.find((x) => x.q.includes("refresh token") && x.o.some((o) => o.includes("MMKV")));
    expect(q).toBeDefined();
    const urls = q ? readMoreFor(q).map((l) => l.url) : [];
    expect(urls).toContain("https://github.com/mrousavy/react-native-mmkv");
    expect(urls.some((u) => u.includes("keychain"))).toBe(true);
  });

  test("все ссылки — https и не больше 4 на вопрос", () => {
    for (const q of QUESTIONS) {
      const links = readMoreFor(q);
      expect(links.length).toBeLessThanOrEqual(4);
      for (const l of links) expect(l.url.startsWith("https://")).toBe(true);
    }
  });
});

describe("ревью-фиксы", () => {
  beforeEach(() => localStorage.clear());

  test("профиль «__guest» не делит статистику с гостем", () => {
    recordRun(run(1, 2)); // гость
    createAccount("__guest", false);
    recordRun(run(2, 2));
    deleteAccount("__guest");
    expect(stats(null)).toHaveLength(1);
  });

  test("«Почитать» не ведёт в доки дистракторов", () => {
    const q = QUESTIONS[0];
    const wrong = { ...q, o: [q.o[0], q.o[1], q.o[2], q.o[3]] as typeof q.o };
    const onlyRight = readMoreFor({ ...wrong, o: wrong.o.map((o, i) => (i === q.a ? o : "Redux Toolkit Apollo")) as typeof q.o });
    expect(onlyRight).toEqual(readMoreFor({ ...wrong, o: wrong.o.map((o, i) => (i === q.a ? o : "")) as typeof q.o }));
  });
});
