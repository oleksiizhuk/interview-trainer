// Learn Path — страница трека: шапка с прогрессом людей, привычки,
// вертикальный таймлайн этапов, карточки шагов с чеклистами.
import { useState, type ReactNode } from "react";
import { TRACKS } from "./data";
import Habits from "./Habits";
import { avatarColor, doneByUser, questionKey, stageStat, stepStat, taskKey, trackStat, whoDone } from "./progress";
import { toggle, useLearnPath } from "./store";
import type { LpUser, PathStage, PathStep, PathTrack } from "./types";
import { accentStyle, KIND_LABEL, peopleOf, useT } from "./hooks";
import { Avatar, Bar, Inline, LpChrome, Ring } from "./ui";

const EMPTY: ReadonlySet<string> = new Set();
const OPEN_KEY = "lp-open-stages";

function readOpen(): Record<string, boolean> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(OPEN_KEY) ?? "{}");
    if (typeof raw !== "object" || raw === null) return {};
    return Object.fromEntries(Object.entries(raw).filter((e): e is [string, boolean] => typeof e[1] === "boolean"));
  } catch {
    return {};
  }
}

export default function TrackPage({ trackId, tracks = TRACKS }: { trackId: string; tracks?: PathTrack[] }) {
  const s = useLearnPath();
  const { t, b } = useT();
  const [open, setOpen] = useState(readOpen);
  const track = tracks.find((x) => x.id === trackId);

  if (!track) {
    return (
      <LpChrome s={s}>
        <div className="lp-empty">
          <span aria-hidden="true">🧭</span>
          {t("Контент этого трека скоро появится.", "This track's content is coming soon.")}
        </div>
      </LpChrome>
    );
  }

  const people = peopleOf(s);
  const done = doneByUser(s.board);
  const setOf = (id: string) => done.get(id) ?? EMPTY;
  const me = s.session?.user;
  const mine = me ? setOf(me.id) : EMPTY;
  const loading = s.status === "loading" && !s.board;
  const marks: Marks = {
    me,
    mine,
    who: whoDone(s.board),
    users: new Map((s.board?.users ?? []).map((u) => [u.id, u])),
  };

  // по умолчанию раскрыт первый незавершённый этап
  const firstOpen = track.stages.find((st) => stageStat(st, mine).percent < 100)?.id ?? track.stages[0]?.id;
  const isOpen = (id: string) => open[id] ?? id === firstOpen;
  const flip = (id: string) => {
    const next = { ...open, [id]: !isOpen(id) };
    setOpen(next);
    localStorage.setItem(OPEN_KEY, JSON.stringify(next));
  };

  return (
    <LpChrome s={s}>
      <div style={accentStyle(track.accent)}>
        <header className="lp-track-head">
          <span className="lp-track-head-emoji" aria-hidden="true">{track.emoji}</span>
          <div className="lp-track-head-text">
            <h2>{b(track.title)}</h2>
            <p>{b(track.subtitle)}</p>
          </div>
          <div className="lp-track-head-people">
            {loading && <span className="lp-skel lp-skel-ring" />}
            {!loading &&
              people.map((p) => {
                const st = trackStat(track, setOf(p.id));
                return (
                  <div key={p.id} className="lp-mini-person">
                    <Ring percent={st.percent} color={avatarColor(p.name)} size={54} stroke={5} label={`${p.name}: ${st.percent}%`}>
                      <Avatar user={p} size={34} />
                    </Ring>
                    <span>{st.percent}%</span>
                  </div>
                );
              })}
          </div>
        </header>

        {!me && <p className="lp-hint-login">🔒 {t("Войди, чтобы отмечать", "Log in to tick things off")}</p>}

        {track.habits && track.habits.length > 0 && <Habits track={track} s={s} people={people} />}

        <ol className="lp-timeline">
          {track.stages.map((stage, i) => (
            <StageNode
              key={stage.id}
              index={i}
              stage={stage}
              open={isOpen(stage.id)}
              onFlip={() => flip(stage.id)}
              marks={marks}
              people={people}
              setOf={setOf}
            />
          ))}
        </ol>
      </div>
    </LpChrome>
  );
}

// Отметки, посчитанные один раз на страницу
type Marks = {
  me: LpUser | undefined;
  mine: ReadonlySet<string>;
  who: Map<string, Set<string>>;
  users: Map<string, LpUser>;
};

function StageNode({
  stage,
  index,
  open,
  onFlip,
  marks,
  people,
  setOf,
}: {
  stage: PathStage;
  index: number;
  open: boolean;
  onFlip: () => void;
  marks: Marks;
  people: LpUser[];
  setOf: (id: string) => ReadonlySet<string>;
}) {
  const { t, b } = useT();
  const my = stageStat(stage, marks.mine);
  const bodyId = `lp-stage-${stage.id}`;
  return (
    <li className={"lp-stage" + (my.percent === 100 ? " lp-stage-done" : "") + (open ? " lp-open" : "")}>
      <span
        className="lp-node"
        style={{ background: `conic-gradient(var(--accent) ${my.percent * 3.6}deg, var(--lp-track-bg) 0deg)` }}
        aria-hidden="true"
      >
        <span className="lp-node-inner">{my.percent === 100 ? "✓" : stage.emoji}</span>
      </span>
      <div className="lp-stage-main">
        <button type="button" className="lp-stage-head" aria-expanded={open} aria-controls={bodyId} onClick={onFlip}>
          <span className="lp-stage-title">
            <span className="lp-muted lp-stage-num">
              {t("Этап", "Stage")} {index + 1}
            </span>
            {b(stage.title)}
          </span>
          <span className="lp-stage-goal">🎯 {b(stage.goal)}</span>
          <span className="lp-stage-stats">
            {people.map((p) => {
              const st = stageStat(stage, setOf(p.id));
              return (
                <span key={p.id} className="lp-stage-stat">
                  <Avatar user={p} size={18} />
                  <Bar percent={st.percent} color={avatarColor(p.name)} label={`${p.name}: ${st.percent}%`} />
                  <span className="lp-num">
                    {st.done}/{st.total}
                  </span>
                </span>
              );
            })}
            <span className="lp-chev" aria-hidden="true">▸</span>
          </span>
        </button>
        <div id={bodyId} className="lp-collapse" inert={!open}>
          <div className="lp-collapse-inner">
            <div className="lp-steps">
              {stage.steps.map((step) => (
                <StepCard key={step.id} step={step} marks={marks} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

function CheckRow({ k, marks, label }: { k: string; marks: Marks; label: ReactNode }) {
  const { t } = useT();
  const { me, mine, who, users } = marks;
  const checked = mine.has(k);
  const others = [...(who.get(k) ?? [])].map((id) => users.get(id)).filter((u): u is LpUser => !!u);
  return (
    <label className={"lp-task" + (checked ? " lp-task-done" : "")}>
      <input type="checkbox" checked={checked} disabled={!me} onChange={(e) => void toggle(k, e.target.checked)} />
      <span className="lp-task-box" aria-hidden="true" />
      <span className="lp-task-text">{label}</span>
      {others.length > 0 && (
        <span className="lp-dots" aria-label={t("Отметили: ", "Checked by: ") + others.map((u) => u.name).join(", ")}>
          {others.map((u) => (
            <Avatar key={u.id} user={u} size={18} />
          ))}
        </span>
      )}
    </label>
  );
}

function StepCard({ step, marks }: { step: PathStep; marks: Marks }) {
  const { t, b } = useT();
  const [open, setOpen] = useState(false);
  const { me, mine } = marks;
  const st = stepStat(step, mine);
  const complete = st.done === st.total;
  const bodyId = `lp-step-${step.id}`;

  return (
    <article className={"lp-step" + (complete ? " lp-step-done" : "") + (open ? " lp-open" : "")}>
      <button type="button" className="lp-step-head" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen(!open)}>
        <span className="lp-step-check" aria-hidden="true">{complete ? "✓" : `${st.done}/${st.total}`}</span>
        <span className="lp-step-titles">
          <span className="lp-step-title">{b(step.title)}</span>
          <span className="lp-step-meta">
            <span className={`lp-kind lp-kind-${step.kind}`}>{b(KIND_LABEL[step.kind])}</span>
            {step.estimate && <span className="lp-est">⏱ {b(step.estimate)}</span>}
            {step.questions && step.questions.length > 0 && (
              <span className="lp-est">❓ {step.questions.length}</span>
            )}
          </span>
        </span>
        <span className="lp-chev" aria-hidden="true">▸</span>
      </button>
      {step.tools && step.tools.length > 0 && (
        <ul className="lp-chips" aria-label={t("Инструменты", "Tools")}>
          {step.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      )}
      <div id={bodyId} className="lp-collapse" inert={!open}>
        <div className="lp-collapse-inner">
          <div className="lp-step-body">
            <p className="lp-why">
              <b>{t("Зачем", "Why")}:</b> <Inline text={b(step.why)} />
            </p>
            <fieldset className="lp-tasks" disabled={!me}>
              <legend>{t("Что сделать", "To do")}</legend>
              {step.tasks.map((task, i) => (
                <CheckRow key={i} k={taskKey(step.id, i)} marks={marks} label={<Inline text={b(task)} />} />
              ))}
              {!me && <p className="lp-muted lp-small">🔒 {t("Войди, чтобы отмечать", "Log in to tick things off")}</p>}
            </fieldset>
            {step.questions && step.questions.length > 0 && (
              <fieldset className="lp-tasks lp-questions" disabled={!me}>
                <legend>❓ {t("Вопросы, которые закрываем", "Questions we close")}</legend>
                <p className="lp-muted lp-small">
                  {t(
                    "Сначала ответь вслух сам, потом открой ответ и сверь. Галочка — «разобрался».",
                    "Answer out loud first, then open the answer and compare. Tick = “got it”.",
                  )}
                </p>
                {step.questions.map((qa, i) => (
                  <div key={i} className="lp-qa">
                    <CheckRow k={questionKey(step.id, i)} marks={marks} label={<b><Inline text={b(qa.q)} /></b>} />
                    <details className="lp-answer">
                      <summary>{t("Показать ответ", "Show answer")}</summary>
                      <p><Inline text={b(qa.a)} /></p>
                    </details>
                  </div>
                ))}
              </fieldset>
            )}
            <div className="lp-dod">
              <b>✅ Definition of Done:</b> <Inline text={b(step.done)} />
            </div>
            {step.code && <pre className="code">{step.code}</pre>}
            {step.links && step.links.length > 0 && (
              <ul className="lp-links">
                {step.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
