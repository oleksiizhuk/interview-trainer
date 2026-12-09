import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, CodeBlock, L } from "../InterviewBlocks";

// Assessment · AI: «Как бы ты построил AI-фичу в React Native приложении?»
// Базовые вещи про LLM API (Messages API, tool use, structured outputs) —
// на странице ClaudeAi.tsx; здесь — мобильная специфика и продакшн.

export default function AiFeatures() {
  return (
    <>
      <InterviewQuestion en="How would you build an AI feature in a React Native app?">
        Как бы ты построил AI-фичу в React Native приложении?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "First I'd decide <b>where the model runs</b>: cloud for heavy
            generative tasks, <b>on-device</b> when latency, privacy or offline
            matter and the task fits a small model. For the cloud the
            architecture is always <b>app → my backend → LLM provider</b>: the
            API key never goes into the bundle, because anything in the app
            can be extracted; the backend does auth, rate limiting, prompt
            assembly, moderation and logging. For chat-like UX I
            <b> stream</b> the response — in RN that takes care, since the
            standard fetch historically doesn't expose a streamed body, so I
            use SSE/WebSocket or a streaming-capable fetch, and I batch tokens
            so I'm not re-rendering on every one. The UX needs explicit states:
            streaming, <b>cancel</b> via AbortController, retry, a fallback
            when the AI is down, and feedback buttons. Then the production
            part: <b>guardrails</b> against prompt injection, validating the
            output against a schema, cost control with caching and smaller
            models, <b>evals</b> before every prompt change and monitoring
            with PII redaction. And finally privacy: user consent and an
            honest disclosure in the App Store / Google Play forms."
          </>
        }
      >
        «Сначала решаю, <b>где работает модель</b>: облако — для тяжёлых
        генеративных задач, <b>on-device</b> — когда важны задержка,
        приватность или offline и задача влезает в маленькую модель. Для облака
        архитектура всегда <b>app → мой бэкенд → LLM-провайдер</b>: API-ключ
        никогда не попадает в бандл, потому что всё в приложении извлекается;
        бэкенд делает auth, rate limiting, сборку промпта, модерацию и
        логирование. Для чат-подобного UX <b>стримлю</b> ответ — в RN это
        требует внимания, стандартный fetch исторически не отдаёт стрим тела,
        поэтому SSE/WebSocket или fetch с поддержкой стриминга, а токены
        батчу, чтобы не ре-рендерить на каждый. В UX — явные состояния:
        стриминг, <b>отмена</b> через AbortController, retry, fallback, когда
        AI недоступен, кнопки фидбэка. Дальше продакшн: <b>guardrails</b>{" "}
        против prompt injection, валидация ответа по схеме, контроль стоимости
        через кэш и модели поменьше, <b>evals</b> перед каждой сменой промпта и
        мониторинг с редактированием PII. И наконец приватность: согласие
        пользователя и честное раскрытие в формах App Store / Google Play.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3>
          <L ru="Архитектура: app → свой бэкенд → провайдер" en="Architecture: app → own backend → provider" />
        </h3>
        <CodeBlock
          ru={`[RN app] ──HTTPS + user token──▶ [Мой бэкенд / BFF] ──API key──▶ [LLM provider]
   │                                  │
   │ UI, стриминг, отмена,            ├─ auth: кто спрашивает
   │ локальный кэш                    ├─ rate limit / квоты на пользователя
   │                                  ├─ сборка промпта (system-промпт — НА СЕРВЕРЕ)
   │                                  ├─ модерация входа/выхода, валидация схемы
   │                                  ├─ выбор модели, кэш, таймауты, fallback
   │                                  └─ логи/метрики (с редактированием PII)

Почему не напрямую из приложения:
- ключ в бандле извлекается (распаковать IPA/APK, strings, перехват трафика) —
  обфускация и «зашифрованный конфиг» лишь замедляют, не защищают;
- украденный ключ = чужой счёт на тысячи долларов + доступ к твоим данным;
- system-промпт и бизнес-логику нельзя поменять без релиза в сторы;
- нет per-user лимитов и аудита.
Бонус: свой бэкенд = можно сменить провайдера/модель без обновления приложения.`}
          en={`[RN app] ──HTTPS + user token──▶ [My backend / BFF] ──API key──▶ [LLM provider]
   │                                  │
   │ UI, streaming, cancel,           ├─ auth: who is asking
   │ local cache                      ├─ rate limits / per-user quotas
   │                                  ├─ prompt assembly (system prompt lives ON THE SERVER)
   │                                  ├─ input/output moderation, schema validation
   │                                  ├─ model choice, cache, timeouts, fallback
   │                                  └─ logs/metrics (with PII redaction)

Why not call it straight from the app:
- a key in the bundle is extractable (unzip the IPA/APK, strings, traffic
  interception) — obfuscation and an "encrypted config" only slow it down;
- a stolen key = someone else's bill for thousands of dollars + access to your data;
- you can't change the system prompt or business logic without a store release;
- no per-user limits and no audit trail.
Bonus: your own backend = you can switch provider/model without an app update.`}
        />
      </div>

      <div className="card">
        <h3>
          <L ru="Вызов через прокси с AbortController" en="Calling the proxy with AbortController" />
        </h3>
        <CodeBlock
          ru={`type AiState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; answer: string }
  | { status: "error"; retryable: boolean };

async function askAssistant(question: string, token: string, signal: AbortSignal) {
  const res = await fetch(API_URL + "/ai/answer", {   // СВОЙ бэкенд, не провайдер
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({ question }),               // только данные, без system-промпта
    signal,
  });
  if (res.status === 429) throw new AiError("rate_limited", true);
  if (!res.ok) throw new AiError("http_" + res.status, res.status >= 500);
  const data: { answer: string } = await res.json();
  return data.answer;
}

function useAssistant(token: string) {
  const [state, setState] = useState<AiState>({ status: "idle" });
  const ctrlRef = useRef<AbortController | null>(null);

  const ask = useCallback(async (question: string) => {
    ctrlRef.current?.abort();                         // новый вопрос отменяет старый
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;
    const timer = setTimeout(() => ctrl.abort(), 30_000); // свой таймаут
    setState({ status: "loading" });
    try {
      const answer = await askAssistant(question, token, ctrl.signal);
      setState({ status: "done", answer });
    } catch (e) {
      if (ctrl.signal.aborted && ctrlRef.current !== ctrl) return; // заменён/отменён
      setState({ status: "error", retryable: !(e instanceof AiError) || e.retryable });
    } finally {
      clearTimeout(timer);
    }
  }, [token]);

  const cancel = useCallback(() => {
    ctrlRef.current?.abort();
    ctrlRef.current = null;                           // catch увидит «заменён» и выйдет
    setState({ status: "idle" });
  }, []);

  useEffect(() => () => ctrlRef.current?.abort(), []); // ушли с экрана — отменяем
  return { state, ask, cancel };
}`}
          en={`type AiState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; answer: string }
  | { status: "error"; retryable: boolean };

async function askAssistant(question: string, token: string, signal: AbortSignal) {
  const res = await fetch(API_URL + "/ai/answer", {   // MY backend, not the provider
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({ question }),               // data only, no system prompt
    signal,
  });
  if (res.status === 429) throw new AiError("rate_limited", true);
  if (!res.ok) throw new AiError("http_" + res.status, res.status >= 500);
  const data: { answer: string } = await res.json();
  return data.answer;
}

function useAssistant(token: string) {
  const [state, setState] = useState<AiState>({ status: "idle" });
  const ctrlRef = useRef<AbortController | null>(null);

  const ask = useCallback(async (question: string) => {
    ctrlRef.current?.abort();                         // a new question cancels the old one
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;
    const timer = setTimeout(() => ctrl.abort(), 30_000); // our own timeout
    setState({ status: "loading" });
    try {
      const answer = await askAssistant(question, token, ctrl.signal);
      setState({ status: "done", answer });
    } catch (e) {
      if (ctrl.signal.aborted && ctrlRef.current !== ctrl) return; // superseded/cancelled
      setState({ status: "error", retryable: !(e instanceof AiError) || e.retryable });
    } finally {
      clearTimeout(timer);
    }
  }, [token]);

  const cancel = useCallback(() => {
    ctrlRef.current?.abort();
    ctrlRef.current = null;                           // see the check in catch
    setState({ status: "idle" });
  }, []);

  useEffect(() => () => ctrlRef.current?.abort(), []); // left the screen — cancel
  return { state, ask, cancel };
}`}
        />
        <p className="hint">
          <L
            ru="Что смотрит интервьюер: отмена при уходе с экрана и при новом запросе (race condition «старый ответ перетёр новый»), свой таймаут, различение 429/5xx/4xx для retry, discriminated union для состояний вместо трёх boolean'ов."
            en="What the interviewer looks for: cancelling on unmount and on a new request (the 'stale answer overwrote the new one' race), your own timeout, telling 429/5xx/4xx apart for retry, and a discriminated union for state instead of three booleans."
          />
        </p>
      </div>

      <div className="card">
        <h3>
          <L ru="Стриминг в RN: подводные камни" en="Streaming in RN: the pitfalls" />
        </h3>
        <L
          ru={
            <ul>
              <li>
                <b>Стандартный fetch в RN</b> построен поверх XHR и исторически
                не отдаёт <code>response.body</code> как ReadableStream —
                <code> res.body.getReader()</code> из веб-примеров может просто
                не работать. Поддержка зависит от версии RN/Expo, поэтому
                проверяю на конкретной версии, а не верю туториалу.
              </li>
              <li>
                <b>Варианты:</b> SSE через библиотеку (например,
                react-native-sse — поверх XHR, умеет POST и заголовки);
                <code> expo/fetch</code> в свежих Expo SDK со стримингом тела;
                WebSocket (встроен в RN) — когда нужен двусторонний канал;
                polyfill-подходы для fetch. Самый надёжный и простой для
                ответа LLM — <b>SSE</b>.
              </li>
              <li>
                <b>Мобильная сеть</b>: обрывы, смена Wi-Fi/LTE, уход приложения
                в background — стрим рвётся. Нужно: id генерации, возможность
                дозапросить полный ответ, корректный «прерванный» стейт.
              </li>
              <li>
                <b>Re-render storm</b>: 30–100 токенов в секунду → setState на
                каждый токен перегружает JS-поток (лагает ввод и скролл).
                Решение — буфер + flush раз в 50–100 мс, мемоизированные
                сообщения в списке, markdown-парсинг троттлить или делать в
                конце.
              </li>
            </ul>
          }
          en={
            <ul>
              <li>
                <b>RN's standard fetch</b> is built on top of XHR and
                historically doesn't expose <code>response.body</code> as a
                ReadableStream — <code>res.body.getReader()</code> from web
                examples may simply not work. Support depends on the RN/Expo
                version, so I verify on the actual version instead of trusting
                a tutorial.
              </li>
              <li>
                <b>Options:</b> SSE via a library (e.g. react-native-sse —
                built on XHR, supports POST and headers); <code>expo/fetch</code>{" "}
                in recent Expo SDKs with a streamed body; WebSocket (built into
                RN) when you need a bidirectional channel; fetch polyfill
                approaches. The most reliable and simplest for an LLM response
                is <b>SSE</b>.
              </li>
              <li>
                <b>Mobile networks</b>: drops, Wi-Fi/LTE switches, the app going
                to the background — the stream breaks. You need a generation
                id, a way to re-fetch the full answer, and a proper
                "interrupted" state.
              </li>
              <li>
                <b>Re-render storm</b>: 30–100 tokens per second → a setState
                per token overloads the JS thread (typing and scrolling lag).
                The fix: a buffer + a flush every 50–100 ms, memoized messages
                in the list, and throttled (or end-only) markdown parsing.
              </li>
            </ul>
          }
        />
      </div>

      <div className="card">
        <h3>
          <L ru="Инкрементальный рендер токенов с батчингом" en="Incremental token rendering with batching" />
        </h3>
        <CodeBlock
          ru={`import EventSource from "react-native-sse";   // пример SSE-библиотеки

function useStreamedAnswer(token: string) {
  const [text, setText] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bufferRef = useRef("");                 // токены копятся здесь, НЕ в state
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const esRef = useRef<EventSource | null>(null);

  const flush = () => {
    timerRef.current = null;
    const chunk = bufferRef.current;
    bufferRef.current = "";
    if (chunk) setText((prev) => prev + chunk);  // ОДИН рендер на пачку токенов
  };

  const push = (t: string) => {
    bufferRef.current += t;
    if (timerRef.current === null) timerRef.current = setTimeout(flush, 60);
  };

  const stop = () => {
    esRef.current?.close();                     // отмена = закрыть соединение
    esRef.current = null;
    if (timerRef.current) clearTimeout(timerRef.current);
    flush();                                    // дописать хвост
    setStreaming(false);
  };

  const start = (question: string) => {
    stop();
    setText("");
    setStreaming(true);
    const es = new EventSource(API_URL + "/ai/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ question }),
    });
    esRef.current = es;
    es.addEventListener("message", (e) => {
      if (!e.data || e.data === "[DONE]") return stop();
      const msg: { delta: string } = JSON.parse(e.data);
      push(msg.delta);
    });
    es.addEventListener("error", () => stop());  // + показать «прервано, повторить?»
  };

  useEffect(() => stop, []);                    // unmount → закрыть стрим
  return { text, streaming, start, stop };
}

// В списке чата: каждое сообщение — memo-компонент, меняется только последнее;
// FlatList/FlashList inverted, без scrollToEnd на каждый flush.
const MessageRow = memo(function MessageRow({ text }: { text: string }) {
  return <Text selectable>{text}</Text>;
});`}
          en={`import EventSource from "react-native-sse";   // an example SSE library

function useStreamedAnswer(token: string) {
  const [text, setText] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bufferRef = useRef("");                 // tokens pile up here, NOT in state
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const esRef = useRef<EventSource | null>(null);

  const flush = () => {
    timerRef.current = null;
    const chunk = bufferRef.current;
    bufferRef.current = "";
    if (chunk) setText((prev) => prev + chunk);  // ONE render per batch of tokens
  };

  const push = (t: string) => {
    bufferRef.current += t;
    if (timerRef.current === null) timerRef.current = setTimeout(flush, 60);
  };

  const stop = () => {
    esRef.current?.close();                     // cancel = close the connection
    esRef.current = null;
    if (timerRef.current) clearTimeout(timerRef.current);
    flush();                                    // write out the tail
    setStreaming(false);
  };

  const start = (question: string) => {
    stop();
    setText("");
    setStreaming(true);
    const es = new EventSource(API_URL + "/ai/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ question }),
    });
    esRef.current = es;
    es.addEventListener("message", (e) => {
      if (!e.data || e.data === "[DONE]") return stop();
      const msg: { delta: string } = JSON.parse(e.data);
      push(msg.delta);
    });
    es.addEventListener("error", () => stop());  // + show "interrupted, retry?"
  };

  useEffect(() => stop, []);                    // unmount → close the stream
  return { text, streaming, start, stop };
}

// In the chat list: each message is a memo component, only the last one changes;
// FlatList/FlashList inverted, no scrollToEnd on every flush.
const MessageRow = memo(function MessageRow({ text }: { text: string }) {
  return <Text selectable>{text}</Text>;
});`}
        />
        <p className="hint">
          <L
            ru="Идея: источник токенов пишет в ref (мутабельно, без рендера), а UI синхронизируется с ним по таймеру. ~60 мс — глаз видит плавный «набор текста», а рендеров в 5–10 раз меньше. Тот же приём — для любых высокочастотных событий (сенсоры, WebSocket-котировки)."
            en="The idea: the token source writes into a ref (mutable, no render) and the UI syncs with it on a timer. At ~60 ms the eye still sees smooth 'typing', with 5–10× fewer renders. The same trick works for any high-frequency events (sensors, WebSocket price ticks)."
          />
        </p>
      </div>

      <div className="card">
        <h3>
          <L ru="On-device vs облако" en="On-device vs cloud" />
        </h3>
        <CodeBlock
          ru={`              On-device                         Облако (через бэкенд)
------------- --------------------------------- ---------------------------------
Задержка      нет сети, мгновенно (после        сеть + генерация; стриминг
              загрузки модели в память)          маскирует
Приватность   данные не покидают устройство     данные уходят провайдеру → DPA,
                                                 retention, согласие
Стоимость     бесплатно на запрос; платит        платишь за токены, растёт с
              батарея/нагрев                     аудиторией
Offline       работает                          нет
Качество      маленькие модели: классификация,  большие модели: генерация,
              OCR, распознавание, короткий       рассуждение, длинный контекст
              summary
Размер        модель = десятки МБ … ГБ: размер   приложение не растёт
              приложения, загрузка по запросу
Устройства    зависит от железа/ОС: старые       одинаково везде
              телефоны не потянут

Инструменты (наличие и API проверяй под свою версию — меняется быстро):
- Apple: Core ML, Vision/Natural Language; системные on-device модели
  Apple Intelligence (Foundation Models framework) — только на поддерживаемых устройствах
- Google: ML Kit (OCR, штрихкоды, лица, перевод), Gemini Nano через
  системные AI-сервисы на поддерживаемых Android-устройствах
- Кроссплатформенно: TensorFlow Lite (LiteRT), ONNX Runtime,
  ExecuTorch (PyTorch; для RN есть react-native-executorch)
В RN всё это — через нативные модули (TurboModules / Expo Modules).

Частый ответ сеньора: ГИБРИД — дешёвое и приватное на устройстве
(классификация, OCR, фильтр), сложное — в облако; fallback в облако,
если устройство не поддерживает on-device модель.`}
          en={`              On-device                         Cloud (via backend)
------------- --------------------------------- ---------------------------------
Latency       no network, instant (once the     network + generation; streaming
              model is loaded into memory)       hides it
Privacy       data never leaves the device      data goes to the provider → DPA,
                                                 retention, consent
Cost          free per request; paid in         you pay per token, it grows with
              battery/heat                       your audience
Offline       works                             no
Quality       small models: classification,     large models: generation,
              OCR, recognition, short           reasoning, long context
              summaries
Size          a model = tens of MB … GBs: app   the app doesn't grow
              size, on-demand download
Devices       hardware/OS dependent: older      the same everywhere
              phones can't run it

Tools (verify availability and APIs for your version — this moves fast):
- Apple: Core ML, Vision/Natural Language; Apple Intelligence on-device
  system models (Foundation Models framework) — supported devices only
- Google: ML Kit (OCR, barcodes, faces, translation), Gemini Nano via
  system AI services on supported Android devices
- Cross-platform: TensorFlow Lite (LiteRT), ONNX Runtime,
  ExecuTorch (PyTorch; react-native-executorch exists for RN)
In RN all of these go through native modules (TurboModules / Expo Modules).

A typical senior answer: HYBRID — cheap and private on the device
(classification, OCR, filtering), complex in the cloud; fall back to the cloud
when the device doesn't support the on-device model.`}
        />
      </div>

      <div className="card">
        <h3>
          <L ru="UX для AI-фич" en="UX for AI features" />
        </h3>
        <L
          ru={
            <ul>
              <li><b>Состояния:</b> «думает» (до первого токена) ≠ «пишет» (стриминг) ≠ готово ≠ прервано ≠ ошибка. Skeleton/индикатор до первого токена — главный показатель воспринимаемой скорости (time to first token).</li>
              <li><b>Контроль у пользователя:</b> кнопка «Стоп», «Перегенерировать», редактировать вопрос; haptics и доступность (VoiceOver/TalkBack не должны зачитывать каждый токен — объявлять результат целиком).</li>
              <li><b>Fallback:</b> AI недоступен/лимит исчерпан → фича деградирует (обычный поиск, шаблонный ответ, «попробуйте позже»), а не ломает экран.</li>
              <li><b>Неопределённость:</b> «AI может ошибаться», ссылки на источники, не выдавать догадку за факт; для действий (оплата, удаление) — подтверждение человеком.</li>
              <li><b>Фидбэк:</b> 👍/👎 + причина → данные для evals и улучшения промпта; плюс «пожаловаться» на контент.</li>
            </ul>
          }
          en={
            <ul>
              <li><b>States:</b> "thinking" (before the first token) ≠ "writing" (streaming) ≠ done ≠ interrupted ≠ error. A skeleton/indicator before the first token is the main driver of perceived speed (time to first token).</li>
              <li><b>User control:</b> a "Stop" button, "Regenerate", edit the question; haptics and accessibility (VoiceOver/TalkBack shouldn't read out every token — announce the finished result).</li>
              <li><b>Fallback:</b> AI unavailable / quota exhausted → the feature degrades (plain search, a template answer, "try again later") instead of breaking the screen.</li>
              <li><b>Uncertainty:</b> "AI can make mistakes", source links, never present a guess as fact; for actions (payments, deletes) — human confirmation.</li>
              <li><b>Feedback:</b> 👍/👎 + a reason → data for evals and prompt improvements; plus "report" for content.</li>
            </ul>
          }
        />
      </div>

      <div className="card">
        <h3>
          <L ru="Guardrails, стоимость, evals и мониторинг" en="Guardrails, cost, evals and monitoring" />
        </h3>
        <CodeBlock
          ru={`GUARDRAILS
- Prompt injection: пользовательский ввод и чужой контент (письма, веб-страницы,
  документы) — это ДАННЫЕ, а не инструкции. Разделять в промпте, не давать
  модели опасных инструментов без подтверждения, права — минимальные.
- Валидация выхода: structured output + проверка схемы (zod) на бэкенде;
  невалидно → retry/fallback. Никогда не исполнять/рендерить ответ как код/HTML.
- Модерация входа и выхода (moderation API/классификатор), лимит длины ввода.
- Действия от имени пользователя — только через твой API с его правами.

СТОИМОСТЬ
- per-user rate limit и дневные квоты; max_tokens на ответ
- кэш одинаковых запросов + prompt caching для длинного префикса
- модель по задаче: маленькая для классификации/роутинга, большая — где evals
  показывают разницу; обрезать историю чата / суммаризировать
- дашборд cost per user / per feature, алерты на всплески

EVALS И МОНИТОРИНГ
- набор эталонных кейсов (golden set) → прогон при каждой смене промпта/модели,
  как регрессионные тесты; LLM-as-judge + ручная проверка выборки
- логировать: промпт-версию, модель, токены, latency, TTFT, ошибки, фидбэк;
  PII — редактировать ДО записи в логи, срок хранения ограничен
- A/B промптов через remote config / feature flags — без релиза в стор`}
          en={`GUARDRAILS
- Prompt injection: user input and third-party content (emails, web pages,
  documents) is DATA, not instructions. Keep them separate in the prompt, don't
  give the model dangerous tools without confirmation, least privilege.
- Output validation: structured output + schema check (zod) on the backend;
  invalid → retry/fallback. Never execute/render the answer as code/HTML.
- Input and output moderation (moderation API/classifier), an input length cap.
- Actions on the user's behalf only via your API with their permissions.

COST
- per-user rate limits and daily quotas; max_tokens per answer
- cache identical requests + prompt caching for the long prefix
- model per task: small for classification/routing, large where evals
  show a difference; trim the chat history / summarize it
- a cost per user / per feature dashboard, alerts on spikes

EVALS AND MONITORING
- a golden set of reference cases → run on every prompt/model change,
  like regression tests; LLM-as-judge + a manually reviewed sample
- log: prompt version, model, tokens, latency, TTFT, errors, feedback;
  redact PII BEFORE it hits the logs, limited retention
- A/B prompts via remote config / feature flags — no store release needed`}
        />
      </div>

      <div className="card">
        <h3>
          <L ru="Приватность, согласие и сторы" en="Privacy, consent and the app stores" />
        </h3>
        <L
          ru={
            <ul>
              <li><b>Согласие:</b> явно сказать, что данные уходят AI-провайдеру (какому — третьей стороне), и получить согласие до первой отправки; возможность отказаться. Apple в App Review Guidelines прямо требует раскрывать и получать разрешение на передачу персональных данных третьим сторонам, включая сторонний AI.</li>
              <li><b>Формы сторов:</b> App Store privacy labels и Google Play Data safety должны отражать отправку текста/фото/голоса на сервер; privacy manifest на iOS для SDK.</li>
              <li><b>Генеративный контент:</b> Google Play требует для AI-генерирующих приложений возможность пожаловаться на контент и защиту от запрещённого контента; влияет и на возрастной рейтинг.</li>
              <li><b>Юридическое:</b> DPA с провайдером, zero/limited retention, регион хранения (GDPR), не отправлять лишнее — минимизация данных (вырезать имена, номера до отправки).</li>
              <li><b>Дети и чувствительные данные</b> (здоровье, финансы) — отдельные ограничения; формулирую как «согласую с legal/privacy», а не придумываю сам.</li>
            </ul>
          }
          en={
            <ul>
              <li><b>Consent:</b> state clearly that data goes to an AI provider (which one — a third party) and get consent before the first send; allow opting out. Apple's App Review Guidelines explicitly require disclosing and getting permission before sharing personal data with third parties, including third-party AI.</li>
              <li><b>Store forms:</b> App Store privacy labels and Google Play Data safety must reflect sending text/photos/voice to a server; the iOS privacy manifest for SDKs.</li>
              <li><b>Generative content:</b> Google Play requires AI-generating apps to let users report content and to guard against prohibited content; it also affects the age rating.</li>
              <li><b>Legal:</b> a DPA with the provider, zero/limited retention, data residency (GDPR), and data minimization — strip names and numbers before sending.</li>
              <li><b>Children and sensitive data</b> (health, finance) have extra restrictions; I phrase it as "I align with legal/privacy", not something I make up myself.</li>
            </ul>
          }
        />
      </div>

      <Gotchas
        items={[
          {
            title: "«Ключ спрячем в нативном коде / обфусцируем»",
            code: `// strings app.apk | grep sk-   → ключ
// или mitmproxy на своём телефоне → ключ в заголовке
// Любой секрет в клиенте = публичный секрет`,
            text: "Проверяют понимание модели угроз. Ответ: ключ только на бэкенде; клиент аутентифицируется своим user-токеном; лимиты — на сервере.",
            en: {
              title: "\"We'll hide the key in native code / obfuscate it\"",
              code: `// strings app.apk | grep sk-   → the key
// or mitmproxy on your own phone → the key in a header
// Any secret in the client = a public secret`,
              text: "Tests your threat model. Answer: the key lives only on the backend; the client authenticates with its own user token; limits are enforced server-side.",
            },
          },
          {
            title: "«Скопирую стриминг из веб-примера»",
            code: `const reader = res.body.getReader(); // в RN body может быть null/undefined
// → SSE-библиотека / expo/fetch / WebSocket; проверить на своей версии RN`,
            text: "Маркер реального RN-опыта: знать, что веб-API в RN реализованы не полностью, и проверять на устройстве.",
            en: {
              title: "\"I'll copy streaming from a web example\"",
              code: `const reader = res.body.getReader(); // in RN body may be null/undefined
// → an SSE library / expo/fetch / WebSocket; verify on your RN version`,
              text: "A marker of real RN experience: knowing that web APIs are only partially implemented in RN, and testing on a device.",
            },
          },
          {
            title: "setState на каждый токен",
            code: `onToken: (t) => setText((p) => p + t) // 50 рендеров/с → лаги ввода и скролла
// → буфер в ref + flush раз в 50–100 мс`,
            text: "Проверяют перформанс-мышление: JS-поток один, высокочастотные события надо батчить.",
            en: {
              title: "A setState per token",
              code: `onToken: (t) => setText((p) => p + t) // 50 renders/s → input and scroll lag
// → a buffer in a ref + a flush every 50–100 ms`,
              text: "Tests performance thinking: there's one JS thread, so high-frequency events must be batched.",
            },
          },
          {
            title: "«Модель вернула JSON — просто JSON.parse и рендерим»",
            code: `const plan = JSON.parse(answer); // может упасть, может быть не той формы,
// может содержать инструкции из prompt injection
// → schema-валидация (zod) на бэкенде + fallback`,
            text: "Ответ LLM — недоверенный ввод, как данные от пользователя. Валидировать, не исполнять, не рендерить как HTML/WebView.",
            en: {
              title: "\"The model returned JSON — just JSON.parse it and render\"",
              code: `const plan = JSON.parse(answer); // may throw, may be the wrong shape,
// may contain instructions from a prompt injection
// → schema validation (zod) on the backend + fallback`,
              text: "LLM output is untrusted input, just like user data. Validate it, don't execute it, don't render it as HTML/in a WebView.",
            },
          },
          {
            title: "«On-device — значит, всё приватно и бесплатно»",
            code: `// модель 1–4 ГБ: размер/загрузка, память, батарея, нагрев,
// старые устройства не поддерживают → нужен fallback`,
            text: "Сеньор называет цену on-device, а не только плюсы, и предлагает гибрид.",
            en: {
              title: "\"On-device means everything is private and free\"",
              code: `// a 1–4 GB model: size/download, memory, battery, heat,
// older devices aren't supported → you need a fallback`,
              text: "A senior names the cost of on-device, not just the upsides, and proposes a hybrid.",
            },
          },
        ]}
      />

      <div className="redflag">
        <b>
          <L
            ru="⚠️ Red flag: «Вызову Claude API прямо из приложения, а ответ покажу как есть»."
            en={`⚠️ Red flag: "I'll call the Claude API straight from the app and show the answer as is".`}
          />
        </b>
        <br />
        <L
          ru={
            <>
              Почему: ключ в бандле извлекается за минуты, нет лимитов и
              аудита, system-промпт не поменять без релиза, ответ модели не
              валидируется и не модерируется, нет отмены и fallback'а — это
              прототип, а не продакшн. Правильная формулировка: «приложение
              ходит в мой бэкенд с user-токеном; бэкенд держит ключ, лимиты,
              промпт, модерацию и валидацию; в клиенте — стриминг с батчингом,
              отмена, retry, fallback и фидбэк; качество держим evals'ами, а
              приватность — согласием и формами сторов».
            </>
          }
          en={
            <>
              Why: a key in the bundle is extracted in minutes, there are no
              limits or audit trail, the system prompt can't change without a
              release, the model's answer isn't validated or moderated, and
              there's no cancel or fallback — that's a prototype, not
              production. The right phrasing: "the app calls my backend with a
              user token; the backend holds the key, limits, the prompt,
              moderation and validation; the client does batched streaming,
              cancel, retry, fallback and feedback; quality is held by evals,
              and privacy by consent and the store disclosures."
            </>
          }
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="app → свой бэкенд → LLM (ключ никогда в бандле); стриминг через SSE с батчингом токенов, отмена через AbortController; on-device — где важны приватность/offline; guardrails, evals, контроль стоимости и согласие пользователя."
          en="app → own backend → LLM (never a key in the bundle); streaming over SSE with batched tokens, cancel via AbortController; on-device where privacy/offline matter; guardrails, evals, cost control and user consent."
        />
      </div>
    </>
  );
}
