// «Вопросы с ответами»: весь банк устной тренировки списком по персонам.
// Каждый вопрос — раскрывашка (<details>): открыл, прочитал ответ, закрыл.
import { useState } from "react";
import { useLang } from "../../LangContext";
import { L } from "../InterviewBlocks";
import { MOCK_QUESTIONS, type Persona } from "./mockQuestions";
import { MOCK_ANSWERS } from "./mockAnswers";
import { Points, Terms } from "../../glossary/Terms";

type Bi = { ru: string; en: string };

const GROUPS: { p: Persona; title: Bi; sub: Bi }[] = [
  {
    p: "tech",
    title: { ru: "🛠️ Технический эксперт (RN / mobile)", en: "🛠️ Technical expert (RN / mobile)" },
    sub: { ru: "Глубина: как работает платформа под капотом", en: "Depth: how the platform works under the hood" },
  },
  {
    p: "arch",
    title: { ru: "🏛️ Архитектор / EnginX", en: "🏛️ Architect / engineering practices" },
    sub: { ru: "Решения, trade-offs, качество, процессы, AI", en: "Decisions, trade-offs, quality, processes, AI" },
  },
  {
    p: "people",
    title: { ru: "🤝 People / Delivery", en: "🤝 People / Delivery" },
    sub: { ru: "Soft skills и поведенческие вопросы (STAR)", en: "Soft skills and behavioural questions (STAR)" },
  },
];

export default function QuestionsAnswers() {
  const lang = useLang();
  const t = (b: Bi) => (lang === "en" ? b.en : b.ru);
  // key у списка меняется — все <details> пересоздаются закрытыми/открытыми
  const [allOpen, setAllOpen] = useState<boolean | null>(null);

  return (
    <>
      <div className="explain">
        <L
          ru={<>Все вопросы, которые три интервьюера могут задать на ассессменте, с эталонными ответами. Нажми на вопрос, чтобы прочитать ответ, и ещё раз, чтобы закрыть. Лучше сначала ответить вслух самому, потом открыть и сверить. Тренировка с таймером — в «Тест ассессмента → Устная тренировка».</>}
          en={<>Every question the three interviewers may ask at the assessment, with model answers. Click a question to read the answer and again to close it. Better to answer out loud first, then open and compare. Timed practice is in 'Assessment test → Oral practice'.</>}
        />
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "8px 0 4px" }}>
        <button className="btn" onClick={() => setAllOpen(true)}><L ru="Раскрыть все" en="Expand all" /></button>
        <button className="btn" onClick={() => setAllOpen(false)}><L ru="Свернуть все" en="Collapse all" /></button>
      </div>

      {GROUPS.map((g) => {
        const qs = MOCK_QUESTIONS.filter((q) => q.p === g.p);
        return (
          <div className="card" key={g.p}>
            <h3 style={{ marginBottom: 2 }}>{t(g.title)}</h3>
            <p className="hint" style={{ marginTop: 0 }}>{t(g.sub)} · {qs.length}</p>
            {qs.map((q, i) => {
              const answer = MOCK_ANSWERS[q.q.en];
              return (
                <details key={`${q.q.en}-${String(allOpen)}`} open={allOpen ?? undefined} className="qa-item">
                  <summary>
                    <span className="qa-num">{i + 1}.</span> {t(q.q)}
                  </summary>
                  <div className="qa-body">
                    {answer && <Points text={t(answer)} />}
                    <div className="hint" style={{ fontWeight: 600 }}>
                      <L ru="Ключевые тезисы:" en="Key points:" />
                    </div>
                    <ul style={{ margin: "4px 0 0", paddingLeft: 22 }}>
                      {q.points.map((p, k) => (
                        <li key={k} style={{ margin: "3px 0" }}><Terms text={t(p)} /></li>
                      ))}
                    </ul>
                  </div>
                </details>
              );
            })}
          </div>
        );
      })}
    </>
  );
}
