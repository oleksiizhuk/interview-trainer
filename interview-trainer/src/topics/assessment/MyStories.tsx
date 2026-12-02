// «Мои истории» — конструктор STAR-историй для ассессмента.
// Пользователь заполняет свои реальные истории; всё хранится в localStorage
// (только в этом браузере, никуда не отправляется).
import { useEffect, useState } from "react";
import { useLang } from "../../LangContext";
import { L } from "../InterviewBlocks";

type Bi = { ru: string; en: string };
type Field = "s" | "t" | "a" | "r" | "l";
type Story = Partial<Record<Field, string>>;
type Stories = Record<string, Story>;

const KEY = "assessment-stories";

const FIELDS: { id: Field; label: Bi; hint: Bi }[] = [
  { id: "s", label: { ru: "S — Ситуация", en: "S — Situation" }, hint: { ru: "Проект, команда, что было на кону (1–2 предложения)", en: "Project, team, what was at stake (1–2 sentences)" } },
  { id: "t", label: { ru: "T — Задача", en: "T — Task" }, hint: { ru: "Что требовалось именно от тебя", en: "What was required from YOU" } },
  { id: "a", label: { ru: "A — Действия", en: "A — Actions" }, hint: { ru: "Что ТЫ сделал по шагам, техдетали, почему так", en: "What YOU did step by step, tech details, why" } },
  { id: "r", label: { ru: "R — Результат", en: "R — Result" }, hint: { ru: "Цифры: %, мс, крэши, сроки, деньги, отзывы", en: "Numbers: %, ms, crashes, time, money, feedback" } },
  { id: "l", label: { ru: "L — Вывод", en: "L — Lesson" }, hint: { ru: "Что сделал бы иначе / что внедрил, чтобы не повторилось", en: "What you'd do differently / what you put in place" } },
];

const SLOTS: { id: string; title: Bi; covers: Bi }[] = [
  {
    id: "hardest",
    title: { ru: "🧗 Самая сложная техническая проблема", en: "🧗 The hardest technical problem" },
    covers: { ru: "«Какие были проблемы и как решил?», «Самый сложный баг», «Чем гордишься?»", en: "'What problems did you face?', 'Hardest bug', 'What are you proud of?'" },
  },
  {
    id: "perf",
    title: { ru: "⚡ Оптимизация производительности", en: "⚡ A performance optimisation" },
    covers: { ru: "«Приложение тормозило — что сделал?», «Как измеряешь performance?»", en: "'The app was slow — what did you do?', 'How do you measure performance?'" },
  },
  {
    id: "incident",
    title: { ru: "🔥 Инцидент в проде", en: "🔥 A production incident" },
    covers: { ru: "«Падение после релиза», «Работа под давлением», «Postmortem»", en: "'A crash after release', 'Working under pressure', 'Postmortem'" },
  },
  {
    id: "conflict",
    title: { ru: "⚔️ Конфликт / несогласие", en: "⚔️ A conflict / disagreement" },
    covers: { ru: "«Конфликт с коллегой», «Не согласен с лидом/PM», «Disagree and commit»", en: "'Conflict with a colleague', 'Disagreed with a lead/PM', 'Disagree and commit'" },
  },
  {
    id: "mistake",
    title: { ru: "💥 Своя ошибка / провал", en: "💥 Your own mistake / failure" },
    covers: { ru: "«Расскажи об ошибке», «Сорванный дедлайн», «Чему научился?»", en: "'Tell me about a mistake', 'A missed deadline', 'What did you learn?'" },
  },
  {
    id: "mentoring",
    title: { ru: "🧑‍🏫 Менторство / помощь команде", en: "🧑‍🏫 Mentoring / helping the team" },
    covers: { ru: "«Как менторишь?», «Онбординг», «Как поднимаешь планку команды?»", en: "'How do you mentor?', 'Onboarding', 'How do you raise the team's bar?'" },
  },
  {
    id: "decision",
    title: { ru: "🏛️ Техническое решение, которое ты продвинул", en: "🏛️ A technical decision you drove" },
    covers: { ru: "«Как принимаешь архитектурные решения?», «Как убедил команду/бизнес?», «Техдолг»", en: "'How do you make architecture decisions?', 'How did you convince the team/business?', 'Tech debt'" },
  },
  {
    id: "deadline",
    title: { ru: "⏳ Сжатые сроки / приоритеты", en: "⏳ Tight deadline / priorities" },
    covers: { ru: "«Дедлайн vs качество», «Сказал «нет» бизнесу», «Оценки»", en: "'Deadline vs quality', 'Said no to the business', 'Estimates'" },
  },
  {
    id: "ai",
    title: { ru: "🤖 Как AI помог (и где подвёл)", en: "🤖 How AI helped (and where it failed)" },
    covers: { ru: "«Как используешь AI?», «Пример задачи с AI», «Как проверяешь AI-код?»", en: "'How do you use AI?', 'An example task with AI', 'How do you verify AI code?'" },
  },
];

const INTRO_ID = "intro";

function load(): Stories {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed as Stories;
  } catch {
    /* битый JSON — начинаем с пустого */
  }
  return {};
}

const filled = (s: Story | undefined) => FIELDS.filter((f) => (s?.[f.id] ?? "").trim().length > 0).length;

export default function MyStories() {
  const lang = useLang();
  const t = (b: Bi) => (lang === "en" ? b.en : b.ru);
  const [stories, setStories] = useState<Stories>(load);
  const [open, setOpen] = useState<string | null>(SLOTS[0].id);
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(stories));
  }, [stories]);

  const set = (slot: string, field: Field, value: string) =>
    setStories((prev) => ({ ...prev, [slot]: { ...prev[slot], [field]: value } }));

  const done = SLOTS.filter((s) => filled(stories[s.id]) === FIELDS.length).length;

  const exportText = () => {
    const parts: string[] = [];
    const intro = stories[INTRO_ID]?.a?.trim();
    if (intro) parts.push(`== ${lang === "en" ? "Self-intro" : "Самопрезентация"} ==\n${intro}`);
    SLOTS.forEach((slot) => {
      const s = stories[slot.id];
      if (!filled(s)) return;
      const body = FIELDS.filter((f) => s?.[f.id]?.trim()).map((f) => `${t(f.label)}: ${s?.[f.id]?.trim()}`);
      parts.push(`== ${t(slot.title)} ==\n${body.join("\n")}`);
    });
    return parts.join("\n\n");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(exportText());
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const area = (slot: string, field: Field, rows: number, placeholder: string) => (
    <textarea
      value={stories[slot]?.[field] ?? ""}
      onChange={(e) => set(slot, field, e.target.value)}
      placeholder={placeholder}
      rows={rows}
      style={{ width: "100%", boxSizing: "border-box", fontFamily: "inherit", fontSize: 14, padding: 8, borderRadius: 6, border: "1px solid #ccc", resize: "vertical" }}
    />
  );

  return (
    <>
      <div className="explain">
        <L
          ru={<>Это главный инструмент подготовки к soft-части. Заполни <b>свои реальные</b> истории — с конкретными цифрами и деталями. Одна хорошая история закрывает 3–4 разных вопроса. Всё сохраняется только в этом браузере (localStorage).</>}
          en={<>This is the main prep tool for the soft-skills part. Fill in <b>your real</b> stories — with concrete numbers and details. One good story covers 3–4 different questions. Everything is saved only in this browser (localStorage).</>}
        />
      </div>

      <div className="card">
        <p style={{ margin: 0 }}>
          <L ru="Готово историй: " en="Stories complete: " />
          <b>{done} / {SLOTS.length}</b>{" "}
          <span className="hint"><L ru="(цель на вечер — минимум 5–6)" en="(tonight's goal — at least 5–6)" /></span>
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
          <button className="btn primary" onClick={copy} disabled={!exportText()}>
            {copied ? <L ru="✅ Скопировано" en="✅ Copied" /> : <L ru="📋 Скопировать всё текстом" en="📋 Copy everything as text" />}
          </button>
          {confirmClear ? (
            <>
              <button className="btn" onClick={() => { setStories({}); setConfirmClear(false); }}>
                <L ru="Да, стереть всё" en="Yes, erase everything" />
              </button>
              <button className="btn" onClick={() => setConfirmClear(false)}>
                <L ru="Отмена" en="Cancel" />
              </button>
            </>
          ) : (
            <button className="btn" onClick={() => setConfirmClear(true)}>
              <L ru="🗑️ Очистить" en="🗑️ Clear" />
            </button>
          )}
        </div>
      </div>

      <div className="card">
        <h3><L ru="🎙️ Самопрезентация (90 секунд)" en="🎙️ Self-intro (90 seconds)" /></h3>
        <p className="hint">
          <L
            ru="Кто я и сколько лет в RN → масштаб проектов и команды → моя зона ответственности → 1–2 достижения с цифрами → как использую AI → почему уже работаю на уровне senior."
            en="Who I am and years in RN → scale of projects and team → my scope → 1–2 achievements with numbers → how I use AI → why I already work at senior level."
          />
        </p>
        {area(INTRO_ID, "a", 6, lang === "en" ? "Hi, I'm … a React Native developer with … years …" : "Меня зовут … я React Native-разработчик, … лет …")}
      </div>

      {SLOTS.map((slot) => {
        const n = filled(stories[slot.id]);
        const isOpen = open === slot.id;
        return (
          <div className="card" key={slot.id}>
            <button
              className="btn"
              style={{ width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center" }}
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : slot.id)}
            >
              <span>{t(slot.title)}</span>
              <span className="badge">{n === FIELDS.length ? "✅" : `${n}/${FIELDS.length}`}</span>
            </button>
            {isOpen && (
              <div style={{ marginTop: 10 }}>
                <p className="hint" style={{ marginTop: 0 }}>
                  <L ru="Закрывает вопросы: " en="Covers questions: " />{t(slot.covers)}
                </p>
                {FIELDS.map((f) => (
                  <div key={f.id} style={{ marginBottom: 10 }}>
                    <div style={{ fontWeight: 600, margin: "4px 0" }}>{t(f.label)}</div>
                    {area(slot.id, f.id, f.id === "a" ? 5 : 2, t(f.hint))}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      <div className="redflag">
        <L
          ru={<><b>Не выдумывай.</b> Интервьюеры копают уточнениями: «что именно мерили?», «почему не X?», «сколько это заняло?». Придуманная история рассыпается на втором вопросе. Лучше скромная, но настоящая история с честными цифрами.</>}
          en={<><b>Don't make things up.</b> Interviewers dig with follow-ups: "what exactly did you measure?", "why not X?", "how long did it take?". An invented story falls apart at the second question. A modest but real story with honest numbers is better.</>}
        />
      </div>
    </>
  );
}
