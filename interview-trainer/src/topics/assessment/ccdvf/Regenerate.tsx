import { useState } from "react";
import { useLang } from "../../../LangContext";
import { generateQuestions, SECRET_KEY, type GenerateResult } from "./api";

const copy = {
  ru: {
    title: "🔄 Нові питання з NEST",
    hint: "Сервер генерує 8 нових питань (по одному на домен) через Claude — це платний виклик на твоєму ANTHROPIC_KEY, не частіше разу на годину. Потрібен CRON_SECRET з NEST: він зберігається лише в цьому браузері (localStorage).",
    secret: "CRON_SECRET", save: "Зберегти", forget: "Забути секрет",
    run: "Згенерувати 8 питань", running: "Генерую… до 2 хв",
    ok: (n: number) => `Готово: додано ${n} питань.`,
    unauthorized: "Невірний секрет — його видалено, введи ще раз.",
    tooSoon: (at: string) => `Ліміт: раз на годину. Наступна генерація після ${at}.`,
    error: (m: string) => `Помилка: ${m}`,
  },
  en: {
    title: "🔄 New questions from NEST",
    hint: "The server generates 8 new questions (one per domain) with Claude — a paid call on your ANTHROPIC_KEY, at most once an hour. It needs NEST's CRON_SECRET, stored only in this browser (localStorage).",
    secret: "CRON_SECRET", save: "Save", forget: "Forget secret",
    run: "Generate 8 questions", running: "Generating… up to 2 min",
    ok: (n: number) => `Done: ${n} questions added.`,
    unauthorized: "Wrong secret — it was removed, enter it again.",
    tooSoon: (at: string) => `Limit: once an hour. Next generation after ${at}.`,
    error: (m: string) => `Error: ${m}`,
  },
};

export default function Regenerate({ onGenerated }: { onGenerated: () => void }) {
  const ui = copy[useLang()];
  const [secret, setSecret] = useState(() => localStorage.getItem(SECRET_KEY) ?? "");
  const [draft, setDraft] = useState("");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);

  const save = () => {
    const value = draft.trim();
    if (!value) return;
    localStorage.setItem(SECRET_KEY, value);
    setSecret(value); setDraft(""); setResult(null);
  };
  const forget = () => { localStorage.removeItem(SECRET_KEY); setSecret(""); };
  const run = async () => {
    setRunning(true); setResult(null);
    const outcome = await generateQuestions(secret);
    setRunning(false); setResult(outcome);
    if (outcome.kind === "unauthorized") forget();
    if (outcome.kind === "ok") onGenerated();
  };

  const message = !result ? null
    : result.kind === "ok" ? ui.ok(result.inserted)
    : result.kind === "unauthorized" ? ui.unauthorized
    : result.kind === "too-soon" ? ui.tooSoon(result.nextAllowedAt ? result.nextAllowedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—")
    : ui.error(result.message);

  return <div className="card" data-no-terms>
    <h3>{ui.title}</h3>
    <p className="hint">{ui.hint}</p>
    {secret
      ? <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <button className="btn primary" disabled={running} onClick={() => void run()}>{running ? ui.running : ui.run}</button>
          <button className="btn" disabled={running} onClick={forget}>{ui.forget}</button>
        </div>
      : <form style={{ display: "flex", gap: 8, flexWrap: "wrap" }} onSubmit={(event) => { event.preventDefault(); save(); }}>
          <input type="password" autoComplete="off" placeholder={ui.secret} value={draft} onChange={(event) => setDraft(event.target.value)} />
          <button className="btn" type="submit" disabled={!draft.trim()}>{ui.save}</button>
        </form>}
    {message && <p className={result?.kind === "ok" ? "explain" : "redflag"}>{message}</p>}
  </div>;
}
