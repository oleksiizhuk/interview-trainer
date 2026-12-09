// Learn Path — типизированный клиент NEST-бэкенда (/learn-path).
// Токен и пользователь — в localStorage (lp-token / lp-user); 401 → logout.
import type { AuthResponse, Board, LpUser, ProgressEntry } from "./types";

const DEFAULT_API = "https://nest-oleksiizhukatts-projects.vercel.app";
export const API_BASE = (import.meta.env.VITE_LEARN_PATH_API ?? DEFAULT_API).replace(/\/+$/, "");

const TOKEN_KEY = "lp-token";
const USER_KEY = "lp-user";

export type Session = { token: string; user: LpUser };

/** status 0 = сеть недоступна (fetch упал, CORS, таймаут). */
export class ApiError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/* ---------- сессия ---------- */
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isUser = (v: unknown): v is LpUser => isObj(v) && typeof v.id === "string" && typeof v.name === "string";

export function loadSession(): Session | null {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const user: unknown = JSON.parse(localStorage.getItem(USER_KEY) ?? "null");
    return token && isUser(user) ? { token, user } : null;
  } catch {
    return null;
  }
}

export function saveSession(s: Session): void {
  localStorage.setItem(TOKEN_KEY, s.token);
  localStorage.setItem(USER_KEY, JSON.stringify(s.user));
}

export function clearSession(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/* ---------- ответы ---------- */
function isAuth(v: unknown): v is AuthResponse {
  return isObj(v) && typeof v.token === "string" && isUser(v.user);
}
const isEntry = (v: unknown): v is ProgressEntry =>
  isObj(v) && typeof v.key === "string" && typeof v.userId === "string" && typeof v.at === "string";

export function parseBoard(v: unknown): Board {
  if (!isObj(v) || !Array.isArray(v.users) || !Array.isArray(v.progress)) {
    throw new ApiError(500, "Unexpected board response");
  }
  return { users: v.users.filter(isUser), progress: v.progress.filter(isEntry) };
}

/** Известные ответы learn-path API → понятный текст на языке интерфейса. */
const KNOWN: Record<string, { ru: string; en: string }> = {
  "invite required": { ru: "Нужен инвайт-код — спроси у друга", en: "An invite code is required — ask your friend" },
  "invalid invite": { ru: "Неверный инвайт-код", en: "Wrong invite code" },
  "user limit reached": { ru: "Регистрация закрыта: мест больше нет", en: "Sign-up is closed: no more seats" },
  "name already taken": { ru: "Это имя уже занято", en: "This name is already taken" },
  "invalid name or password": { ru: "Неверное имя или пароль", en: "Wrong name or password" },
};
export function localizeError(message: string, lang: "ru" | "en"): string {
  const hit = KNOWN[message.trim().toLowerCase()];
  if (hit) return hit[lang];
  if (/^Cannot (GET|POST|PUT) \/learn-path/i.test(message))
    return lang === "ru"
      ? "Бэкенд Learn Path ещё не задеплоен — смержи PR в NEST"
      : "The Learn Path backend isn't deployed yet — merge the NEST PR";
  if (/too many failed attempts/i.test(message))
    return lang === "ru" ? "Слишком много попыток — подожди 15 минут" : "Too many attempts — wait 15 minutes";
  return message;
}

/** Nest: { statusCode, message: string | string[] } → одна читаемая строка. */
export function errorMessage(body: unknown, fallback: string): string {
  if (isObj(body)) {
    const m = body.message;
    if (typeof m === "string" && m.trim()) return m;
    if (Array.isArray(m)) {
      const parts = m.filter((x): x is string => typeof x === "string" && x.trim() !== "");
      if (parts.length) return parts.join("; ");
    }
  }
  return fallback;
}

/* ---------- транспорт ---------- */
// Вызывается при 401 на авторизованном запросе (store делает logout)
let onUnauthorized: () => void = () => {};
export function setUnauthorizedHandler(fn: () => void): void {
  onUnauthorized = fn;
}

async function request(path: string, init: { method: string; body?: unknown; token?: string }): Promise<unknown> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (init.body !== undefined) headers["Content-Type"] = "application/json";
  if (init.token) headers.Authorization = `Bearer ${init.token}`;
  let res: Response;
  try {
    res = await fetch(API_BASE + path, {
      method: init.method,
      headers,
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    });
  } catch {
    throw new ApiError(0, "Server unreachable");
  }
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = null;
  }
  if (!res.ok) {
    if (res.status === 401 && init.token) onUnauthorized();
    throw new ApiError(res.status, errorMessage(body, `HTTP ${res.status}`));
  }
  return body;
}

/* ---------- эндпоинты ---------- */
export async function register(name: string, password: string, invite?: string): Promise<AuthResponse> {
  const body: Record<string, string> = { name, password };
  if (invite) body.invite = invite;
  const res = await request("/learn-path/auth/register", { method: "POST", body });
  if (!isAuth(res)) throw new ApiError(500, "Unexpected auth response");
  return res;
}

export async function login(name: string, password: string): Promise<AuthResponse> {
  const res = await request("/learn-path/auth/login", { method: "POST", body: { name, password } });
  if (!isAuth(res)) throw new ApiError(500, "Unexpected auth response");
  return res;
}

export async function fetchBoard(token: string): Promise<Board> {
  return parseBoard(await request("/learn-path/board", { method: "GET", token }));
}

export async function setProgress(token: string, key: string, done: boolean): Promise<void> {
  await request("/learn-path/progress", { method: "PUT", token, body: { key, done } });
}

/** Сервер просит инвайт-код (по тексту ошибки — бэкенд не отдаёт отдельный код). */
export const isInviteError = (e: unknown): boolean =>
  e instanceof ApiError && (e.status === 400 || e.status === 403) && /invite|инвайт|приглаш/i.test(e.message);
