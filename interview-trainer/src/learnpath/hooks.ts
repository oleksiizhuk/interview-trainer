// Learn Path — хуки и хелперы для компонентов (отдельно от ui.tsx ради fast refresh).
import { useEffect, useState, type CSSProperties } from "react";
import { useLang } from "../LangContext";
import type { LpState } from "./store";
import type { Bi, LpUser } from "./types";

export function useT() {
  const lang = useLang();
  return {
    lang,
    t: (ru: string, en: string) => (lang === "en" ? en : ru),
    b: (x: Bi) => x[lang],
  };
}

/** CSS-переменная акцента трека без кастов */
export const accentStyle = (color: string): CSSProperties & Record<"--accent", string> => ({ "--accent": color });

/** Тикающее «сейчас» для относительного времени */
export function useNow(ms = 30_000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

/** Люди на доске: текущий пользователь первым */
export function peopleOf(s: LpState): LpUser[] {
  const me = s.session?.user;
  const users = s.board?.users ?? (me ? [me] : []);
  if (!me) return users;
  return [me, ...users.filter((u) => u.id !== me.id)];
}

export const KIND_LABEL: Record<"learn" | "vibe" | "life", Bi> = {
  learn: { ru: "🛠 учим руками", en: "🛠 hands-on" },
  vibe: { ru: "✨ вайбкодим с AI", en: "✨ vibe-coding with AI" },
  life: { ru: "🌱 жизнь", en: "🌱 life" },
};

