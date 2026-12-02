// AI-помощник по подготовке: плавающая кнопка + чат с Claude.
// Знает, какая страница открыта, и умеет прицепить выделенный на странице текст.
//
// Ключ:
//  - dev (npm run dev): ключ из interview-trainer/.env, его подставляет прокси
//    /api/anthropic в vite.config.ts — в браузер он не попадает;
//  - сайт (GitHub Pages): сервера нет, поэтому ключ вводится в чате и хранится
//    только в localStorage этого браузера (в бандл и в git он не попадает).
import { useEffect, useRef, useState, type ReactNode } from "react";
import Anthropic from "@anthropic-ai/sdk";
import { useLang } from "../LangContext";
import { highlight } from "../highlight";

const MODEL = "claude-opus-5-5";
const HISTORY_KEY = "ai-chat-history";
const KEY_KEY = "ai-chat-key";
const MAX_HISTORY = 40; // сообщений в запросе — хватит для контекста, не раздувает цену

type Msg = { role: "user" | "assistant"; text: string; quote?: string; page?: string };

const SYSTEM = `You are a senior React Native interview coach inside the user's personal interview-trainer site.
The user is preparing for a senior React Native assessment: a panel of three interviewers (an RN tech expert, an architect / engineering-practices expert, and a people/delivery interviewer) asking about JS, React, React Native (New Architecture, performance, native modules, releases, security, system design), TypeScript, Redux, GraphQL, engineering practices, soft skills (STAR stories, conflicts, leadership, estimates) and AI in development.

How to answer:
- Reply in the language of the user's message (usually Russian; keep technical terms in English).
- Be concise and practical. For technical questions: the gist in 1-2 sentences, then how it works, when to use it and when not (trade-offs), a pitfall interviewers like to ask about, and a short "how to say it at the interview" phrasing.
- Show short code examples in fenced code blocks when they help.
- For behavioural questions, help shape the answer as STAR with "I", numbers and a lesson; never invent facts about the user's experience — ask for their real details instead.
- If the user attaches a fragment from the page, explain that fragment first.
- If you are not sure about a version-specific fact, say so instead of guessing.`;

const UI = {
  ru: {
    open: "Спросить AI", title: "AI-помощник", placeholder: "Спроси что угодно по подготовке…",
    send: "Отправить", stop: "■ Стоп", clear: "Очистить", attach: "📌 Прикрепить выделенное",
    page: "Страница", hintEmpty: "Выдели текст на странице и прикрепи его, или просто спроси. Помощник знает, какая страница открыта.",
    keyTitle: "Ключ Anthropic API", keyHint: "На сайте нет сервера, поэтому ключ хранится только в этом браузере (localStorage) и отправляется напрямую в api.anthropic.com. Локально (npm run dev) ключ берётся из .env и вводить его не нужно.",
    keySave: "Сохранить", keyChange: "Сменить ключ", keyForget: "Забыть ключ",
    refusal: "Модель отказалась отвечать на этот запрос.", error: "Ошибка: ",
  },
  en: {
    open: "Ask AI", title: "AI assistant", placeholder: "Ask anything about your prep…",
    send: "Send", stop: "■ Stop", clear: "Clear", attach: "📌 Attach selection",
    page: "Page", hintEmpty: "Select text on the page and attach it, or just ask. The assistant knows which page is open.",
    keyTitle: "Anthropic API key", keyHint: "The site has no server, so the key is stored only in this browser (localStorage) and sent directly to api.anthropic.com. Locally (npm run dev) the key comes from .env and you don't need to enter it.",
    keySave: "Save", keyChange: "Change key", keyForget: "Forget key",
    refusal: "The model declined to answer this request.", error: "Error: ",
  },
};

function loadHistory(): Msg[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (m): m is Msg =>
        typeof m === "object" && m !== null && (m.role === "user" || m.role === "assistant") && typeof m.text === "string"
    );
  } catch {
    return [];
  }
}

// Текст, который реально уходит модели: страница + выделенный фрагмент + вопрос
function toApiText(m: Msg): string {
  if (m.role === "assistant") return m.text;
  const parts: string[] = [];
  if (m.page) parts.push(`[Current trainer page: ${m.page}]`);
  if (m.quote) parts.push(`[Fragment the user selected on the page]\n${m.quote}`);
  parts.push(m.text);
  return parts.join("\n\n");
}

// Мини-markdown: ```код``` → подсвеченный pre.code, **жирный**, `inline`
function inline(text: string, keyBase: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`\n]+`)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <b key={keyBase + i}>{part.slice(2, -2)}</b>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return <code key={keyBase + i}>{part.slice(1, -1)}</code>;
    return part;
  });
}

function Rich({ text }: { text: string }) {
  const chunks = text.split(/```[\w-]*\n?/);
  return (
    <>
      {chunks.map((chunk, i) =>
        i % 2 === 1 ? (
          <pre key={i} className="code" data-hl="1" dangerouslySetInnerHTML={{ __html: highlight(chunk.replace(/\n$/, "")) }} />
        ) : (
          <div key={i} style={{ whiteSpace: "pre-wrap" }}>{inline(chunk, `c${i}-`)}</div>
        )
      )}
    </>
  );
}

export default function AiChat({ page }: { page: string }) {
  const lang = useLang();
  const T = UI[lang];
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(loadHistory);
  const [input, setInput] = useState("");
  const [quote, setQuote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [userKey, setUserKey] = useState(() => localStorage.getItem(KEY_KEY) ?? "");
  const [keyDraft, setKeyDraft] = useState("");
  const [editingKey, setEditingKey] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const lastSelection = useRef("");
  const panelRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const needsKey = !__AI_PROXY__ && !userKey;

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(msgs.slice(-MAX_HISTORY)));
  }, [msgs]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs, open]);

  // Запоминаем последнее выделение ВНЕ панели чата: клик по кнопке «прикрепить»
  // может сбросить выделение, поэтому берём сохранённое.
  useEffect(() => {
    const onSel = () => {
      const sel = window.getSelection();
      const text = sel?.toString().trim() ?? "";
      if (!text || !sel?.anchorNode) return;
      if (panelRef.current?.contains(sel.anchorNode)) return;
      lastSelection.current = text.slice(0, 4000);
    };
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, []);

  const attach = () => {
    const now = window.getSelection()?.toString().trim();
    const text = now && !panelRef.current?.contains(window.getSelection()?.anchorNode ?? null) ? now : lastSelection.current;
    if (text) setQuote(text.slice(0, 4000));
  };

  const client = () =>
    __AI_PROXY__
      ? new Anthropic({ apiKey: "dev-proxy", baseURL: `${window.location.origin}/api/anthropic`, dangerouslyAllowBrowser: true })
      : new Anthropic({ apiKey: userKey, dangerouslyAllowBrowser: true });

  const send = async () => {
    const text = input.trim();
    if (!text || busy || needsKey) return;
    const userMsg: Msg = { role: "user", text, quote: quote || undefined, page };
    const history = [...msgs, userMsg];
    setMsgs([...history, { role: "assistant", text: "" }]);
    setInput("");
    setQuote("");
    setError("");
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;
    // Копим дельты в буфере и сбрасываем в state не чаще ~16 раз в секунду
    let acc = "";
    let timer: ReturnType<typeof setTimeout> | null = null;
    const flush = () => {
      timer = null;
      const snapshot = acc;
      setMsgs((prev) => [...prev.slice(0, -1), { role: "assistant", text: snapshot }]);
    };

    try {
      const stream = client().beta.messages.stream(
        {
          model: MODEL,
          max_tokens: 16000,
          system: SYSTEM,
          output_config: { effort: "medium" },
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          messages: history.slice(-MAX_HISTORY).map((m) => ({ role: m.role, content: toApiText(m) })),
        },
        { signal: controller.signal }
      );
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          acc += event.delta.text;
          if (!timer) timer = setTimeout(flush, 60);
        }
      }
      const final = await stream.finalMessage();
      if (timer) clearTimeout(timer);
      if (final.stop_reason === "refusal" && !acc) acc = T.refusal;
      flush();
    } catch (e) {
      if (timer) clearTimeout(timer);
      if (controller.signal.aborted) {
        flush(); // оставляем то, что успело прийти
      } else {
        const msg = e instanceof Anthropic.AuthenticationError
          ? (lang === "en" ? "the API key was rejected (401)." : "ключ API отклонён (401).")
          : e instanceof Anthropic.RateLimitError
            ? (lang === "en" ? "rate limit, try again in a minute (429)." : "лимит запросов, попробуй через минуту (429).")
            : e instanceof Error ? e.message : String(e);
        setError(T.error + msg);
        // пустой ответ убираем, частичный — оставляем
        setMsgs((prev) => (acc ? [...prev.slice(0, -1), { role: "assistant", text: acc }] : prev.slice(0, -1)));
      }
    } finally {
      abortRef.current = null;
      setBusy(false);
    }
  };

  const saveKey = () => {
    const k = keyDraft.trim();
    if (!k) return;
    localStorage.setItem(KEY_KEY, k);
    setUserKey(k);
    setKeyDraft("");
    setEditingKey(false);
  };
  const forgetKey = () => {
    localStorage.removeItem(KEY_KEY);
    setUserKey("");
    setEditingKey(false);
  };

  if (!open) {
    return (
      <button className="ai-fab" onClick={() => { attach(); setOpen(true); }} aria-label={T.open} title={T.open}>
        🤖<span className="ai-fab-label"> {T.open}</span>
      </button>
    );
  }

  return (
    <div className="ai-panel" ref={panelRef} role="dialog" aria-label={T.title}>
      <div className="ai-head">
        <b>🤖 {T.title}</b>
        <span className="ai-head-actions">
          {!__AI_PROXY__ && userKey && (
            <button className="ai-link" onClick={() => setEditingKey((v) => !v)}>{T.keyChange}</button>
          )}
          <button className="ai-link" onClick={() => { setMsgs([]); setError(""); }} disabled={busy}>{T.clear}</button>
          <button className="ai-link" onClick={() => setOpen(false)} aria-label="Close">✕</button>
        </span>
      </div>

      {(needsKey || editingKey) && (
        <div className="ai-key">
          <b>{T.keyTitle}</b>
          <p className="hint" style={{ margin: "4px 0 6px" }}>{T.keyHint}</p>
          <div style={{ display: "flex", gap: 6 }}>
            <input
              type="password"
              value={keyDraft}
              onChange={(e) => setKeyDraft(e.target.value)}
              placeholder="sk-ant-…"
              autoComplete="off"
              style={{ flex: 1, minWidth: 0 }}
            />
            <button className="btn primary" onClick={saveKey}>{T.keySave}</button>
          </div>
          {userKey && <button className="ai-link" onClick={forgetKey} style={{ marginTop: 6 }}>{T.keyForget}</button>}
        </div>
      )}

      <div className="ai-list" ref={listRef}>
        {msgs.length === 0 && <p className="hint">{T.hintEmpty}</p>}
        {msgs.map((m, i) => (
          <div key={i} className={"ai-msg " + m.role}>
            {m.quote && <div className="ai-quote">📌 {m.quote.length > 220 ? m.quote.slice(0, 220) + "…" : m.quote}</div>}
            {m.role === "assistant" ? (m.text ? <Rich text={m.text} /> : <span className="hint">…</span>) : <div style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>}
          </div>
        ))}
        {error && <div className="redflag" style={{ margin: 0 }}>{error}</div>}
      </div>

      <div className="ai-input">
        <div className="hint" style={{ fontSize: 12 }}>
          {T.page}: <b>{page}</b>
        </div>
        {quote ? (
          <div className="ai-quote">
            📌 {quote.length > 160 ? quote.slice(0, 160) + "…" : quote}{" "}
            <button className="ai-link" onClick={() => setQuote("")} aria-label="Remove">✕</button>
          </div>
        ) : (
          <button className="ai-link" onMouseDown={(e) => e.preventDefault()} onClick={attach}>{T.attach}</button>
        )}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
          placeholder={T.placeholder}
          rows={3}
          disabled={needsKey}
        />
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 6 }}>
          {busy ? (
            <button className="btn" onClick={() => abortRef.current?.abort()}>{T.stop}</button>
          ) : (
            <button className="btn primary" onClick={() => void send()} disabled={!input.trim() || needsKey}>{T.send}</button>
          )}
        </div>
      </div>
    </div>
  );
}
