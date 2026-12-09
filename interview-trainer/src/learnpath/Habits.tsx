// Learn Path — привычки: неделя (пн…вс) × привычки. Свои дни отмечаются,
// неделю друга можно посмотреть (только чтение).
import { useState } from "react";
import { doneByUser, habitKey, habitStreak, habitWeekCount, parseYmd, weekDates, ymd } from "./progress";
import { toggle, type LpState } from "./store";
import type { LpUser, PathTrack } from "./types";
import { useT } from "./hooks";
import { Avatar } from "./ui";

const EMPTY: ReadonlySet<string> = new Set();

export default function Habits({ track, s, people }: { track: PathTrack; s: LpState; people: LpUser[] }) {
  const { t, b, lang } = useT();
  const [offset, setOffset] = useState(0);
  const [viewerId, setViewerId] = useState<string | null>(null);
  const habits = track.habits ?? [];
  const me = s.session?.user;
  const viewer = people.find((p) => p.id === viewerId) ?? me ?? people[0];
  const readOnly = !me || viewer?.id !== me.id;
  const done = viewer ? (doneByUser(s.board).get(viewer.id) ?? EMPTY) : EMPTY;

  const today = new Date();
  const todayYmd = ymd(today);
  const week = weekDates(today, offset);
  const dayFmt = new Intl.DateTimeFormat(lang, { weekday: "short" });
  const fullFmt = new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long" });
  const rangeFmt = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short" });
  const range = `${rangeFmt.format(parseYmd(week[0]))} – ${rangeFmt.format(parseYmd(week[6]))}`;

  return (
    <section className="lp-habits" aria-label={t("Привычки", "Habits")}>
      <div className="lp-habits-top">
        <h3>🔁 {t("Привычки", "Habits")}</h3>
        {people.length > 1 && (
          <div className="lp-seg" role="group" aria-label={t("Чья неделя", "Whose week")}>
            {people.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={viewer?.id === p.id}
                onClick={() => setViewerId(p.id)}
              >
                <Avatar user={p} size={18} />
                {p.id === me?.id ? t("Я", "Me") : p.name}
              </button>
            ))}
          </div>
        )}
        <div className="lp-week-nav">
          <button type="button" onClick={() => setOffset(offset - 1)} aria-label={t("Прошлая неделя", "Previous week")}>
            ‹
          </button>
          <button
            type="button"
            className="lp-week-label"
            onClick={() => setOffset(0)}
            disabled={offset === 0}
            title={t("К текущей неделе", "Back to this week")}
          >
            {offset === 0 ? t("Эта неделя", "This week") : range}
          </button>
          <button
            type="button"
            onClick={() => setOffset(offset + 1)}
            disabled={offset >= 0}
            aria-label={t("Следующая неделя", "Next week")}
          >
            ›
          </button>
        </div>
      </div>
      {readOnly && viewer && me && (
        <p className="lp-muted lp-small">
          👀 {t(`Неделя ${viewer.name} — только просмотр`, `${viewer.name}'s week — read only`)}
        </p>
      )}

      <div className="lp-habit-grid">
        <div className="lp-habit-row lp-habit-days" aria-hidden="true">
          <span />
          {week.map((d) => (
            <span key={d} className={"lp-day-name" + (d === todayYmd ? " lp-today" : "")}>
              {dayFmt.format(parseYmd(d))}
              <small>{parseYmd(d).getDate()}</small>
            </span>
          ))}
          <span />
        </div>
        {habits.map((h) => {
          const count = habitWeekCount(h, done, week);
          const streak = habitStreak(h, done, today);
          const hit = count >= h.perWeek;
          return (
            <div key={h.id} className="lp-habit-row">
              <span className="lp-habit-name" title={b(h.hint)}>
                <span>
                  <span aria-hidden="true">{h.emoji}</span> {b(h.title)}
                </span>
                <small className="lp-muted">{b(h.hint)}</small>
              </span>
              {week.map((d) => {
                const key = habitKey(h.id, d);
                const on = done.has(key);
                const future = d > todayYmd;
                return (
                  <button
                    key={d}
                    type="button"
                    className={"lp-cell" + (on ? " lp-on" : "") + (d === todayYmd ? " lp-today" : "")}
                    aria-pressed={on}
                    aria-label={`${b(h.title)} — ${fullFmt.format(parseYmd(d))}`}
                    disabled={readOnly || future}
                    onClick={() => void toggle(key, !on)}
                  >
                    <span aria-hidden="true">{on ? "✓" : ""}</span>
                  </button>
                );
              })}
              <span className={"lp-habit-score" + (hit ? " lp-hit" : "")}>
                <span title={t("За неделю / цель", "This week / target")}>
                  {count}/{h.perWeek}
                </span>
                {streak > 1 && offset === 0 && (
                  <span title={t("Дней подряд", "Days in a row")}>🔥{streak}</span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
