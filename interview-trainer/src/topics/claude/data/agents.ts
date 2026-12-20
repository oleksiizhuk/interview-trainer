import type { Lecture } from "../types";

const lecture: Lecture = {
  domain: "agents",
  emoji: "🤖",
  idea: {
    ru: "В **workflow** порядок шагов задаёт ваш код, в **агенте** — сама модель. Берите самый простой вариант, который проходит evals (ваши проверки качества), а границы агента держите в коде.",
    en: "In a **workflow** your code sets the order of steps; in an **agent** the model does. Take the simplest option that passes your evals (your quality tests), and keep the agent's limits in code.",
  },
  map: {
    nodes: [
      { id: "inbox", x: 110, y: 80, icon: "mail", name: { ru: "Обращения", en: "Tickets" }, text: { ru: "Письма клиентов магазина: оплата, возвраты, ошибки на сайте.", en: "Emails from shop customers: payments, refunds, site errors." } },
      { id: "router", x: 110, y: 390, icon: "sieve", name: { ru: "Роутер", en: "Router" }, text: { ru: "Короткий вызов модели: определяет категорию и выбирает обработчик со своим prompt и своими tools.", en: "A short model call: it picks the category and the handler with its own prompt and tools." } },
      { id: "lead", x: 500, y: 210, icon: "claude", name: { ru: "Ведущий агент", en: "Lead agent" }, text: { ru: "Orchestrator: делит задачу на части, раздаёт их субагентам и собирает итог.", en: "The orchestrator: it splits the task, hands the parts to subagents and combines the result." } },
      { id: "logs", x: 880, y: 80, icon: "magnifier", name: { ru: "Субагент: логи", en: "Subagent: logs" }, text: { ru: "Читает тысячи строк логов в **своём** контексте и возвращает только вывод.", en: "Reads thousands of log lines in **its own** context and returns only the conclusion." } },
      { id: "code", x: 880, y: 250, icon: "robot", name: { ru: "Субагент: код", en: "Subagent: code" }, text: { ru: "Изучает код. Переписку ведущего он не видит — только **brief**, своё письменное задание.", en: "Studies the code. It does not see the lead's conversation, only its **brief**: the written task it was given." } },
      { id: "judge", x: 880, y: 420, icon: "checks", name: { ru: "Оценщик", en: "Evaluator" }, text: { ru: "Отдельный вызов модели: сверяет черновик с критериями и пишет, что исправить.", en: "A separate model call: it checks the draft against the criteria and says what to fix." } },
      { id: "gate", x: 640, y: 430, icon: "guard", name: { ru: "Подтверждение", en: "Approval gate" }, text: { ru: "Проверка **в коде** перед опасным действием. Крупную сумму подтверждает человек.", en: "A check **in code** before a risky action. A person approves a large amount." } },
      { id: "journal", x: 390, y: 430, icon: "archive", name: { ru: "progress.json", en: "progress.json" }, text: { ru: "Журнал сделанных шагов вне контекста модели. Переживает перезапуск.", en: "A log of finished steps outside the model's context. It survives a restart." } },
    ],
    roads: [
      { from: "inbox", to: "router" },
      { from: "router", to: "lead" },
      { from: "lead", to: "logs" },
      { from: "lead", to: "code" },
      { from: "lead", to: "judge" },
      { from: "lead", to: "gate" },
      { from: "lead", to: "journal" },
    ],
    scenes: [
      {
        id: "delegate",
        name: { ru: "Разобрать и раздать", en: "Route and delegate" },
        steps: [
          { from: "inbox", to: "router", cargo: { ru: "«Оплата падает»", en: "“Checkout crashes”" }, text: { ru: "Приходит обращение. Что это — возврат, вопрос или ошибка?", en: "A ticket arrives. Is it a refund, a question or a bug?" } },
          { from: "router", to: "lead", cargo: { ru: "категория: bug", en: "category: bug" }, text: { ru: "**Routing**: каждой категории — свой обработчик. Ошибками занимается ведущий агент.", en: "**Routing**: each category has its own handler. Bugs go to the lead agent." } },
          { from: "lead", to: "logs", cargo: { ru: "brief: логи", en: "brief: logs" }, text: { ru: "**Orchestrator-workers**: ведущий сам решает, какие подзадачи нужны. Первая — найти ошибку в логах.", en: "**Orchestrator-workers**: the lead decides which subtasks are needed. The first is to find the error in the logs." } },
          { from: "lead", to: "code", cargo: { ru: "brief: код", en: "brief: code" }, text: { ru: "Вторая подзадача не зависит от первой, поэтому идёт параллельно.", en: "The second subtask does not depend on the first, so it runs in parallel." } },
          { from: "logs", to: "lead", cargo: { ru: "вывод: 5 строк", en: "summary: 5 lines" }, text: { ru: "Возвращается краткий вывод, а не сами логи.", en: "A short summary comes back, not the logs themselves." } },
          { from: "code", to: "lead", cargo: { ru: "файл и строка", en: "file and line" }, text: { ru: "Ведущий сверяет оба вывода. Его контекст остался чистым.", en: "The lead compares both findings. Its own context has stayed clean." } },
        ],
      },
      {
        id: "brief",
        name: { ru: "Плохой brief", en: "A vague brief" },
        steps: [
          { from: "lead", to: "code", cargo: { ru: "«тот самый баг»", en: "“that bug”" }, text: { ru: "Ведущий пишет: «Посмотри баг, который мы обсуждали».", en: "The lead writes: “Look into the bug we discussed.”" } },
          { from: "code", to: "lead", cargo: { ru: "не тот модуль", en: "wrong module" }, text: { ru: "Субагент не видел обсуждения и проверил другой модуль.", en: "The subagent never saw the discussion and checked another module." } },
          { from: "lead", to: "code", cargo: { ru: "полный brief", en: "full brief" }, text: { ru: "Исправляем: цель, известные факты, границы, формат ответа.", en: "The fix: goal, known facts, scope, output format." } },
          { from: "code", to: "lead", cargo: { ru: "причина + строка", en: "cause + line" }, text: { ru: "Теперь субагент находит причину с первого раза.", en: "Now the subagent finds the cause on the first try." } },
        ],
      },
      {
        id: "evaluate",
        name: { ru: "Черновик и оценка", en: "Draft and review" },
        steps: [
          { from: "lead", to: "judge", cargo: { ru: "черновик 1", en: "draft 1" }, text: { ru: "**Evaluator-optimizer**: ответ клиенту уходит на проверку по критериям.", en: "**Evaluator-optimizer**: the reply to the customer is checked against criteria." } },
          { from: "judge", to: "lead", cargo: { ru: "2 замечания", en: "2 remarks" }, text: { ru: "Оценщик пишет, что именно не так: «нет срока исправления».", en: "The evaluator says exactly what is wrong: “no date for the fix”." } },
          { from: "lead", to: "judge", cargo: { ru: "черновик 2", en: "draft 2" }, text: { ru: "Ведущий исправляет только эти места.", en: "The lead fixes only those places." } },
          { from: "judge", to: "lead", cargo: { ru: "pass", en: "pass" }, text: { ru: "Критерии выполнены — стоп. Если нет, остановит лимит попыток.", en: "The criteria are met, so stop. If they were not, the attempt limit would stop it." } },
        ],
      },
      {
        id: "resume",
        name: { ru: "Сбой и продолжение", en: "Crash and resume" },
        steps: [
          { from: "lead", to: "journal", cargo: { ru: "шаги 1–3 готовы", en: "steps 1–3 done" }, text: { ru: "Агент оформляет возврат по шагам и отмечает в журнале каждый готовый. Затем процесс падает.", en: "The agent handles a refund step by step and logs each finished step. Then the process crashes." } },
          { from: "journal", to: "lead", cargo: { ru: "дальше шаг 4", en: "step 4 is next" }, text: { ru: "Новая сессия ничего не помнит, но читает журнал и не повторяет шаги 1–3.", en: "The new session remembers nothing, but it reads the log and does not repeat steps 1–3." } },
          { from: "lead", to: "gate", cargo: { ru: "возврат $500", en: "refund $500" }, text: { ru: "Шаг 4 опасный: сумма выше лимита, и код ставит его на паузу.", en: "Step 4 is risky: the amount is over the limit, so the code pauses it." } },
          { from: "gate", to: "lead", cargo: { ru: "одобрено", en: "approved" }, text: { ru: "Человек видит сумму и заказ и подтверждает. Только теперь код делает возврат.", en: "A person sees the amount and the order and approves. Only now does the code make the refund." } },
          { from: "lead", to: "journal", cargo: { ru: "шаг 4 готов", en: "step 4 done" }, text: { ru: "Если сбой случится до этой записи, от второго возврата спасёт **idempotency key** — номер операции, одинаковый при повторе.", en: "If a crash happens before this write, an **idempotency key** prevents a second refund: an operation ID that stays the same on a retry." } },
        ],
      },
    ],
  },
  sections: [
    {
      title: { ru: "Workflow или агент", en: "Workflow or agent" },
      points: [
        { ru: "Шаги известны заранее, нужен аудит — **workflow**: порядок задан кодом и предсказуем.", en: "The steps are known and you need an audit trail: a **workflow**. Code fixes the order, so it is predictable." },
        { ru: "Число шагов и путь заранее неизвестны — **агент**: модель сама выбирает следующий tool по результату прошлого.", en: "The path and number of steps are unknown: an **agent**. The model picks the next tool from the last result." },
      ],
    },
    {
      title: { ru: "Пять паттернов workflow", en: "Five workflow patterns" },
      points: [
        { ru: "**Prompt chaining** — шаги идут по цепочке: план, проверка плана, текст. Между шагами код может проверить результат.", en: "**Prompt chaining**: steps run in a chain, such as outline, outline check, text. Code can check the result between steps." },
        { ru: "**Routing** — есть чёткие категории, и каждой нужны свой prompt и свои tools.", en: "**Routing**: there are clear categories, and each needs its own prompt and tools." },
        { ru: "**Parallelization** — подзадачи известны заранее и независимы, либо одну задачу решают несколько раз и берут самый частый ответ.", en: "**Parallelization**: subtasks are known in advance and independent, or one task runs several times and you take the most common answer." },
        { ru: "**Orchestrator-workers** — подзадачи видны только после анализа: например, какие файлы менять.", en: "**Orchestrator-workers**: subtasks appear only after analysis, for example which files to change." },
        { ru: "**Evaluator-optimizer** — есть ясные критерии, и правки заметно улучшают результат. Число кругов ограничьте.", en: "**Evaluator-optimizer**: the criteria are clear and feedback measurably improves the result. Cap the number of rounds." },
      ],
    },
    {
      title: { ru: "Цикл агента и остановка", en: "The agent loop and stopping" },
      points: [
        { ru: "Цикл продолжается, пока `stop_reason` равен `tool_use`: модель ждёт результат tool.", en: "The loop continues while `stop_reason` is `tool_use`: the model is waiting for a tool result." },
        { ru: "Нужен и жёсткий предел: число шагов, токены или деньги. При остановке верните понятный статус, например `step_limit`.", en: "You also need a hard cap: steps, tokens or money. When it stops, return a clear status such as `step_limit`." },
        { ru: "Ошибку tool верните модели с `is_error: true`: исправиться она может, только если видит сбой.", en: "Return a tool error to the model with `is_error: true`: it can adjust only if it sees the failure." },
      ],
    },
    {
      title: { ru: "Субагенты", en: "Subagents" },
      points: [
        { ru: "Обычный субагент начинает с чистого контекста, поэтому всё важное должно быть в brief.", en: "A regular subagent starts with a fresh context, so the brief must hold everything important." },
        { ru: "Главная польза — изоляция: сырой вывод остаётся у субагента, ведущий получает короткий структурированный итог.", en: "The main benefit is isolation: raw output stays with the subagent, and the lead gets a short structured result." },
        { ru: "Итог субагента — это его слова, а не доказанный факт. Ведущий проверяет его тестом или по файлу.", en: "A subagent's report is a claim, not a proven fact. The lead verifies it with a test or against the file." },
      ],
    },
    {
      title: { ru: "Контроль и возобновление", en: "Control and resuming" },
      points: [
        { ru: "Подтверждение ставьте в коде перед рискованным действием. Если спрашивать о каждом чтении, люди начнут нажимать «да» не глядя.", en: "Put approval in code before the risky action. If you ask about every read, people start clicking “yes” without looking." },
        { ru: "Обязательная проверка — это код, а не просьба в prompt. В Claude Code и Agent SDK это **hook**, ваш код на событии: `PreToolUse` — до вызова tool, `PostToolUse` — после успешного, он может и убрать лишнее из результата.", en: "A mandatory check is code, not a request in the prompt. In Claude Code and the Agent SDK it is a **hook**, your code on an event: `PreToolUse` before a tool call, `PostToolUse` after a successful one, which can also redact the result." },
        { ru: "Для долгой работы храните прогресс вне контекста, а каждый шаг делайте **идемпотентным**: повтор ничего не ломает.", en: "For long work, keep progress outside the context and make each step **idempotent**: repeating it breaks nothing." },
      ],
    },
  ],
  examples: [
    {
      title: { ru: "Brief, который понятен без переписки", en: "A brief that works without the conversation" },
      bad: {
        ru: `Посмотри баг, который мы обсуждали, и почини его.`,
        en: `Look into the bug we discussed and fix it.`,
      },
      code: {
        ru: `Цель: найти причину, почему оплата падает с ошибкой 500.

Что известно:
- Ошибка началась после релиза 4.2, только при оплате с купоном.
- В логах: TypeError в src/cart/discount.ts.
- Базу данных уже проверили, она ни при чём.

Границы: только чтение, только папка src/cart. Код не меняй.

Верни не больше 10 строк:
1. Причина — файл и строка.
2. Доказательство — какой код или тест это показывает.
3. Чего проверить не удалось.`,
        en: `Goal: find out why checkout fails with a 500 error.

Known facts:
- It started after release 4.2 and only happens with a coupon.
- The logs show a TypeError in src/cart/discount.ts.
- The database has been checked and is not the cause.

Scope: read only, and only the src/cart folder. Do not change code.

Return at most 10 lines:
1. Cause: file and line.
2. Evidence: the code or test that shows it.
3. What you could not verify.`,
      },
      note: { ru: "Проверка простая: понял бы задачу коллега, который не читал вашу переписку?", en: "A simple test: would a colleague who has not read your conversation understand the task?" },
    },
    {
      title: { ru: "Цикл с тремя способами остановиться", en: "A loop with three ways to stop" },
      code: {
        ru: `async function runAgent(task: string) {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task }];
  let outputTokens = 0;

  for (let step = 0; step < 20; step++) {
    const response = await client.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      tools,
      messages,
    });
    messages.push({ role: "assistant", content: response.content });
    outputTokens += response.usage.output_tokens;

    // 1. Модель закончила (end_turn) или ответ оборвался (max_tokens, refusal)
    if (response.stop_reason !== "tool_use") return { status: response.stop_reason, messages };
    const calls = response.content.filter((block) => block.type === "tool_use");
    messages.push({ role: "user", content: await Promise.all(calls.map(runTool)) });
    // 2. Потратили слишком много. Результаты уже в истории, её можно продолжить
    if (outputTokens > 100_000) return { status: "token_limit", messages };
  }
  // 3. Слишком много шагов
  return { status: "step_limit", messages };
}`,
        en: `async function runAgent(task: string) {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task }];
  let outputTokens = 0;

  for (let step = 0; step < 20; step++) {
    const response = await client.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      tools,
      messages,
    });
    messages.push({ role: "assistant", content: response.content });
    outputTokens += response.usage.output_tokens;

    // 1. The model finished (end_turn) or the reply was cut off (max_tokens, refusal)
    if (response.stop_reason !== "tool_use") return { status: response.stop_reason, messages };
    const calls = response.content.filter((block) => block.type === "tool_use");
    messages.push({ role: "user", content: await Promise.all(calls.map(runTool)) });
    // 2. Spent too much. The results are already in the history, so it can be resumed
    if (outputTokens > 100_000) return { status: "token_limit", messages };
  }
  // 3. Too many steps
  return { status: "step_limit", messages };
}`,
      },
      note: { ru: "Успех — только `end_turn`. Остальные статусы — незавершённая работа. `client` — это `new Anthropic()`, а `tools` и `runTool` ваши: `runTool` выполняет вызов и возвращает `tool_result`.", en: "Only `end_turn` means success. Every other status is unfinished work. `client` is `new Anthropic()`; `tools` and `runTool` are yours: `runTool` executes the call and returns a `tool_result`." },
    },
    {
      title: { ru: "Подтверждение человека — в коде", en: "Human approval lives in code" },
      bad: {
        ru: `const system =
  "Ты делаешь возвраты. ВАЖНО: если сумма больше $20, сначала спроси менеджера!";`,
        en: `const system =
  "You make refunds. IMPORTANT: if the amount is over $20, ask a manager first!";`,
      },
      code: {
        ru: `const APPROVAL_LIMIT_CENTS = 2_000;

async function runRefund(
  call: Anthropic.ToolUseBlock,
): Promise<Anthropic.ToolResultBlockParam> {
  const refundId = parseRefundId(call.input);   // от модели берём только номер заявки
  const refund = await loadRefund(refundId);    // заказ и сумма — из вашей базы

  if (refund.amountCents > APPROVAL_LIMIT_CENTS) {
    const approved = await askManager(refund); // человек видит заказ и сумму
    if (!approved) {
      return {
        type: "tool_result",
        tool_use_id: call.id,
        is_error: true,
        content: "Менеджер отклонил возврат. Не повторяй вызов, сообщи клиенту.",
      };
    }
  }

  // Заявку создало приложение, поэтому при повторе ключ тот же
  await payments.refund(refund, { idempotencyKey: refund.id });
  return { type: "tool_result", tool_use_id: call.id, content: "Возврат выполнен" };
}`,
        en: `const APPROVAL_LIMIT_CENTS = 2_000;

async function runRefund(
  call: Anthropic.ToolUseBlock,
): Promise<Anthropic.ToolResultBlockParam> {
  const refundId = parseRefundId(call.input);   // the model supplies only the request id
  const refund = await loadRefund(refundId);    // order and amount come from your database

  if (refund.amountCents > APPROVAL_LIMIT_CENTS) {
    const approved = await askManager(refund); // a person sees the order and the amount
    if (!approved) {
      return {
        type: "tool_result",
        tool_use_id: call.id,
        is_error: true,
        content: "The manager rejected the refund. Do not call again; tell the customer.",
      };
    }
  }

  // The app created the refund request, so a retry uses the same key
  await payments.refund(refund, { idempotencyKey: refund.id });
  return { type: "tool_result", tool_use_id: call.id, content: "Refund completed" };
}`,
      },
      note: { ru: "Prompt модель может не выполнить, а `if` обойти нельзя. `call.id` ключом не подходит: у повторного вызова он другой. `parseRefundId`, `loadRefund`, `askManager` и `payments` — ваш код.", en: "The model may not follow a prompt, but it cannot get around an `if`. `call.id` is a poor key: a repeated call has a new one. `parseRefundId`, `loadRefund`, `askManager` and `payments` are your code." },
    },
    {
      title: { ru: "Работа, которую можно продолжить", en: "Work you can resume" },
      code: {
        ru: `import { existsSync, readFileSync, writeFileSync } from "node:fs";

type Step = { id: string; isDone: () => Promise<boolean>; run: () => Promise<void> };

async function runPlan(plan: Step[], file = "progress.json") {
  const done: string[] = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];

  for (const step of plan) {
    if (done.includes(step.id)) continue;      // сделано в прошлой сессии
    if (!(await step.isDone())) await step.run(); // могли упасть до записи в журнал
    done.push(step.id);
    writeFileSync(file, JSON.stringify(done, null, 2));
  }
}`,
        en: `import { existsSync, readFileSync, writeFileSync } from "node:fs";

type Step = { id: string; isDone: () => Promise<boolean>; run: () => Promise<void> };

async function runPlan(plan: Step[], file = "progress.json") {
  const done: string[] = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];

  for (const step of plan) {
    if (done.includes(step.id)) continue;      // done in an earlier session
    if (!(await step.isDone())) await step.run(); // may have crashed before logging
    done.push(step.id);
    writeFileSync(file, JSON.stringify(done, null, 2));
  }
}`,
      },
      note: { ru: "Журнал говорит, где остановились, а `isDone` смотрит на реальное состояние. Нужны оба.", en: "The log says where you stopped; `isDone` looks at the real state. You need both." },
    },
  ],
  traps: [
    { wrong: { ru: "«Задача сложная — значит, нужно много агентов».", en: "“The task is hard, so we need many agents.”" }, right: { ru: "Сначала один вызов и evals. Усложняйте, только если простой вариант измеримо не справляется: лишние агенты добавляют цену, задержку и новые сбои.", en: "Start with one call and evals. Add complexity only when the simple option measurably falls short: extra agents add cost, latency and new ways to fail." } },
    { wrong: { ru: "Остановить цикл, как только в ответе появился текст.", en: "Stop the loop as soon as the reply contains text." }, right: { ru: "Текст бывает рядом с `tool_use`. О конце работы говорит только `stop_reason`.", en: "Text can sit next to a `tool_use`. Only `stop_reason` tells you the work is done." } },
    { wrong: { ru: "Parallelization и orchestrator-workers — одно и то же.", en: "Parallelization and orchestrator-workers are the same thing." }, right: { ru: "В первом подзадачи задал код заранее, во втором их определяет модель по входным данным.", en: "In the first, code sets the subtasks in advance; in the second, the model decides them from the input." } },
  ],
  check: [
    { q: { ru: "Три исследования забили контекст ведущего агента, и он забыл первые инструкции. Что изменить?", en: "Three research tasks filled the lead agent's context and it forgot its first instructions. What do you change?" }, a: { ru: "Вынести исследования в субагентов и просить короткий структурированный итог. Сырой вывод останется в их контексте.", en: "Move the research into subagents and ask for a short structured result. The raw output stays in their context." } },
    { q: { ru: "Агент за ночь 140 раз вызвал один и тот же упавший tool. Какие две вещи исправить?", en: "Overnight, an agent called the same failing tool 140 times. Which two things do you fix?" }, a: { ru: "Возвращать ошибку через `tool_result` с `is_error: true`, чтобы модель её видела. И ограничить число шагов, чтобы цикл всегда заканчивался.", en: "Return the error as a `tool_result` with `is_error: true` so the model sees it. And cap the steps so the loop always ends." } },
    { q: { ru: "Есть стиль-гайд для перевода, и правки редактора заметно улучшают текст. Какой паттерн?", en: "There is a style guide for a translation, and an editor's notes clearly improve the text. Which pattern?" }, a: { ru: "**Evaluator-optimizer** с лимитом кругов: критерии ясные, и обратная связь реально помогает.", en: "**Evaluator-optimizer** with a cap on rounds: the criteria are clear and the feedback really helps." } },
  ],
  links: [
    { title: "Building effective agents", url: "https://www.anthropic.com/research/building-effective-agents" },
    { title: "Agent SDK: subagents", url: "https://code.claude.com/docs/en/agent-sdk/subagents" },
    { title: "Agent SDK: agent loop", url: "https://code.claude.com/docs/en/agent-sdk/agent-loop" },
    { title: "Agent SDK: approvals and user input", url: "https://code.claude.com/docs/en/agent-sdk/user-input" },
    { title: "Effective harnesses for long-running agents", url: "https://www.anthropic.com/research/effective-harnesses-for-long-running-agents" },
  ],
};

export default lecture;
