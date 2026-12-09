// Learn Path — чистые функции над контентом (TRACKS) и доской (Board).
// Без React и без сети: всё покрыто src/__tests__/learnpath.test.ts.
import type { Bi, Board, PathHabit, PathStage, PathStep, PathTrack, ProgressEntry } from "./types";

export type Stat = { done: number; total: number; percent: number };
export type DoneSet = ReadonlySet<string>;

const stat = (done: number, total: number): Stat => ({
  done,
  total,
  percent: total === 0 ? 0 : Math.round((done / total) * 100),
});
const sum = (xs: Stat[]): Stat => stat(xs.reduce((a, s) => a + s.done, 0), xs.reduce((a, s) => a + s.total, 0));

/* ---------- ключи прогресса ---------- */
export const taskKey = (stepId: string, index: number) => `${stepId}#${index}`;
export const questionKey = (stepId: string, index: number) => `${stepId}#q${index}`;
export const habitKey = (habitId: string, ymd: string) => `habit:${habitId}:${ymd}`;

/** key → множество userId, отметивших его */
export function whoDone(board: Board | null): Map<string, Set<string>> {
  const m = new Map<string, Set<string>>();
  for (const p of board?.progress ?? []) {
    const s = m.get(p.key) ?? new Set<string>();
    s.add(p.userId);
    m.set(p.key, s);
  }
  return m;
}

/** userId → множество отмеченных ключей */
export function doneByUser(board: Board | null): Map<string, Set<string>> {
  const m = new Map<string, Set<string>>();
  for (const u of board?.users ?? []) m.set(u.id, new Set());
  for (const p of board?.progress ?? []) {
    const s = m.get(p.userId) ?? new Set<string>();
    s.add(p.key);
    m.set(p.userId, s);
  }
  return m;
}

/* ---------- проценты ---------- */
// Шаг = задачи + вопросы («разобрался»). Шаг без них засчитывается по ключу самого шага.
export function stepStat(step: PathStep, done: DoneSet): Stat {
  const keys = [
    ...step.tasks.map((_, i) => taskKey(step.id, i)),
    ...(step.questions ?? []).map((_, i) => questionKey(step.id, i)),
  ];
  if (keys.length === 0) return stat(done.has(step.id) ? 1 : 0, 1);
  return stat(keys.filter((k) => done.has(k)).length, keys.length);
}
export const isStepDone = (step: PathStep, done: DoneSet) => {
  const s = stepStat(step, done);
  return s.done === s.total;
};
export const stageStat = (stage: PathStage, done: DoneSet): Stat => sum(stage.steps.map((s) => stepStat(s, done)));
export const trackStat = (track: PathTrack, done: DoneSet): Stat => sum(track.stages.map((s) => stageStat(s, done)));
export const overallStat = (tracks: PathTrack[], done: DoneSet): Stat => sum(tracks.map((t) => trackStat(t, done)));

/** Общий процент нескольких людей: все их отметки / все возможные (у всех одинаковый контент → то же, что среднее). */
export function combinedStat(tracks: PathTrack[], sets: DoneSet[]): Stat {
  return sum(sets.map((d) => overallStat(tracks, d)));
}

/** Первый незавершённый шаг трека (или всех треков) — «что дальше». */
export function nextStep(tracks: PathTrack[], done: DoneSet): { track: PathTrack; stage: PathStage; step: PathStep } | null {
  for (const track of tracks)
    for (const stage of track.stages)
      for (const step of stage.steps) if (!isStepDone(step, done)) return { track, stage, step };
  return null;
}

/* ---------- даты (локальное время!) ---------- */
const pad = (n: number) => String(n).padStart(2, "0");
/** YYYY-MM-DD из ЛОКАЛЬНЫХ частей даты (toISOString дал бы UTC и сдвиг дня). */
export const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function parseYmd(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
export function addDays(d: Date, n: number): Date {
  // через конструктор, а не +86400000 — переход на летнее время не ломает день
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}
/** 7 дат недели (пн…вс), содержащей `anchor`, со сдвигом на `offset` недель. */
export function weekDates(anchor: Date, offset = 0): string[] {
  const mondayShift = (anchor.getDay() + 6) % 7; // пн = 0
  const monday = addDays(anchor, -mondayShift + offset * 7);
  return Array.from({ length: 7 }, (_, i) => ymd(addDays(monday, i)));
}

/* ---------- привычки ---------- */
export const habitWeekCount = (habit: PathHabit, done: DoneSet, week: string[]) =>
  week.filter((d) => done.has(habitKey(habit.id, d))).length;

/** Серия дней подряд. Сегодня ещё не отмечено — серия не рвётся, считаем со вчера. */
export function habitStreak(habit: PathHabit, done: DoneSet, today: Date): number {
  let day = done.has(habitKey(habit.id, ymd(today))) ? today : addDays(today, -1);
  let n = 0;
  while (done.has(habitKey(habit.id, ymd(day)))) {
    n++;
    day = addDays(day, -1);
  }
  return n;
}

/* ---------- лента активности ---------- */
export type ActivityItem = {
  entry: ProgressEntry;
  track: PathTrack;
  what: Bi; // «Шаг · задача» или «Привычка · дата»
};

export function describeKey(key: string, tracks: PathTrack[]): { track: PathTrack; what: Bi } | null {
  const habit = /^habit:(.+):(\d{4}-\d{2}-\d{2})$/.exec(key);
  if (habit) {
    for (const track of tracks) {
      const h = track.habits?.find((x) => x.id === habit[1]);
      if (h) {
        const date = habit[2].slice(5).split("-").reverse().join(".");
        return { track, what: { ru: `${h.emoji} ${h.title.ru} · ${date}`, en: `${h.emoji} ${h.title.en} · ${date}` } };
      }
    }
    return null;
  }
  const hash = key.lastIndexOf("#");
  const stepId = hash === -1 ? key : key.slice(0, hash);
  const suffix = hash === -1 ? "" : key.slice(hash + 1);
  const isQuestion = suffix.startsWith("q");
  const index = hash === -1 ? -1 : Number(isQuestion ? suffix.slice(1) : suffix);
  for (const track of tracks)
    for (const stage of track.stages) {
      const step = stage.steps.find((s) => s.id === stepId);
      if (!step) continue;
      const task = index >= 0 ? (isQuestion ? step.questions?.[index]?.q : step.tasks[index]) : undefined;
      if (index >= 0 && !task) return null;
      return {
        track,
        what: task
          ? isQuestion
            ? { ru: `${step.title.ru} · ❓ ${task.ru}`, en: `${step.title.en} · ❓ ${task.en}` }
            : { ru: `${step.title.ru} · ${task.ru}`, en: `${step.title.en} · ${task.en}` }
          : step.title,
      };
    }
  return null;
}

export function recentActivity(board: Board | null, tracks: PathTrack[], limit = 12): ActivityItem[] {
  const out: ActivityItem[] = [];
  const sorted = [...(board?.progress ?? [])].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  for (const entry of sorted) {
    const d = describeKey(entry.key, tracks);
    if (d) out.push({ entry, ...d });
    if (out.length >= limit) break;
  }
  return out;
}

/** «5 мин назад» / «5 minutes ago» */
export function relativeTime(iso: string, now: number, lang: "ru" | "en"): string {
  const sec = Math.round((Date.parse(iso) - now) / 1000);
  if (!Number.isFinite(sec)) return "";
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
  const abs = Math.abs(sec);
  if (abs < 45) return lang === "ru" ? "только что" : "just now";
  if (abs < 3600) return rtf.format(Math.round(sec / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(sec / 3600), "hour");
  if (abs < 86400 * 7) return rtf.format(Math.round(sec / 86400), "day");
  if (abs < 86400 * 30) return rtf.format(Math.round(sec / (86400 * 7)), "week");
  return rtf.format(Math.round(sec / (86400 * 30)), "month");
}

/* ---------- аватары ---------- */
const AVATAR_COLORS = ["#4f6ef7", "#e8590c", "#2f9e44", "#ae3ec9", "#1098ad", "#d6336c", "#f59f00", "#5c7cfa"];
/** Детерминированный цвет по имени (одинаковый у обоих друзей). */
export function avatarColor(name: string): string {
  let h = 0;
  for (const ch of name.toLowerCase()) h = (h * 31 + (ch.codePointAt(0) ?? 0)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}
export const initial = (name: string) => (name.trim()[0] ?? "?").toUpperCase();

/* ---------- оптимистичное обновление ---------- */
export function applyToggle(board: Board, userId: string, key: string, done: boolean, at: string): Board {
  const rest = board.progress.filter((p) => !(p.userId === userId && p.key === key));
  return { ...board, progress: done ? [...rest, { key, userId, at }] : rest };
}
