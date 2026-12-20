import { useState } from "react";
import { useLang } from "../../../LangContext";
import { generateQuestions, type GenerateResult } from "./api";

const copy = {
  ru: {
    title: "🔄 Новые вопросы из NEST",
    hint: "Сервер генерирует 70 новых вопросов (по весам доменов экзамена) через Claude на своём ключе. Не чаще раза в сутки.",
    run: "Сгенерировать 70 вопросов", running: "Генерирую… до 5 мин",
    ok: (n: number) => `Готово, добавлено вопросов: ${n}.`,
    tooSoon: (at: string) => `Лимит: раз в сутки. Следующая генерация после ${at}.`,
    error: (m: string) => `Ошибка: ${m}`,
  },
  en: {
    title: "🔄 New questions from NEST",
    hint: "The server generates 70 new questions (split by exam domain weights) with Claude on its own key. At most once a day.",
    run: "Generate 70 questions", running: "Generating… up to 5 min",
    ok: (n: number) => `Done: ${n} questions added.`,
    tooSoon: (at: string) => `Limit: once a day. Next generation after ${at}.`,
    error: (m: string) => `Error: ${m}`,
  },
};

export default function Regenerate({ onGenerated }: { onGenerated: () => void }) {
  const ui = copy[useLang()];
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);

  const run = async () => {
    setRunning(true); setResult(null);
    const outcome = await generateQuestions();
    setRunning(false); setResult(outcome);
    if (outcome.kind === "ok") onGenerated();
  };

  const message = !result ? null
    : result.kind === "ok" ? ui.ok(result.inserted)
    : result.kind === "too-soon" ? ui.tooSoon(result.nextAllowedAt ? result.nextAllowedAt.toLocaleString([], { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "—")
    : ui.error(result.message);

  return <div className="card" data-no-terms>
    <h3>{ui.title}</h3>
    <p className="hint">{ui.hint}</p>
    <button className="btn primary" disabled={running} onClick={() => void run()}>{running ? ui.running : ui.run}</button>
    {message && <p className={result?.kind === "ok" ? "explain" : "redflag"}>{message}</p>}
  </div>;
}
