import type { Lecture } from "../types";

const lecture: Lecture = {
  domain: "applications",
  emoji: "🔌",
  idea: {
    ru: "Messages API по умолчанию **ничего не помнит**, а HTTP 200 ещё не значит «готово». Историю, проверку `stop_reason` (почему модель остановилась), повторы и логи берёт на себя ваше приложение.",
    en: "By default the Messages API **remembers nothing**, and HTTP 200 does not yet mean “done”. History, checking `stop_reason` (why the model stopped), retries and logs are your app's job.",
  },
  map: {
    nodes: [
      { id: "user", x: 110, y: 85, icon: "user", name: { ru: "Чат", en: "Chat" }, text: { ru: "Человек ждёт ответ на экране, поэтому текст нужно показывать сразу.", en: "A person is waiting at the screen, so text should appear right away." } },
      { id: "history", x: 110, y: 255, icon: "database", name: { ru: "История", en: "History" }, text: { ru: "Прошлые сообщения. Хранит их ваше приложение, а не API.", en: "Earlier messages. Your app stores them, not the API." } },
      { id: "docs", x: 110, y: 425, icon: "archive", name: { ru: "Документы", en: "Documents" }, text: { ru: "Тысячи файлов на ночную обработку. Никто не ждёт их прямо сейчас.", en: "Thousands of files for overnight processing. Nobody is waiting for them right now." } },
      { id: "backend", x: 500, y: 210, icon: "server", name: { ru: "Ваш backend", en: "Your backend" }, text: { ru: "Собирает запрос, хранит API-ключ, проверяет ответ и решает, что повторять.", en: "Builds the request, holds the API key, checks the response and decides what to retry." } },
      { id: "api", x: 880, y: 85, icon: "claude", name: { ru: "Messages API", en: "Messages API" }, text: { ru: "Один запрос — один ответ. Видит только то, что есть в этом запросе.", en: "One request, one response. It sees only what is in this request." } },
      { id: "batch", x: 880, y: 255, icon: "clock", name: { ru: "Message Batches", en: "Message Batches" }, text: { ru: "Асинхронная очередь за 50% цены. Обычно готово за час, предел — 24 часа.", en: "An asynchronous queue at 50% of the price. Usually done within an hour; the limit is 24 hours." } },
      { id: "orders", x: 880, y: 425, icon: "tower", name: { ru: "Сервис заказов", en: "Order service" }, text: { ru: "Внешняя система с реальными последствиями: создаёт заказы и списывает деньги.", en: "An external system with real consequences: it creates orders and charges money." } },
      { id: "logs", x: 500, y: 430, icon: "magnifier", name: { ru: "Логи", en: "Logs" }, text: { ru: "По ним вы через неделю поймёте, почему ответ был неверным. Без ключей и личных данных.", en: "They tell you a week later why an answer was wrong. No keys and no personal data." } },
    ],
    roads: [
      { from: "user", to: "backend" },
      { from: "history", to: "backend" },
      { from: "docs", to: "backend" },
      { from: "backend", to: "api" },
      { from: "backend", to: "batch" },
      { from: "backend", to: "orders" },
      { from: "backend", to: "logs" },
    ],
    scenes: [
      {
        id: "chat",
        name: { ru: "Чат со streaming", en: "A streaming chat" },
        steps: [
          { from: "user", to: "backend", cargo: { ru: "«Как меня зовут?»", en: "“What is my name?”" }, text: { ru: "Имя пользователь назвал в прошлом сообщении.", en: "The user gave the name in an earlier message." } },
          { from: "history", to: "backend", cargo: { ru: "прошлые сообщения", en: "earlier messages" }, text: { ru: "Backend достаёт историю. Без неё Claude имени не узнает.", en: "The backend loads the history. Without it, Claude cannot know the name." } },
          { from: "backend", to: "api", cargo: { ru: "вся история", en: "full history" }, text: { ru: "В `messages` уходит весь разговор, а не только новый вопрос.", en: "`messages` carries the whole conversation, not just the new question." } },
          { from: "api", to: "backend", cargo: { ru: "text_delta…", en: "text_delta…" }, text: { ru: "Это **streaming**: ответ идёт кусочками (`text_delta`), а в конце приходит событие `message_stop`.", en: "This is **streaming**: the reply arrives in pieces (`text_delta`) and ends with a `message_stop` event." } },
          { from: "backend", to: "user", cargo: { ru: "«Вас зовут…»", en: "“Your name is…”" }, text: { ru: "Текст виден сразу: общее время то же, но экран не пустой.", en: "Text shows up at once: the total time is the same, but the screen is not blank." } },
          { from: "backend", to: "history", cargo: { ru: "ответ целиком", en: "complete reply" }, text: { ru: "Сохраняем `content` без изменений — он нужен в следующем запросе.", en: "Store `content` unchanged: the next request needs it." } },
          { from: "backend", to: "logs", cargo: { ru: "request ID + usage", en: "request ID + usage" }, text: { ru: "Записываем то, что поможет разобрать ошибку: ID запроса, `stop_reason` и `usage` — число токенов.", en: "Record what helps explain a failure later: the request ID, `stop_reason` and `usage`, the token counts." } },
        ],
      },
      {
        id: "errors",
        name: { ru: "429 или 400", en: "429 or 400" },
        steps: [
          { from: "backend", to: "api", cargo: { ru: "запрос", en: "request" }, text: { ru: "Пользователей стало больше, и backend шлёт запросы слишком часто.", en: "More users have arrived, and the backend is sending requests too often." } },
          { from: "api", to: "backend", cargo: { ru: "429 + retry-after", en: "429 + retry-after" }, text: { ru: "`429` — временный лимит. SDK (библиотека Anthropic) сам ждёт, сколько сказано в заголовке `retry-after`.", en: "`429` is a temporary limit. The SDK (Anthropic's library) waits as long as the `retry-after` header says." } },
          { from: "backend", to: "api", cargo: { ru: "тот же запрос", en: "same request" }, text: { ru: "Повтор после паузы проходит.", en: "The retry after the pause succeeds." } },
          { from: "api", to: "backend", cargo: { ru: "400", en: "400" }, text: { ru: "А другой запрос составлен неверно, например без `max_tokens`. Повтор вернёт ту же ошибку.", en: "Another request is malformed, for example it has no `max_tokens`. A retry returns the same error." } },
          { from: "backend", to: "logs", cargo: { ru: "400 + request ID", en: "400 + request ID" }, text: { ru: "Пишем в лог и чиним сам запрос.", en: "Log it and fix the request itself." } },
        ],
      },
      {
        id: "batch",
        name: { ru: "Ночной batch", en: "An overnight batch" },
        steps: [
          { from: "docs", to: "backend", cargo: { ru: "1000 документов", en: "1,000 documents" }, text: { ru: "Нужны краткие выжимки к утру.", en: "Summaries are needed by morning." } },
          { from: "backend", to: "batch", cargo: { ru: "custom_id + params", en: "custom_id + params" }, text: { ru: "У каждого запроса свой уникальный `custom_id`, например `doc-7`.", en: "Every request has its own unique `custom_id`, such as `doc-7`." } },
          { from: "batch", to: "backend", cargo: { ru: "status: ended", en: "status: ended" }, text: { ru: "Обработка закончена. Это ещё не значит, что всё получилось.", en: "Processing is over. That does not mean everything succeeded." } },
          { from: "batch", to: "backend", cargo: { ru: "doc-7, doc-2, …", en: "doc-7, doc-2, …" }, text: { ru: "Результаты идут в любом порядке, у каждого свой тип.", en: "Results come in any order, each with its own type." } },
          { from: "backend", to: "docs", cargo: { ru: "выжимки по ID", en: "summaries by ID" }, text: { ru: "Сопоставляем по `custom_id`, а не по номеру строки.", en: "Match by `custom_id`, not by row number." } },
          { from: "backend", to: "batch", cargo: { ru: "только expired", en: "only expired ones" }, text: { ru: "`expired` — не успели за 24 часа: отправляем снова. `errored` — ошибка: сначала смотрим причину.", en: "`expired` means not done within 24 hours: send those again. `errored` means an error: look at the cause first." } },
        ],
      },
      {
        id: "duplicate",
        name: { ru: "Двойной заказ", en: "A double order" },
        steps: [
          { from: "backend", to: "orders", cargo: { ru: "create_order", en: "create_order" }, text: { ru: "Claude через tool попросил создать заказ, и backend вызывает сервис.", en: "Claude used a tool to ask for an order, so the backend calls the service." } },
          { from: "orders", to: "backend", cargo: { ru: "timeout", en: "timeout" }, text: { ru: "Заказ создан, но ответ потерялся. Backend этого не знает.", en: "The order was created, but the reply got lost. The backend does not know that." } },
          { from: "backend", to: "orders", cargo: { ru: "повтор без ключа", en: "retry with no key" }, text: { ru: "**Ломается**: сервис видит новый запрос и создаёт второй заказ.", en: "**It breaks**: the service sees a new request and creates a second order." } },
          { from: "backend", to: "orders", cargo: { ru: "повтор с ключом", en: "retry with a key" }, text: { ru: "**Как надо**: и в первом запросе, и в повторе один **idempotency key** — уникальный номер операции.", en: "**The fix**: the first request and the retry carry the same **idempotency key**, a unique ID for the operation." } },
          { from: "orders", to: "backend", cargo: { ru: "тот же заказ", en: "same order" }, text: { ru: "Сервис узнаёт ключ и возвращает уже созданный заказ.", en: "The service recognizes the key and returns the existing order." } },
        ],
      },
    ],
  },
  sections: [
    {
      title: { ru: "API без состояния", en: "A stateless API" },
      points: [
        { ru: "В каждом запросе отправляйте всю историю. Ответ добавляйте в неё целиком: в `content` бывают блоки `thinking` и `tool_use`, и менять их нельзя.", en: "Send the whole history with every request. Add each reply to it in full: `content` may hold `thinking` and `tool_use` blocks, and they must stay unchanged." },
        { ru: "Текст ищите по типу блока, а не как `content[0]`: первым может идти другой блок.", en: "Find text by block type, not as `content[0]`: another block may come first." },
      ],
    },
    {
      title: { ru: "Что говорит stop_reason", en: "What stop_reason tells you" },
      points: [
        { ru: "`end_turn` — модель закончила сама. `tool_use` — ждёт, пока вы выполните tool и вернёте результат.", en: "`end_turn`: the model finished on its own. `tool_use`: it is waiting for you to run a tool and return the result." },
        { ru: "`pause_turn` — server tool (его выполняет Anthropic, например веб-поиск) дошёл до лимита шагов. Верните `content` в новом запросе, и модель продолжит.", en: "`pause_turn`: server tools (run by Anthropic, such as web search) reached their step limit. Send `content` back in a new request and the model continues." },
        { ru: "`max_tokens` — ответ оборван вашим лимитом. Поднимите лимит или попросите продолжить новым сообщением.", en: "`max_tokens`: your limit cut the reply off. Raise the limit or ask it to continue in a new message." },
        { ru: "`refusal` — модель отказалась, но HTTP-статус всё равно 200. Категория может быть в `stop_details`. Неполный текст не показывайте как ответ.", en: "`refusal`: the model declined, yet the HTTP status is still 200. `stop_details` may name the category. Do not show partial text as the answer." },
      ],
    },
    {
      title: { ru: "Streaming или batch", en: "Streaming or batch" },
      points: [
        { ru: "Человек ждёт — **streaming**: первые слова видны сразу.", en: "A person is waiting: **streaming**. The first words show up right away." },
        { ru: "Аргументы tool приходят кусками JSON в `input_json_delta`. Склейте их и вызовите `JSON.parse` после конца блока.", en: "Tool arguments arrive as JSON fragments in `input_json_delta`. Join them and call `JSON.parse` after the block ends." },
        { ru: "Никто не ждёт, а запросов много — **Message Batches**: вдвое дешевле, до 100 000 запросов или 256 МБ.", en: "Nobody is waiting and there are many requests: **Message Batches**. Half the price, up to 100,000 requests or 256 MB." },
      ],
    },
    {
      title: { ru: "Ошибки и повторы", en: "Errors and retries" },
      points: [
        { ru: "Повторяют временное: сеть, timeout, `429`, `5xx`. SDK сам делает до двух повторов с паузой. Исключение — `429` из-за месячного лимита расходов: повторы не помогут.", en: "Retry what is temporary: network, timeout, `429`, `5xx`. The SDK makes up to two retries with a pause on its own. The exception is a `429` from the monthly spend cap: retries will not help." },
        { ru: "Повторы — только в одном слое. Пять своих поверх трёх попыток SDK дают до 15 запросов.", en: "Keep retries in one layer. Five attempts of your own on top of the SDK's three make up to 15 requests." },
        { ru: "Ошибка может прийти и посреди stream, уже после статуса 200. Её SDK не повторяет — обработайте сами.", en: "An error can also arrive mid-stream, after the 200 status. The SDK does not retry it, so handle it yourself." },
      ],
    },
    {
      title: { ru: "Что проверять и записывать", en: "What to check and log" },
      points: [
        { ru: "В лог: request ID, модель, версия prompt, `usage`, `stop_reason`, вызовы tools и их результаты. Ключи и личные данные — нет.", en: "Log the request ID, model, prompt version, `usage`, `stop_reason`, tool calls and their results. Never log keys or personal data." },
        { ru: "Нужна точная цитата из документа — включите **citations** на блоках `document`: ответ укажет место в источнике.", en: "Need the exact passage from a document? Enable **citations** on the `document` blocks: the reply points to its place in the source." },
      ],
    },
  ],
  examples: [
    {
      title: { ru: "Читаем ответ безопасно", en: "Reading a response safely" },
      bad: {
        ru: `const answer = response.content[0].text; // статус 200, значит всё готово`,
        en: `const answer = response.content[0].text; // status 200, so it must be ready`,
      },
      code: {
        ru: `function readAnswer(response: Anthropic.Message) {
  const text = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");

  switch (response.stop_reason) {
    case "end_turn":
      return { status: "done", text };
    case "max_tokens":
      return { status: "truncated", text };  // показать «ответ неполный» или продолжить
    case "refusal":
      return { status: "refused", text: "" }; // частичный текст не используем
    case "tool_use":
      return { status: "needs_tool", text };  // выполнить tool и вернуть результат
    default:
      return { status: "unfinished", text };  // новый или редкий stop_reason
  }
}`,
        en: `function readAnswer(response: Anthropic.Message) {
  const text = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");

  switch (response.stop_reason) {
    case "end_turn":
      return { status: "done", text };
    case "max_tokens":
      return { status: "truncated", text };  // show “incomplete answer” or continue
    case "refusal":
      return { status: "refused", text: "" }; // do not use partial text
    case "tool_use":
      return { status: "needs_tool", text };  // run the tool and return the result
    default:
      return { status: "unfinished", text };  // a new or rare stop_reason
  }
}`,
      },
      note: { ru: "Сначала `stop_reason`, потом `content`. Ветка `default` нужна: список причин может расти.", en: "Check `stop_reason` first, then `content`. Keep the `default` branch: the list of reasons can grow." },
    },
    {
      title: { ru: "Чат: история, streaming и лог", en: "Chat: history, streaming and a log" },
      code: {
        ru: `const client = new Anthropic();

async function chat(history: Anthropic.MessageParam[], question: string) {
  const messages: Anthropic.MessageParam[] = [...history, { role: "user", content: question }];

  const stream = client.messages.stream({
    model: "claude-opus-5-5",
    max_tokens: 64000,
    messages, // весь разговор, а не только вопрос
  });
  stream.on("text", (piece) => showInChat(piece));

  const reply = await stream.finalMessage(); // собран весь ответ
  log({
    requestId: stream.request_id,
    model: reply.model,
    promptVersion: "support-v7",
    stopReason: reply.stop_reason,
    usage: reply.usage,
  });

  if (reply.stop_reason === "refusal") return history; // неполный ответ не сохраняем
  return [...messages, { role: "assistant" as const, content: reply.content }];
}`,
        en: `const client = new Anthropic();

async function chat(history: Anthropic.MessageParam[], question: string) {
  const messages: Anthropic.MessageParam[] = [...history, { role: "user", content: question }];

  const stream = client.messages.stream({
    model: "claude-opus-5-5",
    max_tokens: 64000,
    messages, // the whole conversation, not just the question
  });
  stream.on("text", (piece) => showInChat(piece));

  const reply = await stream.finalMessage(); // the complete reply
  log({
    requestId: stream.request_id,
    model: reply.model,
    promptVersion: "support-v7",
    stopReason: reply.stop_reason,
    usage: reply.usage,
  });

  if (reply.stop_reason === "refusal") return history; // do not store a partial reply
  return [...messages, { role: "assistant" as const, content: reply.content }];
}`,
      },
      note: { ru: "`showInChat` и `log` — ваши функции. При `refusal` уберите с экрана уже показанный кусок.", en: "`showInChat` and `log` are your functions. On a `refusal`, remove the piece already on screen." },
    },
    {
      title: { ru: "Batch: отправить, дождаться, сопоставить", en: "Batch: send, wait, match" },
      code: {
        ru: `async function summarize(docs: { id: string; text: string }[]) {
  let batch = await client.messages.batches.create({
    requests: docs.map((doc) => ({
      custom_id: doc.id, // уникальный: латиница, цифры, «-» и «_», до 64 символов
      params: {
        model: "claude-opus-5-5",
        max_tokens: 16000,
        messages: [{ role: "user", content: "Кратко перескажи документ:\\n" + doc.text }],
      },
    })),
  });

  while (batch.processing_status !== "ended") {
    await new Promise((resolve) => setTimeout(resolve, 60_000));
    batch = await client.messages.batches.retrieve(batch.id);
  }

  const failed: string[] = [];
  for await (const item of await client.messages.batches.results(batch.id)) {
    if (item.result.type === "succeeded" && item.result.message.stop_reason === "end_turn") {
      await saveSummary(item.custom_id, item.result.message.content);
    } else {
      failed.push(item.custom_id); // errored, canceled, expired или неполный ответ
    }
  }
  return failed;
}`,
        en: `async function summarize(docs: { id: string; text: string }[]) {
  let batch = await client.messages.batches.create({
    requests: docs.map((doc) => ({
      custom_id: doc.id, // unique: letters, digits, "-" and "_", up to 64 characters
      params: {
        model: "claude-opus-5-5",
        max_tokens: 16000,
        messages: [{ role: "user", content: "Summarize this document briefly:\\n" + doc.text }],
      },
    })),
  });

  while (batch.processing_status !== "ended") {
    await new Promise((resolve) => setTimeout(resolve, 60_000));
    batch = await client.messages.batches.retrieve(batch.id);
  }

  const failed: string[] = [];
  for await (const item of await client.messages.batches.results(batch.id)) {
    if (item.result.type === "succeeded" && item.result.message.stop_reason === "end_turn") {
      await saveSummary(item.custom_id, item.result.message.content);
    } else {
      failed.push(item.custom_id); // errored, canceled, expired or an incomplete reply
    }
  }
  return failed;
}`,
      },
      note: { ru: "Порядок результатов не гарантирован, поэтому сохраняем по `custom_id`. Даже `succeeded` может быть обрезан по `max_tokens`. `saveSummary` — ваша функция.", en: "Result order is not guaranteed, so save by `custom_id`. Even a `succeeded` reply can be cut off by `max_tokens`. `saveSummary` is your function." },
    },
    {
      title: { ru: "Повторы: один слой и ключ от дублей", en: "Retries: one layer and a key against duplicates" },
      bad: {
        ru: `for (let i = 0; i < 5; i++) {
  try {
    return await client.messages.create(params); // внутри SDK уже есть повторы
  } catch {}                                     // и 400 тоже повторяем пять раз
}`,
        en: `for (let i = 0; i < 5; i++) {
  try {
    return await client.messages.create(params); // the SDK already retries inside
  } catch {}                                     // and a 400 is repeated five times too
}`,
      },
      code: {
        ru: `const client = new Anthropic({ maxRetries: 4 }); // единственный слой повторов

async function ask(params: Anthropic.MessageCreateParamsNonStreaming) {
  try {
    return await client.messages.create(params);
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      log({ status: error.status, type: error.type, requestId: error.requestID });
    }
    throw error; // 400 — чинить запрос; 429 и 5xx — SDK уже повторил
  }
}

// Действие с последствиями: ключ создаём один раз, до первой попытки
async function createOrder(order: Order) {
  const idempotencyKey = crypto.randomUUID();
  return withRetry(() => ordersApi.create(order, { idempotencyKey }));
}`,
        en: `const client = new Anthropic({ maxRetries: 4 }); // the only retry layer

async function ask(params: Anthropic.MessageCreateParamsNonStreaming) {
  try {
    return await client.messages.create(params);
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      log({ status: error.status, type: error.type, requestId: error.requestID });
    }
    throw error; // 400: fix the request; 429 and 5xx: the SDK has already retried
  }
}

// An action with consequences: create the key once, before the first attempt
async function createOrder(order: Order) {
  const idempotencyKey = crypto.randomUUID();
  return withRetry(() => ordersApi.create(order, { idempotencyKey }));
}`,
      },
      note: { ru: "`log`, `withRetry` и `ordersApi` — ваши. Ключ работает, только если его проверяет сервис заказов. Если процесс может упасть, сохраните ключ вместе с задачей.", en: "`log`, `withRetry` and `ordersApi` are yours. The key works only if the order service checks it. If the process can crash, store the key with the job." },
    },
  ],
  traps: [
    { wrong: { ru: "Завершить ответ на первом `content_block_stop`.", en: "Finish the reply at the first `content_block_stop`." }, right: { ru: "Это конец одного блока, дальше могут идти другие. Конец сообщения — `message_stop`.", en: "That is the end of one block; more may follow. The message ends with `message_stop`." } },
    { wrong: { ru: "Batch в статусе `ended` — все документы обработаны.", en: "The batch is `ended`, so every document is processed." }, right: { ru: "`ended` — обработка закончена. У каждого результата свой тип: `succeeded`, `errored`, `canceled` или `expired`.", en: "`ended` means processing is over. Each result has its own type: `succeeded`, `errored`, `canceled` or `expired`." } },
    { wrong: { ru: "Увеличить timeout, чтобы заказы не дублировались.", en: "Raise the timeout so orders are not duplicated." }, right: { ru: "Дубли станут реже, но не исчезнут. Причину убирает idempotency key, который проверяет сервис.", en: "Duplicates get rarer but do not go away. An idempotency key checked by the service removes the cause." } },
  ],
  check: [
    { q: { ru: "Бот забыл имя, которое пользователь назвал минуту назад. Где искать ошибку?", en: "The bot forgot a name the user gave a minute ago. Where is the bug?" }, a: { ru: "В вашем запросе: в `messages` нет прошлых сообщений. Сам API по умолчанию историю не хранит.", en: "In your request: `messages` lacks the earlier turns. By default the API itself keeps no history." } },
    { q: { ru: "Пришли `429` и `400`. Что повторять?", en: "You got a `429` and a `400`. Which do you retry?" }, a: { ru: "`429` — с паузой из `retry-after` или растущей паузой со случайной добавкой (jitter). `400` — исправить запрос.", en: "The `429`, waiting for `retry-after` or using exponential backoff with jitter. For the `400`, fix the request." } },
    { q: { ru: "После batch в строках таблицы чужие ответы. Почему?", en: "After a batch, table rows hold other documents' answers. Why?" }, a: { ru: "Результаты записали по порядку прихода, а он не гарантирован. Сопоставлять нужно по `custom_id`.", en: "Results were written in arrival order, which is not guaranteed. Match them by `custom_id`." } },
  ],
  links: [
    { title: "Working with messages", url: "https://platform.claude.com/docs/en/build-with-claude/working-with-messages" },
    { title: "Handling stop reasons", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
    { title: "Streaming", url: "https://platform.claude.com/docs/en/build-with-claude/streaming" },
    { title: "Batch processing", url: "https://platform.claude.com/docs/en/build-with-claude/batch-processing" },
    { title: "Errors", url: "https://platform.claude.com/docs/en/api/errors" },
  ],
};

export default lecture;
