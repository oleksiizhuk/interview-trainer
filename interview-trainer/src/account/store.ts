// Локальные «аккаунты» и статистика квизов — только localStorage, без сервера.
// Аккаунт = имя профиля (без пароля: пароль в localStorage ничего не защищает,
// любой с доступом к браузеру его прочитает). Без аккаунта статистика пишется
// в гостевой профиль; при создании аккаунта гостевую можно забрать себе.
import { useSyncExternalStore } from "react";

export type Score = { ok: number; total: number };

export type QuizRun = {
  at: number; // Date.now()
  source: "quiz" | "assessment";
  total: number;
  correct: number;
  bySection: Record<string, Score>;
  byTopic: Record<string, Score>; // q.t целиком: "Senior · Security"
};

type Account = { name: string; createdAt: number };
type AccountsState = { accounts: Account[]; current: string | null };

const ACCOUNTS_KEY = "accounts";
// гость — отдельный ключ вне пространства имён профилей: профиль с любым именем с ним не совпадёт
const statsKey = (user: string | null) => (user === null ? "quiz-stats-guest" : `quiz-stats:${user}`);
const MAX_RUNS = 500;

// ── подписка: компоненты перерисовываются при любой записи (и из других вкладок)
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === ACCOUNTS_KEY || e.key?.startsWith("quiz-stats:")) l();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
};

function readJson(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null; // битый JSON — как будто пусто
  }
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function parseAccounts(raw: unknown): AccountsState {
  if (!isObj(raw) || !Array.isArray(raw.accounts)) return { accounts: [], current: null };
  const accounts = raw.accounts.filter(
    (a): a is Account => isObj(a) && typeof a.name === "string" && typeof a.createdAt === "number",
  );
  const current = typeof raw.current === "string" && accounts.some((a) => a.name === raw.current) ? raw.current : null;
  return { accounts, current };
}

function parseRuns(raw: unknown): QuizRun[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (r): r is QuizRun =>
      isObj(r) && typeof r.at === "number" && typeof r.total === "number" && typeof r.correct === "number" &&
      isObj(r.bySection) && isObj(r.byTopic),
  );
}

// useSyncExternalStore требует стабильный снапшот — кэшируем по сырой строке
let accCache: { raw: string | null; val: AccountsState } = { raw: "", val: { accounts: [], current: null } };
function getAccounts(): AccountsState {
  const raw = localStorage.getItem(ACCOUNTS_KEY);
  if (raw !== accCache.raw) accCache = { raw, val: parseAccounts(readJson(ACCOUNTS_KEY)) };
  return accCache.val;
}
const runsCache = new Map<string, { raw: string | null; val: QuizRun[] }>();
function getRuns(user: string | null): QuizRun[] {
  const key = statsKey(user);
  const raw = localStorage.getItem(key);
  const hit = runsCache.get(key);
  if (hit && hit.raw === raw) return hit.val;
  const val = parseRuns(readJson(key));
  runsCache.set(key, { raw, val });
  return val;
}

const saveAccounts = (s: AccountsState) => {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(s));
  emit();
};

// ── API
export function useAccounts(): AccountsState {
  return useSyncExternalStore(subscribe, getAccounts);
}

export function useRuns(user: string | null): QuizRun[] {
  return useSyncExternalStore(subscribe, () => getRuns(user));
}

export type CreateResult = "ok" | "empty" | "exists";

export function createAccount(rawName: string, takeGuestStats: boolean): CreateResult {
  const name = rawName.trim().slice(0, 40);
  if (!name) return "empty";
  const s = getAccounts();
  if (s.accounts.some((a) => a.name.toLowerCase() === name.toLowerCase())) return "exists";
  if (takeGuestStats) {
    const guest = localStorage.getItem(statsKey(null));
    if (guest) {
      localStorage.setItem(statsKey(name), guest);
      localStorage.removeItem(statsKey(null));
    }
  }
  saveAccounts({ accounts: [...s.accounts, { name, createdAt: Date.now() }], current: name });
  return "ok";
}

export function switchAccount(name: string | null) {
  saveAccounts({ ...getAccounts(), current: name });
}

export function deleteAccount(name: string) {
  const s = getAccounts();
  localStorage.removeItem(statsKey(name));
  saveAccounts({
    accounts: s.accounts.filter((a) => a.name !== name),
    current: s.current === name ? null : s.current,
  });
}

export function recordRun(run: QuizRun) {
  const user = getAccounts().current;
  const runs = [...getRuns(user), run].slice(-MAX_RUNS);
  localStorage.setItem(statsKey(user), JSON.stringify(runs));
  emit();
}

export function clearRuns(user: string | null) {
  localStorage.removeItem(statsKey(user));
  emit();
}

// ── агрегаты для страницы статистики
export function aggregate(runs: QuizRun[], key: "bySection" | "byTopic"): [string, Score][] {
  const sum: Record<string, Score> = {};
  for (const r of runs) {
    for (const [k, s] of Object.entries(r[key])) {
      sum[k] ??= { ok: 0, total: 0 };
      sum[k].ok += s.ok;
      sum[k].total += s.total;
    }
  }
  return Object.entries(sum);
}

export const pct = (s: Score) => (s.total ? Math.round((s.ok / s.total) * 100) : 0);
