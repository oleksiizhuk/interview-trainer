// Learn Path — общие маленькие компоненты: аватар, кольцо/полоса прогресса,
// карточка входа, баннер статуса, тост.
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { API_BASE, localizeError } from "./api";
import { useT } from "./hooks";
import { avatarColor, initial } from "./progress";
import { dismissToast, login, logout, refresh, register, type LpState } from "./store";
import type { LpUser } from "./types";
import "./learnpath.css";

export function Avatar({ user, size = 32, ring }: { user: LpUser; size?: number; ring?: boolean }) {
  return (
    <span
      className={"lp-avatar" + (ring ? " lp-avatar-ring" : "")}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.45), background: avatarColor(user.name) }}
      title={user.name}
      aria-hidden="true"
    >
      {initial(user.name)}
    </span>
  );
}

export function Ring({
  percent,
  color,
  size = 56,
  stroke = 6,
  label,
  children,
}: {
  percent: number;
  color: string;
  size?: number;
  stroke?: number;
  label: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className="lp-ring" style={{ width: size, height: size }} role="img" aria-label={label}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--lp-track-bg)" strokeWidth={stroke} />
        <circle
          className="lp-ring-val"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(100, Math.max(0, percent)) / 100)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="lp-ring-text" aria-hidden="true">
        {children ?? `${percent}%`}
      </span>
    </span>
  );
}

export function Bar({ percent, color, label }: { percent: number; color: string; label: string }) {
  return (
    <span
      className="lp-bar"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <span className="lp-bar-fill" style={{ width: `${percent}%`, background: color }} />
    </span>
  );
}

/* ---------- вход / регистрация ---------- */
export function AuthCard({ s }: { s: LpState }) {
  const { t, lang } = useT();
  const id = useId();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [invite, setInvite] = useState("");
  const [showInvite, setShowInvite] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (s.session) {
    return (
      <div className="lp-auth lp-auth-in">
        <Avatar user={s.session.user} size={28} />
        <span>
          {t("Ты вошёл как", "Signed in as")} <b>{s.session.user.name}</b>
        </span>
        <button type="button" className="lp-link-btn" onClick={logout}>
          {t("Выйти", "Log out")}
        </button>
      </div>
    );
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    if (n.length < 2 || n.length > 32) return setError(t("Имя: 2–32 символа", "Name: 2–32 characters"));
    if (password.length < 6 || password.length > 64)
      return setError(t("Пароль: 6–64 символа", "Password: 6–64 characters"));
    setBusy(true);
    setError(null);
    const res = mode === "login" ? await login(n, password) : await register(n, password, showInvite ? invite : undefined);
    setBusy(false);
    if (!res.ok) {
      setError(res.message ? localizeError(res.message, lang) : t("Сервер недоступен — попробуй позже", "Server unreachable — try again later"));
      if (res.inviteRequired) setShowInvite(true);
    }
  };

  return (
    <form className="lp-auth" onSubmit={submit} aria-label={t("Вход в Learn Path", "Learn Path sign-in")}>
      <div className="lp-auth-head">
        <b>{mode === "login" ? t("Вход", "Log in") : t("Регистрация", "Sign up")}</b>
        <span className="lp-muted">
          {t("— чтобы отмечать прогресс и видеть друга", "— to track progress and see your friend")}
        </span>
      </div>
      <div className="lp-auth-fields">
        <label className="lp-field">
          <span className="lp-sr">{t("Имя", "Name")}</span>
          <input
            id={id + "-name"}
            autoComplete="username"
            placeholder={t("Имя", "Name")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={32}
            required
          />
        </label>
        <label className="lp-field">
          <span className="lp-sr">{t("Пароль", "Password")}</span>
          <input
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            placeholder={t("Пароль", "Password")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            maxLength={64}
            required
          />
        </label>
        {mode === "register" && showInvite && (
          <label className="lp-field lp-appear">
            <span className="lp-sr">{t("Инвайт-код", "Invite code")}</span>
            <input placeholder={t("Инвайт-код", "Invite code")} value={invite} onChange={(e) => setInvite(e.target.value)} />
          </label>
        )}
        <button type="submit" className="lp-btn" disabled={busy}>
          {busy ? "…" : mode === "login" ? t("Войти", "Log in") : t("Создать", "Create")}
        </button>
      </div>
      {error && (
        <p className="lp-auth-error" role="alert">
          {error}
        </p>
      )}
      <div className="lp-auth-foot">
        <button
          type="button"
          className="lp-link-btn"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError(null);
          }}
        >
          {mode === "login" ? t("Нет аккаунта? Регистрация", "No account? Sign up") : t("Уже есть аккаунт? Вход", "Have an account? Log in")}
        </button>
        {mode === "register" && !showInvite && (
          <button type="button" className="lp-link-btn" onClick={() => setShowInvite(true)}>
            {t("У меня есть инвайт-код", "I have an invite code")}
          </button>
        )}
      </div>
    </form>
  );
}

/* ---------- статус сервера ---------- */
export function StatusBanner({ s }: { s: LpState }) {
  const { t } = useT();
  if (s.status !== "offline") return null;
  return (
    <div className="lp-banner" role="status">
      <span aria-hidden="true">📡</span>
      <span>
        {t(
          "Сервер недоступен — контент на месте, прогресс подтянется, когда связь вернётся.",
          "Server unreachable — the content is here, progress will sync once the connection is back.",
        )}
        <span className="lp-muted lp-api"> {API_BASE}</span>
      </span>
      <button type="button" className="lp-link-btn" onClick={() => void refresh()}>
        {t("Повторить", "Retry")}
      </button>
    </div>
  );
}

export function ToastView({ s }: { s: LpState }) {
  const { b, t } = useT();
  return (
    <div className="lp-toast-wrap" aria-live="polite">
      {s.toast && (
        <div key={s.toast.id} className="lp-toast" role="alert">
          <span>{b(s.toast.text)}</span>
          <button type="button" className="lp-toast-x" onClick={dismissToast} aria-label={t("Закрыть", "Close")}>
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

/** Верх каждой страницы PATH: вход, статус, тост */
export function LpChrome({ s, children }: { s: LpState; children: ReactNode }) {
  return (
    <div className="lp">
      <AuthCard s={s} />
      <StatusBanner s={s} />
      {children}
      <ToastView s={s} />
    </div>
  );
}

// `code` в тексте шагов → <code>; нечётные куски после split по ` — это код
export function Inline({ text }: { text: string }) {
  return <>{text.split("`").map((part, i) => (i % 2 === 1 ? <code key={i}>{part}</code> : part))}</>;
}
