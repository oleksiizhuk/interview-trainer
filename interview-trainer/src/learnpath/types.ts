// Learn Path — общий контракт между данными (data.ts), UI и бэкендом (NEST /learn-path).
// Любой id ниже — ключ прогресса на сервере: НЕ переименовывать после релиза,
// иначе отметки пропадут.

export type Bi = { ru: string; en: string };

export type StepKind = "learn" | "vibe" | "life";
// learn — учим руками (RN), vibe — вайбкодим с AI (web, backend), life — жизнь/здоровье/карьера

export interface PathLink {
  label: string;
  url: string; // только официальные доки / первоисточники
}

// «Вопрос, который закрываем» по ходу фичи: сначала отвечаешь сам, потом
// раскрываешь ответ. Отметка «разобрался» — ключ `${step.id}#q${index}`,
// считается в прогресс шага наравне с задачами.
export interface PathQuestion {
  q: Bi; // вопрос как на собесе: «Почему токены нельзя хранить в MMKV?»
  a: Bi; // ответ 2–5 предложений, суть + trade-off; `код` в обратных кавычках
}

export interface PathStep {
  id: string; // глобально уникальный, kebab-case, с префиксом трека: "rn-monorepo-init"
  title: Bi;
  kind: StepKind;
  why: Bi; // 1–2 предложения: зачем этот шаг
  tasks: Bi[]; // чеклист «что сделать», 2–6 пунктов (отмечаются по отдельности: ключ `${step.id}#${index}`)
  done: Bi; // критерий готовности (Definition of Done)
  estimate?: Bi; // «2–3 вечера»
  tools?: string[]; // ["React Native CLI", "pnpm", "Turborepo"]
  code?: string; // короткий пример команды/конфига, показывается в pre.code
  links?: PathLink[];
  questions?: PathQuestion[]; // 0–5 вопросов, которые фича поднимает
}

export interface PathStage {
  id: string;
  title: Bi;
  emoji: string;
  goal: Bi; // результат этапа одной фразой
  steps: PathStep[];
}

// Привычка — повторяющееся действие, отмечается по дням (ключ `habit:${id}:${YYYY-MM-DD}`)
export interface PathHabit {
  id: string;
  title: Bi;
  emoji: string;
  perWeek: number; // цель в неделю
  hint: Bi;
}

export interface PathTrack {
  id: string; // "rn" | "health" | "career"
  title: Bi;
  subtitle: Bi;
  emoji: string;
  accent: string; // css-цвет акцента трека, напр. "#61dafb"
  stages: PathStage[];
  habits?: PathHabit[];
}

/* ---------- API (NEST, префикс /learn-path) ----------
POST /learn-path/auth/register  { name, password, invite? } -> AuthResponse
POST /learn-path/auth/login     { name, password }          -> AuthResponse
GET  /learn-path/board          Bearer                       -> Board
PUT  /learn-path/progress       Bearer { key, done }         -> { ok: true }
name: 2–32 символа, уникален без учёта регистра; password: 6–64.
Ошибки: { statusCode, message } (Nest по умолчанию).
*/
export interface LpUser {
  id: string;
  name: string;
}
export interface AuthResponse {
  token: string;
  user: LpUser;
}
export interface ProgressEntry {
  key: string; // `${stepId}#${taskIndex}` | `${stepId}#q${index}` | stepId | `habit:${habitId}:${YYYY-MM-DD}`
  userId: string;
  at: string; // ISO
}
export interface Board {
  users: LpUser[];
  progress: ProgressEntry[]; // только отмеченные (done = true)
}
