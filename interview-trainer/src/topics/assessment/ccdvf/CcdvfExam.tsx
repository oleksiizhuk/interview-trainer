import { useCallback, useEffect, useMemo, useState } from "react";
import { useLang, type Lang } from "../../../LangContext";
import { CCDVF_QUESTIONS } from "./questions";
import { loadRemoteBank } from "./api";
import { answersOnTimeout, pickWeighted, sameAnswer, shuffleOptions, toAnswer, toggleOption, type Answer } from "./exam";
import Regenerate from "./Regenerate";
import { CCDVF_DOMAINS, DOMAIN_INFO, type CcdvfDomain, type CcdvfQuestion, type LangText } from "./types";

const SIZES = [10, 20, 50, 70] as const;
const PRACTICE_SECONDS = 120;
const FULL_EXAM_SECONDS = 120 * 60;

const copy = {
  ru: {
    intro: "Тренажёр по официальному CCDV-F blueprint v1.1. Как и на реальном экзамене, весь контент вопросов — только на английском.",
    topics: "1. Выберите домены", size: "2. Выберите режим", available: "Доступно", questions: "вопросов",
    practice: "Practice: 2:00 на вопрос", full: "Full exam: 120:00 на всё", missing: "не хватает",
    start: "Начать", select: "Выберите", answers: "отв.", submit: "Подтвердить", next: "Далее →",
    finish: "Завершить", question: "Вопрос", time: "Время", correct: "Правильно", wrong: "Неправильно",
    result: "Результат", review: "Разбор ответов", newExam: "Новый экзамен", expired: "Время вышло",
    unanswered: "без ответа (засчитаны как неверные)",
    source: "Источник blueprint", exact: "Multi-select засчитывается только при полном совпадении.",
  },
  en: {
    intro: "A trainer based on the official CCDV-F blueprint v1.1. Questions are original and are not live exam material.",
    topics: "1. Select domains", size: "2. Select a mode", available: "Available", questions: "questions",
    practice: "Practice: 2:00 per question", full: "Full exam: 120:00 total", missing: "needs",
    start: "Start", select: "Select", answers: "answers", submit: "Submit", next: "Next →",
    finish: "Finish", question: "Question", time: "Time", correct: "Correct", wrong: "Incorrect",
    result: "Result", review: "Answer review", newExam: "New exam", expired: "Time expired",
    unanswered: "unanswered (scored as incorrect)",
    source: "Blueprint source", exact: "Multi-select is scored only on an exact match.",
  },
};

const local = (value: LangText, lang: Lang) => value[lang];
const examText = (value: LangText) => value.en;
const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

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

  const refreshBank = useCallback((signal?: AbortSignal) => {
    loadRemoteBank(CCDVF_QUESTIONS, signal).then((merged) => {
      if (merged === CCDVF_QUESTIONS) return;
      setBank(merged);
      setBankSource("api");
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    refreshBank(controller.signal);
    return () => controller.abort();
  }, [refreshBank]);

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
    if (full) {
      setAnswers((current) => [...current, ...answersOnTimeout(exam, index, selected)]);
      setIndex(exam.length);
    } else {
      setAnswers((current) => [...current, toAnswer(exam[index], selected)]);
      setSubmitted(true);
    }
  }, [seconds, exam, finished, full, index, selected, submitted]);

  const toggleDomain = (domain: CcdvfDomain) => setDomains((current) =>
    current.includes(domain) ? current.filter((item) => item !== domain) : [...current, domain]);
  const begin = (size: number) => {
    setRequestedSize(size);
    setExam(pickWeighted(bank, size, domains).map(shuffleOptions));
    setIndex(0); setSelected([]); setSubmitted(false); setAnswers([]);
    setSeconds(size === 70 ? FULL_EXAM_SECONDS : PRACTICE_SECONDS);
  };
  const choose = (option: number) => {
    if (submitted || !exam) return;
    const limit = exam[index].correct.length;
    setSelected((current) => toggleOption(current, option, limit));
  };
  const submit = () => {
    if (!exam || selected.length !== exam[index].correct.length) return;
    setAnswers((current) => [...current, toAnswer(exam[index], selected)]);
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
        <p className="hint">{ui.available}: <b>{poolSize}</b> {ui.questions} · {bankSource === "api" ? "NEST API + offline bank" : "offline bank"}.</p>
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
      <Regenerate onGenerated={() => refreshBank()} />
    </>
  );

  if (finished) {
    const correct = answers.filter((answer) => answer.ok).length;
    const unanswered = answers.filter((answer) => answer.selected.length === 0).length;
    const percent = answers.length ? Math.round(correct / answers.length * 100) : 0;
    return <>
      <div className="card"><h2>{ui.result}: {correct}/{answers.length} ({percent}%)</h2>
        {unanswered > 0 && <p className="hint">⏱ {ui.expired}: {unanswered} {ui.unanswered}</p>}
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
  const isCorrect = sameAnswer(selected, question.correct);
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
