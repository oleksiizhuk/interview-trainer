import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, CodeBlock, L } from "../InterviewBlocks";

// Senior RN · mobile system design: фреймворк ответа на «спроектируй приложение X»,
// офлайн и синхронизация, real-time, push, медиа + разбор чата.
export default function MobileSystemDesign() {
  return (
    <>
      <InterviewQuestion en="Design a mobile chat app (like WhatsApp or Slack) in React Native. Walk me through the architecture, data layer, offline support and real-time.">
        Спроектируй мобильное чат-приложение (как WhatsApp или Slack) на React Native. Расскажи архитектуру, слой данных, офлайн и real-time.
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "I'll start by <b>clarifying requirements</b> rather than drawing boxes: 1:1 or
            group chats, media, how many users, is offline mandatory, what about read
            receipts and push. Then I fix the <b>non-functional</b> ones — offline-first,
            message latency under a second, battery and data usage, behavior on bad networks.
            The high level: an RN client with a <b>local DB as the source of truth for the
            UI</b> (SQLite/WatermelonDB), a sync layer, REST or GraphQL for history with
            <b> cursor pagination</b>, a <b>WebSocket</b> for real-time, <b>APNs/FCM</b> for
            when the app is in the background, and a CDN for media. Sending goes through an
            <b> outbox</b>: the message is written locally with a client-side
            <b> idempotency key</b>, rendered optimistically and retried with exponential
            backoff, so the server dedups repeats. On reconnect the client asks for a
            <b> delta since the last cursor</b> instead of reloading everything, and conflicts
            are resolved by the server order of messages. I always name the trade-offs —
            WebSocket vs push in the background, normalized cache vs a simple one — and
            leave time for observability, security and how this scales across teams.
            The main thing in this round is to drive the conversation and justify the
            decisions, not to know the 'right' diagram."
          </>
        }
      >
        «Я начну не с квадратиков, а с <b>уточнения требований</b>: 1:1 или группы,
        медиа, сколько пользователей, обязателен ли офлайн, нужны ли read receipts и пуши.
        Потом фиксирую <b>нефункциональные</b>: offline-first, задержка доставки меньше
        секунды, батарея и трафик, поведение на плохой сети. Верхний уровень: RN-клиент с
        <b> локальной БД как источником правды для UI</b> (SQLite/WatermelonDB), слой
        синхронизации, REST или GraphQL для истории с <b>cursor-пагинацией</b>,
        <b> WebSocket</b> для real-time, <b>APNs/FCM</b> для фона и CDN для медиа. Отправка
        идёт через <b>outbox</b>: сообщение пишется локально с клиентским
        <b> idempotency key</b>, рисуется оптимистично и ретраится с экспоненциальным
        backoff, а сервер дедуплицирует повторы. При reconnect клиент просит <b>дельту с
        последнего курсора</b>, а не перезагружает всё, а конфликты решает серверный
        порядок сообщений. Я всегда проговариваю trade-off-ы — WebSocket vs push в фоне,
        нормализованный кэш vs простой — и оставляю время на observability, безопасность и
        масштабирование команды. Главное в этом раунде — вести разговор и обосновывать
        решения, а не знать «правильную» схему.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3><L ru="0. Фреймворк ответа и тайминг на 45 минут" en="0. The answer framework and a 45-minute time plan" /></h3>
        <p>
          <L
            ru={<>Интервьюер оценивает не схему, а <b>процесс</b>: умеешь ли ты уточнять, приоритизировать, видеть мобильную специфику (сеть, фон, батарея, ревью сторов) и называть trade-off-ы. Держи структуру вслух — «сейчас требования, потом high-level, потом углубимся в X» — и спрашивай, куда интервьюеру интереснее нырнуть.</>}
            en={<>The interviewer evaluates the <b>process</b>, not the diagram: can you clarify, prioritize, see mobile specifics (network, background, battery, store review) and name trade-offs. Keep the structure out loud — "first requirements, then high level, then we'll go deep on X" — and ask where the interviewer wants to dive.</>}
          />
        </p>
        <CodeBlock
          ru={`Время   Шаг                                   Что сказать / нарисовать
──────  ────────────────────────────────────  ─────────────────────────────────────────
0–5     Требования                             функциональные (3–5 ключевых сценариев)
                                               нефункциональные: офлайн, latency, масштаб,
                                               батарея, трафик, платформы, a11y, i18n
5–12    High-level диаграмма                   модули клиента, API, real-time, push, CDN
12–20   API + модель данных                    эндпоинты, пагинация, delta sync, сущности
20–32   Глубина (выбирает интервьюер / ты)    клиентский data layer, офлайн+sync, real-time
32–40   Edge cases и надёжность               плохая сеть, фон/kill, ретраи, конфликты
40–45   Observability, безопасность, команда  метрики, флаги, релизы, что улучшить дальше

Что оценивают: структуру · вопросы до решений · мобильную специфику ·
trade-off-ы («выбираю X, потому что…, цена — …») · глубину в 1–2 местах · коммуникацию`}
          en={`Time    Step                                  What to say / draw
──────  ────────────────────────────────────  ─────────────────────────────────────────
0–5     Requirements                           functional (3–5 key scenarios)
                                               non-functional: offline, latency, scale,
                                               battery, data usage, platforms, a11y, i18n
5–12    High-level diagram                     client modules, API, real-time, push, CDN
12–20   API + data model                       endpoints, pagination, delta sync, entities
20–32   Depth (interviewer's choice / yours)   client data layer, offline+sync, real-time
32–40   Edge cases and reliability             bad network, background/kill, retries, conflicts
40–45   Observability, security, team          metrics, flags, releases, what to improve next

What's evaluated: structure · questions before solutions · mobile specifics ·
trade-offs ("I pick X because…, the cost is…") · depth in 1–2 places · communication`}
        />
      </div>

      <div className="card">
        <h3><L ru="1. Требования и high-level архитектура" en="1. Requirements and high-level architecture" /></h3>
        <p>
          <L
            ru={<>Для чата фиксируем: 1:1 и группы до N участников, текст + фото/видео, статусы sent/delivered/read, typing, пуши, офлайн-чтение истории и отправка без сети. Нефункциональные: доставка &lt; 1 с онлайн, история открывается мгновенно из кэша, экономим батарею (никакого постоянного polling), трафик (превью вместо оригиналов). На клиенте делим на слои: <b>UI</b> (экраны, списки) → <b>state/data layer</b> (локальная БД + реактивные запросы) → <b>sync engine</b> (outbox, delta, сокет) → <b>платформенные сервисы</b> (push, фоновые задачи, файловая система).</>}
            en={<>For a chat we fix: 1:1 and groups up to N members, text + photo/video, sent/delivered/read statuses, typing, push, offline history reading and sending without network. Non-functional: delivery &lt; 1 s online, history opens instantly from cache, save battery (no constant polling) and data (previews instead of originals). On the client we split into layers: <b>UI</b> (screens, lists) → <b>state/data layer</b> (local DB + reactive queries) → <b>sync engine</b> (outbox, delta, socket) → <b>platform services</b> (push, background tasks, file system).</>}
          />
        </p>
        <CodeBlock
          ru={`┌──────────────────────── RN-клиент ────────────────────────┐
│  UI: ChatList · ChatScreen (FlashList, inverted) · Media   │
│        ▲ реактивные запросы (observe)                      │
│  Data layer: SQLite / WatermelonDB  ← источник правды UI   │
│        ▲                     │                             │
│  Sync engine: outbox ─── delta pull ─── WS client          │
│        │  (retry+backoff,     (cursor)    (reconnect,      │
│        │   idempotency key)               heartbeat)       │
│  Platform: push handler · background fetch · file cache    │
└────────┼─────────────────────┼──────────────┼──────────────┘
         │ HTTPS (REST/GraphQL)│              │ WSS
         ▼                     ▼              ▼
   ┌───────────┐       ┌──────────────┐  ┌──────────────┐
   │ API GW    │──────▶│ Message svc  │◀▶│ Realtime GW  │
   │ (auth)    │       │ (order, dedup)│  │ (fan-out)    │
   └───────────┘       └──────┬───────┘  └──────────────┘
         │                    │ офлайн-получатель
   ┌─────▼──────┐      ┌──────▼───────┐
   │ Media svc  │      │ Push svc     │──▶ APNs / FCM ──▶ устройство
   │ presigned  │      └──────────────┘
   │ URL → S3   │──▶ CDN (ресайз: thumb / medium / full)
   └────────────┘`}
          en={`┌──────────────────────── RN client ────────────────────────┐
│  UI: ChatList · ChatScreen (FlashList, inverted) · Media   │
│        ▲ reactive queries (observe)                        │
│  Data layer: SQLite / WatermelonDB  ← UI source of truth   │
│        ▲                     │                             │
│  Sync engine: outbox ─── delta pull ─── WS client          │
│        │  (retry+backoff,     (cursor)    (reconnect,      │
│        │   idempotency key)               heartbeat)       │
│  Platform: push handler · background fetch · file cache    │
└────────┼─────────────────────┼──────────────┼──────────────┘
         │ HTTPS (REST/GraphQL)│              │ WSS
         ▼                     ▼              ▼
   ┌───────────┐       ┌──────────────┐  ┌──────────────┐
   │ API GW    │──────▶│ Message svc  │◀▶│ Realtime GW  │
   │ (auth)    │       │ (order, dedup)│  │ (fan-out)    │
   └───────────┘       └──────┬───────┘  └──────────────┘
         │                    │ offline recipient
   ┌─────▼──────┐      ┌──────▼───────┐
   │ Media svc  │      │ Push svc     │──▶ APNs / FCM ──▶ device
   │ presigned  │      └──────────────┘
   │ URL → S3   │──▶ CDN (resize: thumb / medium / full)
   └────────────┘`}
        />
      </div>

      <div className="card">
        <h3><L ru="2. API: REST vs GraphQL, пагинация, delta sync" en="2. API: REST vs GraphQL, pagination, delta sync" /></h3>
        <p>
          <L
            ru={<><b>REST</b> проще кэшировать на CDN и отлаживать; <b>GraphQL</b> выигрывает, когда экраны собирают разные срезы данных (меньше over-fetching на мобильной сети) и есть нормализованный клиентский кэш (Apollo/urql) — цена: сложнее кэширование на HTTP-уровне и контроль сложности запросов. <b>Offset-пагинация</b> ломается на живых данных: пришло новое сообщение — страница съехала, дубли и пропуски. <b>Cursor-пагинация</b> (по стабильному ключу: id/timestamp сообщения) устойчива к вставкам. Для синхронизации — <b>delta sync</b>: <code>GET /sync?since=cursor</code> возвращает изменения (создано/изменено/удалено — tombstones) и новый курсор; клиент применяет их транзакцией в локальную БД.</>}
            en={<><b>REST</b> is easier to cache on a CDN and to debug; <b>GraphQL</b> wins when screens assemble different slices of data (less over-fetching on mobile networks) and there's a normalized client cache (Apollo/urql) — the cost: harder HTTP-level caching and query complexity control. <b>Offset pagination</b> breaks on live data: a new message arrives — the page shifts, duplicates and gaps. <b>Cursor pagination</b> (by a stable key: message id/timestamp) is robust to inserts. For syncing — <b>delta sync</b>: <code>GET /sync?since=cursor</code> returns changes (created/updated/deleted — tombstones) and a new cursor; the client applies them to the local DB in a transaction.</>}
          />
        </p>
        <CodeBlock
          ru={`// История чата: cursor-пагинация через TanStack Query v5
import { useInfiniteQuery } from "@tanstack/react-query";

type Message = { id: string; chatId: string; text: string; createdAt: string; status: "pending" | "sent" | "read" };
type Page = { items: Message[]; nextCursor: string | null };   // сервер отдаёт курсор, не номер страницы

async function fetchMessages(chatId: string, cursor: string | null): Promise<Page> {
  const qs = cursor ? "?before=" + encodeURIComponent(cursor) + "&limit=30" : "?limit=30";
  const res = await apiFetch("/chats/" + chatId + "/messages" + qs);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json() as Promise<Page>;
}

export function useChatHistory(chatId: string) {
  return useInfiniteQuery({
    queryKey: ["messages", chatId],
    queryFn: ({ pageParam }) => fetchMessages(chatId, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (last) => last.nextCursor,     // null → больше страниц нет
    staleTime: 30_000,
  });
}

// В экране: inverted FlashList, подгрузка старых при скролле вверх
const q = useChatHistory(chatId);
const data = q.data?.pages.flatMap((p) => p.items) ?? [];
<FlashList
  inverted
  data={data}
  onEndReached={() => q.hasNextPage && !q.isFetchingNextPage && q.fetchNextPage()}
  onEndReachedThreshold={0.3}
  renderItem={({ item }) => <Bubble message={item} />}
/>`}
          en={`// Chat history: cursor pagination with TanStack Query v5
import { useInfiniteQuery } from "@tanstack/react-query";

type Message = { id: string; chatId: string; text: string; createdAt: string; status: "pending" | "sent" | "read" };
type Page = { items: Message[]; nextCursor: string | null };   // the server returns a cursor, not a page number

async function fetchMessages(chatId: string, cursor: string | null): Promise<Page> {
  const qs = cursor ? "?before=" + encodeURIComponent(cursor) + "&limit=30" : "?limit=30";
  const res = await apiFetch("/chats/" + chatId + "/messages" + qs);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json() as Promise<Page>;
}

export function useChatHistory(chatId: string) {
  return useInfiniteQuery({
    queryKey: ["messages", chatId],
    queryFn: ({ pageParam }) => fetchMessages(chatId, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (last) => last.nextCursor,     // null → no more pages
    staleTime: 30_000,
  });
}

// On the screen: inverted FlashList, loads older messages when scrolling up
const q = useChatHistory(chatId);
const data = q.data?.pages.flatMap((p) => p.items) ?? [];
<FlashList
  inverted
  data={data}
  onEndReached={() => q.hasNextPage && !q.isFetchingNextPage && q.fetchNextPage()}
  onEndReachedThreshold={0.3}
  renderItem={({ item }) => <Bubble message={item} />}
/>`}
        />
      </div>

      <div className="card">
        <h3><L ru="3. Клиентский слой данных: где хранить" en="3. Client data layer: where to store" /></h3>
        <p>
          <L
            ru={<>Выбор хранилища — по форме данных и запросам. Для чата с тысячами сообщений и поиском — реляционная БД; для настроек и маленького кэша — key-value; серверный кэш запросов — TanStack Query / Apollo (с persist-ом). Ключевой принцип offline-first: <b>UI читает из локальной БД</b>, сеть только наполняет её — тогда экран одинаково работает онлайн и офлайн. Данные <b>нормализуем</b> (сообщение хранится один раз, по id), иначе статус «прочитано» придётся обновлять в пяти местах.</>}
            en={<>Choose storage by data shape and queries. For a chat with thousands of messages and search — a relational DB; for settings and a small cache — key-value; the server query cache — TanStack Query / Apollo (with persistence). The key offline-first principle: <b>the UI reads from the local DB</b>, the network only fills it — then the screen works the same online and offline. Data is <b>normalized</b> (a message is stored once, by id), otherwise the "read" status has to be updated in five places.</>}
          />
        </p>
        <CodeBlock
          ru={`Хранилище          Сильные стороны                         Слабые стороны / когда не брать
─────────────────  ──────────────────────────────────────  ────────────────────────────────────
MMKV               JSI, синхронный, очень быстрый K/V       нет запросов/индексов; не для 10k записей
AsyncStorage       просто, везде есть                       медленный, async, без шифрования
SQLite (op-sqlite, SQL, индексы, транзакции, FTS-поиск       ручные миграции, свой слой реактивности
  expo-sqlite)
WatermelonDB       поверх SQLite, ленивые реактивные        своя модель sync-протокола, порог входа
                   запросы, рассчитан на sync
Realm              объектная БД, live-объекты               Atlas Device Sync объявлен deprecated —
                                                            проверь статус; вес нативной части
TanStack Query     кэш серверного состояния, ретраи,        не БД: для офлайн-записи нужен свой
  + persister      пагинация, инвалидация                   outbox; persist — снапшот, не запросы`}
          en={`Storage            Strengths                                Weaknesses / when not to use
─────────────────  ──────────────────────────────────────  ────────────────────────────────────
MMKV               JSI, synchronous, very fast K/V          no queries/indexes; not for 10k records
AsyncStorage       simple, available everywhere             slow, async, unencrypted
SQLite (op-sqlite, SQL, indexes, transactions, FTS search    manual migrations, your own reactivity layer
  expo-sqlite)
WatermelonDB       on top of SQLite, lazy reactive          its own sync protocol model, learning curve
                   queries, built for sync
Realm              object DB, live objects                  Atlas Device Sync announced deprecated —
                                                            check the status; heavy native part
TanStack Query     server-state cache, retries,             not a DB: offline writes need your own
  + persister      pagination, invalidation                 outbox; persist is a snapshot, not queries`}
        />
      </div>

      <div className="card">
        <h3><L ru="4. Offline-first: outbox, ретраи, идемпотентность, конфликты" en="4. Offline-first: outbox, retries, idempotency, conflicts" /></h3>
        <p>
          <L
            ru={<><b>Outbox</b> — локальная очередь исходящих мутаций в БД (а не в памяти — переживает kill приложения). Каждая мутация получает <b>idempotency key</b> (UUID на клиенте): ретрай после таймаута не создаст дубль, сервер вернёт результат первой попытки. UI обновляется <b>оптимистично</b> (статус pending), при окончательной ошибке — «не отправлено, повторить». Ретраи — <b>exponential backoff + jitter</b>, чтобы тысячи клиентов после восстановления сети не ударили сервер одновременно; 4xx (кроме 408/429) не ретраим. Конфликты: <b>LWW</b> (last write wins, по серверному времени) — просто, но теряет правки; <b>server-wins</b> — для критичных данных (баланс, права); <b>merge</b> — по полям или CRDT для совместного редактирования. Для чата конфликтов мало: сообщения append-only, порядок задаёт сервер (sequence number в чате), правки — LWW.</>}
            en={<>The <b>outbox</b> is a local queue of outgoing mutations in the DB (not in memory — it survives an app kill). Each mutation gets an <b>idempotency key</b> (a UUID on the client): a retry after a timeout won't create a duplicate, the server returns the first attempt's result. The UI updates <b>optimistically</b> (pending status), and on final failure shows "not sent, retry". Retries use <b>exponential backoff + jitter</b>, so thousands of clients don't hit the server simultaneously when the network returns; 4xx (except 408/429) aren't retried. Conflicts: <b>LWW</b> (last write wins, by server time) — simple but loses edits; <b>server-wins</b> — for critical data (balance, permissions); <b>merge</b> — per field or CRDT for collaborative editing. A chat has few conflicts: messages are append-only, the server sets the order (a per-chat sequence number), edits are LWW.</>}
          />
        </p>
        <CodeBlock
          ru={`// outbox.ts — эскиз очереди исходящих с idempotency key
type OutboxItem = {
  id: string;                 // = idempotency key, генерируется ОДИН раз при создании
  kind: "sendMessage";
  payload: { chatId: string; text: string };
  attempts: number;
  nextAttemptAt: number;      // ms epoch, для backoff
};

export async function sendMessage(chatId: string, text: string) {
  const id = uuidv4();
  await db.write(async () => {                    // одна транзакция: сообщение + задача
    await db.messages.insert({ id, chatId, text, status: "pending", createdAt: Date.now() });
    await db.outbox.insert({ id, kind: "sendMessage", payload: { chatId, text }, attempts: 0, nextAttemptAt: 0 });
  });
  void drainOutbox();                             // UI уже показал pending — оптимистично
}

let draining = false;
export async function drainOutbox() {
  if (draining || !(await isOnline())) return;    // один воркер за раз
  draining = true;
  try {
    for (const item of await db.outbox.due(Date.now())) {   // по порядку создания
      const res = await fetch(API + "/messages", {
        method: "POST",
        headers: { "Idempotency-Key": item.id, "Content-Type": "application/json" },
        body: JSON.stringify(item.payload),
      }).catch(() => null);                       // сеть упала → ретрай

      if (res?.ok) {
        const saved = (await res.json()) as { seq: number };  // серверный порядок
        await db.write(async () => {
          await db.messages.update(item.id, { status: "sent", seq: saved.seq });
          await db.outbox.remove(item.id);
        });
      } else if (res && res.status >= 400 && res.status < 500 && res.status !== 408 && res.status !== 429) {
        await db.messages.update(item.id, { status: "failed" });   // не ретраим — покажем «повторить»
        await db.outbox.remove(item.id);
      } else {
        const delay = Math.min(60_000, 1000 * 2 ** item.attempts) * (0.5 + Math.random()); // backoff + jitter
        await db.outbox.update(item.id, { attempts: item.attempts + 1, nextAttemptAt: Date.now() + delay });
      }
    }
  } finally {
    draining = false;
  }
}
// триггеры: старт приложения, NetInfo online, AppState → active, сокет переподключился`}
          en={`// outbox.ts — a sketch of the outgoing queue with an idempotency key
type OutboxItem = {
  id: string;                 // = idempotency key, generated ONCE at creation
  kind: "sendMessage";
  payload: { chatId: string; text: string };
  attempts: number;
  nextAttemptAt: number;      // ms epoch, for backoff
};

export async function sendMessage(chatId: string, text: string) {
  const id = uuidv4();
  await db.write(async () => {                    // one transaction: message + task
    await db.messages.insert({ id, chatId, text, status: "pending", createdAt: Date.now() });
    await db.outbox.insert({ id, kind: "sendMessage", payload: { chatId, text }, attempts: 0, nextAttemptAt: 0 });
  });
  void drainOutbox();                             // the UI already shows pending — optimistic
}

let draining = false;
export async function drainOutbox() {
  if (draining || !(await isOnline())) return;    // one worker at a time
  draining = true;
  try {
    for (const item of await db.outbox.due(Date.now())) {   // in creation order
      const res = await fetch(API + "/messages", {
        method: "POST",
        headers: { "Idempotency-Key": item.id, "Content-Type": "application/json" },
        body: JSON.stringify(item.payload),
      }).catch(() => null);                       // network failed → retry

      if (res?.ok) {
        const saved = (await res.json()) as { seq: number };  // server order
        await db.write(async () => {
          await db.messages.update(item.id, { status: "sent", seq: saved.seq });
          await db.outbox.remove(item.id);
        });
      } else if (res && res.status >= 400 && res.status < 500 && res.status !== 408 && res.status !== 429) {
        await db.messages.update(item.id, { status: "failed" });   // don't retry — show "retry"
        await db.outbox.remove(item.id);
      } else {
        const delay = Math.min(60_000, 1000 * 2 ** item.attempts) * (0.5 + Math.random()); // backoff + jitter
        await db.outbox.update(item.id, { attempts: item.attempts + 1, nextAttemptAt: Date.now() + delay });
      }
    }
  } finally {
    draining = false;
  }
}
// triggers: app start, NetInfo online, AppState → active, socket reconnected`}
        />
      </div>

      <div className="card">
        <h3><L ru="5. Real-time и жизненный цикл приложения" en="5. Real-time and the app lifecycle" /></h3>
        <p>
          <L
            ru={<><b>WebSocket</b> — двунаправленный, низкая задержка: чат, typing, presence. <b>SSE</b> — сервер → клиент поверх HTTP, проще инфраструктурно (ленты, статусы заказа), но в RN нужен полифил/библиотека. <b>Polling / long polling</b> — простой фолбэк, дорог по батарее. <b>Push</b> — единственный канал, когда приложение в фоне или убито. Мобильная специфика: ОС <b>закрывает сокеты в фоне</b> (iOS — почти сразу), поэтому сокет живёт, пока приложение active; уходим в background — закрываем, в фоне доставляем через push, возвращаемся в foreground — переподключаемся и делаем <b>delta pull с последнего курсора</b> (то, что пришло, пока сокета не было). Reconnect — с backoff + jitter, heartbeat (ping/pong) для обнаружения «мёртвого» соединения, смена Wi-Fi → LTE = новое соединение.</>}
            en={<><b>WebSocket</b> — bidirectional, low latency: chat, typing, presence. <b>SSE</b> — server → client over HTTP, simpler infrastructure-wise (feeds, order status), but RN needs a polyfill/library. <b>Polling / long polling</b> — a simple fallback, expensive on battery. <b>Push</b> — the only channel when the app is backgrounded or killed. Mobile specifics: the OS <b>closes sockets in the background</b> (iOS almost immediately), so the socket lives while the app is active; going to background — close it, deliver via push in the background, back to foreground — reconnect and do a <b>delta pull from the last cursor</b> (whatever arrived while the socket was down). Reconnect with backoff + jitter, heartbeat (ping/pong) to detect a "dead" connection, Wi-Fi → LTE switch = new connection.</>}
          />
        </p>
        <CodeBlock
          ru={`AppState      Сокет            Доставка новых сообщений         Действие при входе в состояние
───────────   ───────────────  ───────────────────────────────  ─────────────────────────────────
active        открыт           WS-события → запись в БД → UI    connect + delta pull(since=cursor)
background    закрываем        push (APNs/FCM), бейдж          disconnect, сохранить cursor
killed        нет              push; tap → cold start + deep    на старте: delta pull, drain outbox
                               link в нужный чат`}
          en={`AppState      Socket           Delivery of new messages          Action on entering the state
───────────   ───────────────  ───────────────────────────────  ─────────────────────────────────
active        open             WS events → write to DB → UI     connect + delta pull(since=cursor)
background    closed by us     push (APNs/FCM), badge           disconnect, persist the cursor
killed        none             push; tap → cold start + deep    on start: delta pull, drain outbox
                               link to the right chat`}
        />
      </div>

      <div className="card">
        <h3><L ru="6. Push-уведомления и медиа" en="6. Push notifications and media" /></h3>
        <p>
          <L
            ru={<><b>Push</b>: устройство регистрируется в APNs/FCM, токен отправляем на бэкенд (и обновляем при смене — токены ротируются). Типы: <b>видимые</b> (alert) и <b>silent / data-only</b> (content-available) — разбудить приложение для синхронизации, но ОС их <b>троттлит</b> и не гарантирует доставку, так что это оптимизация, а не транспорт. В payload — минимум (id чата/сообщения), не тело переписки (privacy, лимит размера ~4 КБ); для E2E-чатов текст расшифровывает Notification Service Extension. Тап по пушу → <b>deep link routing</b> с той же валидацией, что и у ссылок, и с учётом cold start (навигация ещё не смонтирована — откладываем переход). <b>Медиа</b>: загрузка напрямую в хранилище по <b>presigned URL</b>, большие файлы — <b>чанками с возобновлением</b> (multipart/tus), фоновая загрузка (нативный background upload), сжатие на клиенте перед отправкой; отображение — CDN с готовыми размерами (thumb / medium / full) под плотность экрана, blurhash-плейсхолдер, кэш через expo-image / FastImage.</>}
            en={<><b>Push</b>: the device registers with APNs/FCM, we send the token to the backend (and update it on change — tokens rotate). Types: <b>visible</b> (alert) and <b>silent / data-only</b> (content-available) — wake the app to sync, but the OS <b>throttles</b> them and doesn't guarantee delivery, so it's an optimization, not a transport. The payload carries the minimum (chat/message id), not the message body (privacy, ~4 KB size limit); for E2E chats a Notification Service Extension decrypts the text. Tapping a push → <b>deep link routing</b> with the same validation as links, accounting for cold start (navigation isn't mounted yet — defer the navigation). <b>Media</b>: upload directly to storage via a <b>presigned URL</b>, large files <b>in resumable chunks</b> (multipart/tus), background upload (native background upload), client-side compression before sending; display — a CDN with prepared sizes (thumb / medium / full) for screen density, a blurhash placeholder, caching via expo-image / FastImage.</>}
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="7. Observability, флаги, безопасность и масштаб команды" en="7. Observability, flags, security and team scale" /></h3>
        <p>
          <L
            ru={<><b>Observability</b>: Sentry/Crashlytics с source maps, кастомные метрики (время доставки сообщения, размер outbox, частота reconnect, cold start), трассировка запроса от клиента (request id в заголовке). <b>Аналитика</b> — события воронки с батчингом и офлайн-буфером. <b>Feature flags</b> — для выкатки нового транспорта или формата синка по процентам, с kill switch. <b>Безопасность</b>: токены в Keychain, WSS, авторизация на каждое событие сокета (подписка только на свои чаты), E2E — если требование. <b>Масштаб кодовой базы</b>: модули по фичам (feature folders / monorepo-пакеты), публичные API модулей, общий дизайн-система-пакет, владельцы (CODEOWNERS), контракт API через схему (OpenAPI / GraphQL codegen) — чтобы 5 команд не ломали друг друга.</>}
            en={<><b>Observability</b>: Sentry/Crashlytics with source maps, custom metrics (message delivery time, outbox size, reconnect rate, cold start), request tracing from the client (a request id in a header). <b>Analytics</b> — funnel events with batching and an offline buffer. <b>Feature flags</b> — to roll out a new transport or sync format by percentage, with a kill switch. <b>Security</b>: tokens in the Keychain, WSS, authorization on every socket event (subscribe only to your own chats), E2E if it's a requirement. <b>Codebase scale</b>: feature modules (feature folders / monorepo packages), public module APIs, a shared design-system package, ownership (CODEOWNERS), an API contract via a schema (OpenAPI / GraphQL codegen) — so 5 teams don't break each other.</>}
          />
        </p>
      </div>

      <Gotchas
        items={[
          {
            title: "Начать рисовать сразу, без требований",
            code: `// «Ок, у нас будет Redux, WebSocket и Firebase…» — на 1-й минуте
// интервьюер хотел: офлайн? группы? медиа? масштаб?
// фикс: 3–5 минут вопросов, зафиксировать допущения вслух`,
            text: "Самая частая причина провала раунда. Уточнение требований — это часть оценки, а не формальность.",
            en: {
              title: "Starting to draw right away, without requirements",
              code: `// "Ok, we'll have Redux, WebSocket and Firebase…" — at minute 1
// the interviewer wanted: offline? groups? media? scale?
// fix: 3–5 minutes of questions, state the assumptions out loud`,
              text: "The most common reason to fail the round. Clarifying requirements is part of the evaluation, not a formality.",
            },
          },
          {
            title: "Ретрай POST без idempotency key",
            code: `// запрос дошёл, ответ потерялся (таймаут в метро)
// клиент ретраит → сообщение отправлено дважды
// фикс: Idempotency-Key = клиентский UUID, сервер дедуплицирует`,
            text: "Ключевой маркер сеньорности в offline-first. «At-least-once доставка + идемпотентность = effectively once».",
            en: {
              title: "Retrying a POST without an idempotency key",
              code: `// the request arrived, the response got lost (timeout in the subway)
// the client retries → the message is sent twice
// fix: Idempotency-Key = a client UUID, the server dedups`,
              text: "A key seniority marker in offline-first. \"At-least-once delivery + idempotency = effectively once\".",
            },
          },
          {
            title: "«Держим WebSocket открытым в фоне»",
            code: `// iOS приостанавливает приложение → сокет умирает
// Android Doze / ограничения фоновой работы — то же
// фикс: фон = push; foreground = reconnect + delta pull`,
            text: "Проверяют знание мобильного lifecycle. Веб-мышление «соединение живёт всегда» здесь не работает.",
            en: {
              title: "\"We keep the WebSocket open in the background\"",
              code: `// iOS suspends the app → the socket dies
// Android Doze / background execution limits — same thing
// fix: background = push; foreground = reconnect + delta pull`,
              text: "Tests knowledge of the mobile lifecycle. The web mindset \"the connection always lives\" doesn't work here.",
            },
          },
          {
            title: "Offset-пагинация в живой ленте",
            code: `// page=2&limit=20, а сверху пришли 3 новых сообщения
// → 3 элемента повторяются на стыке страниц (или пропадают)
// фикс: cursor (before=<id/seq>), стабильный порядок`,
            text: "Ожидают, что ты сам назовёшь проблему сдвига и выберешь курсор, а для синка — delta по курсору с tombstones.",
            en: {
              title: "Offset pagination in a live feed",
              code: `// page=2&limit=20, and 3 new messages arrived on top
// → 3 items repeat at the page boundary (or go missing)
// fix: cursor (before=<id/seq>), stable ordering`,
              text: "They expect you to name the shifting problem yourself and pick a cursor, and for sync — a cursor-based delta with tombstones.",
            },
          },
          {
            title: "Порядок сообщений по времени устройства",
            code: `// у отправителя часы спешат на 5 минут
// → его сообщение «уезжает» в будущее в ленте у всех
// фикс: порядок = серверный seq; локальное время — только для pending`,
            text: "Часы клиента ненадёжны. Источник порядка и времени — сервер; LWW по клиентскому времени — тоже ловушка.",
            en: {
              title: "Ordering messages by device time",
              code: `// the sender's clock runs 5 minutes fast
// → their message "jumps" into the future in everyone's feed
// fix: order = server seq; local time only for pending`,
              text: "Client clocks are unreliable. The source of order and time is the server; LWW by client time is also a trap.",
            },
          },
        ]}
      />

      <div className="redflag">
        <L
          ru={<>
            <b>⚠️ Red flag: «Возьмём Firebase/готовый SDK — и офлайн с real-time будут из коробки».</b>
            <br />Почему: интервьюер проверяет, понимаешь ли ты механику, а не знаешь ли
            продукт. Ответ «из коробки» снимает с обсуждения все интересные вопросы —
            идемпотентность, порядок, конфликты, поведение в фоне, стоимость и vendor lock-in —
            и звучит как отсутствие опыта проектирования.
            <br />Правильно: «Можно взять managed-решение, если сроки важнее контроля, но
            тогда я понимаю, что оно делает под капотом: локальный кэш, очередь записей,
            разрешение конфликтов — и где его ограничения. Для нашего масштаба я бы выбрал…
            потому что…».
          </>}
          en={<>
            <b>⚠️ Red flag: "Let's use Firebase/an off-the-shelf SDK — offline and real-time come out of the box".</b>
            <br />Why: the interviewer is testing whether you understand the mechanics, not
            whether you know a product. "Out of the box" removes every interesting question from
            the discussion — idempotency, ordering, conflicts, background behavior, cost and
            vendor lock-in — and sounds like a lack of design experience.
            <br />Correct: "We can take a managed solution if time matters more than control,
            but then I know what it does under the hood: a local cache, a write queue, conflict
            resolution — and where its limits are. At our scale I'd pick… because…".
          </>}
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="требования → high-level → API (cursor, delta) → локальная БД как источник правды → outbox с idempotency key и backoff → WS в foreground, push в фоне, delta pull при возврате → медиа через presigned URL и CDN → observability, флаги, безопасность; на каждом шаге — trade-off вслух."
          en="requirements → high level → API (cursor, delta) → local DB as the source of truth → outbox with idempotency key and backoff → WS in foreground, push in background, delta pull on return → media via presigned URLs and CDN → observability, flags, security; a trade-off out loud at every step."
        />
      </div>
    </>
  );
}
