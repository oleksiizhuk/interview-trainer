import { useState } from "react";
import { useLang } from "../../../LangContext";
import { generateQuestions, type GenerateResult } from "./api";

const copy = {
  ru: {
    title: "🔄 Нові питання з NEST",
    hint: "Сервер генерує 70 нових питань (за вагами доменів екзамену) через Claude на своєму ключі. Не частіше разу на добу.",
    run: "Згенерувати 70 питань", running: "Генерую… до 5 хв",
    ok: (n: number) => `Готово: додано ${n} питань.`,
    tooSoon: (at: string) => `Ліміт: раз на добу. Наступна генерація після ${at}.`,
    error: (m: string) => `Помилка: ${m}`,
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
