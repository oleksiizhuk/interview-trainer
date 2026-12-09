// «👤 Профиль и статистика»: локальный аккаунт (только имя, localStorage)
// + история квизов, точность по секциям и самые слабые темы.
import { useState } from "react";
import { useLang } from "../LangContext";
import { QUESTIONS } from "../quiz/questions";
import { sectionLabel } from "../quiz/sectionLabels";
import { L } from "../topics/InterviewBlocks";
import {
  aggregate, clearRuns, createAccount, deleteAccount, pct, switchAccount,
  useAccounts, useRuns, type CreateResult, type Score,
} from "./store";

// RU-тема → EN-название (статистика хранит исходные RU-ключи)
const TOPIC_EN = new Map(QUESTIONS.map((q) => [q.t, q.en.t]));

const barColor = (p: number) => (p >= 80 ? "#2f9e44" : p >= 60 ? "#f08c00" : "#e5484d");

function Bar({ s }: { s: Score }) {
  const p = pct(s);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 8, background: "#eef0f5", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ width: `${p}%`, height: "100%", background: barColor(p) }} />
      </div>
      <span style={{ minWidth: 92, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
        {p}% <span className="hint">({s.ok}/{s.total})</span>
      </span>
    </div>
  );
}

function AccountCard() {
  const lang = useLang();
  const { accounts, current } = useAccounts();
  const guestRuns = useRuns(null);
  const [name, setName] = useState("");
  const [takeGuest, setTakeGuest] = useState(true);
  const [error, setError] = useState<CreateResult | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const create = () => {
    const r = createAccount(name, takeGuest && guestRuns.length > 0);
    setError(r === "ok" ? null : r);
    if (r === "ok") setName("");
  };

  return (
    <div className="card">
      {current ? (
        <>
          <h3 style={{ marginTop: 0 }}>👤 {current}</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="btn" onClick={() => switchAccount(null)}>
              <L ru="Выйти (гость)" en="Log out (guest)" />
            </button>
            {confirmDelete ? (
              <>
                <button className="btn" onClick={() => { deleteAccount(current); setConfirmDelete(false); }}>
                  <L ru="Да, удалить аккаунт и его статистику" en="Yes, delete the account and its stats" />
                </button>
                <button className="btn" onClick={() => setConfirmDelete(false)}><L ru="Отмена" en="Cancel" /></button>
              </>
            ) : (
              <button className="btn" onClick={() => setConfirmDelete(true)}>
                <L ru="🗑️ Удалить аккаунт" en="🗑️ Delete account" />
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          <h3 style={{ marginTop: 0 }}><L ru="Создать аккаунт" en="Create an account" /></h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input
              className="inp"
              value={name}
              maxLength={40}
              placeholder={lang === "en" ? "Your name" : "Твоё имя"}
              onChange={(e) => { setName(e.target.value); setError(null); }}
              onKeyDown={(e) => e.key === "Enter" && create()}
            />
            <button className="btn primary" onClick={create} disabled={!name.trim()}>
              <L ru="Создать" en="Create" />
            </button>
          </div>
          {guestRuns.length > 0 && (
            <label style={{ display: "block", marginTop: 8, cursor: "pointer" }}>
              <input type="checkbox" checked={takeGuest} onChange={(e) => setTakeGuest(e.target.checked)} />{" "}
              <L
                ru={`Перенести гостевую статистику (${guestRuns.length} прогонов)`}
                en={`Move the guest stats (${guestRuns.length} runs)`}
              />
            </label>
          )}
          {error === "exists" && <p className="redflag"><L ru="Такой аккаунт уже есть — выбери его ниже." en="That account already exists — pick it below." /></p>}
        </>
      )}

      {accounts.filter((a) => a.name !== current).length > 0 && (
        <p style={{ marginBottom: 0 }}>
          <span className="hint"><L ru="Переключиться: " en="Switch to: " /></span>
          {accounts.filter((a) => a.name !== current).map((a) => (
            <button key={a.name} className="btn" onClick={() => switchAccount(a.name)}>👤 {a.name}</button>
          ))}
        </p>
      )}
      <p className="hint" style={{ marginBottom: 0 }}>
        <L
          ru="Аккаунт локальный: живёт только в этом браузере (localStorage), без пароля и сервера. На другом устройстве статистики не будет."
          en="The account is local: it lives only in this browser (localStorage), with no password or server. Another device won't have the stats."
        />
      </p>
    </div>
  );
}

export default function Profile() {
  const lang = useLang();
  const { current } = useAccounts();
  const runs = useRuns(current);
  const [confirmClear, setConfirmClear] = useState(false);

  const answered = runs.reduce((n, r) => n + r.total, 0);
  const correct = runs.reduce((n, r) => n + r.correct, 0);
  const runPct = (r: { correct: number; total: number }) => pct({ ok: r.correct, total: r.total });
  const best = runs.length ? Math.max(...runs.map(runPct)) : 0;
  const sections = aggregate(runs, "bySection").sort((a, b) => pct(a[1]) - pct(b[1]));
  // Слабые темы: минимум 2 ответа, точность ниже 70%, худшие сверху
  const weak = aggregate(runs, "byTopic")
    .filter(([, s]) => s.total >= 2 && pct(s) < 70)
    .sort((a, b) => pct(a[1]) - pct(b[1]) || b[1].total - a[1].total)
    .slice(0, 8);
  const recent = [...runs].reverse().slice(0, 15);
  const fmt = (t: number) =>
    new Date(t).toLocaleString(lang === "en" ? "en-GB" : "ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

  return (
    <>
      <AccountCard />

      {runs.length === 0 ? (
        <div className="explain">
          <L
            ru="Статистики пока нет. Пройди «🎯 Квиз» или «🧪 Тест ассессмента» до конца — результат сохранится сюда автоматически."
            en="No stats yet. Finish a '🎯 Quiz' or the '🧪 Assessment test' — the result is saved here automatically."
          />
        </div>
      ) : (
        <>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>📊 <L ru="Итого" en="Overall" /></h3>
            <div className="stats-tiles">
              <div><b>{runs.length}</b><span><L ru="прогонов" en="runs" /></span></div>
              <div><b>{answered}</b><span><L ru="ответов" en="answers" /></span></div>
              <div><b>{pct({ ok: correct, total: answered })}%</b><span><L ru="точность" en="accuracy" /></span></div>
              <div><b>{best}%</b><span><L ru="лучший" en="best" /></span></div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginTop: 0 }}><L ru="По секциям (слабые сверху)" en="By section (weakest first)" /></h3>
            {sections.map(([name, s]) => (
              <div key={name} style={{ margin: "6px 0" }}>
                <div style={{ fontWeight: 600 }}>{sectionLabel(name, lang)}</div>
                <Bar s={s} />
              </div>
            ))}
          </div>

          {weak.length > 0 && (
            <div className="card">
              <h3 style={{ marginTop: 0 }}>🎯 <L ru="Что подтянуть" en="What to work on" /></h3>
              <p className="hint" style={{ marginTop: 0 }}>
                <L ru="Темы с точностью ниже 70% (минимум 2 ответа)." en="Topics below 70% accuracy (at least 2 answers)." />
              </p>
              {weak.map(([topic, s]) => (
                <div key={topic} style={{ margin: "6px 0" }}>
                  <span className="badge">{lang === "en" ? TOPIC_EN.get(topic) ?? topic : topic}</span>
                  <Bar s={s} />
                </div>
              ))}
            </div>
          )}

          <div className="card">
            <h3 style={{ marginTop: 0 }}><L ru="Последние прогоны" en="Recent runs" /></h3>
            <div style={{ overflowX: "auto" }}>
              <table>
                <thead>
                  <tr>
                    <th><L ru="Когда" en="When" /></th>
                    <th><L ru="Где" en="Where" /></th>
                    <th><L ru="Результат" en="Score" /></th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((r) => (
                    <tr key={r.at}>
                      <td>{fmt(r.at)}</td>
                      <td>{r.source === "assessment" ? <L ru="🧪 Ассессмент" en="🧪 Assessment" /> : <L ru="🎯 Квиз" en="🎯 Quiz" />}</td>
                      <td style={{ color: barColor(runPct(r)), fontWeight: 600 }}>
                        {r.correct}/{r.total} ({runPct(r)}%)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 10 }}>
              {confirmClear ? (
                <>
                  <button className="btn" onClick={() => { clearRuns(current); setConfirmClear(false); }}>
                    <L ru="Да, стереть статистику" en="Yes, erase the stats" />
                  </button>
                  <button className="btn" onClick={() => setConfirmClear(false)}><L ru="Отмена" en="Cancel" /></button>
                </>
              ) : (
                <button className="btn" onClick={() => setConfirmClear(true)}>
                  <L ru="🗑️ Очистить статистику" en="🗑️ Clear stats" />
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
