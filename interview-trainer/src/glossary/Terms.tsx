// <Terms text="..."> — подсвечивает термины из словаря (glossary.ts) и показывает
// всплывашку: короткое описание + ссылка «Подробнее». Десктоп — hover,
// телефон — тап (повторный тап / тап мимо / скролл закрывают).
// <Points text="..."> — разбивает сплошной ответ на тезисы (по предложениям).
import {
  Children, cloneElement, Fragment, isValidElement, useEffect, useLayoutEffect, useRef, useState,
  type ReactElement, type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useLang } from "../LangContext";
import { TERMS, type Term } from "./glossary";

// ── Поиск: одна регулярка по всем написаниям, длинные первыми ("EAS Update" раньше "EAS")
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const BY_ALIAS = new Map<string, Term>();
for (const t of TERMS) for (const a of t.as) if (!BY_ALIAS.has(a)) BY_ALIAS.set(a, t);
const ALIASES = [...BY_ALIAS.keys()].sort((a, b) => b.length - a.length);
// Граница слова через Unicode-классы: \b не работает с кириллицей
const TERM_RE = new RegExp(`(?<![\\p{L}\\p{N}_-])(${ALIASES.map(escape).join("|")})(?![\\p{L}\\p{N}_])`, "gu");

export type Piece = string | { text: string; term: Term };

// Разметка строки: каждый термин подсвечивается только при первом упоминании в тексте
export function splitTerms(text: string, seen: Set<Term> = new Set()): Piece[] {
  const out: Piece[] = [];
  let last = 0;
  for (const m of text.matchAll(TERM_RE)) {
    const term = BY_ALIAS.get(m[1]);
    if (!term || seen.has(term) || m.index === undefined) continue;
    seen.add(term);
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push({ text: m[1], term });
    last = m.index + m[1].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// Где подсказки не нужны: интерактив, код, крупные заголовки, явный opt-out
const NO_TIP = "button, summary, a, label, select, option, textarea, pre, code, h1, h2, [data-no-terms]";

// ── Одна подсказка
function TermTip({ text, term }: { text: string; term: Term }) {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number; above: boolean } | null>(null);
  const anchor = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLSpanElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // Внутри кнопки / ссылки / summary / кода подсказка мешает клику — рисуем просто текст
  const [plain, setPlain] = useState(false);
  useLayoutEffect(() => {
    if (anchor.current?.parentElement?.closest(NO_TIP)) setPlain(true);
  }, []);

  const show = () => { window.clearTimeout(closeTimer.current); setOpen(true); };
  // задержка — чтобы успеть довести мышь до ссылки в подсказке
  const hideSoon = () => { closeTimer.current = window.setTimeout(() => setOpen(false), 150); };

  // Позиция: под термином, у края экрана — сдвигаем; не влезает снизу — над ним
  useLayoutEffect(() => {
    if (!open || !anchor.current || !tip.current) return;
    const a = anchor.current.getBoundingClientRect();
    const w = tip.current.offsetWidth;
    const h = tip.current.offsetHeight;
    const left = Math.max(8, Math.min(a.left, window.innerWidth - w - 8));
    const above = a.bottom + h + 8 > window.innerHeight && a.top - h - 8 > 0;
    setPos({ left, top: above ? a.top - h - 6 : a.bottom + 6, above });
  }, [open]);

  // Тап мимо / скролл / Esc — закрыть
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      const t = e.target;
      if (t instanceof Node && !anchor.current?.contains(t) && !tip.current?.contains(t)) setOpen(false);
    };
    const close = () => setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", close, true);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", close, true);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  if (plain) return <>{text}</>;

  return (
    <>
      <span
        ref={anchor}
        className={"term" + (open ? " open" : "")}
        tabIndex={0}
        role="button"
        aria-expanded={open}
        onMouseEnter={show}
        onMouseLeave={hideSoon}
        onFocus={show}
        onBlur={hideSoon}
        // тап на телефоне = mouseenter + focus + click в одном жесте: только открываем,
        // закрывают тап мимо, Esc и скролл
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOpen(true); }}
      >
        {text}
      </span>
      {open &&
        createPortal(
          <span
            ref={tip}
            className="term-tip"
            role="tooltip"
            style={pos ? { left: pos.left, top: pos.top } : { left: -9999, top: 0 }}
            onMouseEnter={show}
            onMouseLeave={hideSoon}
          >
            <b>{text}</b> — {lang === "en" ? term.en : term.ru}
            {term.url && (
              <>
                {" "}
                <a href={term.url} target="_blank" rel="noopener noreferrer">
                  {lang === "en" ? "Read more →" : "Подробнее →"}
                </a>
              </>
            )}
          </span>,
          document.body,
        )}
    </>
  );
}

function render(pieces: Piece[]): ReactNode[] {
  return pieces.map((p, i) => (typeof p === "string" ? p : <TermTip key={i} text={p.text} term={p.term} />));
}

export function Terms({ text }: { text: string }) {
  return <>{render(splitTerms(text))}</>;
}

// ── Тезисы: «...» снимаем, режем по концу предложения перед заглавной буквой/кавычкой
export function toPoints(text: string): string[] {
  const trimmed = text.trim();
  // кавычки снимаем только парой: цитата в начале/конце ответа остаётся целой
  const quoted = /^«[^«»]*»$|^"[^"]*"$/.test(trimmed);
  const body = quoted ? trimmed.slice(1, -1) : trimmed;
  // сокращения с точкой — не конец предложения: прячем точки на время разбивки
  const ABBR = /(?<!\p{L})(e\.g\.|i\.e\.|vs\.|etc\.|т\. ?е\.|т\. ?д\.|т\. ?п\.|напр\.)/gu;
  const DOT = "\u0000";
  return body
    .replace(ABBR, (m) => m.replaceAll(".", DOT))
    .split(/(?<=[.!?])\s+(?=[A-ZА-ЯЁ«"'])/u)
    .map((s) => s.replaceAll(DOT, ".").trim())
    .filter(Boolean);
}

export function Points({ text }: { text: string }) {
  const seen = new Set<Term>(); // термин подсвечен один раз на весь ответ
  return (
    <ul className="points">
      {toPoints(text).map((p, i) => (
        <li key={i}>{render(splitTerms(p, seen))}</li>
      ))}
    </ul>
  );
}

// ── glossify: термины в произвольном ReactNode (строки внутри <b>, <p>, <li>…).
// Заходим только в HTML-элементы; свои компоненты не трогаем (они сами решают).
// Код, ссылки, кнопки, summary и элементы с dangerouslySetInnerHTML пропускаем.
const SKIP_TAGS = new Set(["code", "pre", "a", "button", "summary", "textarea", "input", "select", "option", "label", "h1", "h2", "script", "style"]);

type HostProps = { children?: ReactNode; className?: string; dangerouslySetInnerHTML?: unknown };

export function glossify(node: ReactNode, seen: Set<Term> = new Set()): ReactNode {
  if (typeof node === "string") {
    const pieces = splitTerms(node, seen);
    return pieces.length === 1 && typeof pieces[0] === "string" ? node : render(pieces);
  }
  if (Array.isArray(node)) return Children.map(node, (n) => glossify(n, seen));
  if (!isValidElement<HostProps>(node)) return node;
  const el: ReactElement<HostProps> = node;
  const isHost = typeof el.type === "string";
  if (el.type !== Fragment && !isHost) return el;
  if (isHost && (SKIP_TAGS.has(String(el.type)) || el.props.dangerouslySetInnerHTML || el.props.className?.split(/\s+/).includes("code"))) return el;
  if (el.props.children === undefined) return el;
  return cloneElement(el, undefined, Children.map(el.props.children, (c) => glossify(c, seen)));
}
