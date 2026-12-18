import { useEffect, useMemo, useState } from "react";
import { useLang, type Lang } from "../../../LangContext";
import { CCDVF_QUESTIONS } from "./questions";
import { CCDVF_DOMAINS, DOMAIN_INFO, type CcdvfDomain, type CcdvfQuestion, type LangText } from "./types";

const SIZES = [10, 20, 50, 70] as const;
const PRACTICE_SECONDS = 120;
const FULL_EXAM_SECONDS = 120 * 60;

const copy = {
  ru: {
    intro: "Тренажер за офіційним CCDV-F blueprint v1.1. Як і на реальному екзамені, весь контент питань — тільки англійською.",
    topics: "1. Оберіть домени", size: "2. Оберіть режим", available: "Доступно", questions: "питань",
    practice: "Practice: 2:00 на питання", full: "Full exam: 120:00 загалом", missing: "бракує",
    start: "Почати", select: "Оберіть", answers: "відп.", submit: "Підтвердити", next: "Далі →",
    finish: "Завершити", question: "Питання", time: "Час", correct: "Правильно", wrong: "Неправильно",
    result: "Результат", review: "Розбір відповідей", newExam: "Новий екзамен", expired: "Час вийшов",
    source: "Джерело blueprint", exact: "Для multi-select зараховується лише повний збіг.",
  },
  en: {
    intro: "A trainer based on the official CCDV-F blueprint v1.1. Questions are original and are not live exam material.",
    topics: "1. Select domains", size: "2. Select a mode", available: "Available", questions: "questions",
    practice: "Practice: 2:00 per question", full: "Full exam: 120:00 total", missing: "needs",
    start: "Start", select: "Select", answers: "answers", submit: "Submit", next: "Next →",
    finish: "Finish", question: "Question", time: "Time", correct: "Correct", wrong: "Incorrect",
    result: "Result", review: "Answer review", newExam: "New exam", expired: "Time expired",
    source: "Blueprint source", exact: "Multi-select is scored only on an exact match.",
  },
};

const local = (value: LangText, lang: Lang) => value[lang];
const examText = (value: LangText) => value.en;
const shuffle = <T,>(values: T[]): T[] => {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
const same = (a: number[], b: number[]) => a.length === b.length && [...a].sort().every((v, i) => v === [...b].sort()[i]);
const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

type Answer = { question: CcdvfQuestion; selected: number[]; ok: boolean };

const API_BASE = (import.meta.env.VITE_CCDVF_API ?? import.meta.env.VITE_LEARN_PATH_API ?? "https://nest-oleksiizhukatts-projects.vercel.app").replace(/\/+$/, "");

type ApiQuestion = {
  id: string; domain: CcdvfDomain; objective: string; scenario: string; question: string;
  options: { id: string; text: string }[]; correctOptionIds: string[]; explanation: string;
};
const fromApi = (question: ApiQuestion): CcdvfQuestion => ({
  id: question.id, domain: question.domain, objective: { ru: question.objective, en: question.objective },
  scenario: { ru: question.scenario, en: question.scenario }, question: { ru: question.question, en: question.question },
  options: question.options.map((option) => ({ ru: option.text, en: option.text })) as CcdvfQuestion["options"],
  correct: question.correctOptionIds.map((id) => question.options.findIndex((option) => option.id === id)),
  explanation: { ru: question.explanation, en: question.explanation }, source: "CCDV-F question bank API",
  blueprintVersion: "1.1", reviewedAt: new Date().toISOString().slice(0, 10),
});

function pickWeighted(bank: CcdvfQuestion[], count: number, domains: CcdvfDomain[]): CcdvfQuestion[] {
  const pool = bank.filter((question) => domains.includes(question.domain));
  if (count >= pool.length) return shuffle(pool);
  const totalWeight = domains.reduce((sum, domain) => sum + DOMAIN_INFO[domain].weight, 0);
  const picked: CcdvfQuestion[] = [];
  const used = new Set<string>();
  for (const domain of domains) {
    const target = Math.max(1, Math.round(count * DOMAIN_INFO[domain].weight / totalWeight));
    for (const question of shuffle(pool.filter((item) => item.domain === domain)).slice(0, target)) {
      if (picked.length < count && !used.has(question.id)) { picked.push(question); used.add(question.id); }
    }
  }
  for (const question of shuffle(pool)) {
    if (picked.length >= count) break;
    if (!used.has(question.id)) { picked.push(question); used.add(question.id); }
  }
  return shuffle(picked);
}

export default function CcdvfExam() {
  const lang = useLang();
  const ui = copy[lang];
  const [domains, setDomains] = useState<CcdvfDomain[]>([...CCDVF_DOMAINS]);
  const [exam, setExam] = useState<CcdvfQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [seconds, setSeconds] = useState(PRACTICE_SECONDS);
  const [requestedSize, setRequestedSize] = useState<number>(10);
  const [bank, setBank] = useState<CcdvfQuestion[]>(CCDVF_QUESTIONS);
  const [bankSource, setBankSource] = useState<"local" | "api">("local");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/ccdvf/questions?limit=70`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() as Promise<unknown> : Promise.reject(new Error(String(response.status))))
      .then((value) => {
        if (!Array.isArray(value)) return;
        const remote = value.filter((item): item is ApiQuestion => typeof item === "object" && item !== null && "id" in item && "options" in item).map(fromApi);
        if (remote.length) { setBank(remote); setBankSource("api"); }
      }).catch(() => undefined);
    return () => controller.abort();
  }, []);

  const poolSize = useMemo(() => bank.filter((q) => domains.includes(q.domain)).length, [bank, domains]);
  const finished = exam !== null && index >= exam.length;
  const full = requestedSize === 70;

  useEffect(() => {
    if (!exam || finished || submitted) return;
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [exam, finished, submitted, index]);

  useEffect(() => {
    if (!exam || finished || seconds > 0 || submitted) return;
    const question = exam[index];
    const answer = { question, selected, ok: same(selected, question.correct) };
    setAnswers((current) => [...current, answer]);
    if (full) setIndex(exam.length); else setSubmitted(true);
  }, [seconds, exam, finished, full, index, selected, submitted]);

  const toggleDomain = (domain: CcdvfDomain) => setDomains((current) =>
    current.includes(domain) ? current.filter((item) => item !== domain) : [...current, domain]);
  const begin = (size: number) => {
    setRequestedSize(size);
    setExam(pickWeighted(bank, size, domains));
    setIndex(0); setSelected([]); setSubmitted(false); setAnswers([]);
    setSeconds(size === 70 ? FULL_EXAM_SECONDS : PRACTICE_SECONDS);
  };
  const choose = (option: number) => {
    if (submitted || !exam) return;
    const limit = exam[index].correct.length;
    setSelected((current) => current.includes(option)
      ? current.filter((item) => item !== option)
      : current.length < limit ? [...current, option] : current);
  };
  const submit = () => {
    if (!exam || selected.length !== exam[index].correct.length) return;
    const question = exam[index];
    setAnswers((current) => [...current, { question, selected, ok: same(selected, question.correct) }]);
    if (full) {
      setIndex((value) => value + 1);
      setSelected([]);
    } else {
      setSubmitted(true);
    }
  };
  const next = () => {
    if (!exam) return;
    setIndex((value) => value + 1);
    setSelected([]); setSubmitted(false);
    if (!full) setSeconds(PRACTICE_SECONDS);
  };

  if (!exam) return (
    <>
      <div className="card">
        <h2>Claude Certified Developer – Foundations · CCDV-F</h2>
        <p>{ui.intro}</p><p className="hint">{ui.exact}</p>
      </div>
      <div className="card">
        <h3>{ui.topics}</h3>
        {CCDVF_DOMAINS.map((domain) => {
          const count = bank.filter((q) => q.domain === domain).length;
          return <label key={domain} style={{ display: "block", padding: "5px 0", cursor: "pointer" }}>
            <input type="checkbox" checked={domains.includes(domain)} onChange={() => toggleDomain(domain)} />{" "}
            {local(DOMAIN_INFO[domain].label, lang)} · {DOMAIN_INFO[domain].weight}% <span className="hint">({count})</span>
          </label>;
        })}
        <p className="hint">{ui.available}: <b>{poolSize}</b> {ui.questions} · {bankSource === "api" ? "NEST API" : "offline bank"}.</p>
      </div>
      <div className="card">
        <h3>{ui.size}</h3>
        <p className="hint">{ui.practice} · {ui.full}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {SIZES.map((size) => {
            const disabled = poolSize < size;
            return <button key={size} className="btn primary" disabled={disabled} onClick={() => begin(size)} title={disabled ? `${ui.missing}: ${size - poolSize}` : ""}>
              {ui.start} · {size} {disabled ? `(${ui.missing} ${size - poolSize})` : ""}
            </button>;
          })}
        </div>
      </div>
    </>
  );

  if (finished) {
    const correct = answers.filter((answer) => answer.ok).length;
    const percent = answers.length ? Math.round(correct / answers.length * 100) : 0;
    return <>
      <div className="card"><h2>{ui.result}: {correct}/{answers.length} ({percent}%)</h2>
        {CCDVF_DOMAINS.filter((domain) => answers.some((a) => a.question.domain === domain)).map((domain) => {
          const domainAnswers = answers.filter((a) => a.question.domain === domain);
          return <p key={domain}>{local(DOMAIN_INFO[domain].label, lang)}: <b>{domainAnswers.filter((a) => a.ok).length}/{domainAnswers.length}</b></p>;
        })}
        <button className="btn primary" onClick={() => setExam(null)}>{ui.newExam}</button>
      </div>
      <div className="card"><h3>{ui.review}</h3>{answers.map((answer, answerIndex) => <details className="qa-item" key={answer.question.id}>
        <summary>{answer.ok ? "✅" : "❌"} {answerIndex + 1}. {examText(answer.question.question)}</summary>
        <div className="qa-body"><p>{examText(answer.question.scenario)}</p>
          {answer.question.options.map((option, optionIndex) => <p key={optionIndex} style={{ color: answer.question.correct.includes(optionIndex) ? "#2f9e44" : undefined }}>
            {String.fromCharCode(65 + optionIndex)}. {examText(option)} {answer.question.correct.includes(optionIndex) ? "✓" : ""}
          </p>)}
          <div className={answer.ok ? "explain" : "redflag"}>{examText(answer.question.explanation)}</div>
        </div>
      </details>)}</div>
    </>;
  }

  const question = exam[index];
  const isCorrect = same(selected, question.correct);
  return <div className="card">
    <p className="hint">{ui.question} {index + 1}/{exam.length} · <span className="badge">{local(DOMAIN_INFO[question.domain].label, lang)}</span>{" "}
      <b style={{ color: seconds <= 20 ? "#e5484d" : undefined }}>⏱ {ui.time}: {formatTime(seconds)}</b>
    </p>
    <p className="hint">{examText(question.objective)}</p>
    <div className="explain">{examText(question.scenario)}</div>
    <h3>{examText(question.question)}</h3>
    <p className="hint">{ui.select} {question.correct.length} {ui.answers}.</p>
    {question.options.map((option, optionIndex) => {
      const active = selected.includes(optionIndex);
      const correct = submitted && question.correct.includes(optionIndex);
      const wrong = submitted && active && !correct;
      return <button key={optionIndex} className="btn" onClick={() => choose(optionIndex)} disabled={submitted}
        style={{ display: "block", width: "100%", textAlign: "left", background: correct ? "#d8f5dc" : wrong ? "#ffe3e3" : active ? "var(--card2, #eef4ff)" : undefined, borderColor: correct ? "#2f9e44" : wrong ? "#e5484d" : undefined }}>
        {active ? "☑" : "☐"} {String.fromCharCode(65 + optionIndex)}. {examText(option)}
      </button>;
    })}
    {!submitted ? <button className="btn primary" disabled={selected.length !== question.correct.length} onClick={submit}>{full && index + 1 === exam.length ? ui.finish : ui.submit}</button> : <>
      <div className={isCorrect ? "explain" : "redflag"}><b>{isCorrect ? `✅ ${ui.correct}` : `❌ ${ui.wrong}`}</b><p>{examText(question.explanation)}</p><small>{ui.source}: {question.source}</small></div>
      <button className="btn primary" onClick={next}>{index + 1 === exam.length ? ui.finish : ui.next}</button>
    </>}
  </div>;
}
