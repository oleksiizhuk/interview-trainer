// Тест ассессмента: 1) квиз с вариантами по senior-секциям (движок Quiz),
// 2) устная тренировка — случайный открытый вопрос от одной из 3 персон,
// таймер 2 минуты, затем ключевые тезисы и самооценка.
import { useEffect, useRef, useState } from "react";
import Quiz from "../../quiz/Quiz";
import { useLang } from "../../LangContext";
import { L } from "../InterviewBlocks";
import { MOCK_QUESTIONS, type MockQuestion, type Persona } from "./mockQuestions";
import { MOCK_ANSWERS } from "./mockAnswers";
import { Points, Terms } from "../../glossary/Terms";

// Секции квиза для ассессмента: сначала новые senior-банки, потом базовые
const ASSESSMENT_SECTIONS = ["Senior", "Soft", "AI", "Native", "EnginX", "React", "JS", "TS", "Redux", "GraphQL"];

type Bi = { ru: string; en: string };
const PERSONA_LABEL: Record<Persona | "all", Bi> = {
  all: { ru: "🎲 Все трое", en: "🎲 All three" },
  tech: { ru: "🛠️ Тех. эксперт RN", en: "🛠️ RN tech expert" },
  arch: { ru: "🏛️ Архитектор", en: "🏛️ Architect" },
  people: { ru: "🤝 People / soft", en: "🤝 People / soft" },
};

const LIMIT = 120; // секунд на ответ
type Grade = "ok" | "partial" | "miss";

function MockPanel() {
  const lang = useLang();
  const t = (b: Bi) => (lang === "en" ? b.en : b.ru);
  const [persona, setPersona] = useState<Persona | "all">("all");
  const [current, setCurrent] = useState<MockQuestion | null>(null);
  const [asked, setAsked] = useState<Set<MockQuestion>>(new Set());
  const [left, setLeft] = useState(LIMIT);
  const [running, setRunning] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [grades, setGrades] = useState<Record<Grade, number>>({ ok: 0, partial: 0, miss: 0 });
  const [graded, setGraded] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // На телефоне карточка вопроса ниже первого экрана — подкручиваем к ней
  useEffect(() => {
    if (current) cardRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [current]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (left === 0) setRunning(false);
  }, [left]);

  const pool = MOCK_QUESTIONS.filter((q) => persona === "all" || q.p === persona);
  const remaining = pool.filter((q) => !asked.has(q));

  const next = () => {
    const src = remaining.length ? remaining : pool;
    const q = src[Math.floor(Math.random() * src.length)];
    setAsked((prev) => {
      const n = remaining.length ? new Set(prev) : new Set<MockQuestion>(); // круг пройден — начинаем заново
      n.add(q);
      return n;
    });
    setCurrent(q);
    setLeft(LIMIT);
    setRunning(true);
    setRevealed(false);
    setGraded(false);
  };

  const grade = (g: Grade) => {
    if (graded) return;
    setGrades((prev) => ({ ...prev, [g]: prev[g] + 1 }));
    setGraded(true);
  };

  const mm = String(Math.floor(left / 60));
  const ss = String(left % 60).padStart(2, "0");
  const total = grades.ok + grades.partial + grades.miss;

  return (
    <>
      <div className="card">
        <p style={{ marginTop: 0 }}>
          <L
            ru={<>Как на настоящем ассессменте: вопрос → отвечаешь <b>вслух</b> (лучше на английском, если ассессмент на нём), укладываясь в 2 минуты → открываешь ключевые тезисы и честно оцениваешь себя.</>}
            en={<>Just like the real assessment: a question → you answer <b>out loud</b>, within 2 minutes → open the key points and grade yourself honestly.</>}
          />
        </p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {(Object.keys(PERSONA_LABEL) as (Persona | "all")[]).map((p) => (
            <button
              key={p}
              className={"btn" + (persona === p ? " primary" : "")}
              onClick={() => { setPersona(p); setCurrent(null); setRunning(false); }}
            >
              {t(PERSONA_LABEL[p])}
            </button>
          ))}
        </div>
        <p className="hint" style={{ marginBottom: 0 }}>
          <L ru="В пуле: " en="In the pool: " />{pool.length}
          {" · "}
          <L ru="осталось в круге: " en="left in this round: " />{remaining.length}
          {total > 0 && (
            <>
              {" · "}✅ {grades.ok} · 🟡 {grades.partial} · ❌ {grades.miss}
            </>
          )}
        </p>
      </div>

      {current ? (
        <div className="card" ref={cardRef}>
          <p className="hint" style={{ marginTop: 0 }}>
            <span className="badge" style={{ marginLeft: 0 }}>{t(PERSONA_LABEL[current.p])}</span>{" "}
            <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 700, color: left <= 20 ? "#e5484d" : undefined }}>
              ⏱ {mm}:{ss}
            </span>
            {left === 0 && <> — <L ru="время вышло, закругляйся" en="time's up, wrap up" /></>}
          </p>
          <h3 style={{ marginTop: 4 }}>{t(current.q)}</h3>

          {!revealed ? (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button className="btn primary" onClick={() => { setRevealed(true); setRunning(false); }}>
                <L ru="Ответил — показать тезисы" en="Done — show key points" />
              </button>
              <button className="btn" onClick={() => setRunning((r) => !r)} disabled={left === 0}>
                {running ? <L ru="⏸ Пауза" en="⏸ Pause" /> : <L ru="▶ Продолжить" en="▶ Resume" />}
              </button>
            </div>
          ) : (
            <>
              <div className="explain">
                <b><L ru="Что должно прозвучать:" en="What should be said:" /></b>
                <ul style={{ margin: "6px 0", paddingLeft: 22 }}>
                  {current.points.map((p, i) => (
                    <li key={i} style={{ margin: "4px 0" }}><Terms text={t(p)} /></li>
                  ))}
                </ul>
              </div>
              {MOCK_ANSWERS[current.q.en] && (
                <details className="qa-item" style={{ marginBottom: 10 }}>
                  <summary><L ru="📖 Полный ответ" en="📖 Full answer" /></summary>
                  <div className="qa-body"><Points text={t(MOCK_ANSWERS[current.q.en])} /></div>
                </details>
              )}
              {!graded ? (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button className="btn" onClick={() => grade("ok")}><L ru="✅ Всё сказал" en="✅ Covered it" /></button>
                  <button className="btn" onClick={() => grade("partial")}><L ru="🟡 Частично" en="🟡 Partly" /></button>
                  <button className="btn" onClick={() => grade("miss")}><L ru="❌ Поплыл" en="❌ Struggled" /></button>
                </div>
              ) : (
                <button className="btn primary" onClick={next}><L ru="Следующий вопрос →" en="Next question →" /></button>
              )}
            </>
          )}
        </div>
      ) : (
        <button className="btn primary" onClick={next}>
          <L ru="▶ Начать: первый вопрос" en="▶ Start: first question" />
        </button>
      )}
    </>
  );
}

export default function AssessmentTest() {
  const [mode, setMode] = useState<"quiz" | "mock">("quiz");
  return (
    <>
      <div className="card">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className={"btn" + (mode === "quiz" ? " primary" : "")} onClick={() => setMode("quiz")}>
            <L ru="🎯 Тест с вариантами" en="🎯 Multiple-choice test" />
          </button>
          <button className={"btn" + (mode === "mock" ? " primary" : "")} onClick={() => setMode("mock")}>
            <L ru="🎙️ Устная тренировка (3 персоны)" en="🎙️ Oral practice (3 personas)" />
          </button>
        </div>
        <p className="hint" style={{ marginBottom: 0 }}>
          {mode === "quiz" ? (
            <L
              ru="По умолчанию отмечены новые банки: Senior RN, Soft skills и AI; базовые секции можно добавить галочками. Для вечера хватит «Среднего» на 20 вопросов + разбор ошибок."
              en="The new banks are checked by default: Senior RN, Soft skills and AI; tick core sections to add them. For tonight, 'Medium' with 20 questions + reviewing mistakes is enough."
            />
          ) : (
            <L
              ru="Открытые вопросы, которые задают на ассессменте. Тренирует главное — говорить структурно и вслух."
              en="Open questions asked at assessments. Trains the key skill — speaking out loud in a structured way."
            />
          )}
        </p>
      </div>
      {mode === "quiz" ? <Quiz only={ASSESSMENT_SECTIONS} checked={["Senior", "Soft", "AI"]} /> : <MockPanel />}
    </>
  );
}
