// Learn Path — обзор: кто сколько прошёл, треки, «что дальше», лента активности.
import { TRACKS } from "./data";
import {
  avatarColor,
  combinedStat,
  doneByUser,
  nextStep,
  overallStat,
  recentActivity,
  relativeTime,
  trackStat,
} from "./progress";
import { useLearnPath } from "./store";
import type { PathTrack } from "./types";
import { accentStyle, peopleOf, useNow, useT } from "./hooks";
import { Avatar, Bar, LpChrome, Ring } from "./ui";

const EMPTY: ReadonlySet<string> = new Set();

export default function Overview({ tracks = TRACKS }: { tracks?: PathTrack[] }) {
  const s = useLearnPath();
  const { t, b, lang } = useT();
  const now = useNow();
  const people = peopleOf(s);
  const done = doneByUser(s.board);
  const setOf = (id: string) => done.get(id) ?? EMPTY;
  const loading = s.status === "loading" && !s.board;
  const combined = combinedStat(tracks, people.map((p) => setOf(p.id)));
  const activity = recentActivity(s.board, tracks, 12);
  const users = new Map((s.board?.users ?? []).map((u) => [u.id, u]));

  return (
    <LpChrome s={s}>
      <section className="lp-hero">
        <div className="lp-hero-text">
          <p className="lp-eyebrow">Learn Path</p>
          <h2>{t("Общая карта роста — на двоих", "A shared growth map — for two")}</h2>
          <p className="lp-muted">
            {t(
              "Треки, этапы и шаги с чеклистами. Отмечай задачи — друг увидит прогресс в реальном времени.",
              "Tracks, stages and steps with checklists. Tick tasks off — your friend sees the progress live.",
            )}
          </p>
        </div>
        <div className="lp-hero-people">
          {loading && [0, 1].map((i) => <span key={i} className="lp-skel lp-skel-person" />)}
          {!loading &&
            people.map((p) => {
              const st = overallStat(tracks, setOf(p.id));
              return (
                <div key={p.id} className="lp-person">
                  <Ring
                    percent={st.percent}
                    color={avatarColor(p.name)}
                    size={76}
                    stroke={7}
                    label={`${p.name}: ${st.percent}%`}
                  >
                    <Avatar user={p} size={52} />
                  </Ring>
                  <span className="lp-person-name">
                    {p.name}
                    {p.id === s.session?.user.id && <span className="lp-muted"> · {t("ты", "you")}</span>}
                  </span>
                  <span className="lp-person-pct">{st.percent}%</span>
                </div>
              );
            })}
          {!loading && people.length > 1 && (
            <div className="lp-person lp-person-team">
              <Ring percent={combined.percent} color="#4f6ef7" size={76} stroke={7} label={`${t("Вместе", "Together")}: ${combined.percent}%`}>
                <span className="lp-team-emoji" aria-hidden="true">🤝</span>
              </Ring>
              <span className="lp-person-name">{t("Вместе", "Together")}</span>
              <span className="lp-person-pct">{combined.percent}%</span>
            </div>
          )}
          {!loading && people.length === 0 && (
            <p className="lp-muted lp-hero-hint">{t("Войди, чтобы видеть общий прогресс", "Log in to see shared progress")}</p>
          )}
        </div>
      </section>

      {tracks.length === 0 ? (
        <div className="lp-empty">
          <span aria-hidden="true">🗺️</span>
          {t("Треки скоро появятся.", "Tracks are coming soon.")}
        </div>
      ) : (
        <section className="lp-tracks" aria-label={t("Треки", "Tracks")}>
          {tracks.map((tr) => {
            const steps = tr.stages.reduce((n, st) => n + st.steps.length, 0);
            return (
              <a key={tr.id} href={`#lp-${tr.id}`} className="lp-track-card" style={accentStyle(tr.accent)}>
                <div className="lp-track-card-head">
                  <span className="lp-track-emoji" aria-hidden="true">{tr.emoji}</span>
                  <div>
                    <h3>{b(tr.title)}</h3>
                    <p className="lp-muted">{b(tr.subtitle)}</p>
                  </div>
                </div>
                <p className="lp-track-meta">
                  {tr.stages.length} {t("этапов", "stages")} · {steps} {t("шагов", "steps")}
                  {tr.habits?.length ? ` · ${tr.habits.length} ${t("привычек", "habits")}` : ""}
                </p>
                <div className="lp-track-people">
                  {loading && <span className="lp-skel lp-skel-bar" />}
                  {!loading &&
                    people.map((p) => {
                      const st = trackStat(tr, setOf(p.id));
                      return (
                        <div key={p.id} className="lp-track-person">
                          <Avatar user={p} size={22} />
                          <Bar percent={st.percent} color={tr.accent} label={`${p.name} — ${b(tr.title)}: ${st.percent}%`} />
                          <span className="lp-num">{st.percent}%</span>
                        </div>
                      );
                    })}
                </div>
                <span className="lp-track-go" aria-hidden="true">→</span>
              </a>
            );
          })}
        </section>
      )}

      {people.length > 0 && tracks.length > 0 && (
        <section className="lp-panel">
          <h3>{t("Что дальше", "Next up")}</h3>
          <ul className="lp-next">
            {people.map((p) => {
              const n = nextStep(tracks, setOf(p.id));
              return (
                <li key={p.id}>
                  <Avatar user={p} size={28} />
                  {n ? (
                    <a href={`#lp-${n.track.id}`} style={accentStyle(n.track.accent)}>
                      <span className="lp-next-track">
                        {n.track.emoji} {b(n.stage.title)}
                      </span>
                      <span className="lp-next-step">{b(n.step.title)}</span>
                    </a>
                  ) : (
                    <span>🏁 {t("Всё пройдено!", "All done!")}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {s.session && (
        <section className="lp-panel">
          <h3>{t("Последняя активность", "Recent activity")}</h3>
          {loading ? (
            <div className="lp-skel-list">
              {[0, 1, 2].map((i) => (
                <span key={i} className="lp-skel lp-skel-line" />
              ))}
            </div>
          ) : activity.length === 0 ? (
            <p className="lp-muted">{t("Пока тихо — отметь первую задачу.", "Quiet so far — tick off the first task.")}</p>
          ) : (
            <ul className="lp-feed">
              {activity.map((a) => {
                const u = users.get(a.entry.userId) ?? { id: a.entry.userId, name: "?" };
                return (
                  <li key={a.entry.userId + a.entry.key} style={accentStyle(a.track.accent)}>
                    <Avatar user={u} size={26} />
                    <span className="lp-feed-text">
                      <b>{u.name}</b> <span aria-hidden="true">✓</span> {a.track.emoji} {b(a.what)}
                    </span>
                    <time className="lp-feed-time" dateTime={a.entry.at}>
                      {relativeTime(a.entry.at, now, lang)}
                    </time>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </LpChrome>
  );
}
