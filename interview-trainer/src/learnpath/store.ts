// Learn Path — общее состояние (сессия + доска) на useSyncExternalStore:
// живёт на уровне модуля, поэтому переход между страницами PATH не сбрасывает
// доску. Опрос сервера каждые 20 с + при фокусе/возврате во вкладку.
import { useEffect, useSyncExternalStore } from "react";
import * as api from "./api";
import { applyToggle } from "./progress";
import type { Bi, Board } from "./types";

export type LpStatus = "anon" | "loading" | "ready" | "offline";
export type Toast = { id: number; text: Bi };
export type LpState = {
  session: api.Session | null;
  board: Board | null;
  status: LpStatus;
  lastSync: number | null;
  toast: Toast | null;
};

const POLL_MS = 20_000;

const initialSession = typeof localStorage === "undefined" ? null : api.loadSession();
let state: LpState = {
  session: initialSession,
  board: null,
  status: initialSession ? "loading" : "anon",
  lastSync: null,
  toast: null,
};

const listeners = new Set<() => void>();
const set = (patch: Partial<LpState>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const getLpState = () => state;

/* ---------- тост ---------- */
let toastSeq = 0;
let toastTimer: ReturnType<typeof setTimeout> | undefined;
export function showToast(text: Bi): void {
  clearTimeout(toastTimer);
  set({ toast: { id: ++toastSeq, text } });
  toastTimer = setTimeout(() => set({ toast: null }), 4500);
}
export const dismissToast = () => set({ toast: null });

/* ---------- сессия ---------- */
export function logout(): void {
  api.clearSession();
  pending.clear();
  set({ session: null, board: null, status: "anon", lastSync: null });
}
api.setUnauthorizedHandler(() => {
  if (!state.session) return;
  logout();
  showToast({ ru: "Сессия истекла — войди снова", en: "Session expired — please log in again" });
});

// message: null — сервер недоступен (UI покажет двуязычный текст)
export type AuthResult = { ok: true } | { ok: false; message: string | null; inviteRequired: boolean };

async function auth(run: () => Promise<api.Session>): Promise<AuthResult> {
  try {
    const session = await run();
    api.saveSession(session);
    set({ session, status: "loading", board: null });
    void refresh();
    return { ok: true };
  } catch (e) {
    const message =
      e instanceof api.ApiError && e.status === 0
        ? null
        : e instanceof Error
          ? e.message
          : String(e);
    return { ok: false, message, inviteRequired: api.isInviteError(e) };
  }
}
export const login = (name: string, password: string) => auth(() => api.login(name.trim(), password));
export const register = (name: string, password: string, invite?: string) =>
  auth(() => api.register(name.trim(), password, invite?.trim() || undefined));

/* ---------- доска ---------- */
// Отметки «в полёте»: ответ опроса не должен их откатить
const pending = new Map<string, boolean>();
let mutations = 0; // растёт после каждой завершённой отметки
let inflight: Promise<void> | null = null;

export function refresh(): Promise<void> {
  if (inflight) return inflight;
  const session = state.session;
  if (!session) return Promise.resolve();
  const startedAt = mutations;
  inflight = api
    .fetchBoard(session.token)
    .then((board) => {
      if (state.session?.token !== session.token) return; // успели выйти/сменить пользователя
      if (startedAt !== mutations) return; // устаревший снимок — заберём на следующем опросе
      let b = board;
      const now = new Date().toISOString();
      for (const [key, done] of pending) b = applyToggle(b, session.user.id, key, done, now);
      set({ board: b, status: "ready", lastSync: Date.now() });
    })
    .catch((e: unknown) => {
      if (state.session?.token !== session.token) return;
      if (e instanceof api.ApiError && e.status === 401) return; // logout уже сделан
      set({ status: "offline" });
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

export async function toggle(key: string, done: boolean): Promise<void> {
  const session = state.session;
  if (!session) return;
  const userId = session.user.id;
  const base: Board = state.board ?? { users: [session.user], progress: [] };
  const before = base.progress.find((p) => p.userId === userId && p.key === key);
  pending.set(key, done);
  set({ board: applyToggle(base, userId, key, done, new Date().toISOString()) });
  try {
    await api.setProgress(session.token, key, done);
    if (state.status === "offline") set({ status: "ready" });
  } catch (e) {
    if (state.session?.token === session.token && state.board) {
      // откат только этой отметки — остальное могло поменяться за время запроса
      const rest = state.board.progress.filter((p) => !(p.userId === userId && p.key === key));
      set({ board: { ...state.board, progress: before ? [...rest, before] : rest } });
    }
    const msg = e instanceof api.ApiError && e.status === 0 ? null : e instanceof Error ? e.message : null;
    showToast({
      ru: msg ? `Не сохранилось: ${msg}` : "Не сохранилось — сервер недоступен",
      en: msg ? `Not saved: ${msg}` : "Not saved — server unreachable",
    });
  } finally {
    if (pending.get(key) === done) pending.delete(key);
    mutations++;
  }
}

/* ---------- опрос ---------- */
let consumers = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const onWake = () => {
  if (document.visibilityState === "visible") void refresh();
};
function startPolling() {
  void refresh();
  timer = setInterval(() => {
    if (document.visibilityState === "visible") void refresh();
  }, POLL_MS);
  window.addEventListener("focus", onWake);
  document.addEventListener("visibilitychange", onWake);
}
function stopPolling() {
  clearInterval(timer);
  window.removeEventListener("focus", onWake);
  document.removeEventListener("visibilitychange", onWake);
}

/** Состояние Learn Path; пока смонтирован хоть один потребитель — доска опрашивается. */
export function useLearnPath(): LpState {
  useEffect(() => {
    if (consumers++ === 0) startPolling();
    return () => {
      if (--consumers === 0) stopPolling();
    };
  }, []);
  return useSyncExternalStore(subscribe, getLpState);
}
