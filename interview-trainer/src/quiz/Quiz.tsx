import { useMemo, useState } from "react";
import { QUESTIONS } from "./questions";
import { highlight } from "../highlight";
import { useLang, type Lang } from "../LangContext";
import type { Question, Options } from "./types";
import { readMoreFor } from "./readMore";
import { sectionLabel } from "./sectionLabels";
import { recordRun, useAccounts, type Score } from "../account/store";
import { Terms } from "../glossary/Terms";

// Интерфейсные строки квиза
const UI = {
  ru: {
    pickTopics: "1. Выбери темы", pickSize: "2. Выбери размер",
    qCount: "вопр.", available: "Доступно вопросов:",
    noRepeat: "Вопросы перемешиваются и не повторяются между прогонами, пока не закончится пул.",
    sizes: ["Маленький", "Средний", "Большой"], questions: "вопросов",
    result: "Результат", again: "Новый квиз", mistakes: "Разбор ошибок",
    question: "Вопрос", correct: "✅ Верно!", wrong: "❌ Неверно.",
    next: "Дальше →", results: "Результаты",
    readMore: "📚 Почитать:", savedTo: "Сохранено в статистику", guest: "гостя",
    statsHint: "— история и слабые темы на странице «👤 Профиль и статистика».",
  },
  en: {
    pickTopics: "1. Pick topics", pickSize: "2. Pick a size",
    qCount: "q.", available: "Questions available:",
    noRepeat: "Questions are shuffled and won't repeat across runs until the pool is exhausted.",
    sizes: ["Small", "Medium", "Large"], questions: "questions",
    result: "Score", again: "New quiz", mistakes: "Review mistakes",
    question: "Question", correct: "✅ Correct!", wrong: "❌ Wrong.",
    next: "Next →", results: "Results",
    readMore: "📚 Read more:", savedTo: "Saved to the stats of", guest: "guest",
    statsHint: "— history and weak topics on the '👤 Profile & stats' page.",
  },
};

// Вопрос в выбранном языке: en-поля переопределяют ru (без en — ru)
function localized(q: Question, lang: Lang): Question {
  return lang === "en" && q.en ? { ...q, ...q.en } : q;
}

// Вопрос: первая строка — текст, остальные — код (подсвеченный блок).
// data-hl ставим сами, чтобы глобальный highlightAll не обработал повторно.
function QuestionText({ text, bold = true }: { text: string; bold?: boolean }) {
  const [first, ...rest] = text.split("\n");
  const code = rest.join("\n");
  return (
    <>
      <p style={{ fontWeight: bold ? 600 : 400, margin: "6px 0" }}>{first}</p>
      {code && (
        <pre
          className="code"
          data-hl="1"
          dangerouslySetInnerHTML={{ __html: highlight(code) }}
        />
      )}
    </>
  );
}

// Секция вопроса = префикс темы до " · " ("JS", "React", "Redux", "Native", ...)
const sectionOf = (q: Question) => q.t.split(" · ")[0];
const ALL_SECTIONS = [...new Set(QUESTIONS.map(sectionOf))];

// ── «Без повторов между прогонами»: ключи показанных вопросов в localStorage
const SEEN_KEY = "quiz-seen";
// Ключ по полному тексту вопроса — префикс мог бы схлопнуть два вопроса,
// различающиеся только хвостом код-сниппета
const qKey = (q: Question) => q.t + "|" + q.q;
const loadSeen = (): Set<string> => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(SEEN_KEY) || "[]");
    return new Set(Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
};
const saveSeen = (seen: Set<string>) =>
  localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Перемешать варианты ответа и пересчитать индекс правильного, чтобы при
// повторном показе не запоминалась позиция («правильный обычно B»).
// en.o перемешивается ТЕМ ЖЕ порядком — иначе переключение языка ломало бы ответ.
function shuffleOptions(q: Question): Question {
  const order = shuffle(q.o.map((_, i) => i)); // перестановка 4 индексов — as Options безопасен
  return {
    ...q,
    o: order.map((i) => q.o[i]) as Options,
    a: order.indexOf(q.a),
    en: q.en?.o ? { ...q.en, o: order.map((i) => q.en.o[i]) as Options } : q.en,
  };
}

// Выборка: сначала НЕвиданные вопросы; если не хватает — добираем виданными.
// Если весь пул уже показан — сбрасываем историю для этих секций.
function pickQuestions(n: number, sections: string[]): Question[] {
  const pool = QUESTIONS.filter((q) => sections.includes(sectionOf(q)));
  const seen = loadSeen();
  let unseen = pool.filter((q) => !seen.has(qKey(q)));

  if (unseen.length === 0) {
    // пул исчерпан — начинаем круг заново (забываем только эти секции)
    pool.forEach((q) => seen.delete(qKey(q)));
    unseen = pool;
  }

  const fresh = shuffle(unseen).slice(0, n);
  const chosen = new Set(fresh);
  const rest =
    fresh.length < n
      ? shuffle(pool.filter((q) => !chosen.has(q))).slice(0, n - fresh.length)
      : [];
  const quiz = shuffle([...fresh, ...rest]);

  quiz.forEach((q) => seen.add(qKey(q)));
  saveSeen(seen);
  return quiz.map(shuffleOptions); // варианты тоже перемешиваем
}

// Ссылки на документацию по технологиям из вопроса
function ReadMore({ q, label }: { q: Question; label: string }) {
  const links = readMoreFor(q);
  if (links.length === 0) return null;
  return (
    <p className="hint read-more" style={{ margin: "6px 0 0" }}>
      {label}{" "}
      {links.map((l, k) => (
        <span key={l.url}>
          {k > 0 && " · "}
          <a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
        </span>
      ))}
    </p>
  );
}

// Итог прогона → запись в статистику текущего профиля
function saveRun(answers: Answer[], source: "quiz" | "assessment") {
  const bySection: Record<string, Score> = {};
  const byTopic: Record<string, Score> = {};
  for (const a of answers) {
    for (const [bucket, k] of [[bySection, sectionOf(a.q)], [byTopic, a.q.t]] as const) {
      bucket[k] ??= { ok: 0, total: 0 };
      bucket[k].total++;
      if (a.ok) bucket[k].ok++;
    }
  }
  recordRun({
    at: Date.now(),
    source,
    total: answers.length,
    correct: answers.filter((a) => a.ok).length,
    bySection,
    byTopic,
  });
}

const SIZES = [{ n: 10 }, { n: 20 }, { n: 50 }];

type Answer = { q: Question; ok: boolean };

type QuizProps = {
  // Какие секции предлагать (по умолчанию — все). Тест ассессмента сужает список.
  only?: string[];
  // Какие из них отмечены на старте (по умолчанию — все предложенные)
  checked?: string[];
};

export default function Quiz({ only, checked }: QuizProps) {
  const lang = useLang();
  const { current: user } = useAccounts();
  const T = UI[lang];
  const offered = only ? only.filter((s) => ALL_SECTIONS.includes(s)) : ALL_SECTIONS;
  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [sections, setSections] = useState<string[]>(checked ? offered.filter((s) => checked.includes(s)) : offered);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    QUESTIONS.forEach((q) => (c[sectionOf(q)] = (c[sectionOf(q)] || 0) + 1));
    return c;
  }, []);

  const poolSize = QUESTIONS.filter((q) => sections.includes(sectionOf(q))).length;

  const toggle = (s: string) =>
    setSections((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  const start = (n: number) => {
    setQuiz(pickQuestions(n, sections));
    setI(0);
    setPicked(null);
    setAnswers([]);
  };

  // ── Стартовый экран: выбор тем + размера
  if (!quiz) {
    return (
      <>
        <div className="card">
          <h3>{T.pickTopics}</h3>
          {offered.map((s) => (
            <label key={s} style={{ display: "block", padding: "4px 0", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={sections.includes(s)}
                onChange={() => toggle(s)}
              />{" "}
              {sectionLabel(s, lang)}{" "}
              <span className="hint">({counts[s]} {T.qCount})</span>
            </label>
          ))}
          <p className="hint">
            {T.available} <b>{poolSize}</b>. {T.noRepeat}
          </p>
        </div>

        <div className="card">
          <h3>{T.pickSize}</h3>
          {SIZES.map((s, si) => (
            <button
              key={s.n}
              className="btn primary"
              disabled={poolSize === 0}
              onClick={() => start(Math.min(s.n, poolSize))}
            >
              {T.sizes[si]} — {Math.min(s.n, poolSize)} {T.questions}
            </button>
          ))}
        </div>
      </>
    );
  }

  // ── Экран результатов
  if (i >= quiz.length) {
    const correct = answers.filter((a) => a.ok).length;
    const pct = Math.round((correct / quiz.length) * 100);
    const bySection: Record<string, { ok: number; total: number }> = {};
    answers.forEach((a) => {
      const s = sectionOf(a.q);
      bySection[s] ??= { ok: 0, total: 0 };
      bySection[s].total++;
      if (a.ok) bySection[s].ok++;
    });
    const wrong = answers.filter((a) => !a.ok);

    return (
      <>
        <div className="card">
          <h3>
            {T.result}: {correct} / {quiz.length} ({pct}%){" "}
            {pct >= 80 ? "🏆" : pct >= 60 ? "👍" : "📚"}
          </h3>
          {Object.entries(bySection).map(([name, s]) => (
            <p key={name}>
              {sectionLabel(name, lang)}: <b>{s.ok}/{s.total}</b>
            </p>
          ))}
          <p className="hint">
            ✅ {T.savedTo} <b>{user ?? T.guest}</b> {T.statsHint}
          </p>
          <button className="btn primary" onClick={() => setQuiz(null)}>
            {T.again}
          </button>
        </div>
        {wrong.length > 0 && (
          <div className="card">
            <h3>{T.mistakes} ({wrong.length})</h3>
            {wrong.map((a, k) => (
              <div key={k} style={{ marginBottom: 14 }}>
                <p style={{ margin: "4px 0" }}>
                  <span className="badge">{localized(a.q, lang).t}</span>
                </p>
                <QuestionText text={localized(a.q, lang).q} bold={false} />
                <p className="hint" style={{ margin: "4px 0" }}>
                  ✅ {localized(a.q, lang).o[a.q.a]} — <Terms text={localized(a.q, lang).e} />
                </p>
                <ReadMore q={a.q} label={T.readMore} />
              </div>
            ))}
          </div>
        )}
      </>
    );
  }

  // ── Экран вопроса (отображение — в выбранном языке, логика — по индексам)
  const q = localized(quiz[i], lang);
  const answered = picked !== null;

  const choose = (k: number) => {
    if (answered) return;
    setPicked(k);
    setAnswers((a) => [...a, { q: quiz[i], ok: k === q.a }]); // исходный (RU) — ключи статистики не зависят от языка
  };

  return (
    <div className="card">
      <p className="hint">
        {T.question} {i + 1} / {quiz.length} <span className="badge">{q.t}</span>
      </p>
      <QuestionText text={q.q} />

      {q.o.map((option, k) => {
        let style = {};
        if (answered && k === q.a) style = { background: "#d8f5dc", borderColor: "#2f9e44" };
        else if (answered && k === picked) style = { background: "#ffe3e3", borderColor: "#e5484d" };
        return (
          <button
            key={k}
            className="btn"
            style={{ display: "block", width: "100%", textAlign: "left", ...style }}
            onClick={() => choose(k)}
          >
            {String.fromCharCode(65 + k)}. {option}
          </button>
        );
      })}

      {answered && (
        <>
          <div className={picked === q.a ? "explain" : "redflag"}>
            <b>{picked === q.a ? T.correct : T.wrong}</b> <Terms text={q.e} />
            <ReadMore q={quiz[i]} label={T.readMore} />
          </div>
          <button
            className="btn primary"
            onClick={() => {
              if (i + 1 === quiz.length) saveRun(answers, only ? "assessment" : "quiz");
              setI(i + 1);
              setPicked(null);
            }}
          >
            {i + 1 < quiz.length ? T.next : T.results}
          </button>
        </>
      )}
    </div>
  );
}
