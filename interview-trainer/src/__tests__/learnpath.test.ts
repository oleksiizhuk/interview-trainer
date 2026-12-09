// Learn Path: чистые функции прогресса, даты в локальном времени, разбор ошибок API.
// Контент — локальная фикстура (data.ts наполняется отдельно и может быть пустым).
import { describe, expect, test } from "vitest";
import { errorMessage, isInviteError, ApiError, parseBoard } from "../learnpath/api";
import {
  addDays,
  applyToggle,
  avatarColor,
  combinedStat,
  describeKey,
  doneByUser,
  habitKey,
  habitStreak,
  habitWeekCount,
  nextStep,
  overallStat,
  questionKey,
  recentActivity,
  relativeTime,
  stageStat,
  stepStat,
  taskKey,
  trackStat,
  weekDates,
  whoDone,
  ymd,
} from "../learnpath/progress";
import { TRACKS } from "../learnpath/data";
import type { Board, PathTrack } from "../learnpath/types";

const bi = (s: string) => ({ ru: s, en: s });
const step = (id: string, tasks: number) => ({
  id,
  title: bi(id),
  kind: "learn" as const,
  why: bi("why"),
  tasks: Array.from({ length: tasks }, (_, i) => bi(`task ${i}`)),
  done: bi("done"),
});
const TRACK: PathTrack = {
  id: "t",
  title: bi("Track"),
  subtitle: bi("sub"),
  emoji: "🧪",
  accent: "#000",
  stages: [
    { id: "s1", title: bi("S1"), emoji: "1", goal: bi("g"), steps: [step("t-a", 2), step("t-b", 2)] },
    { id: "s2", title: bi("S2"), emoji: "2", goal: bi("g"), steps: [step("t-c", 4)] },
  ],
  habits: [{ id: "run", title: bi("Run"), emoji: "🏃", perWeek: 3, hint: bi("h") }], // = RUN
};
const tracks = [TRACK];
const RUN = { id: "run", title: bi("Run"), emoji: "🏃", perWeek: 3, hint: bi("h") };
const set = (...keys: string[]) => new Set(keys);

describe("проценты", () => {
  test("шаг / этап / трек считаются по задачам", () => {
    const d = set(taskKey("t-a", 0), taskKey("t-a", 1), taskKey("t-c", 0));
    expect(stepStat(TRACK.stages[0].steps[0], d)).toEqual({ done: 2, total: 2, percent: 100 });
    expect(stageStat(TRACK.stages[0], d)).toEqual({ done: 2, total: 4, percent: 50 });
    expect(trackStat(TRACK, d)).toEqual({ done: 3, total: 8, percent: 38 });
    expect(overallStat(tracks, set()).percent).toBe(0);
  });

  test("шаг без задач засчитывается по ключу шага", () => {
    const s = step("t-empty", 0);
    expect(stepStat(s, set()).percent).toBe(0);
    expect(stepStat(s, set("t-empty")).percent).toBe(100);
  });

  test("пустой контент не делит на ноль", () => {
    expect(overallStat([], set("x"))).toEqual({ done: 0, total: 0, percent: 0 });
  });

  test("combined — среднее по людям", () => {
    const a = set(...[0, 1].map((i) => taskKey("t-a", i)), ...[0, 1].map((i) => taskKey("t-b", i))); // 4/8
    const b = set(); // 0/8
    expect(combinedStat(tracks, [a, b]).percent).toBe(25);
  });

  test("nextStep — первый незавершённый шаг", () => {
    expect(nextStep(tracks, set())?.step.id).toBe("t-a");
    expect(nextStep(tracks, set(taskKey("t-a", 0), taskKey("t-a", 1)))?.step.id).toBe("t-b");
    const all = set(...["t-a", "t-b"].flatMap((id) => [taskKey(id, 0), taskKey(id, 1)]), ...[0, 1, 2, 3].map((i) => taskKey("t-c", i)));
    expect(nextStep(tracks, all)).toBeNull();
  });
});

describe("доска", () => {
  const board: Board = {
    users: [
      { id: "u1", name: "Oleksii" },
      { id: "u2", name: "Friend" },
    ],
    progress: [
      { key: taskKey("t-a", 0), userId: "u1", at: "2026-12-01T10:00:00Z" },
      { key: taskKey("t-a", 0), userId: "u2", at: "2026-12-02T10:00:00Z" },
      { key: habitKey("run", "2026-12-03"), userId: "u2", at: "2026-12-03T10:00:00Z" },
      { key: "unknown-step#0", userId: "u1", at: "2026-12-04T10:00:00Z" },
    ],
  };

  test("doneByUser / whoDone", () => {
    const by = doneByUser(board);
    expect(by.get("u1")?.has(taskKey("t-a", 0))).toBe(true);
    expect(by.get("u2")?.size).toBe(2);
    expect([...(whoDone(board).get(taskKey("t-a", 0)) ?? [])].sort()).toEqual(["u1", "u2"]);
    expect(doneByUser(null).size).toBe(0);
  });

  test("лента: новые сверху, неизвестные ключи пропускаются", () => {
    const feed = recentActivity(board, tracks);
    expect(feed.map((a) => a.entry.userId + ":" + a.entry.key)).toEqual([
      "u2:" + habitKey("run", "2026-12-03"),
      "u2:" + taskKey("t-a", 0),
      "u1:" + taskKey("t-a", 0),
    ]);
    expect(feed[0].what.ru).toContain("Run · 03.12");
  });

  test("describeKey: задача, шаг, несуществующий индекс", () => {
    expect(describeKey(taskKey("t-c", 3), tracks)?.what.en).toBe("t-c · task 3");
    expect(describeKey("t-c", tracks)?.what.en).toBe("t-c");
    expect(describeKey(taskKey("t-c", 9), tracks)).toBeNull();
  });

  test("applyToggle: добавляет и снимает только свою отметку", () => {
    const on = applyToggle(board, "u1", taskKey("t-b", 1), true, "2026-12-05T00:00:00Z");
    expect(on.progress).toHaveLength(5);
    const off = applyToggle(on, "u1", taskKey("t-a", 0), false, "x");
    expect(off.progress.some((p) => p.userId === "u2" && p.key === taskKey("t-a", 0))).toBe(true);
    expect(off.progress.some((p) => p.userId === "u1" && p.key === taskKey("t-a", 0))).toBe(false);
    // повторное включение не дублирует
    expect(applyToggle(on, "u1", taskKey("t-b", 1), true, "y").progress).toHaveLength(5);
  });
});

describe("даты в локальном времени", () => {
  test("ymd берёт локальные части даты (не UTC)", () => {
    // 00:30 локального времени — toISOString при UTC+N дал бы вчерашний день
    expect(ymd(new Date(2026, 11, 9, 0, 30))).toBe("2026-12-09");
    expect(ymd(new Date(2026, 0, 1, 23, 59))).toBe("2026-01-01");
  });

  test("weekDates: понедельник…воскресенье, сдвиг недель", () => {
    const wed = new Date(2026, 11, 9, 12); // среда
    expect(weekDates(wed)).toEqual([
      "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13",
    ]);
    expect(weekDates(new Date(2026, 11, 13))[0]).toBe("2026-12-07"); // воскресенье — та же неделя
    expect(weekDates(wed, -1)[0]).toBe("2026-11-30");
    expect(weekDates(new Date(2026, 11, 31), 0)[6]).toBe("2027-01-03"); // через Новый год
  });

  test("addDays переживает переход на летнее время", () => {
    let d = new Date(2026, 2, 1);
    for (let i = 0; i < 40; i++) d = addDays(d, 1);
    expect(ymd(d)).toBe("2026-04-10");
  });
});

describe("привычки", () => {
  const h = RUN;
  const today = new Date(2026, 11, 9, 9);
  const day = (n: number) => habitKey("run", ymd(addDays(today, n)));

  test("серия считается до сегодня включительно", () => {
    expect(habitStreak(h, set(day(0), day(-1), day(-2), day(-4)), today)).toBe(3);
  });
  test("сегодня не отмечено — серия со вчера не рвётся", () => {
    expect(habitStreak(h, set(day(-1), day(-2)), today)).toBe(2);
    expect(habitStreak(h, set(day(-2)), today)).toBe(0);
  });
  test("счёт за неделю", () => {
    expect(habitWeekCount(h, set(day(0), day(-1), day(-2)), weekDates(today))).toBe(3); // пн 7, вт 8, ср 9
    expect(habitWeekCount(h, set(day(-3)), weekDates(today))).toBe(0); // 6-е — прошлая неделя
  });
});

describe("мелочи", () => {
  test("relativeTime", () => {
    const now = Date.parse("2026-12-09T12:00:00Z");
    expect(relativeTime("2026-12-09T11:59:50Z", now, "ru")).toBe("только что");
    expect(relativeTime("2026-12-09T11:55:00Z", now, "en")).toBe("5 minutes ago");
    expect(relativeTime("2026-12-08T12:00:00Z", now, "en")).toBe("yesterday");
  });
  test("avatarColor детерминирован и не зависит от регистра", () => {
    expect(avatarColor("Anna")).toBe(avatarColor("anna"));
    expect(avatarColor("Anna")).toMatch(/^#[0-9a-f]{6}$/);
  });
});

describe("API-клиент", () => {
  test("errorMessage: string, string[], запасной текст", () => {
    expect(errorMessage({ statusCode: 400, message: "Name taken" }, "x")).toBe("Name taken");
    expect(errorMessage({ message: ["name too short", "password too short"] }, "x")).toBe(
      "name too short; password too short",
    );
    expect(errorMessage(null, "HTTP 500")).toBe("HTTP 500");
  });
  test("isInviteError", () => {
    expect(isInviteError(new ApiError(403, "Invite code required"))).toBe(true);
    expect(isInviteError(new ApiError(409, "Name taken"))).toBe(false);
  });
  test("parseBoard отбрасывает мусор", () => {
    const b = parseBoard({ users: [{ id: "1", name: "A" }, { id: 2 }], progress: [{ key: "k", userId: "1", at: "t" }, null] });
    expect(b.users).toHaveLength(1);
    expect(b.progress).toHaveLength(1);
    expect(() => parseBoard({})).toThrow();
  });
});

// Страж контента: работает на любом наполнении data.ts (пустой — пропускается по сути)
describe("контент TRACKS", () => {
  test("id шагов глобально уникальны, у каждого шага есть задачи и EN", () => {
    const ids = TRACKS.flatMap((t) => t.stages.flatMap((s) => s.steps.map((x) => x.id)));
    expect(new Set(ids).size).toBe(ids.length);
    for (const t of TRACKS)
      for (const s of t.stages)
        for (const x of s.steps) {
          expect(x.tasks.length, x.id).toBeGreaterThan(0);
          expect(x.title.en.trim(), x.id).not.toBe("");
          expect(x.id.includes("#"), x.id).toBe(false); // # — разделитель ключа задачи
        }
  });
});

describe("вопросы «закрываем по ходу»", () => {
  const withQ = {
    ...step("t-q", 2),
    questions: [
      { q: bi("Почему не MMKV?"), a: bi("ответ") },
      { q: bi("FlashList vs FlatList?"), a: bi("ответ") },
    ],
  };
  const QT: PathTrack = { ...TRACK, stages: [{ id: "sq", title: bi("SQ"), emoji: "?", goal: bi("g"), steps: [withQ] }] };

  test("вопросы считаются в прогресс шага наравне с задачами", () => {
    expect(stepStat(withQ, set(taskKey("t-q", 0), questionKey("t-q", 1)))).toEqual({ done: 2, total: 4, percent: 50 });
    expect(stepStat(withQ, set(questionKey("t-q", 5)))).toEqual({ done: 0, total: 4, percent: 0 });
  });

  test("ключ вопроса не путается с ключом задачи", () => {
    expect(questionKey("t-q", 0)).toBe("t-q#q0");
    expect(questionKey("t-q", 0)).not.toBe(taskKey("t-q", 0));
  });

  test("лента описывает отметку вопроса текстом вопроса", () => {
    expect(describeKey("t-q#q1", [QT])?.what.ru).toBe("t-q · ❓ FlashList vs FlatList?");
    expect(describeKey("t-q#1", [QT])?.what.ru).toBe("t-q · task 1");
    expect(describeKey("t-q#q9", [QT])).toBeNull();
  });
});

describe("ошибки API на языке интерфейса", () => {
  test("известные сообщения переводятся, неизвестные — как есть", async () => {
    const { localizeError } = await import("../learnpath/api");
    expect(localizeError("invite required", "ru")).toBe("Нужен инвайт-код — спроси у друга");
    expect(localizeError("invalid name or password", "en")).toBe("Wrong name or password");
    expect(localizeError("too many failed attempts, try again in 15 minutes", "ru")).toMatch(/15 минут/);
    expect(localizeError("something else", "ru")).toBe("something else");
    expect(localizeError("Cannot POST /learn-path/auth/login", "ru")).toMatch(/не задеплоен/);
  });
});
